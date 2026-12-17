import { createHash } from "node:crypto";
import { enquiryBodyLimit, enquiryChallengeAction, parseEnquirySubmission } from "@/lib/email-enquiry";

const origins = new Set([
  "https://farmerssonresort.in",
  "https://www.farmerssonresort.in",
  "https://farmerssonresort.com",
  "https://www.farmerssonresort.com",
]);

function answer(status: number, message: string) {
  return Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

async function readBody(request: Request): Promise<unknown> {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return JSON.parse(text + decoder.decode());
    bytes += value.byteLength;
    if (bytes > enquiryBodyLimit) {
      await reader.cancel();
      throw new RangeError("Request too large");
    }
    text += decoder.decode(value, { stream: true });
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || !origins.has(origin) || request.headers.get("sec-fetch-site") === "cross-site") {
    return answer(403, "Request origin is not allowed.");
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return answer(415, "Request must contain JSON.");
  }

  const secret = process.env.ENQUIRY_TURNSTILE_SECRET;
  const apiKey = process.env.ENQUIRY_RESEND_API_KEY;
  // Preview uses a dedicated test recipient and stays disabled until one is configured.
  const recipient = process.env.SITE_INDEXABLE === "true" && origin === "https://farmerssonresort.com"
    ? process.env.ENQUIRY_TO_EMAIL
    : process.env.ENQUIRY_PREVIEW_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!secret || !apiKey || !recipient || !from) {
    return answer(503, "Email enquiries are temporarily unavailable. Please call or use WhatsApp.");
  }

  let payload;
  try {
    payload = parseEnquirySubmission(await readBody(request));
  } catch (error) {
    return answer(error instanceof RangeError ? 413 : 400, "Invalid enquiry request.");
  }
  if (!payload) return answer(400, "Check your details and complete the spam check.");

  try {
    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: payload.token }),
      signal: AbortSignal.timeout(5000),
    });
    if (!check.ok) return answer(503, "The spam check is unavailable. Please try again later.");
    const result = await check.json();
    if (!result.success || result.hostname !== new URL(origin).hostname || result.action !== enquiryChallengeAction) {
      return answer(403, "Complete a new spam check and try again.");
    }

    const { kind, email, name, message, requestId } = payload;
    const fingerprint = createHash("sha256").update(JSON.stringify([kind, email, name, message, requestId])).digest("hex");
    const delivery = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `resort-enquiry/${fingerprint}`,
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: kind === "message" ? "New Farmers Son Resort enquiry" : "Farmers Son Resort newsletter opt-in request",
        text: kind === "message"
          ? `Name: ${name}\nEmail: ${email}\n\n${message}`
          : `This visitor requested to join the resort newsletter: ${email}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!delivery.ok) return answer(502, "We could not send this enquiry. Please try again or use WhatsApp.");
    return answer(200, kind === "message"
      ? "Your request was accepted. The resort will reply by email."
      : "Your request to join the newsletter was sent.");
  } catch {
    return answer(503, "We could not confirm delivery. Please try again or use WhatsApp.");
  }
}
