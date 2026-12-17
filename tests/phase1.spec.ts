import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  formatEnquiry,
  validateEnquiry,
  nextDay,
  localDate,
  type Enquiry,
} from "../lib/enquiry";
const future = new Date();
future.setDate(future.getDate() + 30);
const arrival = future.toISOString().slice(0, 10);
const departure = nextDay(arrival);
const routes = [
  "/",
  "/accommodation/",
  "/activity-tariffs/",
  "/facilities-experiences/",
  "/about-us/",
  "/day-outing/",
  "/group-packages/",
  "/gallery-pinterest/",
  "/contact-us/",
];
test("enquiry rules reject invalid dates/counts and serialize only the chosen visit", () => {
  const base: Enquiry = {
    visit: "overnight",
    checkIn: arrival,
    checkOut: departure,
    adults: "2",
    children: "1",
    stay: "Pinewood cottages",
    group: "Family gathering",
  };
  expect(validateEnquiry(base)).toEqual({});
  expect(localDate(new Date("2026-11-12T19:00:00Z"))).toBe("2026-11-13");
  expect(
    validateEnquiry({ ...base, checkIn: "2026-02-30" }).checkIn,
  ).toBeTruthy();
  expect(validateEnquiry({ ...base, checkOut: arrival }).checkOut).toBeTruthy();
  for (const n of ["0", "1.5", "-1", "1000", "1e2", ""])
    expect(validateEnquiry({ ...base, adults: n }).adults).toBeTruthy();
  expect(validateEnquiry({ ...base, children: "-1" }).children).toBeTruthy();
  expect(
    validateEnquiry({ ...base, checkIn: "2020-01-01" }).checkIn,
  ).toBeTruthy();
  const message = formatEnquiry({ ...base, visit: "day" });
  expect(message).toContain("Day outing");
  expect(message).not.toContain("Check-out");
  expect(message).not.toContain("Stay preference");
  expect(message).toContain("not a confirmed booking");
});
for (const width of [360, 390, 768, 1024, 1440])
  test(`navigation, layout and images at ${width}px`, async ({
    page,
  }, info) => {
    // This scenario visits nine routes and may generate image variants on a cold server.
    test.setTimeout(90_000);
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const wordpress: string[] = [];
    page.on("request", (r) => {
      if (
        new URL(r.url()).hostname.endsWith("farmerssonresort.com") &&
        r.resourceType() !== "document"
      )
        wordpress.push(r.url());
    });
    for (const path of routes) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect(page.locator("h1")).toHaveCount(1);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        path,
      ).toBeTruthy();
      await expect(page.locator("main")).toBeVisible();
      for (const image of await page.locator("img").all()) {
        const box = await image.boundingBox();
        if (
          box &&
          box.y < 900 &&
          box.y + box.height > 0 &&
          (await image.isVisible())
        ) {
          await expect(image).toHaveJSProperty("complete", true);
          await expect
            .poll(() =>
              image.evaluate((img) => (img as HTMLImageElement).naturalWidth),
            )
            .toBeGreaterThan(0);
        }
      }
      if (path === "/")
        await page.screenshot({ path: info.outputPath(`home-${width}.png`) });
    }
    if (width <= 1100) {
      await page.goto("/");
      await page.locator(".mobile-nav summary").click();
      await page
        .locator(".mobile-nav nav")
        .getByRole("link", { name: "Book a Day Outing", exact: true })
        .click();
      await expect(page).toHaveURL(/\/day-outing\//);
      await expect(page.locator(".mobile-nav")).not.toHaveAttribute("open", "");
    }
    expect(errors).toEqual([]);
    expect(wordpress).toEqual([]);
  });
