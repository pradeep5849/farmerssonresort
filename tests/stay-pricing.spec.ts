import { test, expect } from "@playwright/test";

test("owner-supplied stay prices agree across cards, comparison and tariffs", async ({
  page,
}) => {
  await page.goto("/accommodation/");
  const note =
    "Children below 12 years: 50% tariff for all stays. Prices vary depending on occupancy, travel dates and availability. Contact us for the final tariff.";
  await expect(page.getByText(note, { exact: true })).toBeVisible();
  const prices = [
    ["farmers-heritage-rooms", "Starting from ₹2,500/person/day"],
    ["arabica-room-103", "Starting from ₹2,500/person/day"],
    ["coffee-estate-room-106", "Starting from ₹2,500/person/day"],
    ["pinewood-cottages", "Starting from ₹2,200/person/day"],
    ["bamboo-cabins", "Starting from ₹1,700/person/day"],
    ["bamboo-dormitory", "Starting from ₹1,700/person/day"],
    ["army-tents", "Starting from ₹1,700/person/day"],
    ["alpine-tents", "Starting from ₹1,500/person/day"],
    ["pepper-trail-room", "Starting from ₹2,200/person/day"],
  ];
  const data = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((nodes) =>
      nodes.map((node) => JSON.parse(node.textContent || "{}")),
    );
  const tariffs = data.find(
    (node) => node.name === "Farmers Son Resort accommodation tariffs",
  );
  expect(tariffs.itemListElement).toHaveLength(prices.length);
  for (const [id, price] of prices) {
    const offer = tariffs.itemListElement.find(
      (row: { item: { url: string } }) => row.item.url.endsWith(`#${id}`),
    ).item;
    expect(offer.priceSpecification).toMatchObject({
      priceCurrency: "INR",
      minPrice: Number(price.match(/[0-9,]+/)![0].replace(",", "")),
      unitText: "per person per day",
    });
    const card = page.locator(`#${id}`);
    await expect(card.locator(".stay-price")).toHaveText(price);
    const name = await card.locator("h3").innerText();
    const row = page
      .getByRole("row")
      .filter({ has: page.getByRole("link", { name, exact: true }) });
    await expect(row).toContainText(price);
    await expect(
      card.getByRole("link", { name: "Instagram", exact: true }),
    ).toHaveAttribute("href", "https://www.instagram.com/farmerssoncamping/");
    await expect(
      card.getByRole("link", { name: "YouTube", exact: true }),
    ).toHaveAttribute(
      "href",
      "https://youtube.com/@farmerssonresortadventurou2065",
    );
    const booking = card.getByRole("link", { name: "Book Now", exact: true });
    const href = await booking.getAttribute("href");
    expect(href).toContain("https://wa.me/918971998888");
    const message = new URL(href!).searchParams.get("text");
    expect(message).toContain(name);
    expect(message).toContain(price);
    expect(message).toContain("Please confirm the final tariff");
    if (id !== "alpine-tents") {
      await expect(card).not.toContainText(/\bGST\b|meals|activities included/i);
    }
  }
  await expect(page.locator("#pepper-trail-room")).toContainText(
    "Attached modern bathroom with geyser & hot water",
  );
  await expect(page.locator("main")).not.toContainText(/Mercedes|car stay/i);
  await expect(page.locator("#bamboo-cabins")).toContainText(
    "approximately 10 metres",
  );
  await expect(page.locator("#army-tents")).toContainText("outside the tents");
  await page.goto("/gallery-pinterest/");
  await expect(
    page.getByRole("img", { name: /Mercedes|car stay|converted.*car/i }),
  ).toHaveCount(0);
  await page.goto("/contact-us/");
  const preference = page.getByLabel("Stay preference");
  await preference.selectOption("Pepper Trail Room – 2 Sharing");
  await expect(preference).toHaveValue("Pepper Trail Room – 2 Sharing");
  await expect(preference).not.toContainText("Mercedes");
  await page.goto("/activity-tariffs/");
  await expect(page.getByText(note, { exact: true })).toBeVisible();
  for (const [, price] of prices)
    await expect(page.locator(".tariff-grid")).toContainText(price);
  await expect(page.locator("main")).not.toContainText("₹1,785");
  await page.goto("/");
  await expect(page.locator("#pinewood-cottages .stay-price")).toHaveText(
    "Starting from ₹2,200/person/day",
  );
  await expect(page.locator("#bamboo-cabins .stay-price")).toHaveText(
    "Starting from ₹1,700/person/day",
  );
});

