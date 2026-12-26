import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The hosting layer serves public AVIF files as text/plain. Keep the original
// optimized bytes and versioned URL, but let Next own the response headers.
const assets = new Map<string, string>(
  [480, 720, 768, 828, 960].map((width) => [
    `pool-v1-${width}`,
    join(process.cwd(), "public", "images", "hero", `pool-v1-${width}.avif`),
  ] as const),
);
// Prebuild the five immutable responses, retaining the explicit AVIF MIME type.
export function generateStaticParams() {
  return Array.from(assets.keys(), asset => ({ asset }));
}

export const dynamicParams = false;
export const dynamic = "force-static";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ asset: string }> },
) {
  const { asset } = await params;
  const file = assets.get(asset);
  if (!file) return new Response(null, { status: 404 });
  const bytes = await readFile(file);
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "image/avif",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
