import { indexingEnabled, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines = indexingEnabled
    ? [
        "User-agent: *",
        "Content-Signal: search=yes, ai-input=yes, ai-train=no",
        "Allow: /",
        "",
        "Sitemap: " + siteUrl + "/sitemap.xml",
      ]
    : ["User-agent: *", "Disallow: /"];
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
