import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { request as httpRequest } from "node:http";
import { setTimeout as delay } from "node:timers/promises";
const inventory = JSON.parse(
  await readFile("docs/seo-url-inventory.json", "utf8"),
);
const redirects = JSON.parse(
  await readFile("lib/legacy-redirects.json", "utf8"),
);
const queries = JSON.parse(
  await readFile("lib/legacy-query-redirects.json", "utf8"),
);
const archives = JSON.parse(await readFile("lib/archives.json", "utf8"));
const posts = JSON.parse(await readFile("lib/posts.json", "utf8"));
const mediaFamilies = JSON.parse(
  await readFile("lib/legacy-media-families.json", "utf8"),
);
const sourceSitemap = JSON.parse(await readFile("docs/wordpress-sitemap-coverage.json", "utf8"));
const gapDecisions = JSON.parse(await readFile("docs/migration-gap-decisions.json", "utf8"));
const verifiedMetadata = JSON.parse(await readFile("lib/migration-metadata.json", "utf8"));
const indexable = process.env.SITE_INDEXABLE === "true";
const origin = "http://127.0.0.1:3217";
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    "3217",
  ],
  {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  },
);
let logs = "";
server.stdout.on("data", (b) => {
  logs += b;
});
server.stderr.on("data", (b) => {
  logs += b;
});
const normalize = (s) => s.replace(/\/$/, "") || "/";
async function request(path) {
  return fetch(origin + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
}
async function target(path) {
  let url = new URL(path, origin);
  for (let i = 0; i < 6; i++) {
    assert.equal(url.origin, origin, "Redirects must stay on the app host");
    const r = await fetch(url, {
      redirect: "manual",
      method: "HEAD",
      signal: AbortSignal.timeout(20000),
    });
    if ([301, 302, 307, 308].includes(r.status)) {
      url = new URL(r.headers.get("location"), url);
      continue;
    }
    return { response: r, url };
  }
  throw new Error("Redirect loop: " + path);
}
async function batch(rows, check) {
  let cursor = 0;
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (cursor < rows.length) await check(rows[cursor++]);
    }),
  );
}
try {
  let ready = false;
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw new Error(logs);
    try {
      if ((await request("/")).status === 200) {
        ready = true;
        break;
      }
    } catch {}
    await delay(200);
  }
  assert.ok(ready, "Test server ready");
  await batch(inventory, async (row) => {
    const first = await request(row.path);
    assert.equal(
      first.status,
      row.result === "preserved" ? 200 : 308,
      `Legacy URL ${row.path}`,
    );
    const { response, url } = await target(row.path);
    assert.equal(response.status, 200, `Final target: ${row.path}`);
    assert.equal(
      normalize(url.pathname),
      normalize(new URL(row.destination, origin).pathname),
      `Correct destination: ${row.path}`,
    );
  });
  await batch(redirects, async (rule) => {
    const { response, url } = await target(rule.source);
    assert.equal(response.status, 200, `Redirect target ${rule.source}`);
    assert.equal(
      normalize(url.pathname),
      normalize(new URL(rule.destination, origin).pathname),
    );
  });
  assert.equal(new Set(sourceSitemap).size, 193);
  await batch(sourceSitemap, async (path) => {
    const { response } = await target(path);
    assert.equal(response.status, 200, `WordPress sitemap URL resolves: ${path}`);
  });
  assert.equal(Object.keys(gapDecisions.historical404s).length, 35);
  await batch(Object.entries(gapDecisions.historical404s), async ([path, entry]) => {
    const first = await request(path);
    assert.equal(first.status, Number(entry.decision), `Historical decision for ${path}`);
    if (entry.destination)
      assert.equal((await target(path)).response.status, 200, `Historical destination: ${path}`);
  });
  assert.equal(gapDecisions.seoPairs.length, 38);
  assert.equal(Object.keys(verifiedMetadata).length, 36, "Commercial, utility and journal pages");
  for (const field of ["title", "description"]) {
    assert.equal(new Set(Object.values(verifiedMetadata).map(pair => pair[field])).size, 36, field);
  }
  for (const archive of archives) {
    if (archive.path !== "/blogs/") assert.ok(!verifiedMetadata[archive.path], archive.path);
  }
  await batch(Object.entries(verifiedMetadata), async ([path, pair]) => {
    const html = await (await request(path)).text();
    const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
    assert.ok(html.includes(`<title>${escape(pair.title)}</title>`), `Approved title: ${path}`);
    assert.ok(html.includes(`name="description" content="${escape(pair.description)}"`), `Approved description: ${path}`);
    assert.ok(html.includes('property="og:image"'), `Share image: ${path}`);
  });
  for (const [path, destination] of [
    ["/aboutus", "/about-us/"],
    ["/blog/", "/blogs/"],
    ["/activities", "/activity-tariffs/"],
    ["/contactus", "/contact-us/"],
  ]) {
    const { response, url } = await target(`${path}?utm_source=migration&gclid=test&gbraid=a&wbraid=b`);
    assert.equal(response.status, 200);
    assert.equal(url.pathname, destination);
    for (const key of ["utm_source", "gclid", "gbraid", "wbraid"]) assert.ok(url.searchParams.has(key));
  }
  // Use node:http here: fetch rewrites the Host header from the request URL.
  const www = await new Promise((resolve, reject) => {
    const req = httpRequest(
      origin + "/about-us/?utm_source=canonical-test",
      { headers: { Host: "www.farmerssonresort.com" } },
      (response) => {
        response.resume();
        resolve(response);
      },
    );
    req.on("error", reject);
    req.end();
  });
  assert.equal(www.statusCode, 308, "Preserve canonical host redirect");
  const canonicalTarget = new URL(www.headers.location);
  assert.equal(canonicalTarget.origin, "https://farmerssonresort.com");
  assert.equal(normalize(canonicalTarget.pathname), "/about-us");
  assert.equal(
    canonicalTarget.searchParams.get("utm_source"),
    "canonical-test",
  );
  for (const [alias, destination] of [
    ["/aboutus/", "/about-us/"],
    ["/blog/", "/blogs/"],
  ]) {
    const query = "?utm_source=audit&gclid=test&gbraid=a&wbraid=b";
    const result = await new Promise((resolve, reject) => {
      const request = httpRequest(origin + alias + query, {
        headers: { Host: "www.farmerssonresort.com" },
      }, (response) => {
        response.resume();
        resolve(response);
      });
      request.on("error", reject);
      request.end();
    });
    assert.equal(result.statusCode, 308, `Permanent alias redirect for ${alias}`);
    assert.equal(result.headers.location, `https://farmerssonresort.com${destination}${query}`);
  }
  // Old original/scaled/thumbnail names must reach the local image, not WordPress.
  await batch(mediaFamilies, async (family) => {
    for (const suffix of ["", "-scaled", "-150x150", "-scaled-1024x768"]) {
      const old = `${family.stem}${suffix}.${family.extension}`;
      const r = await request(old);
      assert.equal(r.status, 308, `Media redirect ${old}`);
      const target = new URL(r.headers.get("location"), origin);
      assert.equal(
        target.origin,
        origin,
        `Self-hosted media destination ${old}`,
      );
      assert.equal(target.pathname, family.destination, old);
      assert.equal(
        target.search,
        "",
        `Canonical image without variant query ${old}`,
      );
    }
  });
  const unknownMedia = await request(
    "/wp-content/uploads/2025/05/unknown-image-150x150.jpg",
  );
  assert.equal(
    unknownMedia.status,
    404,
    "Unknown media must not get a guessed replacement",
  );
  const removedCar = await request(
    "/wp-content/uploads/2025/05/sakleshpur-25.webp",
  );
  assert.equal(removedCar.status, 404, "Removed car photo remains removed");
  // Permanent redirects keep ad attribution query parameters.
  const utm = await request(
    "/prices-and-offers/?utm_source=seo-test&gclid=example",
  );
  const location = new URL(utm.headers.get("location"), origin);
  assert.equal(location.searchParams.get("utm_source"), "seo-test");
  assert.equal(location.searchParams.get("gclid"), "example");
  for (const q of queries.filter((q) => q.destination !== "/")) {
    const r = await request(`/?${q.key}=${q.id}`);
    assert.equal(r.status, 308, `Old WordPress ID ${q.id}`);
    assert.equal(
      normalize(new URL(r.headers.get("location"), origin).pathname),
      normalize(new URL(q.destination, origin).pathname),
    );
  }
  for (const a of archives) {
    const r = await request(a.path);
    const body = await r.text();
    assert.equal(r.status, 200, a.path);
    assert.ok(
      body.includes(`href="https://farmerssonresort.com${a.path}"`),
      `Self canonical ${a.path}`,
    );
  }
  const missing = await request("/this-page-does-not-exist/");
  assert.equal(missing.status, 404, "Unknown URLs must remain 404");
  const home = await request("/");
  assert.equal(
    home.headers.get("x-robots-tag"),
    indexable ? null : "noindex, nofollow",
  );
  const homeMarkup = await home.text();
  const lodging = [...homeMarkup.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((match) => JSON.parse(match[1]))
    .filter((entity) => entity["@type"] === "LodgingBusiness");
  assert.equal(lodging.length, 1);
  assert.equal(lodging[0].checkinTime, "12:00:00+05:30");
  assert.equal(lodging[0].checkoutTime, "10:00:00+05:30");
  assert.equal(new Set(lodging[0].contactPoint.map((entry) => entry.telephone)).size, 2);
  assert.match(homeMarkup, /rel="canonical" href="https:\/\/farmerssonresort\.com\/"/);
  assert.ok(homeMarkup.includes(`name="robots" content="${indexable ? "index, follow" : "noindex, nofollow"}"`));
  assert.ok(homeMarkup.includes('"@id":"https://farmerssonresort.com/#resort"'));
  assert.ok(homeMarkup.includes('"url":"https://farmerssonresort.com"'));
  const md = await fetch(origin + "/", {headers: {Accept: "text/markdown"}});
  assert.match(md.headers.get("content-type") || "", /text\/markdown/);
  const guide = await md.text();
  assert.ok(guide.includes("Farmers Son Resort") && guide.includes("Kittaganamane, Sakleshpur, Karnataka 573134"));
  assert.equal(await (await request("/guide.md")).text(), guide);
  assert.match((await request("/")).headers.get("content-type") || "", /text\/html/);
  const card = await (await request("/.well-known/mcp/server-card.json")).json();
  const endpoint = new URL(card.transport.endpoint);
  assert.equal(endpoint.origin, "https://farmerssonresort.com");
  const rpc = async (method, params = {}) => {
    const res = await fetch(origin + endpoint.pathname, {
      method: "POST", headers: {"Content-Type": "application/json", Accept: "application/json, text/event-stream"},
      body: JSON.stringify({jsonrpc: "2.0", id: 1, method, params}),
    });
    assert.equal(res.status, 200);
    return res.json();
  };
  assert.deepEqual((await rpc("initialize", {protocolVersion: card.protocolVersion, capabilities: {}, clientInfo: {name: "ci", version: "1"}})).result.serverInfo, card.serverInfo);
  const { tools } = (await rpc("tools/list")).result;
  assert.equal(tools.length, 3);
  for (const tool of tools) {
    const answer = await rpc("tools/call", {name: tool.name, arguments: {}});
    assert.ok(guide.includes(answer.result.content[0].text));
  }
  assert.equal((await rpc("tools/call", {name: "unknown"})).error.code, -32602);
  const robots = await (await request("/robots.txt")).text();
  assert.equal(robots.includes("Content-Signal: search=yes, ai-input=yes, ai-train=no"), indexable);
  const publisher = [...homeMarkup.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((match) => JSON.parse(match[1]))
    .find((entity) => entity["@type"] === "Organization");
  assert.equal(publisher["@id"], lodging[0]["@id"]);
  assert.deepEqual(publisher.address, lodging[0].address);
  assert.ok(publisher.makesOffer.length > 0);
  assert.ok(robots.includes(indexable ? "Allow: /" : "Disallow: /"));
  assert.equal(robots.includes("Sitemap: https://farmerssonresort.com/sitemap.xml"), indexable);
  const sitemap = await (await request("/sitemap.xml")).text();
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((entry) => entry[1]);
  assert.equal(new Set(locations).size, locations.length, "Unique sitemap URLs");
  for (const location of locations) {
    assert.equal(new URL(location).origin, "https://farmerssonresort.com");
  }
  const count = (sitemap.match(/<loc>/g) || []).length;
  assert.equal(
    count,
    indexable ? 107 : 0,
    "Only canonical pages in sitemap; none in previews",
  );
  assert.equal((sitemap.match(/<image:loc>/g) || []).length, indexable ? 32 : 0);
  const covers = new Set();
  await batch([...Object.keys(verifiedMetadata), ...archives.map(a => a.path).filter(path => path !== "/blogs/")], async path => {
    const source = await (await request(path)).text();
    assert.equal(source.includes("max-image-preview:large"), indexable, path);
    const headings = [...source.matchAll(/<h([1-6])\b/g)].map(m => Number(m[1]));
    assert.equal(headings.filter(level => level === 1).length, 1, path);
    assert.ok(headings.every((level, i) => level <= (headings[i - 1] ?? 0) + 1), path);
    const description = source.match(/name="description" content="([^"]*)"/)?.[1] ?? "";
    const length = description.replace(/&(?:amp|quot|lt|gt|#x27);/g, "_").length;
    assert.ok(length >= 70 && length <= 160, "Description length: " + path);
    if (["/privacy/", "/site-map/"].includes(path)) return;
    const cover = source.match(/property="og:image" content="([^"]+)"/)?.[1];
    assert.ok(cover, path);
    const asset = new URL(cover).pathname;
    if (path === "/") {
      assert.equal(asset, "/images/social/home-pinewood-cottages-v3-1200x630.jpg");
      assert.ok(source.includes('property="og:image:type" content="image/jpeg"'));
      assert.ok(source.includes(`property="og:image:secure_url" content="${cover}"`));
      assert.ok(source.includes('property="og:image:width" content="1200"'));
      assert.ok(source.includes('property="og:image:height" content="630"'));
      assert.ok(source.includes(`name="twitter:image" content="${cover}"`));
      assert.ok(source.includes('name="twitter:card" content="summary_large_image"'));
      const visible = source.match(/<(?:img|video)\b[^>]*>/g) || [];
      assert.ok(visible.some(tag => tag.includes("pinewood-cottages-exterior.webp")), path);
      const schemas = source.match(/<script type="application\/ld\+json">.*?<\/script>/gs) || [];
      assert.ok(schemas.some(tag => tag.includes("/images/pool-slide-and-gardens.webp")), path);
      assert.ok(schemas.some(tag => tag.includes("/images/pinewood-cottages-exterior.webp")), path);
    } else {
      const visible = source.match(/<(?:img|video)\b[^>]*>/g) || [];
      assert.ok(visible.some(tag => tag.includes(asset) || tag.includes(encodeURIComponent(asset))), path);
      assert.ok(source.match(/<script type="application\/ld\+json">.*?<\/script>/gs)?.some(tag => tag.includes(cover)), path);
    }
    covers.add(asset);
  });
  await batch([...covers], async asset => {
    const result = await request(asset);
    assert.equal(result.status, 200, asset);
    assert.match(result.headers.get("content-type"), /^image\//);
    await result.arrayBuffer();
  });
  const video = await fetch(origin + "/videos/resort-welcome.mp4", {
    headers: { Range: "bytes=0-1023" },
  });
  assert.equal(video.status, 206, "Video supports seeking/range requests");
  assert.equal(video.headers.get("content-type"), "video/mp4");
  assert.equal((await video.arrayBuffer()).byteLength, 1024);
  const videoPage = await (await request("/video/")).text();
  const videoMarkup = videoPage.match(/<video\b[^>]*>/)?.[0] ?? "";
  assert.ok(videoMarkup.includes("controls"), "Video retains playback controls");
  assert.doesNotMatch(videoMarkup, /\bautoplay\b/i);
  const films = [...videoPage.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap(([, json]) => JSON.parse(json))
    .filter(item => item["@type"] === "VideoObject");
  assert.equal(films.length, 1);
  const film = films[0];
  const filmOrigin = indexable ? "https://farmerssonresort.com" : "https://farmerssonresort.in";
  assert.equal(film.uploadDate, "2025-04-01");
  assert.equal(film.contentUrl, filmOrigin + "/videos/resort-welcome.mp4");
  assert.equal(film.thumbnailUrl, filmOrigin + "/videos/resort-welcome-poster.webp");
  assert.ok(film.name && film.description && film.duration);
  assert.ok(videoPage.includes('"@type":"LodgingBusiness"'));
  assert.ok(videoMarkup.includes('poster="/videos/resort-welcome-poster.webp"'));
  assert.ok(videoPage.includes('<source src="/videos/resort-welcome.mp4" type="video/mp4"'));
  assert.ok(homeMarkup.includes('"@type":"WebSite"'));
  const curated = archives.filter(a => a.curated);
  assert.equal(curated.length, 8);
  for (const a of curated) {
    const body = await (await request(a.path)).text();
    assert.ok(body.includes("<h1>" + a.title + "</h1>"), a.path);
    assert.ok(body.includes('name="description" content="' + a.description + '"'), a.path);
    assert.equal(new Set(a.postSlugs).size, a.total);
    for (const slug of a.postSlugs) assert.ok(body.includes('href="/' + slug + '/"'), slug);
  }
  const rss = await (await request("/feed/")).text();
  assert.equal(
    (rss.match(/<item>/g) || []).length,
    posts.length,
    "All original posts in RSS",
  );
  console.log(
    `SEO HTTP checks passed: ${inventory.length} legacy page/archive URLs, ${redirects.length} exact redirects + ${mediaFamilies.length} media families, ${queries.filter((q) => q.destination !== "/").length} WordPress query permalinks, ${archives.length} archive pages; ${indexable ? "production indexing" : "preview noindex"}, RSS, UTM retention and genuine 404 verified.`,
  );
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  server.kill("SIGTERM");
}
