"use client";

import Script from "next/script";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { enquiryChallengeAction } from "@/lib/email-enquiry";
import { trackEmailEnquiry } from "@/lib/tracking";

interface Turnstile {
  render(element: HTMLElement, settings: Record<string, string | (() => void) | ((token: string) => void)>): string;
  reset(id: string): void;
  remove(id: string): void;
}
const browser = () => window as Window & { turnstile?: Turnstile };

function EmailEnquiry({ messageForm, siteKey, ready }: { messageForm?: boolean; siteKey: string; ready: boolean }) {
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [token, setToken] = useState("");
  const challenge = useRef<HTMLDivElement>(null);
  const widgetId = useRef("");
  const requestId = useRef("");
  const titleId = useId();

  useEffect(() => {
    const turnstile = browser().turnstile;
    const element = challenge.current;
    if (!ready || !turnstile || !element) return;
    const clear = () => setToken("");
    const id = turnstile.render(element, {
      sitekey: siteKey,
      action: enquiryChallengeAction,
      size: "compact",
      callback: setToken,
      "expired-callback": clear,
      "error-callback": clear,
    });
    widgetId.current = id;
    return () => {
      turnstile.remove(id);
      widgetId.current = "";
    };
  }, [ready, siteKey]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !token) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    requestId.current ||= crypto.randomUUID();
    setPending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: messageForm ? "message" : "newsletter",
          company: data.get("company"),
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          newsletterConsent: data.get("newsletter-consent") === "on",
          token,
          requestId: requestId.current,
        }),
      });
      const { message } = await response.json();
      setStatus({ ok: response.ok, message });
      if (response.ok) {
        form.reset();
        requestId.current = "";
        trackEmailEnquiry(messageForm ? "message" : "newsletter");
      }
    } catch {
      setStatus({ ok: false, message: "We could not confirm delivery. Please try again or use WhatsApp." });
    } finally {
      setPending(false);
      setToken("");
      if (widgetId.current) browser().turnstile?.reset(widgetId.current);
    }
  }

  return (
    <form className="enquiry-form email-enquiry" onSubmit={submit} aria-labelledby={titleId}>
      <h3 id={titleId}>{messageForm ? "Send an enquiry by email" : "Join our newsletter"}</h3>
      {messageForm && <label>Name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>}
      <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
      {messageForm && <label>Message<textarea name="message" required minLength={10} maxLength={2000} rows={5} /></label>}
      {!messageForm && (
        <label className="newsletter-consent">
          <input type="checkbox" name="newsletter-consent" required /> I want to receive resort news by email.
        </label>
      )}
      <input name="company" tabIndex={-1} autoComplete="off" defaultValue="" hidden />
      <div ref={challenge} />
      <button type="submit" className="btn btn-gold" disabled={pending || !token}>
        {pending ? "Sending…" : messageForm ? "Send enquiry" : "Request newsletter signup"}
      </button>
      {status && <p role={status.ok ? "status" : "alert"}>{status.message}</p>}
    </form>
  );
}

export default function EmailEnquiryForms({ siteKey }: { siteKey: string }) {
  const [ready, setReady] = useState(false);
  return (
    <section className="section-pad" id="email-enquiries" aria-labelledby="email-enquiry-title">
      <h2 id="email-enquiry-title">Prefer email?</h2>
      <p>Ask about your visit or request to join our newsletter. Sending an enquiry does not confirm a booking.</p>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={() => setReady(true)} />
      <div className="email-enquiry-grid">
        <EmailEnquiry messageForm siteKey={siteKey} ready={ready} />
        <EmailEnquiry siteKey={siteKey} ready={ready} />
      </div>
    </section>
  );
}
