import { test, expect } from "@playwright/test";
import slides from "../lib/home-slides.json";
test("original logo is local and appears in header and footer", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1600, height: 900 });
  await page.goto("/");
  const navigation = page.locator(".desktop-nav");
  await expect(
    navigation.getByRole("link", { name: "Book a Stay", exact: true }),
  ).toHaveAttribute("href", "/accommodation/");
  await expect(
    navigation.getByRole("link", { name: "Book a Day Outing", exact: true }),
  ).toHaveAttribute("href", "/day-outing/");
  const logos = page.getByRole("img", {
    name: "Farmers Son Resort",
    exact: true,
  });
  await expect(logos).toHaveCount(2);
  for (const logo of await logos.all()) {
    await expect(logo).toHaveAttribute(
      "src",
      "/images/brand/farmers-son-logo.jpeg",
    );
  }
  await expect(page.locator(".site-header .brand img")).toHaveJSProperty(
    "naturalWidth",
    577,
  );
});
test("all original homepage slides, controls and keyboard navigation work", async ({
  page,
}) => {
  await page.goto("/");
  const hero = page.locator(".hero-carousel");
  await hero.getByRole("button", { name: "Pause slideshow" }).click();
  for (let i = 0; i < slides.length; i++) {
    await hero
      .getByRole("button", {
        name: "Show photo " + (i + 1) + ": " + slides[i].label,
        exact: true,
      })
      .click();
    const active = hero.locator(".hero-slide.is-active");
    await expect(active).toHaveAttribute(
      "aria-label",
      i + 1 + " of 3: " + slides[i].label,
    );
    await expect(active.locator("img")).toBeVisible();
    await expect
      .poll(() =>
        active
          .locator("img")
          .evaluate((img) => (img as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  await hero.getByRole("button", { name: "Next photo", exact: true }).click();
  await expect(hero.locator(".hero-slide-status")).toContainText("01 / 03");
  await hero
    .getByRole("button", { name: "Previous photo", exact: true })
    .click();
  await expect(hero.locator(".hero-slide-status")).toContainText("03 / 03");
  await page.keyboard.press("ArrowRight");
  await expect(hero.locator(".hero-slide-status")).toContainText("01 / 03");
  await expect(page.locator("h1")).toHaveCount(1);
});
test("mobile homepage downloads the responsive pool image once", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const heroRequests: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname.startsWith("/hero-media/") || url.pathname.startsWith("/images/hero/pool-v1-") ||
      url.searchParams.get("url") === "/images/hero/pool.webp") {
      heroRequests.push(url.pathname);
    }
  });
  await page.goto("/");
  const photo = page.locator(".hero-slide.is-active img");
  await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  expect(heroRequests).toEqual(["/hero-media/pool-v1-480/"]);
  await page.getByRole("link", { name: "Book a stay", exact: true }).click();
  await expect(page).toHaveURL(/\/contact-us\/$/);
});
test("autoplay advances and pause freezes the selected slide", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/");
  await page.mouse.move(0, 0);
  await page.clock.runFor(7100);
  await expect(page.locator(".hero-slide-status")).toContainText("02 / 03");
  await page.getByRole("button", { name: "Pause slideshow" }).click();
  await page.clock.runFor(15000);
  await expect(page.locator(".hero-slide-status")).toContainText("02 / 03");
  await page.getByRole("button", { name: "Play slideshow" }).click();
  await page.clock.runFor(7100);
  await expect(page.locator(".hero-slide-status")).toContainText("03 / 03");
});
test("reduced motion disables autoplay and a horizontal swipe changes photos", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Play slideshow" }),
  ).toBeVisible();
  await page.clock.runFor(15000);
  await expect(page.locator(".hero-slide-status")).toContainText("01 / 03");
  await page.locator(".hero-carousel").evaluate((el) => {
    const start = new Touch({
      identifier: 1,
      target: el,
      clientX: 320,
      clientY: 350,
    });
    const end = new Touch({
      identifier: 1,
      target: el,
      clientX: 100,
      clientY: 355,
    });
    el.dispatchEvent(
      new TouchEvent("touchstart", { bubbles: true, touches: [start] }),
    );
    el.dispatchEvent(
      new TouchEvent("touchend", { bubbles: true, changedTouches: [end] }),
    );
  });
  await expect(page.locator(".hero-slide-status")).toContainText("02 / 03");
});

test("mobile menu remains readable with the original logo header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".mobile-nav summary").click();
  const { default: AxeBuilder } = await import("@axe-core/playwright");
  const results = await new AxeBuilder({ page })
    .include(".site-header")
    .analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test("responsive hero assets keep AVIF type and versioned cache policy", async ({ request }) => {
  for (const width of [480, 720, 768, 828, 960]) {
    const response = await request.get(`/hero-media/pool-v1-${width}/`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/avif");
    expect(response.headers()["cache-control"]).toContain("max-age=31536000");
    expect((await response.body()).subarray(4, 12).toString()).toBe("ftypavif");
  }
  expect((await request.get("/hero-media/unknown/")).status()).toBe(404);
});

test("2x phone preloads one correctly sized pool AVIF", async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  try {
    const pool: string[] = [];
    page.on("request", (req) => {
      const url = new URL(req.url());
      if (url.pathname.startsWith("/hero-media/pool-") ||
          url.searchParams.get("url") === "/images/hero/pool.webp") {
        pool.push(url.pathname);
      }
    });
    await page.goto("/");
    const hero = page.locator(".hero-slide.is-active img");
    await hero.evaluate((img: HTMLImageElement) => img.decode());
    expect(pool).toEqual(["/hero-media/pool-v1-828/"]);
    const source = page.locator(".hero-slides picture source").first();
    const preload = page.locator('head link[rel="preload"][imagesrcset*="pool-v1-828"]').first();
    await expect(preload).toHaveAttribute("imagesrcset", (await source.getAttribute("srcset"))!);
  } finally {
    await page.close();
  }
});
