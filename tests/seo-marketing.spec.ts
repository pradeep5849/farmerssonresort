import { test, expect } from "@playwright/test";

test("camping title and heading agree with the stay choices and preserve quoted prices", async ({
  page,
}) => {
  await page.goto("/accommodation/");
  await expect(page).toHaveTitle(
    "Camping in Sakleshpur, Cottages & Cabins | Farmers Son Resort",
  );
  await expect(page.locator("h1")).toHaveText(
    "Cottages and camping in Sakleshpur.",
  );
  await expect(page.locator("#pinewood-cottages .stay-price")).toHaveText(
    "Starting from ₹2,200/person/day",
  );
  const schema = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((els) =>
      els.flatMap((el) => JSON.parse(el.textContent || "[]")),
    );
  const business = schema.find((s) => s["@type"] === "LodgingBusiness");
  expect(business.sameAs).toContain(
    "https://www.instagram.com/farmerssoncamping/",
  );
  expect(
    business.amenityFeature.some(
      (x: { name: string }) => x.name === "Swimming pool",
    ),
  ).toBeTruthy();
  expect(business.aggregateRating).toBeUndefined();
  const offers = schema.find((s) => s["@id"]?.endsWith("#stay-offers"));
  expect(offers["@type"]).toBe("ItemList");
  expect(offers.numberOfItems).toBeGreaterThan(0);
  expect(offers.itemListElement).toHaveLength(offers.numberOfItems);
  for (const id of ["alpine-tents", "army-tents", "pinewood-cottages"]) {
    await expect(page.locator(`main a[href="#${id}"]`).first()).toBeAttached();
    await expect(page.locator(`main #${id}`)).toHaveCount(1);
  }
});

test("journal breadcrumbs match visible navigation and lead readers to booking pages", async ({
  page,
}) => {
  await page.goto("/mankanahalli-ridge-point-sakleshpur-travel-guide/");
  const schema = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((els) =>
      els.flatMap((el) => JSON.parse(el.textContent || "[]")),
    );
  const crumbs = schema.find((s) => s["@type"] === "BreadcrumbList");
  expect(
    crumbs.itemListElement.map((x: { position: number }) => x.position),
  ).toEqual([1, 2, 3]);
  expect(crumbs.itemListElement[2].item).toBe(
    "https://farmerssonresort.com/mankanahalli-ridge-point-sakleshpur-travel-guide/",
  );
  const cta = page.getByRole("complementary", {
    name: "Plan your resort visit",
  });
  await expect(
    cta.getByRole("link", { name: "Plan a day outing" }),
  ).toHaveAttribute("href", "/day-outing/");
  await cta.getByRole("link", { name: "Explore stays" }).click();
  await expect(page).toHaveURL(/\/accommodation\//);
});

test("non-gallery pages avoid the gallery catalogue while gallery HTML and controls remain available", async ({
  page,
  request,
}) => {
  const scripts: Promise<string>[] = [];
  page.on("response", (response) => {
    if (response.request().resourceType() === "script")
      scripts.push(response.text().catch(() => ""));
  });
  await page.goto("/accommodation/");
  expect(
    (await Promise.all(scripts)).some((code) => code.includes("gallery-count")),
  ).toBeFalsy();
  const raw = await (await request.get("/gallery-pinterest/")).text();
  expect(raw).toContain("Netted passage and garden walkway at the resort");
  await page.goto("/gallery-pinterest/");
  await expect(page.locator(".gallery-count")).toContainText("39 photographs");
  await page
    .getByRole("button", {
      name: "Enlarge: Netted passage and garden walkway at the resort",
      exact: true,
    })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("owner-confirmed booking times and daily rate basis are visible", async ({
  page,
}) => {
  await page.goto("/accommodation/");
  const faq = page.getByRole("region", { name: "Booking information" });
  await faq
    .getByText("What are the stay check-in and check-out times?", {
      exact: true,
    })
    .click();
  await expect(faq).toContainText(
    "Check-in is at 12 noon. Check-out is at 10 am the next day.",
  );
  await faq
    .getByText("Are the displayed stay prices per room or per person?", {
      exact: true,
    })
    .click();
  await expect(faq).toContainText("per person per day");
  await page.goto("/day-outing/");
  await expect(page.locator("main")).toContainText(
    "Day outing hours: 10 am–5 pm",
  );
  await expect(page.locator("main")).not.toContainText(
    "times, meals and refreshments are not clearly specified",
  );
});
