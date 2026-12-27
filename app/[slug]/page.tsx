import EmailEnquiryForms from "@/components/email-enquiry-forms";
import { primaryPhoto, primaryImageOfPage, publicAssetOrigin, searchMetadata } from "@/lib/search-metadata";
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
import { Facilities, Recognition } from "@/components/facilities";
import BookingFaqs from "@/components/booking-faqs";
import Gallery from "@/components/gallery-loader";
import ResortVideo from "@/components/resort-video";
import {
  DayOuting,
  GroupPackages,
  AccommodationComparison,
} from "@/components/phase1-sections";
import {
  RichArticle,
  ArticleCards,
  Pagination,
  ArticleTopics,
  RelatedArticles,
} from "@/components/journal";
import { accommodationOffersSchema, breadcrumbSchema } from "@/lib/structured-data";
import archives from "@/lib/archives.json";
import faqs from "@/lib/faqs.json";
import posts from "@/lib/posts.json";
import video from "@/lib/video.json";
import { siteUrl } from "@/lib/site";
const pages: Record<
  string,
  | { title: string; searchTitle?: string; description: string; label: string }
  | undefined
> = {
  "facilities-experiences": {
    searchTitle: "Resort with Swimming Pool in Sakleshpur",
    title: "Swimming pool and resort facilities.",
    description:
      "Plan a swim at Farmers Son Resort in Sakleshpur. Explore the pool, water slide and changing rooms, then check access for a day outing or overnight stay.",
    label: "FACILITIES & EXPERIENCES",
  },
  "day-outing": {
    searchTitle: "Day Outing in Sakleshpur",
    title: "Make a day of the outdoors.",
    description:
      "Plan a day outing at Farmers Son Resort near Sakleshpur. Day outings run 10 am–5 pm. Day outing tariff ₹1,000 per guest, GST extra; confirm meals and inclusions.",
    label: "DAY OUTINGS",
  },
  "group-packages": {
    searchTitle: "Group & Corporate Outings in Sakleshpur",
    title: "Good days are better together.",
    description:
      "Enquire about corporate outings, family gatherings, friends’ groups, school or college trips and custom adventures at Farmers Son Resort.",
    label: "GROUP ENQUIRIES",
  },
  "about-us": {
    searchTitle: "About Our Sakleshpur Resort",
    title: "A place to come together.",
    description:
      "Get to know Farmers Son Resort: a rustic, budget-friendly adventure stay amid the coffee country of Sakleshpur.",
    label: "OUR STORY",
  },
  accommodation: {
    searchTitle: "Cottages & Camping in Sakleshpur",
    title: "Cottages and camping in Sakleshpur.",
    description:
      "Explore pinewood cottages, bamboo cabins, dormitory stays, army tents, alpine camping and the double-occupancy Pepper Trail Room in Sakleshpur.",
    label: "CHOOSE YOUR STAY",
  },
  "activity-tariffs": {
    searchTitle: "Activities & Resort Tariffs in Sakleshpur",
    title: "Activities and resort tariffs.",
    description:
      "Discover swimming, games, outdoor activities and stay and day-visit prices at Farmers Son Resort.",
    label: "ACTIVITIES & TARIFFS",
  },
  "gallery-pinterest": {
    searchTitle: "Sakleshpur Resort Photos & Gallery",
    title: "Real places. Good memories.",
    description:
      "Explore photographs of our accommodation, swimming pool, dining hall, gardens and activities.",
    label: "THE RESORT GALLERY",
  },
  "contact-us": {
    searchTitle: "Contact & Directions in Sakleshpur",
    title: "Contact and directions.",
    description:
      "Contact Farmers Son Resort directly for availability, current prices, group bookings and directions to our Sakleshpur property.",
    label: "CONTACT & LOCATION",
  },
  blogs: {
    searchTitle: "Sakleshpur Travel Guides & Resort Journal",
    title: "A little further into Malnad.",
    description:
      "Explore the resort’s travel journal, with local guides to Sakleshpur, Hassan, heritage temples and Western Ghats viewpoints.",
    label: "THE TRAVEL JOURNAL",
  },
  "faq-page": {
    searchTitle: "Booking & Sakleshpur Travel FAQs",
    title: "A few things before you go.",
    description:
      "Answers to booking questions at Farmers Son Resort, plus practical Sakleshpur travel FAQs, room arrangements and direct enquiry guidance.",
    label: "SAKLESHPUR FAQs",
  },
  "site-map": {
    searchTitle: "Website Pages & Travel Topics",
    title: "Find your way around.",
    description:
      "Browse stays, activities, travel guides, categories and topics from the Farmers Son Resort website.",
    label: "WEBSITE DIRECTORY",
  },
  video: {
    searchTitle: "Sakleshpur Resort Video",
    title: "A glimpse of life here.",
    description:
      "Watch our Farmers Son Resort video and explore real photographs of the property.",
    label: "THE RESORT FILM",
  },
  privacy: {
    searchTitle: "Privacy & Enquiry Information",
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
const journalCover = posts.find(post =>
  post.slug === archives.find(a => a.path === "/blogs/")?.postSlugs[0]
)?.image;

const videoCover = { src: video.poster, alt: "A frame from the Farmers Son Resort welcome video", width: 540, height: 960 };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = pages[slug] || posts.find((p) => p.slug === slug);
  if (!p) return {};
  const fallbackTitle = "seoTitle" in p
    ? p.seoTitle
    : `${p.searchTitle || p.title} | Farmers Son Resort`;
  const image = slug === "video"
    ? videoCover
    : "image" in p ? p.image : slug === "blogs" ? journalCover : undefined;
  return searchMetadata(
    `/${slug}/`,
    fallbackTitle,
    p.description,
    image,
  );
}
const stayLinks: Record<string, string> = {
  "resort-in-sakleshpur-travel-guide": "Explore a stay in Sakleshpur",
  "top-tourist-places-near-sakleshpur-weekend-getaway": "Explore Farmers Son Resort",
  "yagachi-dam": "Find a place to stay near Sakleshpur",
  "gorur-dam": "Plan a Sakleshpur stay",
  "shravanabelagola-temple-detour-bangalore-sakleshpur": "Explore Farmers Son Resort in Sakleshpur"
};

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
      datePublished: p.publishedAt,
      dateModified: p.modifiedAt,
      ...(p.image ? { image: publicAssetOrigin + p.image.src } : {}),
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
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/blogs/">Journal</Link>
            <span>/</span>
            <span aria-current="page">{p.title}</span>
          </nav>
          <ArticleTopics post={p} />
          {p.image &&
            !p.content.some(
              (b) => b.type === "image" && "src" in b && b.src === p.image?.src,
            ) && <RichArticle blocks={[{ type: "image", ...p.image }]} />}
          <RichArticle blocks={p.content} />
          <p className="fine-print">
            Travel access, opening times and local conditions can change.
            Confirm current arrangements before setting out.
          </p>
          <aside
            className="journal-booking"
            aria-label="Plan your resort visit"
          >
            <span className="eyebrow">EXPLORE, THEN UNWIND</span>
            <h2>A place to stay while you explore Sakleshpur.</h2>
            <p>
              {stayLinks[slug] ? (
                <>Planning a trip? <Link className="underlined-link" href="/">{stayLinks[slug]}</Link>.</>
              ) : "Make Farmers Son Resort your base for a local getaway."} Compare our
              stays or plan a day outing with your family, friends or group.
            </p>
            {slug === "belur-sri-chennakeshava-temple" && <p>Also near Belur: <Link className="underlined-link" href="/yagachi-dam/">Yagachi River and Dam</Link>.</p>}
            {slug === "shettihalli-rosary-church" && <p>Explore another stop near Hassan: <Link className="underlined-link" href="/gorur-dam/">Gorur Dam and the Hemavathi Reservoir</Link>.</p>}
            <div className="action-row">
              <Link href="/accommodation/" className="btn btn-gold">
                Explore stays →
              </Link>
              <Link href="/day-outing/" className="underlined-link">
                Plan a day outing →
              </Link>
            </div>
          </aside>
          <Link href="/blogs/" className="underlined-link">
            ← Back to the journal
          </Link>
        </article>
        <RelatedArticles slug={p.slug} />
        <Contact />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              schema,
              breadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Journal", path: "/blogs/" },
                { name: p.title, path: `/${p.slug}/` },
              ]),
            ]).replace(/</g, "\\u003c"),
          }}
        />
      </>
    );
  }
  const cover = slug === "video" ? videoCover : slug === "blogs" ? journalCover : primaryPhoto(`/${slug}/`);
  return (
    <>
      {cover && <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": slug === "blogs" ? "CollectionPage" : "WebPage",
          url: siteUrl + "/" + slug + "/",
          primaryImageOfPage: primaryImageOfPage(cover),
        }).replace(/</g, "\\u003c"),
      }} />}
      <PageIntro {...page} />
      {slug === "facilities-experiences" && <Facilities />}
      {slug === "day-outing" && <DayOuting />}
      {slug === "group-packages" && <GroupPackages />}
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
                  <Link href="/" className="underlined-link">Farmers Son Resort</Link> & Adventurous Sports welcomes families,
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
              <ResortVideo />
              <p>
                Watch our welcome video, or explore our photographs and
                descriptions for a closer look at the rooms, gardens and pools.
                Playback starts only when you choose.
              </p>
            </div>
          </section>
          <Recognition />
          <Reviews />
          <Contact />
        </>
      )}
      {slug === "accommodation" && (
        <>
          <StaySection full />
          <AccommodationComparison />
          <section className="section-pad">
            <div className="guide-photo">
              <Photo name="pinewood-cottages-exterior" sizes="(max-width: 700px) 90vw, 660px" />
            </div>
            <p>When comparing homestays in Sakleshpur, check sleeping arrangements first.
              At <Link href="/" className="underlined-link">Farmers Son Resort</Link>, alpine tents sleep two and army tents offer shared accommodation.</p>
            <h2>Which tent should you choose?</h2>
            <p>
              Camping as a pair? The <Link className="underlined-link" href="#alpine-tents">alpine tent</Link> sleeps
              two, with a separate restroom in the camping compound. For a group
              that wants individual cot beds, compare the three and seven sharing
              options in the <Link className="underlined-link" href="#army-tents">army tents</Link>.
              Their restrooms are outside the tents.
            </p>
            <p>
              If an attached bathroom matters to your family, look at the{" "}
              <Link className="underlined-link" href="#pinewood-cottages">Pinewood Cottage</Link> instead.
              Check the <Link className="underlined-link" href="/activity-tariffs/">activity tariffs</Link> before
              choosing your dates.
            </p>
          </section>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(accommodationOffersSchema()).replace(/</g, "\\u003c"),
            }}
          />
          <BookingFaqs />
          <Contact />
        </>
      )}
      {slug === "activity-tariffs" && (
        <>
          <Experiences full />
          <section className="section-pad">
            <h2>How much should you budget for your group?</h2>
            <p>
              Comparing resorts and homestays? Check whether prices are per guest or per stay.
              For a <Link className="underlined-link" href="/day-outing/">day outing</Link>, ask for
              the total for your visit, including meals and tax. Staying overnight?
              At <Link className="underlined-link" href="/">Farmers Son Resort</Link>, <Link className="underlined-link" href="/accommodation/">starting stay rates</Link> are
              per person per day. A tent for two does not mean one rate covers both guests.
            </p>
            <p>
              Share your dates, number of adults and children’s ages. Ask which
              activities are included, whether you need to reserve a time for
              archery and when you can use the{" "}
              <Link className="underlined-link" href="/facilities-experiences/#swimming">swimming pool</Link>.
            </p>
          </section>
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
          <Contact showHomeLink />
          {process.env.NEXT_PUBLIC_ENQUIRY_TURNSTILE_SITE_KEY && (
            <EmailEnquiryForms siteKey={process.env.NEXT_PUBLIC_ENQUIRY_TURNSTILE_SITE_KEY} />
          )}
          <Location />
        </>
      )}
      {slug === "blogs" && (
        <section className="section-pad">
          <ArticleCards
            slugs={archives.find((a) => a.path === "/blogs/")!.postSlugs}
          />
          <Pagination
            basePath="/blogs/"
            page={1}
            pages={Math.ceil(posts.length / 10)}
          />
          <Link className="section-link" href="/site-map/">
            Browse all categories & topics →
          </Link>
        </section>
      )}
      {slug === "faq-page" && (
        <>
          <BookingFaqs />
          <section className="section-pad">
            <h2>Travelling to Sakleshpur</h2>
            <div className="guide-photo">
              <Photo name="garden-heart-installation" sizes="(max-width: 700px) 90vw, 660px" />
            </div>
            <div className="faq-list">
              {faqs.map((f) => (
                <details key={f.question}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}
                    {f.question.startsWith("Are Sakleshpur and") && <Link href="/contact-us/"> Get directions.</Link>}
                    {f.question.startsWith("What should I check before choosing") && <> Compare <Link href="/accommodation/">stays</Link> and <Link href="/activity-tariffs/">tariffs</Link>.</>}
                  </p>
                </details>
              ))}
            </div>
            <Link href="/contact-us/" className="section-link">
              Ask the resort team →
            </Link>
          </section>
        </>
      )}
      {slug === "site-map" && (
        <section className="section-pad">
          <div className="directory-group">
            <h2>Plan your stay</h2>
            <ul className="directory-links">
              {Object.entries(pages)
                .filter(([key]) => key !== "site-map")
                .map(([key, p]) => (
                  <li key={key}>
                    <Link href={`/${key}/`}>
                      {key === "day-outing"
                        ? "Day outings"
                        : key === "group-packages"
                          ? "Group enquiries"
                          : p!.label === "PRIVACY"
                            ? "Privacy"
                            : key === "blogs"
                              ? "Travel journal"
                              : key === "faq-page"
                                ? "Sakleshpur FAQs"
                                : key === "video"
                                  ? "Resort video"
                                  : key === "about-us"
                                    ? "Our story"
                                    : key === "accommodation"
                                      ? "Accommodation"
                                      : key === "facilities-experiences"
                                        ? "Facilities & experiences"
                                        : key === "activity-tariffs"
                                          ? "Activities & tariffs"
                                          : key === "contact-us"
                                            ? "Contact & location"
                                            : "Resort gallery"}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div className="directory-group">
            <h2>Travel guides</h2>
            <ul className="directory-links">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}/`}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          {["category", "tag", "date", "author"].map((kind) => (
            <div key={kind} className="directory-group">
              <h2>
                {kind === "category"
                  ? "Categories"
                  : kind === "tag"
                    ? "Topics"
                    : kind === "date"
                      ? "By month"
                      : "By author"}
              </h2>
              <ul className="directory-links">
                {archives
                  .filter((a) => a.kind === kind && a.page === 1)
                  .map((a) => (
                    <li key={a.path}>
                      <Link href={a.path}>
                        {a.title} ({a.total})
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </section>
      )}
      {slug === "video" && (
        <section className="section-pad">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "VideoObject",
                "@id": `${siteUrl}/video/#film`,
                name: "Farmers Son Resort welcome video",
                description: "A short walk around the gardens, play areas and swimming pools at Farmers Son Resort.",
                uploadDate: "2025-04-01",
                thumbnailUrl: publicAssetOrigin + video.poster,
                contentUrl: publicAssetOrigin + video.src,
                duration: `PT${Math.round(video.durationSeconds)}S`,
                mainEntityOfPage: `${siteUrl}/video/`,
              }).replace(/</g, "\\u003c"),
            }}
          />
          <div className="media-video">
            <ResortVideo />
            <p>Resort welcome video. Playback starts only when you choose.</p>
            <Link href="/gallery-pinterest/" className="underlined-link">
              Explore the photo gallery →
            </Link>
          </div>
        </section>
      )}
      {slug === "privacy" && (
        <section className="section-pad article-body">
          <h2>Booking enquiries</h2>
          <p>
            The enquiry planner opens WhatsApp with your visit type, selected
            dates, adult and child counts, stay preference and optional group
            category. The WhatsApp planner opens a draft on your device.
            WhatsApp, your phone provider and email service handle messages
            under their own policies. The resort handles any information you
            send directly to arrange your visit.
          </p>
          <p>
            When the email forms are available, we collect the email address
            and any name and message you provide so the resort can reply. The
            forms use Cloudflare Turnstile to prevent abuse and Resend to send
            the enquiry to the resort. If you opt in to the newsletter, the
            resort receives your email address to handle that request separately.
            Email form details are kept out of analytics.
          </p>
          <h2>Optional analytics</h2>
          <p>
            When configured, Google Analytics and Ads measurement load only
            after you allow analytics. With consent, the site records visits and
            clicks on booking contact links, including the contact method,
            placement and stay/day/group enquiry intent. Successful email
            submissions are measured separately. Your contact details, enquiry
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
