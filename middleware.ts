import { NextResponse, type NextRequest } from "next/server";
import { markdown } from "@/lib/resort-guide";
import { siteUrl } from "@/lib/site";

export function middleware(request: NextRequest) {
  const { pathname, hostname, search } = request.nextUrl;
  if (hostname === "www.farmerssonresort.com" || !["GET", "HEAD"].includes(request.method))
    return NextResponse.next();
  const link = '<' + siteUrl + '/guide.md>; rel="alternate"; type="text/markdown", <' + siteUrl + '/llms.txt>; rel="describedby"; type="text/plain"';
  const preferred = request.headers.get("accept")?.split(",")[0].trim().toLowerCase();
  if (pathname === "/guide.md" || (pathname === "/" && !search && !request.headers.has("rsc") &&
    preferred?.split(";")[0].trim() === "text/markdown" && !/;\s*q=0(?:\.0*)?\s*(?:;|$)/.test(preferred))) {
    return new NextResponse(request.method === "HEAD" ? null : markdown, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "private, no-store",
        Vary: "Accept",
        Link: '<' + siteUrl + '/>; rel="canonical", ' + link,
        ...(pathname === "/guide.md" ? {"X-Robots-Tag": "noindex"} : {}),
      },
    });
  }
  const response = NextResponse.next();
  response.headers.set("Link", link);
  response.headers.append("Vary", "Accept");
  return response;
}
export const config = { matcher: ["/", "/guide.md"] };
