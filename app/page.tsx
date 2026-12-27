import { primaryPhoto, primaryImageOfPage } from "@/lib/search-metadata";
import { schema } from "@/lib/resort-schema";
import HeroCarousel from "@/components/hero-carousel";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import {
  Photo,
  Story,
  StaySection,
  Experiences,
  Reviews,
  Location,
  Contact,
  Heading,
} from "@/components/sections";
import { QuickActions } from "@/components/phase1-sections";
import BookingLink from "@/components/booking-link";
import { business, siteUrl, stays, whatsapp } from "@/lib/site";
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            url: `${siteUrl}/`,
            name: business.name,
            publisher: { "@id": schema["@id"] },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": siteUrl + "/#home",
            url: siteUrl + "/",
            name: business.name,
            isPartOf: { "@id": siteUrl + "/#website" },
            primaryImageOfPage: primaryImageOfPage(primaryPhoto("/")!),
            mainEntity: { "@id": schema["@id"] },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@id": schema["@id"],
            "@type": "Organization",
            name: schema.name,
            url: schema.url,
            telephone: schema.telephone,
            logo: schema.logo,
            image: schema.image,
            email: schema.email,
            address: schema.address,
            sameAs: schema.sameAs,
            makesOffer: stays.map(stay => ({
                "@type": "Offer",
                url: siteUrl + "/accommodation/",
                itemOffered: { "@type": "Service", name: stay.name },
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  priceCurrency: "INR",
                  price: stay.price,
                  unitText: stay.unit,
                  description: "Indicative per-person daily rate. Confirm occupancy, dates and final price directly.",
                },
              })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <HeroCarousel>
        <div className="hero-shade" />
        <div className="hero-content">
          <h1 id="hero-title" className="eyebrow light">
            <span className="line" /> Farmers Son Resort Sakleshpur
          </h1>
          <div className="hero-slogan">
            A little wild.
            <br />A lot like <em>home.</em>
          </div>
          <p>
            Looking for a resort in Sakleshpur or a homestay experience surrounded by nature? Farmers Son Resort Sakleshpur offers budget-friendly family stays, cottages, camping, a swimming pool and adventure activities.
          </p>
          <div className="hero-actions">
            <Link href="/contact-us/" prefetch={false} className="btn btn-gold">
              Book a stay <ArrowRight size={17} />
            </Link>
            <BookingLink
              className="text-link"
              href={whatsapp()}
              kind="whatsapp"
              placement="hero"
            >
              Enquire on WhatsApp <ArrowDownRight size={17} />
            </BookingLink>
          </div>
        </div>
      </HeroCarousel>
      <div className="welcome-strip">
        <span>Rustic accommodation</span>
        <span>Swimming & outdoor play</span>
        <span>Local Malnad food</span>
        <span>Family & group getaways</span>
      </div>
      <QuickActions />
      <Story />
      <section className="section-pad">
        <h2>Resort and Homestay Experiences in Sakleshpur</h2>
        <p>
          For a weekend away from Bangalore, start with where everyone will sleep.
          Compare <Link className="underlined-link" href="/accommodation/">cottages, cabins and tents</Link>,
          check beds and bathrooms, then confirm which meals and activities your rate includes. Try archery or the rope course,
          or leave time for a <Link className="underlined-link" href="/facilities-experiences/#swimming">swim</Link>.
        </p>
        <p>
          Visiting with children? Check age limits and supervised sessions for your dates
          when you ask about <Link className="underlined-link" href="/activity-tariffs/">adventure activities and prices</Link>.
        </p>
      </section>
      <section className="section-pad" aria-labelledby="visit-options">
        <h2 id="visit-options">Day visit or overnight stay?</h2>
        <p>
          A <Link className="underlined-link" href="/day-outing/">day outing</Link> runs from {business.dayVisitHours}.
          For an overnight stay, check in at {business.stayCheckIn} and check out at {business.stayCheckOut} the following morning.
        </p>
        <p>
          Comparing a tent with a cottage? The published rates are per person per day.
          Multiply the rate by the number of adults before comparing options.
          For a family quote, share your dates, children’s ages and preferred room with the{" "}
          <Link className="underlined-link" href="/contact-us/">resort team</Link>.
          Check the <Link className="underlined-link" href="/activity-tariffs/">separate activity charges</Link> before setting your budget.
        </p>
      </section>
      <StaySection />
      <Experiences />
      <section className="visual-band">
        <Photo name="pinewood-cottages-exterior" sizes="100vw" />
        <div>
          <span className="eyebrow light">THE SIMPLE PLEASURES</span>
          <h2>
            Family weekends
            <br />
            <em>from Bangalore.</em>
          </h2>
          <Link href="/gallery-pinterest/" className="text-link">
            Step inside the resort <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="gallery-section section-pad">
        <Heading
          label="04 / A GLIMPSE OF LIFE HERE"
          description="Real spaces, real photographs. Explore the cottages, gardens, pool and places to play."
        >
          Picture your
          <br />
          <em>kind of weekend.</em>
        </Heading>
        <div className="gallery-preview">
          <Photo name="resort-swimming-pool" />
          <Photo name="pinewood-cottage-bedroom" />
          <Photo name="outdoor-climbing-play-area" />
        </div>
        <Link href="/gallery-pinterest/" className="section-link">
          Explore the full gallery <ArrowRight size={17} />
        </Link>
      </section>
      <Reviews />
      <Location showVideo />
      <Contact />
    </>
  );
}
