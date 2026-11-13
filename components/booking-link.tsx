"use client";
import type { AnchorHTMLAttributes, MouseEvent } from "react";
type EventWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};
export default function BookingLink({
  kind,
  placement,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  kind: "phone" | "whatsapp" | "email";
  placement: string;
}) {
  function track(e: MouseEvent<HTMLAnchorElement>) {
    if (e.defaultPrevented) return;
    const w = window as EventWindow;
    // Consent must be granted by the visitor before loading or sending analytics.
    if (window.localStorage.getItem("fsr-analytics-consent") !== "granted")
      return;
    w.gtag?.("event", "booking_enquiry_click", {
      contact_method: kind,
      placement,
    });
    const conversion = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
    if (conversion && /^AW-\d+\/[\w-]+$/.test(conversion))
      w.gtag?.("event", "conversion", { send_to: conversion });
  }
  return (
    <a {...props} onClick={track}>
      {children}
    </a>
  );
}
