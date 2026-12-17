const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/u;
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u;

export const enquiryChallengeAction = "resort_enquiry";
export const enquiryBodyLimit = 24 * 1024;

export type EnquirySubmission = {
  kind: "message" | "newsletter";
  name: string;
  email: string;
  message: string;
  token: string;
  requestId: string;
};

export function parseEnquirySubmission(input: unknown): EnquirySubmission | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const values = input as Record<string, unknown>;
  const { kind, token, requestId, company } = values;
  if ((kind !== "message" && kind !== "newsletter") || company !== "") return null;
  if (kind === "newsletter" && values.newsletterConsent !== true) return null;
  if (typeof token !== "string" || !token || token.length > 2048) return null;
  if (typeof requestId !== "string" || !UUID.test(requestId)) return null;
  const email = typeof values.email === "string" ? values.email.trim() : "";
  const name = typeof values.name === "string" ? values.name.trim() : "";
  const message = typeof values.message === "string" ? values.message.trim() : "";
  if (!EMAIL.test(email) || CONTROL.test(email) || email.length > 254) return null;
  if (kind === "message" && (
    name.length < 2 || name.length > 100 || /[\r\n]/u.test(name) || CONTROL.test(name) ||
    message.length < 10 || message.length > 2000 || CONTROL.test(message)
  )) return null;
  return {
    kind, token, requestId, email,
    name: kind === "message" ? name : "",
    message: kind === "message" ? message : "",
  };
}
