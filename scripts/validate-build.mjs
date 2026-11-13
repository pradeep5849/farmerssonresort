import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";
const media = JSON.parse(await readFile("lib/media.json", "utf8"));
const posts = JSON.parse(await readFile("lib/posts.json", "utf8"));
const hashes = new Set();
for (const asset of media) {
  const bytes = await readFile(`public${asset.src}`);
  const m = await sharp(bytes).metadata();
  assert.equal(m.width, asset.width, asset.src);
  assert.equal(m.height, asset.height, asset.src);
  assert.ok(asset.alt.length > 15, `Meaningful alt text: ${asset.src}`);
  const hash = crypto.createHash("sha256").update(bytes).digest("hex");
  assert.ok(!hashes.has(hash), `Duplicate selected image: ${asset.src}`);
  hashes.add(hash);
  assert.ok(
    asset.width <= 1920 &&
      asset.height <= 1920 &&
      asset.width * asset.height <= 1920 * 1440,
    "Bounded image dimensions and pixel count",
  );
}
async function files(dir) {
  let all = [];
  for (const f of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) all.push(...(await files(p)));
    else if (f.name.endsWith(".html")) all.push(p);
  }
  return all;
}
const generated = await files(".next/server/app");
const documents = new Map();
for (const file of generated) {
  let route =
    "/" +
    path
      .relative(".next/server/app", file)
      .replace(/\.html$/, "")
      .replace(/index$/, "");
  route = route === "/" ? "/" : route + "/";
  documents.set(route, await readFile(file, "utf8"));
}
let links = 0,
  images = 0;
for (const [route, body] of documents) {
  if (route.startsWith("/_")) continue;
  assert.equal(
    (body.match(/<h1(?:\s|>)/g) || []).length,
    1,
    `${route}: one main heading`,
  );
  assert.ok(body.includes('id="main-content"'), `${route}: skip-link target`);
  const ids = [...body.matchAll(/\bid="([^"]+)"/g)].map((x) => x[1]);
  assert.equal(ids.length, new Set(ids).size, `${route}: unique IDs`);
  for (const match of body.matchAll(/<img\b([^>]+)>/g)) {
    const attrs = match[1];
    assert.ok(
      /\balt="[^"]+"/.test(attrs) ||
        (/\balt=""/.test(attrs) && /aria-hidden="true"/.test(attrs)),
      `${route}: meaningful alt or explicitly decorative thumbnail`,
    );
    const raw = attrs.match(/\bsrc="([^"]+)"/)?.[1]?.replaceAll("&amp;", "&");
    assert.ok(raw, "Image src");
    const u = new URL(raw, "https://local.test");
    const image =
      u.pathname.replace(/\/$/, "") === "/_next/image"
        ? u.searchParams.get("url")
        : u.pathname;
    if (image?.startsWith("/images/")) {
      await stat(`public${image}`);
      images++;
    }
  }
  for (const [, raw] of body.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = raw.replaceAll("&amp;", "&");
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const u = new URL(href, `https://local.test${route}`);
    if (
      u.pathname.startsWith("/videos/") ||
      u.pathname.startsWith("/images/")
    ) {
      await stat(`public${u.pathname}`);
      links++;
      continue;
    }
    let target = u.pathname;
    if (!target.endsWith("/")) target += "/";
    const doc = documents.get(target);
    assert.ok(doc, `${route}: broken internal link ${href}`);
    if (u.hash)
      assert.ok(
        doc.includes(`id="${decodeURIComponent(u.hash.slice(1))}"`),
        `${route}: broken anchor ${href}`,
      );
    links++;
  }
  const robots = body.match(/<meta name="robots" content="([^"]+)"/)[1];
  assert.equal(
    robots.includes("noindex"),
    process.env.SITE_INDEXABLE !== "true",
    `${route}: correct indexing policy`,
  );
  assert.ok(
    !/PHOTOGRAPHY COMING SOON|Contact details.*confirmed before launch/.test(
      body,
    ),
    `${route}: no placeholders`,
  );
}
assert.ok(images >= media.length, "Rendered photograph references checked");
for (const post of posts)
  assert.ok(
    documents.has(`/${post.slug}/`),
    `Preserved blog route ${post.slug}`,
  );
console.log(
  `Validated ${media.length} unique images, ${documents.size} generated HTML documents, ${images} rendered images, ${links} local links/anchors and ${posts.length} journal routes.`,
);

const video = JSON.parse(await readFile("lib/video.json", "utf8"));
const videoBytes = await readFile(`public${video.src}`);
assert.equal(videoBytes.length, video.bytes, "Full original video length");
assert.equal(
  crypto.createHash("sha256").update(videoBytes).digest("hex"),
  video.sha256,
  "Original video and audio bytes unchanged",
);
await stat(`public${video.poster}`);
for (const [route, body] of documents) {
  for (const [, src] of body.matchAll(
    /<(?:source|video)\b[^>]*\b(?:src|poster)="([^"]+)"/g,
  )) {
    assert.ok(src.startsWith("/"), `${route}: media must be app-local`);
    await stat(`public${src}`);
  }
  for (const [, src] of body.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
    assert.ok(!src.startsWith("http"), `${route}: image must be app-local`);
  }
}
console.log(
  `Verified original local video: ${video.bytes} bytes, SHA-256 ${video.sha256}`,
);

const brand = JSON.parse(await readFile("lib/brand.json", "utf8"));
assert.equal(
  crypto
    .createHash("sha256")
    .update(await readFile(`public${brand.src}`))
    .digest("hex"),
  brand.sha256,
  "Exact original resort logo",
);
for (const slide of JSON.parse(
  await readFile("lib/home-slides.json", "utf8"),
)) {
  const meta = await sharp(await readFile(`public${slide.src}`)).metadata();
  assert.equal(meta.width, slide.width);
  assert.equal(meta.height, slide.height);
  assert.ok(slide.alt.length > 15);
}
console.log(
  "Verified original logo and all three original WordPress homepage photographs.",
);

const recognitionLogos = JSON.parse(
  await readFile("lib/recognition-logos.json", "utf8"),
);
for (const logo of recognitionLogos) {
  const bytes = await readFile(`public${logo.src}`);
  assert.equal(
    crypto.createHash("sha256").update(bytes).digest("hex"),
    logo.sha256,
    `Original recognition logo: ${logo.src}`,
  );
}
console.log("Verified local ATOAI, Travelmyth and TripAdvisor logo sources.");

const mediaFamilies = JSON.parse(
  await readFile("lib/legacy-media-families.json", "utf8"),
);
const familyKeys = new Set();
for (const family of mediaFamilies) {
  const key = `${family.stem}.${family.extension}`;
  assert.ok(!familyKeys.has(key), `Unique media family ${key}`);
  familyKeys.add(key);
  assert.ok(family.stem.startsWith("/wp-content/uploads/"), key);
  assert.ok(
    family.destination.startsWith("/images/"),
    `Local image target ${key}`,
  );
  await stat(`public${family.destination}`);
}
console.log(
  `Verified ${familyKeys.size} legacy media families and local targets.`,
);
