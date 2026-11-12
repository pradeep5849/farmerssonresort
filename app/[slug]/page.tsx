import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PageIntro,
  Story,
  StaySection,
  Experiences,
  Location,
  Contact,
  Photo,
  Reviews,
} from "@/components/sections";
import Gallery from "@/components/gallery";
import posts from "@/lib/posts.json";
import { siteUrl } from "@/lib/site";
const pages: Record<
  string,
  { title: string; description: string; label: string } | undefined
> = {
  "about-us": {
    title: "A place to come together.",
    description:
      "Get to know Farmers Son Resort: a rustic, budget-friendly adventure stay amid the coffee country of Sakleshpur.",
    label: "OUR STORY",
  },
  accommodation: {
    title: "Stay a little closer to nature.",
    description:
      "Explore pinewood cottages, bamboo cabins, dormitory stays, army tents, alpine camping and a distinctive car stay in Sakleshpur.",
    label: "SIX WAYS TO STAY",
  },
  "activity-tariffs": {
    title: "Days made for a little adventure.",
    description:
      "Discover swimming, games, outdoor activities and published stay and day-visit tariffs at Farmers Son Resort.",
    label: "ACTIVITIES & TARIFFS",
  },
  "gallery-pinterest": {
    title: "Real places. Good memories.",
    description:
      "Explore original photographs of our accommodation, swimming pool, dining hall, gardens and activities.",
    label: "THE RESORT GALLERY",
  },
  "contact-us": {
    title: "Let’s plan your getaway.",
    description:
      "Contact Farmers Son Resort directly for availability, current prices, group bookings and directions to our Sakleshpur property.",
    label: "CONTACT & LOCATION",
  },
  blogs: {
    title: "A little further into Malnad.",
    description:
      "Explore the resort’s travel journal, with local guides to Sakleshpur, Hassan, heritage temples and Western Ghats viewpoints.",
    label: "THE TRAVEL JOURNAL",
  },
  privacy: {
    title: "Your visit. Your choices.",
    description:
      "How this website handles booking enquiries and optional analytics.",
    label: "PRIVACY",
  },
};
export const dynamicParams = false;
export function generateStaticParams() {
  return [...Object.keys(pages), ...posts.map((p) => p.slug)].map((slug) => ({
    slug,
  }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = pages[slug] || posts.find((p) => p.slug === slug);
  if (!p) return {};
  const description = "description" in p ? p.description : p.excerpt;
  return {
    title: p.title,
    description,
    alternates: { canonical: `/${slug}/` },
    openGraph: { title: p.title, description, url: `/${slug}/` },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) {
    const p = posts.find((p) => p.slug === slug);
    if (!p) notFound();
    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      datePublished: p.date,
      mainEntityOfPage: `${siteUrl}/${p.slug}/`,
      publisher: { "@type": "Organization", name: "Farmers Son Resort" },
    };
    return (
      <>
        <PageIntro
          title={p.title}
          description="From the Farmers Son Resort travel journal. Plan a little exploration around your stay."
          label="EXPLORE SAKLESHPUR"
        />
        <article className="section-pad article-body">
          <p className="article-meta">
            Originally published{" "}
            {new Date(p.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "Asia/Kolkata",
            })}{" "}
            · Farmers Son Resort journal
          </p>
          {p.blocks.map((b, i) =>
            b.type === "h2" ? (
              <h2 key={i}>{b.text}</h2>
            ) : (
              <p key={i}>{b.text}</p>
            ),
          )}
          <p className="fine-print">
            Travel access, opening times and local conditions can change.
            Confirm current arrangements before setting out.
          </p>
          <Link href="/blogs/" className="underlined-link">
            ← Back to the journal
          </Link>
        </article>
        <Contact />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </>
    );
  }
  return (
    <>
      <PageIntro {...page} />
      {slug === "about-us" && (
        <>
          <Story />
          <section className="section-pad">
            <div className="editorial-pair">
              <Photo name="bamboo-cabins-exterior" priority />
              <div>
                <span className="eyebrow">
                  SIMPLE COMFORTS, SHARED EXPERIENCES
                </span>
                <h2>
                  Rooted in
                  <br />
                  <em>the outdoors.</em>
                </h2>
                <p>
                  Farmers Son Resort & Adventurous Sports welcomes families,
                  friends, bikers and groups to Kittaganamane, near Sakleshpur
                  and Hassan. Coffee plantations and greenery set the scene for
                  an easy break.
                </p>
                <p>
                  This is a no-frills adventure stay, with rustic rooms,
                  camping, outdoor games, swimming and local cuisine. Pick the
                  accommodation that suits your group and spend the rest of the
                  day your own way.
                </p>
                <Link href="/accommodation/" className="underlined-link">
                  Find your stay →
                </Link>
              </div>
            </div>
            <div className="media-video">
              <h3>A glimpse of the resort</h3>
              <video
                controls
                preload="none"
                poster="/images/pinewood-cottages-exterior.webp"
                aria-label="Resort video from the original Farmers Son Resort website"
              >
                <source
                  src="https://farmerssonresort.com/wp-content/uploads/2025/04/video.mp4"
                  type="video/mp4"
                />
                Your browser does not support video playback.
              </video>
              <p>
                Original resort website video. Playback starts only when you
                choose. The photographs and written descriptions throughout this
                site provide an alternative overview of the property.
              </p>
            </div>
          </section>
          <Reviews />
          <Contact />
        </>
      )}
      {slug === "accommodation" && (
        <>
          <StaySection full />
          <Contact />
        </>
      )}
      {slug === "activity-tariffs" && (
        <>
          <Experiences full />
          <Contact />
        </>
      )}
      {slug === "gallery-pinterest" && (
        <>
          <section className="section-pad">
            <Gallery />
          </section>
          <Contact />
        </>
      )}
      {slug === "contact-us" && (
        <>
          <Contact />
          <Location />
        </>
      )}
      {slug === "blogs" && (
        <section className="section-pad">
          <div className="article-grid">
            {posts.map((p) => (
              <article className="journal-card" key={p.slug}>
                <time dateTime={p.date}>
                  {new Date(p.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "Asia/Kolkata",
                  })}
                </time>
                <h2>
                  <Link href={`/${p.slug}/`}>{p.title}</Link>
                </h2>
                <p>{p.excerpt}</p>
                <Link className="underlined-link" href={`/${p.slug}/`}>
                  Read the guide →
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
      {slug === "privacy" && (
        <section className="section-pad article-body">
          <h2>Booking enquiries</h2>
          <p>
            The enquiry planner opens WhatsApp with the arrival date, guest
            count and stay preference you choose. It does not submit or store an
            enquiry on this website. WhatsApp, your phone provider and email
            service handle messages under their own policies. The resort handles
            any information you send directly to arrange your visit.
          </p>
          <h2>Optional analytics</h2>
          <p>
            When configured, Google Analytics and Ads measurement load only
            after you allow analytics. With consent, the site records visits and
            clicks on booking contact links, including the contact method and
            placement. An enquiry click is not a confirmed booking. Your enquiry
            text and form selections are not included in those events.
          </p>
          <p>
            Your analytics choice is stored in this browser. Use the analytics
            preference button to reset it. Google processes analytics under its
            own privacy policies. Contact manager@farmerssonresort.com for
            questions about your enquiry.
          </p>
        </section>
      )}
    </>
  );
}
