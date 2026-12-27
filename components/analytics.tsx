"use client";
import { useState, useEffect } from "react";
import Script from "next/script";
// Use one GA4 stream. An explicit empty override disables Analytics.
const measurementId = (process.env.NEXT_PUBLIC_GA4_ID ?? "G-9VM6WEBNRL").trim();
const configuredAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "AW-959457746";
const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL ?? "";
const emailAdsId = /^AW-\d+\/[\w-]+$/.test(label) ? label.split("/")[0] : undefined;
const destinations = [
  ...new Set([
    ...(/^G-[A-Z0-9]+$/.test(measurementId) ? [measurementId] : []),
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
    function syncChoice(event: StorageEvent) {
      if (event.key !== null && event.key !== "fsr-analytics-consent") return;
      try {
        if (event.storageArea !== window.localStorage) return;
        setConsent(localStorage.getItem("fsr-analytics-consent"));
      } catch {
        setConsent("denied");
      }
    }
    window.addEventListener("storage", syncChoice);
    return () => window.removeEventListener("storage", syncChoice);
  }, []);
  // A different tab can withdraw consent while this tab has a loaded tag.
  // Update it in place so unfinished enquiries are not lost on a forced reload.
  useEffect(() => {
    const tag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    if (!primaryHost || !launchEnabled || !tag) return;
    const choice = consent === "granted" ? "granted" : "denied";
    tag("consent", "update", { analytics_storage: choice, ad_storage: choice });
  }, [consent, primaryHost, launchEnabled]);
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
