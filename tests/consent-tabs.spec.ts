import { test, expect } from "@playwright/test";

test("withdrawal reaches other tabs without duplicate configuration or external delivery", async ({ page, context, baseURL }) => {
  const origin = "https://farmerssonresort.com";
  let loads = 0;
  await context.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.hostname === "www.googletagmanager.com") loads++;
    if (url.origin !== origin || route.request().method() !== "GET") return route.abort();
    const response = await route.fetch({url: new URL(url.pathname + url.search, baseURL).href, maxRedirects: 0});
    await route.fulfill({ response });
  });
  await page.goto(origin + "/contact-us/");
  const peer = await context.newPage();
  await peer.goto(origin + "/");
  await expect(peer.locator(".consent")).toBeVisible();
  expect(loads).toBe(0);
  await page.getByText("Allow analytics", {exact: true}).click();
  const commands = () => peer.evaluate(() =>
    ((window as Window & {dataLayer?: unknown[][]}).dataLayer ?? []).map(row =>
      row[0] === "consent" ? (row[2] as { analytics_storage: string }).analytics_storage : row[1]));
  await expect.poll(commands).toContain("G-9VM6WEBNRL");
  await expect.poll(() => loads).toBe(2);
  await page.locator(".privacy-choice").click();
  await expect(peer.locator(".consent")).toBeVisible();
  await expect.poll(commands).toContain("denied");
  await peer.getByText("No thanks", {exact: true}).click();
  await expect(page.locator(".privacy-choice")).toBeVisible();
  expect((await commands()).filter(v => v === "G-9VM6WEBNRL")).toHaveLength(1);
  expect(loads).toBe(2);
});

test("the welcome film has loadable English captions", async ({ page }) => {
  await page.goto("/video/");
  const film = page.locator("video").first();
  await expect(film.locator('track[kind="captions"][srclang="en"]')).toHaveCount(1);
  await film.evaluate((el: HTMLVideoElement) => { el.textTracks[0].mode = "hidden"; });
  await expect.poll(() => film.evaluate((el: HTMLVideoElement) =>
    el.textTracks[0].cues?.length ?? 0)).toBeGreaterThan(20);
});
