import Image from "next/image";
import Link from "next/link";
import posts from "@/lib/posts.json";
import archives from "@/lib/archives.json";
import { legacyHref } from "@/lib/legacy-links";
type Inline = { text: string; href?: string };
type Block = {
  type: string;
  nodes?: Inline[];
  compact?: boolean;
  id?: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};
export function RichArticle({ blocks }: { blocks: Block[] }) {
  const inline = (nodes: Inline[] = []) =>
    nodes.map((n, i) =>
      n.href ? (
        <a href={legacyHref(n.href)} key={i}>
          {n.text}
        </a>
      ) : (
        <span key={i}>{n.text}</span>
      ),
    );
  const elements: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.type === "li") {
      const items = [];
      const start = i;
      do {
        items.push(<li key={i}>{inline(blocks[i].nodes)}</li>);
        i++;
      } while (i < blocks.length && blocks[i].type === "li");
      i--;
      elements.push(<ul key={start}>{items}</ul>);
    } else if (b.type === "h2")
      elements.push(
        <h2 key={i} id={b.id} className={b.compact ? "compact-heading" : undefined}>
          {inline(b.nodes)}
        </h2>,
      );
    else if (b.type === "h3")
      elements.push(
        <h3 key={i} id={b.id}>
          {inline(b.nodes)}
        </h3>,
      );
    else if (b.type === "image" && b.src && b.width && b.height)
      elements.push(
        <figure className="journal-image" key={i}>
          <Image
            src={b.src}
            alt={b.alt || "Travel journal photograph"}
            width={b.width}
            height={b.height}
            sizes="(max-width: 850px) 88vw, 780px"
          />
        </figure>,
      );
    else if (b.type === "blockquote")
      elements.push(<blockquote key={i}>{inline(b.nodes)}</blockquote>);
    else elements.push(<p key={i}>{inline(b.nodes)}</p>);
  }
  return elements;
}
export function ArticleCards({ slugs }: { slugs: string[] }) {
  return (
    <div className="article-grid">
      {slugs.map((slug) => {
        const p = posts.find((p) => p.slug === slug);
        if (!p) return null;
        return (
          <article className="journal-card" key={slug}>
            {p.image && (
              <Link href={`/${slug}/`} tabIndex={-1} aria-hidden="true">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  sizes="(max-width: 600px) 85vw, 30vw"
                />
              </Link>
            )}
            <time dateTime={p.date}>
              {new Date(p.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Kolkata",
              })}
            </time>
            <h2>
              <Link href={`/${slug}/`}>{p.title}</Link>
            </h2>
            <p>{p.excerpt}</p>
            <Link className="underlined-link" href={`/${slug}/`}>
              Read the guide →
            </Link>
          </article>
        );
      })}
    </div>
  );
}
export function Pagination({
  basePath,
  page,
  pages,
}: {
  basePath: string;
  page: number;
  pages: number;
}) {
  if (pages < 2) return null;
  return (
    <nav className="pagination" aria-label="Journal pages">
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <Link
          key={n}
          href={n === 1 ? basePath : `${basePath}page/${n}/`}
          aria-current={n === page ? "page" : undefined}
          aria-label={`Page ${n}`}
        >
          {n}
        </Link>
      ))}
    </nav>
  );
}
export function ArticleTopics({ post }: { post: (typeof posts)[number] }) {
  const topics = archives.filter(
    (a) =>
      a.page === 1 &&
      (a.kind === "category" || a.kind === "tag") &&
      archives.some(
        (part) =>
          part.basePath === a.basePath && part.postSlugs.includes(post.slug),
      ),
  );
  return (
    <nav className="article-topics" aria-label="Article categories">
      {topics.map((a) => (
        <Link key={a.path} href={a.path}>
          {a.title}
        </Link>
      ))}
    </nav>
  );
}
export function RelatedArticles({ slug }: { slug: string }) {
  const current = posts.find((p) => p.slug === slug);
  if (!current) return null;
  const related = posts
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      post: p,
      score:
        p.tags.filter((t) => current.tags.includes(t)).length * 2 +
        p.categories.filter((c) => current.categories.includes(c)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  return (
    <section className="section-pad related-articles">
      <h2>Keep exploring Malnad.</h2>
      <ArticleCards slugs={related.map((r) => r.post.slug)} />
    </section>
  );
}
