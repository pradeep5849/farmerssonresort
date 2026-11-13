import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    "3219",
  ],
  { stdio: "ignore" },
);
let chrome;
try {
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch("http://127.0.0.1:3219")).ok) break;
    } catch {}
    await delay(200);
  }
  chrome = await chromeLauncher.launch({
    chromePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
    chromeFlags: ["--headless", "--no-sandbox", "--disable-dev-shm-usage"],
  });
  await mkdir("test-results/lighthouse", { recursive: true });
  const summaries = [];
  for (const path of ["/", "/accommodation/", "/day-outing/"]) {
    const result = await lighthouse("http://127.0.0.1:3219" + path, {
      port: chrome.port,
      output: ["html", "json"],
      logLevel: "error",
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    });
    const name = path === "/" ? "home" : path.replaceAll("/", "");
    await writeFile(`test-results/lighthouse/${name}.html`, result.report[0]);
    await writeFile(`test-results/lighthouse/${name}.json`, result.report[1]);
    const lhr = result.lhr;
    const summary = {
      path,
      scores: Object.fromEntries(
        Object.entries(lhr.categories).map(([k, v]) => [
          k,
          Math.round(v.score * 100),
        ]),
      ),
      metrics: Object.fromEntries(
        [
          "first-contentful-paint",
          "largest-contentful-paint",
          "total-blocking-time",
          "cumulative-layout-shift",
          "speed-index",
        ].map((k) => [
          k,
          {
            value: lhr.audits[k].numericValue,
            display: lhr.audits[k].displayValue,
          },
        ]),
      ),
      warnings: lhr.runWarnings,
    };
    summaries.push(summary);
    console.log(JSON.stringify(summary));
  }
  await writeFile(
    "test-results/lighthouse/summary.json",
    JSON.stringify(summaries, null, 2),
  );
} finally {
  if (chrome) await chrome.kill();
  server.kill("SIGTERM");
}
