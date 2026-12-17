import { expect, test } from "@playwright/test";
import { POST } from "../app/api/enquiry/route";

const origin = "https://farmerssonresort.in";
const input = {
  kind: "message",
  email: "guest@example.invalid",
  name: "Test Guest",
  message: "Please confirm whether tents are available.",
  token: "example-token",
  requestId: "4cca6e61-b014-4ddd-8e7d-738a024f80bd",
  company: "",
};

function request(body: unknown, from = origin) {
  return new Request(origin + "/api/enquiry/", {
    method: "POST",
    headers: { Origin: from, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

test("the email endpoint rejects bots and routes both valid previews only to a test recipient", async () => {
  const env = {
    SITE_INDEXABLE: "false",
    ENQUIRY_TURNSTILE_SECRET: "test-secret",
    ENQUIRY_RESEND_API_KEY: "test-key",
    ENQUIRY_TO_EMAIL: "production@example.invalid",
    ENQUIRY_PREVIEW_TO_EMAIL: "preview@example.invalid",
    ENQUIRY_FROM_EMAIL: "mailer@example.invalid",
  };
  const previous = Object.fromEntries(Object.keys(env).map((key) => [key, process.env[key]]));
  Object.assign(process.env, env);
  const originalFetch = globalThis.fetch;
  const deliveries: { to: string[]; reply_to: string; text: string }[] = [];
  let resultHost = "farmerssonresort.in";
  let providerStatus = 200;
  globalThis.fetch = async (url, init) => {
    if (String(url) === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
      return Response.json({ success: true, hostname: resultHost, action: "resort_enquiry" });
    }
    expect(String(url)).toBe("https://api.resend.com/emails");
    expect(new Headers(init?.headers).get("idempotency-key")).toMatch(/^resort-enquiry\/[a-f0-9]{64}$/);
    deliveries.push(JSON.parse(String(init?.body)));
    return Response.json({ id: "synthetic" }, { status: providerStatus });
  };
  try {
    expect((await POST(request(input, "https://example.invalid"))).status).toBe(403);
    expect((await POST(request({ ...input, company: "spam" }))).status).toBe(400);
    expect((await POST(request({ ...input, email: "invalid" }))).status).toBe(400);
    expect((await POST(request({ ...input, message: "x".repeat(26000) }))).status).toBe(413);
    resultHost = "example.invalid";
    expect((await POST(request(input))).status).toBe(403);
    expect((await POST(request({ ...input, kind: "newsletter" }))).status).toBe(400);
    expect(deliveries).toHaveLength(0);
    resultHost = "farmerssonresort.in";
    expect((await POST(request(input))).status).toBe(200);
    expect((await POST(request({ ...input, kind: "newsletter", newsletterConsent: true }))).status).toBe(200);
    expect(deliveries.map((d) => d.to)).toEqual([[env.ENQUIRY_PREVIEW_TO_EMAIL], [env.ENQUIRY_PREVIEW_TO_EMAIL]]);
    expect(deliveries[0]?.reply_to).toBe(input.email);
    expect(deliveries[1]?.text).not.toContain(input.message);
    providerStatus = 429;
    expect((await POST(request(input))).status).toBe(502);
    delete process.env.ENQUIRY_PREVIEW_TO_EMAIL;
    expect((await POST(request(input))).status).toBe(503);
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