test("stay social links use the resort accounts and original inside photos remain available", async ({
  page,
}) => {
  await page.goto("/accommodation/");
  const collage = page.locator("#pepper-trail-room > a img");
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await collage.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        collage.evaluate((img) => (img as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
    const box = await collage.boundingBox();
    expect(box!.height / box!.width).toBeCloseTo(16 / 9, 1);
    await expect(collage).toHaveAttribute("alt", /Pepper Trail Room 108/);
  }
  const social = page.locator(".stay-social");
  await expect(
    social.getByRole("link", { name: "View Instagram" }),
  ).toHaveAttribute("href", "https://www.instagram.com/farmerssoncamping/");
  await expect(
    social.getByRole("link", { name: "Watch on YouTube" }),
  ).toHaveAttribute(
    "href",
    "https://youtube.com/@farmerssonresortadventurou2065",
  );
  const inside = page.locator("#pinewood-cottages .stay-interior");
  await inside.getByText("See Room Interior Photos", { exact: true }).click();
  await expect(inside.getByRole("img")).toBeVisible();
  await expect
    .poll(() =>
      inside
        .getByRole("img")
        .evaluate((img) => (img as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);
});

test("all seven accommodation posters keep their full aspect ratio on mobile and desktop", async ({
  page,
}) => {
  const expected = [
    [
      "pinewood-cottages",
      "premium-pinewood-cottage",
      "Premium Pinewood Cottage",
      1199,
      1312,
    ],
    ["bamboo-cabins", "/images/file_00000000c63882118c4eb6e39a27c2d0.png", "Bamboo Cabin Room", 1199, 1312],
    [
      "bamboo-dormitory",
      "/images/file_0000000092a4821197325df4cea3a4f4.png",
      "Five-sharing Bamboo Dormitory",
      1218,
      1292,
    ],
    ["army-tents", "army-tent-stay", "Army Tent Stay", 1218, 1292],
    ["farmers-heritage-rooms", "IMG-20261217-WA0046.jpg", "Farmers Heritage Rooms", 1122, 1402],
    ["arabica-room-103", "file_00000000b7248208963c57414dfd6e3f.png", "Arabica Room 103", 1121, 1403],
    ["coffee-estate-room-106", "IMG-20261217-WA0040.jpg", "Coffee Estate Room 106", 1200, 1400],
  ] as const;
  await page.goto("/accommodation/");
  for (const viewport of [
    { width: 390, height: 850 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(viewport);
    for (const [id, filename, alt, width, height] of expected) {
      const link = page.locator(`#${id} > .stay-card-poster`);
      const img = link.getByRole("img", { name: new RegExp(alt) });
      await expect(link).toHaveAttribute(
        "href",
        filename.startsWith("/") ? filename : `/images/stay-cards/${filename.includes(".") ? filename : `${filename}.webp`}`,
      );
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          img.evaluate((image) => (image as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
      await link.hover();
      const box = await img.boundingBox();
      expect(
        Math.abs(box!.height - (box!.width * height) / width),
      ).toBeLessThan(1);
      await expect(img).toHaveCSS("object-fit", "contain");
      await expect(img).toHaveCSS("transform", "none");
      const original = await page.request.get(await link.getAttribute("href") || "");
      expect(original.headers()["content-type"]).toContain(filename.endsWith(".jpg") ? "image/jpeg" : filename.endsWith(".png") ? "image/png" : "image/webp");
    }
  }
  await page.locator("#pinewood-cottages > .stay-card-poster").click();
  await expect(page).toHaveURL(/premium-pinewood-cottage\.webp$/);
  await expect.poll(() => page.evaluate(() => {
    const image = document.querySelector("img");
    return document.contentType === "image/webp" && image?.naturalWidth === 1199;
  })).toBe(true);
  await page.goto("/");
  await expect(page.locator(".stay-card-poster")).toHaveCount(7);
  await expect(page.locator(".stay-card")).toHaveCount(9);
  await expect(page.locator(".stay-interior")).toHaveCount(9);
  await expect(page.locator(".stay-amenities")).toHaveCount(0);
  await expect(
    page.locator("#pinewood-cottages > .stay-card-poster"),
  ).toHaveAttribute("href", "/accommodation/#pinewood-cottages");
});

test("tariff cards reflow at 320 CSS pixels without page scrolling sideways", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/activity-tariffs/");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const cards = page.locator(".tariff-grid article");
  await expect(cards.first()).toBeVisible();
  expect(await cards.evaluateAll(nodes => nodes.every(node =>
    node.getBoundingClientRect().right <= document.documentElement.clientWidth &&
    node.scrollWidth <= node.clientWidth
  ))).toBe(true);
  expect(await page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth
  )).toBe(0);
});
