"use client";
import { useState, useEffect } from "react";
import Script from "next/script";
// Existing public tag destinations recovered from the WordPress site.
// An explicit empty environment value disables its corresponding default.
const measurementIds = (process.env.NEXT_PUBLIC_GA4_ID ??
  "G-21G0CQWB3N,G-9VM6WEBNRL,G-DJMMRPX0XE")
  .split(",")
  .map((value) => value.trim())
  .filter((value) => /^G-[A-Z0-9]+$/.test(value));
const configuredAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "AW-959457746";
const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL ?? "";
const emailAdsId = /^AW-\d+\/[\w-]+$/.test(label) ? label.split("/")[0] : undefined;
const destinations = [
  ...new Set([
    ...measurementIds,
    ...[configuredAdsId, emailAdsId].filter((value) => value && /^AW-\d+$/.test(value)),
  ]),
];
const tagId = destinations[0];
const destinationConfigs = destinations
  .map((destination) => `gtag('config',${JSON.stringify(destination)});`)
  .join("");
export default function Analytics({ launchEnabled }: { launchEnabled: boolean }) {
  const [primaryHost, setPrimaryHost] = useState(false);
  const [consent, setConsent] = useState<string | null>(null);
  useEffect(() => {
    setPrimaryHost(window.location.hostname === "farmerssonresort.com");
    try {
      setConsent(localStorage.getItem("fsr-analytics-consent"));
    } catch {
      setConsent("denied");
    }
  }, []);
  if (!tagId || !launchEnabled || !primaryHost) return null;
  function choose(value: string) {
    try {
      localStorage.setItem("fsr-analytics-consent", value);
      setConsent(value);
    } catch {
      setConsent("denied");
    }
  }
  return (
    <>
      {consent === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`}
            strategy="afterInteractive"
          />
          <Script
            id="resort-analytics"
            strategy="afterInteractive"
          >{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${destinationConfigs}`}</Script>
        </>
      )}
      {consent === null ? (
        <aside className="consent" aria-label="Analytics preference">
          <p>
            Allow optional Google Analytics and Ads measurement for visits and
            enquiry activity? No booking or contact details are sent.
          </p>
          <button onClick={() => choose("granted")}>Allow analytics</button>
          <button onClick={() => choose("denied")}>No thanks</button>
        </aside>
      ) : (
        <button
          className="privacy-choice"
          onClick={() => {
            try {
              localStorage.removeItem("fsr-analytics-consent");
            } catch {
              return;
            }
            window.location.reload();
          }}
        >
          Analytics preference
        </button>
      )}
    </>
  );
}
