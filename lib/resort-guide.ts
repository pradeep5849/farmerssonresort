import { business, stays, siteUrl, stayTariffNote, paidActivities, activityGroups } from "@/lib/site";

const url = (slug: string) => siteUrl + "/" + slug + "/";
const stayInfo = [
  "Check-in: " + business.stayCheckIn + ". Check-out: " + business.stayCheckOut + " (India time).",
  ...stays.map(s => "- " + s.name + ": INR " + s.price + " per " + s.unit + " (" + s.occupancy + ")."),
  stayTariffNote,
  url("accommodation"),
].join("\n");
const visitInfo = [
  business.address,
  "About 180 km from Bengaluru, near the Alur–Sakleshpur boundary in Hassan district. Use the map pin for the final approach.",
  "Day visits: " + business.dayVisitHours + " (India time). Confirm dates and group size directly.",
  business.phone + " / " + business.alternatePhone + " • " + business.email,
  url("contact-us"),
].join("\n");
const activityInfo = [
  ...activityGroups.map(g => "- " + g.name + ": " + g.items.join(", ")),
  "Selected paid activities (confirm conditions and current charges):",
  ...paidActivities.filter(([,rate]) => !rate.includes("*")).map(([name,rate]) => "- " + name + ": " + rate),
  url("facilities-experiences"), url("activity-tariffs"),
].join("\n");

export const guideTools = [
  {name: "compare_resort_stays", description: "Compare Farmers Son Resort stays, published INR rates and check-in times.", text: stayInfo},
  {name: "plan_resort_visit", description: "Get Farmers Son Resort directions, day visit hours and public contacts.", text: visitInfo},
  {name: "list_resort_activities", description: "List Farmers Son Resort pool facilities, activities and selected charges.", text: activityInfo},
];
export const inputSchema = { type: "object", properties: {}, additionalProperties: false };
export const markdown = [
  "# Farmers Son Resort, Sakleshpur",
  "Farmers Son Resort offers cottages, cabins and tent camping in Sakleshpur, Karnataka. Check the accommodation and tariff pages for sleeping arrangements, meals and activities. Rates are indicative. Contact the resort for availability and a final quote.",
  "## Overnight stays and camping", stayInfo,
  "## Day visits and directions", visitInfo,
  "## Pool and activities", activityInfo,
  "## More information",
  ...["about-us", "faq-page", "day-outing", "group-packages", "privacy"].map(s => "- [" + s + "](" + url(s) + ")"),
  "Source: " + siteUrl + "/",
].join("\n\n") + "\n";
