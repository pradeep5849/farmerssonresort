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
import { business, siteUrl, whatsapp } from "@/lib/site";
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
            publisher: { "@id": `${siteUrl}/#resort` },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <HeroCarousel>
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light">
            <span className="line" /> SAKLESHPUR · KARNATAKA
          </div>
          <h1 id="hero-title">
            A little wild.
            <br />A lot like <em>home.</em>
          </h1>
          <p>
            Rustic stays, playful days and the warmth of Malnad. Your next
            escape is closer than you think.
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
      <StaySection />
      <Experiences />
      <section className="visual-band">
        <Photo name="pinewood-cottages-exterior" sizes="100vw" />
        <div>
          <span className="eyebrow light">THE SIMPLE PLEASURES</span>
          <h2>
            Less rushing.
            <br />
            <em>More living.</em>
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
          <Photo name="pool-water-slide" />
          <Photo name="pinewood-cottage-bedroom" />
          <Photo name="resort-dining-hall" />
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
