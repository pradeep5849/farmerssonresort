"use client";
import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { trackEnquiry, type EnquiryIntent } from "@/lib/tracking";
export default function BookingLink({
  kind,
  placement,
  intent = "general",
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  kind: "phone" | "whatsapp" | "email";
  placement: string;
  intent?: EnquiryIntent;
}) {
  function track(e: MouseEvent<HTMLAnchorElement>) {
    if (!e.defaultPrevented) trackEnquiry(kind, placement, intent);
  }
  return (
    <a {...props} onClick={track}>
      {children}
    </a>
  );
}
