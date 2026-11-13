import { test, expect } from "@playwright/test";

test("footer has four accessible social links and a local Google icon", async ({
  page,
}) => {
  await page.goto("/");
  const socials = page.getByRole("navigation", {
    name: "Social media and Google Maps",
  });
  await expect(socials.getByRole("link")).toHaveCount(4);
  for (const [name, href] of [
    ["Facebook", "https://www.facebook.com/farmerssonresort"],
    ["Instagram", "https://www.instagram.com/farmerssoncamping/"],
    ["YouTube", "https://youtube.com/@farmerssonresortadventurou2065"],
  ]) {
    await expect(
      socials.getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", href);
  }
  await expect(
    socials.getByRole("link", { name: "Google Maps" }),
  ).toHaveAttribute("href", /^https:\/\/www.google.com\/maps/);
  await socials.scrollIntoViewIfNeeded();
  await expect(socials.locator("img")).toHaveJSProperty("naturalWidth", 128);
  await expect(socials.locator("img")).toHaveAttribute(
    "src",
    "/images/social/google.png",
  );
});

test("menu closes on mouse leave, outside click, Escape and keyboard focus leaving", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/about-us/");
  const menu = page.locator(".mobile-nav");
  const toggle = menu.locator("summary");
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await toggle.click();
  await nav.getByRole("link", { name: "Home", exact: true }).hover();
  await expect(menu).toHaveAttribute("open", "");
  await page.mouse.move(20, 300);
  await expect(menu).not.toHaveAttribute("open", "");
  await toggle.click();
  await page.locator("h1").click();
  await expect(menu).not.toHaveAttribute("open", "");
  await toggle.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(
    nav.getByRole("link", { name: "Home", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).not.toHaveAttribute("open", "");
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Enter");
  await nav.getByRole("link", { name: "Contact", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect(menu).not.toHaveAttribute("open", "");
});

test("touch menu stays usable and Home is the first menu entry", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 900 },
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3218/about-us/");
  const menu = page.locator(".mobile-nav");
  await menu.locator("summary").tap();
  const links = page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link");
  await expect(links.first()).toHaveText("Home");
  await links.first().tap();
  await expect(page).toHaveURL("http://127.0.0.1:3218/");
  await expect(menu).not.toHaveAttribute("open", "");
  await context.close();
});
