import posts from "@/lib/posts.json";
import { siteUrl } from "@/lib/site";
const escape = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export const dynamic = "force-static";
export function GET() {
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Farmers Son Resort travel journal</title><link>${siteUrl}/blogs/</link><description>Travel guides to Sakleshpur, Hassan and the Western Ghats.</description>${posts.map((p) => `<item><title>${escape(p.title)}</title><link>${siteUrl}/${p.slug}/</link><guid isPermaLink="true">${siteUrl}/${p.slug}/</guid><pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate><description>${escape(p.excerpt)}</description></item>`).join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
