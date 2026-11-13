export type EnquiryIntent = "stay" | "day_outing" | "group" | "general";
type EventWindow = Window & { gtag?: (...args: unknown[]) => void };
export function trackEnquiry(
  kind: "phone" | "whatsapp" | "email",
  placement: string,
  intent: EnquiryIntent = "general",
) {
  let allowed = false;
  try {
    allowed =
      window.localStorage.getItem("fsr-analytics-consent") === "granted";
  } catch {
    return;
  }
  if (!allowed) return;
  const w = window as EventWindow;
  // Contact intent only: never send selected dates, guest counts or message text.
  w.gtag?.("event", "booking_enquiry_click", {
    contact_method: kind,
    placement,
    enquiry_type: intent,
  });
  const conversion = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
  if (conversion && /^AW-\d+\/[\w-]+$/.test(conversion))
    w.gtag?.("event", "conversion", { send_to: conversion });
}
