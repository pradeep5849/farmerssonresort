import { test, expect } from "@playwright/test";

test("facilities navigation works at mobile, tablet and desktop widths", async ({
  page,
}) => {
  for (const width of [390, 1280, 1600]) {
    await page.setViewportSize({ width, height: 950 });
    await page.goto("/");
    const desktop = page.getByRole("navigation", { name: "Main navigation" });
    let menu = desktop;
    if (!(await desktop.isVisible())) {
      await page.locator(".mobile-nav summary").click();
      menu = page.getByRole("navigation", { name: "Mobile navigation" });
    }
    await menu
      .getByRole("link", { name: "Facilities & Experiences", exact: true })
      .click();
    await expect(page).toHaveURL(/\/facilities-experiences\//);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    ).toBeTruthy();
  }
});

test("facility facts and cinema package conditions accompany the schedule action", async ({
  page,
}) => {
  await page.goto("/facilities-experiences/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#swimming")).toContainText("25 × 50 ft");
  const pool = page.locator("#swimming img");
  await expect(pool).toHaveAttribute("src", /pool\.webp/);
  await expect(pool).toHaveAttribute("width", "1440");
  await expect.poll(() => pool.evaluate((image) => (image as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await expect(page.locator("#dining")).toContainText("50+ guests");
  const cinema = page.locator("#cinema");
  await expect(cinema).toContainText("English subtitles");
  await expect(cinema).toContainText(
    "Guests must purchase that package to attend",
  );
  const href = await cinema
    .getByRole("link", { name: "Get cinema schedule" })
    .getAttribute("href");
  expect(href).toContain("https://wa.me/918971998888");
  expect(new URL(href!).searchParams.get("text")).toContain(
    "schedule-update group",
  );
  await expect(page.locator("#more-outdoors")).toContainText(
    "Bike rentals & cycle tours",
  );
  await expect(page.locator("#more-outdoors")).toContainText(
    "Picnic by the backwaters",
  );
});

test("about recognition uses local logos and explicit historical years", async ({
  page,
}) => {
  await page.goto("/about-us/");
  const recognition = page.locator(".recognition");
  await expect(recognition).toContainText("Allied member of ATOAI");
  await expect(recognition).toContainText("2020 RECOGNITION");
  await expect(recognition).toContainText("2019 RECOGNITION");
  for (const image of await recognition.getByRole("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((img) => (img as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  await expect(recognition.getByRole("img")).toHaveCount(3);
  await page.goto("/gallery-pinterest/");
  await expect(page.locator(".gallery-count")).toContainText("39 photographs");
  await page
    .getByRole("button", {
      name: "Enlarge: Netted passage and garden walkway at the resort",
      exact: true,
    })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").getByRole("img")).toHaveAttribute(
    "alt",
    "Netted passage and garden walkway at the resort",
  );
});