test("form reports errors, validates dates and sends a group stay enquiry", async ({
  page,
}) => {
  let target = "";
  const events: unknown[] = [];
  page.on("console", (m) => {
    if (m.text().startsWith("TRACK:"))
      events.push(JSON.parse(m.text().slice(6)));
  });
  await page.addInitScript(() => {
    localStorage.setItem("fsr-analytics-consent", "granted");
    (window as Window & { gtag?: (...args: unknown[]) => void }).gtag = (
      ...args
    ) => console.log("TRACK:" + JSON.stringify(args));
  });
  await page.route("https://wa.me/**", async (r) => {
    target = r.request().url();
    await r.fulfill({
      contentType: "text/html",
      body: "Enquiry captured for test",
    });
  });
  await page.goto("/contact-us/");
  const form = page.getByRole("form", { name: "Resort booking enquiry" });
  await form.getByRole("button", { name: "Continue on WhatsApp" }).click();
  await expect(form.getByRole("alert")).toBeVisible();
  expect(target).toBe("");
  expect(events).toEqual([]);
  await form.getByLabel("Check-in date", { exact: false }).fill(arrival);
  await form.getByLabel("Check-out date", { exact: false }).fill(arrival);
  await form.getByLabel("Adults", { exact: false }).fill("0");
  await form.getByRole("button", { name: "Continue on WhatsApp" }).click();
  await expect(form.locator("[aria-invalid=true]")).toHaveCount(2);
  await form.getByLabel("Check-out date", { exact: false }).fill(departure);
  await form.getByLabel("Adults", { exact: false }).fill("8");
  await form.getByLabel("Children", { exact: false }).fill("2");
  await form.getByLabel("Stay preference").selectOption("Bamboo cabins");
  await form.getByLabel("Group or corporate").selectOption("Corporate outing");
  await form.getByRole("button", { name: "Continue on WhatsApp" }).click();
  await expect.poll(() => target).not.toBe("");
  const message = new URL(target).searchParams.get("text")!;
  expect(message).toContain(`Check-in: ${arrival}`);
  expect(message).toContain(`Check-out: ${departure}`);
  expect(message).toContain("Adults: 8");
  expect(message).toContain("Children: 2");
  expect(message).toContain("Bamboo cabins");
  expect(message).toContain("Starting from ₹1,700/person/day");
  expect(message).toContain("Please confirm availability, current rates");
  expect(message).not.toContain("subtotal");
  expect(message).toContain("Corporate outing");
  expect(message).toContain("not a confirmed booking");
  expect(events).toContainEqual([
    "event",
    "booking_enquiry_click",
    {
      contact_method: "whatsapp",
      placement: "enquiry_form",
      enquiry_type: "group",
    },
  ]);
  expect(JSON.stringify(events)).not.toContain(arrival);
});
test("day outing excludes accommodation/check-out and respects denied analytics consent", async ({
  page,
}) => {
  let target = "";
  const events: string[] = [];
  page.on("console", (m) => {
    if (m.text().startsWith("TRACK:")) events.push(m.text());
  });
  await page.addInitScript(() => {
    localStorage.setItem("fsr-analytics-consent", "denied");
    (window as Window & { gtag?: (...args: unknown[]) => void }).gtag = (
      ...args
    ) => console.log("TRACK:" + JSON.stringify(args));
  });
  await page.route("https://wa.me/**", async (r) => {
    target = r.request().url();
    await r.fulfill({ body: "Captured" });
  });
  await page.goto("/day-outing/");
  const form = page.getByRole("form", { name: "Resort booking enquiry" });
  await expect(form.getByLabel("Check-out date")).toHaveCount(0);
  await expect(form.getByLabel("Stay preference")).toHaveCount(0);
  await form.getByLabel("Visit date").fill(arrival);
  await form.getByRole("button", { name: "Continue on WhatsApp" }).click();
  await expect.poll(() => target).not.toBe("");
  const text = new URL(target).searchParams.get("text")!;
  expect(text).toContain("Day outing");
  expect(text).not.toContain("Check-out");
  expect(text).not.toContain("Stay preference");
  expect(events).toEqual([]);
});
test("gallery filters and lightbox preserve keyboard focus", async ({
  page,
}) => {
  await page.goto("/gallery-pinterest/");
  await page
    .getByRole("button", { name: "Swimming pool", exact: true })
    .click();
  const tiles = page.locator(".photo-tile");
  expect(await tiles.count()).toBeGreaterThan(1);
  await tiles.first().click();
  const dialog = page.getByRole("dialog", { name: "Resort photo viewer" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.locator("p")).toContainText("2 /");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(tiles.first()).toBeFocused();
});
for (const width of [390, 1440])
  test(`local video plays with original audio at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const requests: string[] = [];
    page.on("request", (r) => {
      if (r.resourceType() === "media") requests.push(r.url());
    });
    await page.route("https://farmerssonresort.com/**", (r) => r.abort());
    await page.goto("/video/");
    const video = page.locator("video");
    await expect(video).toHaveAttribute("preload", "none");
    expect(requests).toEqual([]);
    await video.scrollIntoViewIfNeeded();
    await page.locator("h1").click();
    await video.evaluate(async (v) => {
      await (v as HTMLVideoElement).play();
    });
    await expect
      .poll(() => video.evaluate((v) => (v as HTMLVideoElement).currentTime))
      .toBeGreaterThan(0.5);
    const state = await video.evaluate((v) => {
      const m = v as HTMLVideoElement & {
        webkitAudioDecodedByteCount?: number;
        webkitVideoDecodedByteCount?: number;
      };
      return {
        src: m.currentSrc,
        muted: m.muted,
        volume: m.volume,
        audio: m.webkitAudioDecodedByteCount,
        video: m.webkitVideoDecodedByteCount,
        error: m.error?.message,
      };
    });
    expect(state.src).toContain("/videos/resort-welcome.mp4");
    expect(state.muted).toBe(false);
    expect(state.volume).toBe(1);
    expect(state.error).toBeUndefined();
    expect(state.video).toBeGreaterThan(0);
    expect(state.audio).toBeGreaterThan(0);
    expect(
      requests.every((u) => new URL(u).hostname === "127.0.0.1"),
    ).toBeTruthy();
    await video.evaluate((v) => (v as HTMLVideoElement).pause());
  });
test("key pages pass automated accessibility checks", async ({
  page,
}, info) => {
  const results = [];
  for (const route of [
    "/",
    "/accommodation/",
    "/activity-tariffs/",
    "/facilities-experiences/",
    "/about-us/",
    "/day-outing/",
    "/group-packages/",
    "/contact-us/",
    "/gallery-pinterest/",
    "/video/",
  ]) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const a = await new AxeBuilder({ page }).analyze();
    results.push({ route, violations: a.violations, incomplete: a.incomplete });
  }
  expect(
    results.flatMap((result) =>
      result.violations.map((v) => ({
        route: result.route,
        id: v.id,
        impact: v.impact,
        targets: v.nodes.map((n) => n.target),
      })),
    ),
  ).toEqual([]);
  await info.attach("accessibility-results", {
    body: JSON.stringify(results, null, 2),
    contentType: "application/json",
  });
});
