import { primaryImageOfPage, searchMetadata } from "@/lib/search-metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { breadcrumbSchema } from "@/lib/structured-data";
import archives from "@/lib/archives.json";
import posts from "@/lib/posts.json";
import { PageIntro } from "@/components/sections";
import { ArticleCards, Pagination } from "@/components/journal";
import { siteUrl } from "@/lib/site";
export const dynamicParams = false;
export function generateStaticParams() {
  return archives
    .filter((a) => a.path.split("/").filter(Boolean).length > 1)
    .map((a) => ({ segments: a.path.split("/").filter(Boolean) }));
}
async function getArchive(params: Promise<{ segments: string[] }>) {
  const { segments } = await params;
  return archives.find((a) => a.path === `/${segments.join("/")}/`);
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ segments: string[] }>;
}): Promise<Metadata> {
  const a = await getArchive(params);
  if (!a) return {};
  const label = a.title === "Digital Nomad"
    ? a.kind === "tag" ? "Digital Nomad topic" : "Digital Nomad articles"
    : a.title;
  const pageLabel = a.page > 1 ? ` (page ${a.page})` : "";
  const topic = `${label}${pageLabel}`;
  const description = `${topic}: ${a.total} ${a.total === 1 ? "entry" : "entries"} in the Farmers Son Resort travel journal.`;
  const title = posts.find((post) => post.slug === a.postSlugs[0])?.title;
  const withExample = title ? `${description} Includes ${title.replace(/[.!?]$/, "")}.` : description;
  return searchMetadata(
    a.path,
    `${label}${a.page > 1 ? ` · Page ${a.page}` : ""} | Farmers Son Resort`,
    withExample.length <= 160 ? withExample : description,
    posts.find(p => p.slug === a.postSlugs[0])?.image,
  );
}
export default async function Archive({
  params,
}: {
  params: Promise<{ segments: string[] }>;
}) {
  const a = await getArchive(params);
  if (!a) notFound();
  const cover = posts.find(p => p.slug === a.postSlugs[0])?.image;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: a.title,
    ...(cover ? { primaryImageOfPage: primaryImageOfPage(cover) } : {}),
    url: siteUrl + a.path,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: a.postSlugs.map((slug, i) => ({
        "@type": "ListItem",
        position: (a.page - 1) * 10 + i + 1,
        url: `${siteUrl}/${slug}/`,
      })),
    },
  };
  return (
    <>
      <PageIntro
        label={`${a.kind.toUpperCase()} ARCHIVE${a.page > 1 ? ` · PAGE ${a.page}` : ""}`}
        title={a.title}
        description={a.description}
      />
      <section className="section-pad">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/blogs/">Journal</Link>
          <span>/</span>
          <span aria-current="page">
            {a.title}
            {a.page > 1 ? ` · ${a.page}` : ""}
          </span>
        </nav>
        <p className="archive-summary">
          {a.total} article{a.total === 1 ? "" : "s"} · page {a.page} of{" "}
          {a.pages}
        </p>
        <ArticleCards slugs={a.postSlugs} />
        <Pagination {...a} />
        <Link href="/site-map/" className="section-link">
          Browse all topics →
        </Link>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            schema,
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Journal", path: "/blogs/" },
              {
                name: a.title + (a.page > 1 ? ` · ${a.page}` : ""),
                path: a.path,
              },
            ]),
          ]).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
