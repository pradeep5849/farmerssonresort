"use client";
import { useId, useRef, useState, useEffect, type FormEvent } from "react";
import { business, whatsapp } from "@/lib/site";
import {
  formatEnquiry,
  validateEnquiry,
  localDate,
  nextDay,
  stayOptions,
  groupOptions,
  type Enquiry,
  type EnquiryErrors,
  type VisitType,
} from "@/lib/enquiry";
import { trackEnquiry } from "@/lib/tracking";
export default function EnquiryForm({
  initialVisit = "overnight",
  initialGroup = "Not a group enquiry",
}: {
  initialVisit?: VisitType;
  initialGroup?: string;
}) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [data, setData] = useState<Enquiry>({
    visit: initialVisit,
    checkIn: "",
    checkOut: "",
    adults: "2",
    children: "0",
    stay: "Help me choose",
    group: initialGroup,
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(localDate());
  }, []);
  function change<K extends keyof Enquiry>(field: K, value: Enquiry[K]) {
    setData((d) => ({ ...d, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const problems = validateEnquiry(data);
    setErrors(problems);
    setSubmitted(true);
    if (Object.keys(problems).length) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      );
      return;
    }
    trackEnquiry(
      "whatsapp",
      "enquiry_form",
      data.group !== "Not a group enquiry"
        ? "group"
        : data.visit === "day"
          ? "day_outing"
          : "stay",
    );
    window.location.assign(whatsapp(formatEnquiry(data)));
  }
  const error = (key: keyof Enquiry) =>
    errors[key] ? (
      <span id={`${id}-${key}-error`} className="field-error">
        {errors[key]}
      </span>
    ) : null;
  const validity = (key: keyof Enquiry) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined,
  });
  return (
    <form
      className="enquiry-form"
      ref={form}
      onSubmit={submit}
      noValidate
      aria-label="Resort booking enquiry"
    >
      <h3>Make it your kind of getaway.</h3>
      <p className="enquiry-intro">
        Share a few details with the resort on WhatsApp. This is an enquiry, not
        a confirmed booking.
      </p>
      <p className="enquiry-intro">
        {data.visit === "day"
          ? `Day outing hours: ${business.dayVisitHours}.`
          : `Stay check-in: ${business.stayCheckIn}. Check-out: ${business.stayCheckOut}. Starting tariffs are per person per day.`}
      </p>
      <div className="form-fields">
        <label className="full-field">
          Visit type
          <select
            value={data.visit}
            onChange={(e) => change("visit", e.target.value as VisitType)}
            {...validity("visit")}
          >
            <option value="overnight">Overnight stay</option>
            <option value="day">Day outing</option>
          </select>
          {error("visit")}
        </label>
        <label>
          {data.visit === "day" ? "Visit date" : "Check-in date"}
          <input
            type="date"
            required
            min={today || undefined}
            value={data.checkIn}
            onChange={(e) => change("checkIn", e.target.value)}
            {...validity("checkIn")}
          />
          {error("checkIn")}
        </label>
        {data.visit === "overnight" && (
          <label>
            Check-out date
            <input
              type="date"
              required
              min={nextDay(data.checkIn) || nextDay(today) || undefined}
              value={data.checkOut}
              onChange={(e) => change("checkOut", e.target.value)}
              {...validity("checkOut")}
            />
            {error("checkOut")}
          </label>
        )}
        <label>
          Adults
          <input
            type="number"
            required
            inputMode="numeric"
            min="1"
            max="999"
            step="1"
            value={data.adults}
            onChange={(e) => change("adults", e.target.value)}
            {...validity("adults")}
          />
          {error("adults")}
        </label>
        <label>
          Children
          <input
            type="number"
            required
            inputMode="numeric"
            min="0"
            max="999"
            step="1"
            value={data.children}
            onChange={(e) => change("children", e.target.value)}
            {...validity("children")}
          />
          {error("children")}
        </label>
        {data.visit === "overnight" && (
          <label className="full-field">
            Stay preference
            <select
              value={data.stay}
              onChange={(e) => change("stay", e.target.value)}
              {...validity("stay")}
            >
              {stayOptions.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            {error("stay")}
          </label>
        )}
        <label className="full-field">
          Group or corporate enquiry (optional)
          <select
            value={data.group}
            onChange={(e) => change("group", e.target.value)}
            {...validity("group")}
          >
            {groupOptions.map((s) => (
              <option key={s} value={s}>
                {s === "Not a group enquiry" ? "Not travelling as a group" : s}
              </option>
            ))}
          </select>
          {error("group")}
        </label>
      </div>
      {submitted && Object.values(errors).some(Boolean) && (
        <p className="error-summary" role="alert">
          Please check the highlighted details before continuing.
        </p>
      )}
      <button type="submit" className="btn btn-gold">
        Continue on WhatsApp ↗
      </button>
      <p>
        Your selected details open in WhatsApp for you to review and send. The
        resort confirms availability, package inclusions, children’s charges and
        any booking arrangements directly.
      </p>
    </form>
  );
}
