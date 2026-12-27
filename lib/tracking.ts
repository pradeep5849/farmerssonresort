export type EnquiryIntent = "stay" | "day_outing" | "group" | "general";
type EventWindow = Window & { gtag?: (...args: unknown[]) => void };

function analytics() {
  try {
    try {
    if (window.localStorage.getItem("fsr-analytics-consent") !== "granted") return;
  } catch {
    // A storage restriction must never prevent an enquiry.
    return;
  }
    return (window as EventWindow).gtag;
  } catch {
    return;
  }
}

export function trackEnquiry(
  kind: "phone" | "whatsapp" | "email",
  placement: string,
  intent: EnquiryIntent = "general",
) {
  analytics()?.("event", "booking_enquiry_click", {
    contact_method: kind,
    placement,
    enquiry_type: intent,
  });
}

export function trackEmailEnquiry(kind: "message" | "newsletter") {
  const track = analytics();
  track?.("event", kind === "message" ? "generate_lead" : "newsletter_signup_request", {
    contact_method: "email_form",
    placement: "contact",
  });
  const conversion = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
  if (kind === "message" && window.location.hostname === "farmerssonresort.com" &&
      conversion && /^AW-\d+\/[\w-]+$/.test(conversion)) {
    track?.("event", "conversion", { send_to: conversion });
  }
}
