import { formatRupees, stayPrice, stays } from "./site";

export type VisitType = "overnight" | "day";
export const stayOptions = ["Help me choose", ...stays.map((stay) => stay.enquiryOption)];
export const groupOptions = [
  "Not a group enquiry",
  "Corporate outing",
  "School or college trip",
  "Family gathering",
  "Friends’ group",
  "Team-building enquiry",
  "Custom adventure enquiry",
] as const;
export type Enquiry = {
  visit: VisitType;
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  stay: string;
  group: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;
export function localDate(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: string) => parts.find((p) => p.type === type)!.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}
function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value;
}
export function nextDay(value: string): string {
  if (!validDate(value)) return "";
  const d = new Date(`${value}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}
export function validateEnquiry(
  e: Enquiry,
  today = localDate(),
): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (e.visit !== "day" && e.visit !== "overnight")
    errors.visit = "Choose a day outing or overnight stay.";
  if (!validDate(e.checkIn)) errors.checkIn = "Choose a valid arrival date.";
  else if (e.checkIn < today)
    errors.checkIn = "Choose today or a future arrival date.";
  if (e.visit === "overnight") {
    if (!validDate(e.checkOut))
      errors.checkOut = "Choose a valid check-out date.";
    else if (e.checkOut <= e.checkIn)
      errors.checkOut = "Check-out must be after check-in.";
  }
  if (!/^\d+$/.test(e.adults) || Number(e.adults) < 1 || Number(e.adults) > 999)
    errors.adults = "Enter 1–999 adults; larger groups can call the resort.";
  if (!/^\d+$/.test(e.children) || Number(e.children) > 999)
    errors.children = "Enter 0–999 children.";
  if (!stayOptions.includes(e.stay))
    errors.stay = "Choose one of the listed stay preferences.";
  if (!groupOptions.includes(e.group as (typeof groupOptions)[number]))
    errors.group = "Choose one of the listed enquiry types.";
  return errors;
}
export function formatEnquiry(e: Enquiry): string {
  const lines = [
    "Hello Farmers Son Resort, I would like to make an enquiry.",
    `Visit: ${e.visit === "day" ? "Day outing (without overnight stay)" : "Overnight stay"}`,
    `${e.visit === "day" ? "Visit date" : "Check-in"}: ${e.checkIn}`,
  ];
  if (e.visit === "overnight") lines.push(`Check-out: ${e.checkOut}`);
  lines.push(`Adults: ${Number(e.adults)}`, `Children: ${Number(e.children)}`);
  if (e.visit === "overnight") {
    lines.push(`Stay preference: ${e.stay}`);
    const stay = stays.find((option) => option.enquiryOption === e.stay);
    if (stay) {
      lines.push(`Listed stay rate: ${stayPrice(stay)}`);
      const days = (Date.parse(e.checkOut) - Date.parse(e.checkIn)) / 86400000;
      const adults = Number(e.adults);
      if (Number.isInteger(days) && days > 0 && Number.isInteger(adults) && adults > 0) {
        lines.push(
          `Estimated adult stay subtotal: ${formatRupees(stay.price * adults * days)} (${adults} adults × ${days} tariff day${days === 1 ? "" : "s"}; children's rates, taxes and extras to be confirmed).`,
        );
      }
    }
  }
  if (e.group !== "Not a group enquiry")
    lines.push(`Group enquiry: ${e.group}`);
  lines.push(
    "Please confirm availability, current rates, taxes, meal/activity inclusions and timings.",
  );
  if (Number(e.children) > 0)
    lines.push(
      "Please explain the children’s tariff and any age/height conditions.",
    );
  lines.push("This is an enquiry, not a confirmed booking.");
  return lines.join("\n");
}
