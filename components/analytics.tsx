"use client";
import { useState, useEffect } from "react";
import Script from "next/script";
const rawId = process.env.NEXT_PUBLIC_GA4_ID;
const id = rawId && /^G-[A-Z0-9]+$/.test(rawId) ? rawId : undefined;
const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
const adsId =
  label && /^AW-\d+\/[\w-]+$/.test(label) ? label.split("/")[0] : undefined;
const tagId = id || adsId;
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
          >{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${id ? `gtag('config','${id}');` : ""}${adsId ? `gtag('config','${adsId}');` : ""}`}</Script>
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
