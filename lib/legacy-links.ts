import redirects from "./legacy-redirects.json";
import queryRedirects from "./legacy-query-redirects.json";
const knownHosts = new Set([
  "farmerssonresort.com",
  "www.farmerssonresort.com",
]);
export function legacyHref(href: string): string {
  const url = new URL(href, "https://farmerssonresort.com");
  if (!knownHosts.has(url.hostname)) return href;
  const query = queryRedirects.find(
    (r) => url.pathname === "/" && url.searchParams.get(r.key) === String(r.id),
  );
  if (query) return query.destination;
  const normalized = url.pathname.replace(/\/$/, "");
  const rule = redirects.find((r) => r.source === normalized);
  return rule
    ? rule.destination + (rule.destination.includes("#") ? "" : url.hash)
    : url.pathname + url.search + url.hash;
}
