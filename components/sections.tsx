import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Leaf,
  MapPin,
  Phone,
  BedDouble,
  Maximize,
  ShowerHead,
  Tv,
  Zap,
  Signal,
  WifiOff,
  Users,
  Trees,
  Fan,
  DoorOpen,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import media from "@/lib/media.json";
import { stayPosters } from "@/lib/stay-posters";
import {
  business,
  stays,
  stayPrice,
  stayTariffNote,
  activityGroups,
  paidActivities,
  whatsapp,
  navigation,
} from "@/lib/site";
import Brand from "./brand";
import ResortVideo from "./resort-video";
import BookingLink from "./booking-link";
import EnquiryForm from "./enquiry-form";
import { ActivityCatalogue } from "./activity-catalogue";
export function Photo({
  name,
  className = "",
  priority = false,
  unoptimized = false,
  sizes = "(max-width: 700px) 90vw, 45vw",
}: {
  name: string;
  className?: string;
  priority?: boolean;
  unoptimized?: boolean;
  sizes?: string;
}) {
  const m = media.find(
    (x) => x.src.slice(0, x.src.lastIndexOf(".")) === `/images/${name}`,
  );
  if (!m) throw new Error(`Missing photograph ${name}`);
  return (
    <Image
      src={m.src}
      alt={m.alt}
      width={m.width}
      height={m.height}
      sizes={sizes}
      priority={priority}
      unoptimized={unoptimized || name === "resort-dining-hall"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}
export function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <span className="eyebrow">{label.replace(/^\d+\s*\/\s*/, "")}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
export function Heading({
  label,
  children,
  description,
}: {
  label: string;
  children: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{label}</div>
        <h2>{children}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
export function Story() {
  return (
    <section id="about" className="intro section-pad">
      <div className="intro-side">
        <div className="eyebrow">ROOTED IN MALNAD</div>
        <Leaf size={65} strokeWidth={0.7} />
      </div>
      <div className="intro-copy">
        <h2>
          A little closer to
          <br />
          <em>what matters.</em>
        </h2>
        <p>
          A palm-lined path. A splash in the pool. A meal shared after a day
          outdoors. At Farmers Son Resort, the pleasures are simple and the
          welcome is warm.
        </p>
        <p>
          Set amid coffee plantations in Kittaganamane, near Sakleshpur and
          Hassan, our budget-friendly adventure stay brings together rustic
          accommodation, local food and room to play. Come for a family break, a
          friends’ reunion or a group getaway.
        </p>
        <Link href="/about-us/" className="underlined-link">
          Get to know the resort <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
function AmenityIcon({ text }: { text: string }) {
  const Icon = /Wi-Fi/.test(text)
    ? WifiOff
    : /sq. ft./.test(text)
      ? Maximize
      : /bed|cot/i.test(text)
        ? BedDouble
        : /TV/.test(text)
          ? Tv
          : /Generator/.test(text)
            ? Zap
            : /network/.test(text)
              ? Signal
              : /bathroom|hot water/i.test(text)
                ? ShowerHead
                : /restroom/.test(text)
                  ? DoorOpen
                  : /sharing|adults/.test(text)
                    ? Users
                    : /Fan/.test(text)
                      ? Fan
                      : Trees;
  return <Icon size={21} aria-hidden="true" strokeWidth={1.7} />;
}
function StayCardPhoto({
  stay,
  full,
}: {
  stay: (typeof stays)[number];
  full: boolean;
}) {
  const poster = stayPosters[stay.id];
  const detailUrl = `/accommodation/#${stay.id}`;
  const PhotoLink = full ? "a" : Link;

  if (poster) {
    return (
      <PhotoLink
        className="stay-card-poster"
        href={full ? poster.src.replace(/\.avif$/, ".webp") : detailUrl}
      >
        <Image
          {...poster}
          alt={poster.alt}
          sizes={
            full
              ? "(max-width: 850px) 88vw, (max-width: 1660px) 39vw, 630px"
              : "(max-width: 600px) 88vw, (max-width: 850px) 43vw, (max-width: 1660px) 28vw, 450px"
          }
        />
      </PhotoLink>
    );
  }

  if (!stay.image) return null;
  return (
    <PhotoLink
      href={full ? `#${stay.id}` : detailUrl}
      tabIndex={-1}
      aria-hidden="true"
    >
      <Photo name={stay.image} />
    </PhotoLink>
  );
}

export function StaySection({ full = false }: { full?: boolean }) {
  return (
    <section id="stays" className="stay-section section-pad">
      <Heading
        label="FIND YOUR STAY"
        description="Wood, bamboo or canvas. Choose a simple stay with its own character, and let the team help with the details."
      >
        Your own corner
        <br />
        of <em>the outdoors.</em>
      </Heading>
      <div className={"stay-grid" + (full ? " stay-grid-full" : "")}>
        {stays.map((s) => (
          <article
            id={s.id}
            className={"stay-card" + (!s.image && !stayPosters[s.id] ? " stay-card-no-photo" : "")}
            key={s.id}
          >
            <StayCardPhoto stay={s} full={full} />
            <div className="stay-card-copy">
              <h3>{s.name}</h3>
              <p className="stay-price">{stayPrice(s)}</p>
              {full && s.detail && <p>{s.detail}</p>}
              {full && (
                <>
                  <ul className="stay-amenities">
                    {s.amenities.map((a) => (
                      <li key={a}>
                        <AmenityIcon text={a} />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                  {s.extra && <p className="fine-print">{s.extra}</p>}
                </>
              )}
              <details className="stay-interior">
                <summary>See Room Interior Photos</summary>
                {s.image ? (
                  <Photo
                    name={({
                      "pinewood-cottages": "pinewood-cottage-bedroom",
                      "bamboo-cabins": "bamboo-cabin-bedroom",
                      "army-tents": "bamboo-dormitory-beds",
                    } as Record<string, string>)[s.id] || s.image}
                    className="stay-detail-photo"
                  />
                ) : stayPosters[s.id] ? (
                  <>
                    <Image {...stayPosters[s.id]!} alt={stayPosters[s.id]!.alt} sizes="(max-width: 850px) 88vw, 450px" />
                    <p className="fine-print">Room photos shown in the accommodation poster.</p>
                  </>
                ) : null}
              </details>
              <div className="stay-card-social">
                <p>See more real photos and videos before booking.</p>
                <div>
                  <a
                    href="https://www.instagram.com/farmerssoncamping/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram size={16} aria-hidden="true" /> Instagram
                  </a>
                  <a
                    href="https://youtube.com/@farmerssonresortadventurou2065"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Youtube size={16} aria-hidden="true" /> YouTube
                  </a>
                </div>
              </div>
              <BookingLink
                className="btn btn-gold stay-book"
                href={whatsapp(
                  `Hello Farmers Son Resort, I would like to enquire about ${s.name}. ${stayPrice(s)}. Please confirm the final tariff for our dates and occupancy.`,
                )}
                kind="whatsapp"
                intent="stay"
                placement={`stay_${s.id}`}
              >
                Book Now <ArrowRight size={16} />
              </BookingLink>
            </div>
          </article>
        ))}
      </div>
      <p className="fine-print">{stayTariffNote}</p>
      {full && (
        <aside className="stay-social">
          <div>
            <span className="eyebrow">SEE THE RESORT</span>
            <h3>Want to see more real photos and videos before deciding?</h3>
            <p>
              Browse our Instagram and YouTube pages for actual guest and
              property visuals. Get a realistic idea of the rooms, surroundings
              and activities before booking.
            </p>
          </div>
          <div className="action-row">
            <a
              href="https://www.instagram.com/farmerssoncamping/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <Instagram size={20} aria-hidden="true" /> View Instagram
            </a>
            <a
              href="https://youtube.com/@farmerssonresortadventurou2065"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <Youtube size={20} aria-hidden="true" /> Watch on YouTube
            </a>
          </div>
        </aside>
      )}
      {!full && (
        <Link href="/accommodation/" className="section-link">
          Explore all stay options <ArrowRight size={17} />
        </Link>
      )}
    </section>
  );
}
export function Experiences({ full = false }: { full?: boolean }) {
  return (
    <section id="experiences" className="experience-section section-pad">
      <Heading
        label="DAYS WELL SPENT"
        description="A little adventure, plenty of play and time to slow down. Ask which activities are running on your dates."
      >
        Make room for
        <br />
        <em>a little more fun.</em>
      </Heading>
      <div className="experience-grid">
        {activityGroups.map((g) => (
          <article className="experience-card" key={g.name}>
            <Photo name={g.image} />
            <div className="experience-copy">
              <span className="eyebrow">EXPERIENCE</span>
              <h3>{g.name}</h3>
              <ul>
                {g.items.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      {full ? (
        <>
          <ActivityCatalogue />
          <div className="tariff-intro">
            <h3>Stay & day outing prices</h3>
            <p>Choose your accommodation below, or explore a day outing.</p>
          </div>
          <div className="tariff-grid">
            {stays.map((stay) => (
              <article key={stay.id}>
                <span className="eyebrow">{stay.name}</span>
                <h3>{stayPrice(stay)}</h3>
                <Link
                  href={`/accommodation/#${stay.id}`}
                  className="underlined-link"
                >
                  View stay →
                </Link>
              </article>
            ))}
            <article>
              <span className="eyebrow">DAY ACTIVITIES · WITHOUT STAY</span>
              <h3>
                ₹1,000 <small>/ guest</small>
              </h3>
              <p>
                GST extra. Day outings run from 10 am to 5 pm. Contact us for
                inclusions and group arrangements.
              </p>
            </article>
          </div>
          <p className="fine-print">{stayTariffNote}</p>
          <p className="fine-print">
            Children’s charges and custom group packages are confirmed on
            enquiry.
          </p>
          <h3 className="table-heading">Optional paid activities</h3>
          <div className="table-scroll">
            <table>
              <caption>
                Activity prices · subject to staff availability and fixed
                timings
              </caption>
              <thead>
                <tr>
                  <th scope="col">Activity</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>
              <tbody>
                {paidActivities.map(([a, p]) => (
                  <tr key={a}>
                    <th scope="row">{a}</th>
                    <td>{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fine-print">
            Contact us for ATV and dirt bike ride duration, track details and
            availability. Ask us about backwater water games, current prices and
            group requirements.
          </p>
          <div className="editorial-pair">
            <Photo name="resort-dining-hall" />
            <div>
              <span className="eyebrow">AFTER A DAY OUTSIDE</span>
              <h3>
                Good food.
                <br />
                Better company.
              </h3>
              <p>
                Share local Malnad food in the resort’s covered dining hall. Ask
                about menus, dietary requirements, campfire arrangements and the
                drive-in movie schedule when planning your visit.
              </p>
              <BookingLink
                href={whatsapp()}
                kind="whatsapp"
                placement="activities"
                className="underlined-link"
              >
                Plan your visit <ArrowRight size={16} />
              </BookingLink>
            </div>
          </div>
        </>
      ) : (
        <Link href="/activity-tariffs/" className="section-link">
          Explore activities & prices <ArrowRight size={17} />
        </Link>
      )}
    </section>
  );
}
export function Reviews() {
  return (
    <section className="reviews section-pad">
      <Heading
        label="WORDS FROM OUR GUESTS"
        description="Hear from guests who have stayed with us. Read more guest experiences on TripAdvisor."
      >
        Small moments.
        <br />
        <em>Lasting memories.</em>
      </Heading>
      <div className="reviews-grid">
        <figure>
          <blockquote>
            “Well maintained room and playing area service boy is good with
            customers.”
          </blockquote>
          <figcaption>Sridhar Reddy</figcaption>
        </figure>
        <figure>
          <blockquote>
            “Budgeted stay and swimming pool is very neat and clean....
            Surrounded by coffee plantation kids play zone is neat and clean”
          </blockquote>
          <figcaption>Indira H</figcaption>
        </figure>
        <figure>
          <blockquote>
            “Perfect Budget Stay in Sakleshpur with Swimming Pool.”
          </blockquote>
          <figcaption>Gangadhara HG</figcaption>
        </figure>
      </div>
      <a
        href={business.reviews}
        target="_blank"
        rel="noopener noreferrer"
        className="underlined-link"
      >
        Read reviews on TripAdvisor ↗
      </a>
    </section>
  );
}
export function Location({ showVideo = false }: { showVideo?: boolean }) {
  return (
    <section id="location" className="location section-pad">
      <div className="editorial-pair">
        {showVideo ? <ResortVideo lazy /> : <Photo name="resort-garden-walkway" />}
        <div>
          <span className="eyebrow">A LITTLE OFF THE EVERYDAY</span>
          <h2>
            Find your way
            <br />
            <em>to Sakleshpur.</em>
          </h2>
          <p>
            From Bengaluru, the drive to Farmers Son Resort is about 180 km, depending on your starting point. Our Kittaganamane location near the Alur–Sakleshpur boundary is about 3 km off NH 75. Use the resort map pin for the final approach.
          </p>
          <address>
            <MapPin size={19} />
            <span>{business.address}</span>
          </address>
          <a
            href={business.maps}
            className="underlined-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get driving directions ↗
          </a>
          <p className="fine-print">
            Planning a stop along the way? Explore our{" "}
            <Link href="/tag/hassan-tourist-places/" className="underlined-link">Hassan district travel guides</Link>{" "}
            for Manjarabad Fort, Belur and Shettihalli Rosary Church. Ask the team about current access and travel
            conditions.
          </p>
          <Link href="/blogs/" className="text-link dark">
            Explore the travel journal <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function Contact({ showHomeLink = false }: { showHomeLink?: boolean }) {
  return (
    <section id="contact" className="contact-section section-pad">
      <div className="contact-copy">
        <div className="eyebrow light">YOUR NEXT GOOD MEMORY</div>
        <h2>
          Come for the day.
          <br />
          <em>Stay for the feeling.</em>
        </h2>
        <p>
          {showHomeLink && <>Planning a visit to <Link className="underlined-link" href="/">Farmers Son Resort</Link>? </>}
          Tell us your dates, group size and the kind of break you have in mind.
          Our team will help you choose a stay and confirm the details.
        </p>
        <div className="contact-links">
          <BookingLink
            kind="phone"
            placement="contact"
            href={business.phoneHref}
          >
            <Phone size={17} />
            {business.phone}
          </BookingLink>
          <BookingLink
            kind="phone"
            placement="contact_alternate"
            href={business.alternateHref}
          >
            <Phone size={17} />
            {business.alternatePhone}
          </BookingLink>
          <BookingLink
            kind="email"
            placement="contact_email"
            href={`mailto:${business.email}`}
          >
            {business.email}
          </BookingLink>
          <a href="mailto:farmerssonresort2@gmail.com">
            farmerssonresort2@gmail.com
          </a>
          <a href="mailto:farmerssonresort275@gmail.com">
            farmerssonresort275@gmail.com
          </a>
        </div>
        <p className="fine-print">
          For urgent enquiries, please call us. Please allow up to 48 hours for
          an email reply.
        </p>
      </div>
      <EnquiryForm />
    </section>
  );
}
export function Footer({ analytics }: { analytics?: React.ReactNode }) {
  return (
    <>
      <footer className="footer">
        <div className="footer-top">
          <Brand />
          <p>
            Simple stays. Outdoor days.
            <br />
            Good company in Malnad.
            <br />
            <span className="footer-address">{business.address}</span>
          </p>
          <div className="footer-navigation">
            <nav className="footer-links" aria-label="Footer navigation">
              {navigation.map(([n, u]) => (
                <Link href={u} key={u}>
                  {n}
                </Link>
              ))}
              <Link href="/faq-page/">FAQs</Link>
              <Link href="/site-map/">All pages & topics</Link>
              <Link href="/privacy/">Privacy</Link>
              {analytics}
            </nav>
            <nav
              className="footer-socials"
              aria-label="Social media and Google Maps"
            >
              <a
                href="https://www.facebook.com/farmerssonresort"
                aria-label="Facebook"
                title="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook size={21} aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/farmerssoncamping/"
                aria-label="Instagram"
                title="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={21} aria-hidden="true" />
              </a>
              <a
                href={business.maps}
                aria-label="Google Maps"
                title="Find us on Google Maps"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/images/social/google.png"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://youtube.com/@farmerssonresortadventurou2065"
                aria-label="YouTube"
                title="YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube size={22} aria-hidden="true" />
              </a>
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Farmers Son Resort</span>
          <span>
            Owned & managed by M/s. Sathyamma Rural Hospitality Pvt Ltd
          </span>
          <a href="#main-content">Back to top ↑</a>
        </div>
      </footer>
      <aside className="mobile-booking" aria-label="Quick booking enquiries">
        <BookingLink
          kind="phone"
          placement="mobile_sticky"
          href={business.phoneHref}
        >
          <Phone size={18} />
          Call to book
        </BookingLink>
        <BookingLink
          kind="whatsapp"
          placement="mobile_sticky"
          href={whatsapp()}
        >
          <svg
            width={18}
            height={18}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          WhatsApp enquiry
        </BookingLink>
      </aside>
    </>
  );
}
