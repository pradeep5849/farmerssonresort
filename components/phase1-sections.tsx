import Image from "next/image";
import Link from "next/link";
import { Photo, Heading } from "@/components/sections";
import { business, whatsapp, stays, stayPrice } from "@/lib/site";
import BookingLink from "./booking-link";
import EnquiryForm from "./enquiry-form";
export function QuickActions() {
  return (
    <section className="visit-options section-pad">
      <Heading
        label="YOUR DAY, YOUR WAY"
        description="A weekend stay, a day by the pool or an outing together. Start with the break you have in mind."
      >
        Let’s make
        <br />
        <em>a plan.</em>
      </Heading>
      <div className="visit-grid">
        {[
          {
            title: "Book a stay",
            detail: "Find your cottage, cabin or camping stay.",
            href: "/accommodation/",
            image: "pinewood-cottages-exterior",
          },
          {
            title: "Day outing enquiry",
            detail: "Outdoor play and pool time, without an overnight stay.",
            href: "/day-outing/",
            image: "outdoor-climbing-play-area",
          },
          {
            title: "Group booking",
            detail: "Talk to the team about an outing together.",
            href: "/group-packages/",
            image: "1003554309",
          },
        ].map((v) => (
          <article key={v.href}>
            <Photo name={v.image} sizes="(max-width: 700px) 90vw, 30vw" />
            <div>
              <h3>{v.title}</h3>
              <p>{v.detail}</p>
              <Link prefetch={false} className="underlined-link" href={v.href}>
                {v.title} →
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="action-row">
        <BookingLink
          href={business.phoneHref}
          kind="phone"
          placement="home_visit_options"
        >
          Call resort: {business.phone}
        </BookingLink>
        <BookingLink
          href={whatsapp()}
          kind="whatsapp"
          placement="home_visit_options"
        >
          WhatsApp resort ↗
        </BookingLink>
      </div>
    </section>
  );
}
export function AccommodationComparison() {
  return (
    <section className="section-pad stay-comparison">
      <Heading
        label="CHOOSE WITH CONFIDENCE"
        description="Compare our stays. We will confirm room allocation, capacity and your final package before booking."
      >
        The details that
        <br />
        <em>make a difference.</em>
      </Heading>
      <div
        className="table-scroll"
        role="region"
        aria-label="Accommodation comparison"
        tabIndex={0}
      >
        <table>
          <caption>
            All stay categories · starting prices are per person per day
          </caption>
          <thead>
            <tr>
              <th scope="col">Stay</th>
              <th scope="col">Bathroom arrangement</th>
              <th scope="col">Occupancy</th>
              <th scope="col">Rate per person per day</th>
            </tr>
          </thead>
          <tbody>
            {stays.map((s) => (
              <tr key={s.id}>
                <th scope="row">
                  <a href={`#${s.id}`}>{s.name}</a>
                </th>
                <td>{s.bathroom}</td>
                <td>{s.occupancy}</td>
                <td>{stayPrice(s)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bathroom-photos">
        <Photo name="separate-guest-restroom" />
        <Photo name="separate-restroom-interior" />
      </div>
    </section>
  );
}
const dayPool = "/hero-media/pool-v1-480/ 480w, /hero-media/pool-v1-720/ 720w, /hero-media/pool-v1-960/ 960w";
// Serve the original WebP directly on desktop and prebuilt mobile AVIFs on phones.
export function PoolPhoto() {
  return (
    <>
          <link rel="preload" as="image" type="image/avif" media="(max-width: 700px)"
            imageSrcSet={dayPool} imageSizes="90vw" fetchPriority="high" />
          <picture className="day-pool">
            <source type="image/avif" media="(max-width: 700px)" srcSet={dayPool} sizes="90vw" />
            <Image src="/images/hero/pool.webp" width={1440} height={1440}
              alt="Swimming pool and changing rooms at Farmers Son Resort in Sakleshpur"
              loading="eager" fetchPriority="high" unoptimized />
          </picture>
    </>
  );
}
export function DayOuting() {
  return (
    <>
      <section className="section-pad">
        <div className="editorial-pair">
          <PoolPhoto />
          <div>
            <span className="eyebrow">A BREAK WITHOUT THE OVERNIGHT BAG</span>
            <h2>
              A day outside.
              <br />
              <em>A little closer.</em>
            </h2>
            <p>
              Bring your family or friends for a day of pool time, games and
              outdoor play at Farmers Son Resort. Tell the team your date and
              group size to plan the right visit.
            </p>
            <p>
              <strong>Day outing hours: {business.dayVisitHours}</strong>
            </p>
            <div className="published-day-rate">
              <strong>
                ₹1,000 <small>/ guest</small>
              </strong>
              <span>Day outing tariff · without stay · GST extra</span>
            </div>
            <BookingLink
              href={whatsapp(
                "Hello Farmers Son Resort, please share availability and the current day outing package, taxes, timings, meal inclusions and children’s charges.",
              )}
              kind="whatsapp"
              placement="day_outing_hero"
              intent="day_outing"
              className="btn btn-gold"
            >
              Day outing enquiry ↗
            </BookingLink>
          </div>
        </div>
      </section>
      <section className="section-pad day-details">
        <Heading
          label="PLAN THE LITTLE DETAILS"
          description="Confirm these details directly with the resort for your chosen visit date."
        >
          Make a day
          <br />
          <em>of it.</em>
        </Heading>
        <div className="catalogue-grid">
          <article>
            <h3>Games & pool time</h3>
            <p>
              Enjoy pool and water-slide activities, indoor games, outdoor games
              and light adventure activities. Contact us to confirm what is
              included in your day outing and available on your visit date.
            </p>
            <Link
              href="/activity-tariffs/#included-activities"
              className="underlined-link"
            >
              Explore games & activities →
            </Link>
          </article>
          <article>
            <h3>Arrival, meals & refreshments</h3>
            <p>
              Day outings run from 10 am to 5 pm. Ask the team to confirm meals,
              refreshments and everything included with your selected package
              before paying.
            </p>
          </article>
          <article>
            <h3>Children & optional adventures</h3>
            <p>
              Contact us for children’s rates and age or height requirements.
              Paintball, ATV, dirt bike, zipline and other paid extras are
              listed separately.
            </p>
            <Link href="/activity-tariffs/" className="underlined-link">
              View optional paid activities →
            </Link>
          </article>
        </div>
        <p className="fine-print">
          GST is extra on the ₹1,000 tariff. Contact us to confirm the current
          price, available activities, children’s charges and package inclusions
          for your visit.
        </p>
      </section>
      <section className="section-pad enquiry-landing" id="day-enquiry">
        <div>
          <span className="eyebrow">START WITH YOUR DATE</span>
          <h2>
            Your next
            <br />
            <em>day out.</em>
          </h2>
          <p>
            Planning for a group?{" "}
            <Link href="/group-packages/">Explore group enquiries</Link> or
            include the group type in your WhatsApp message.
          </p>
          <Photo name="shaded-giant-chess" />
        </div>
        <EnquiryForm initialVisit="day" />
      </section>
    </>
  );
}
const groups = [
  {
    title: "Corporate outings",
    option: "Corporate outing",
    detail:
      "Share your team size, date and whether you want a day outing or overnight stay.",
  },
  {
    title: "School & college trips",
    option: "School or college trip",
    detail:
      "Tell the team the student age range, group size and supervision needs. Suitable activities and arrangements must be confirmed.",
  },
  {
    title: "Family gatherings",
    option: "Family gathering",
    detail:
      "Plan a get-together around the stay options and activities that suit your family.",
  },
  {
    title: "Friends’ groups",
    option: "Friends’ group",
    detail:
      "Ask about a cabin, camping or day visit together, with optional paid adventures.",
  },
  {
    title: "Team-building enquiries",
    option: "Team-building enquiry",
    detail: "Contact us to discuss games and outdoor activities for your team.",
  },
  {
    title: "Custom adventure enquiries",
    option: "Custom adventure enquiry",
    detail:
      "Ask the team about your preferred activities, staff availability, timings and any extra charges.",
  },
];
export function GroupPackages() {
  return (
    <>
      <section className="section-pad">
        <div className="editorial-pair">
          <Image src="/images/group-dining-hall.webp" width={1296} height={2304}
            alt="Covered group dining hall with wooden tables and chairs"
            unoptimized priority />
          <div>
            <span className="eyebrow">GOOD COMPANY, GOOD MEMORIES</span>
            <h2>
              Better
              <br />
              <em>together.</em>
            </h2>
            <p>
              From friends and family to a team day out, start with your group’s
              plans. Tell us your dates, group size and visit ideas so we can
              discuss suitable arrangements.
            </p>
            <p>Contact us for a personalised quote for your group.</p>
            <Link className="underlined-link" href="#group-enquiry">
              Tell us about your group →
            </Link>
          </div>
        </div>
        <div className="group-grid">
          {groups.map((g) => (
            <article key={g.option}>
              <h3>{g.title}</h3>
              <p>{g.detail}</p>
              <BookingLink
                href={whatsapp(
                  `Hello Farmers Son Resort, I would like to discuss a ${g.option.toLowerCase()}. Please confirm suitable dates, current rates, accommodation or day-visit options, meals, activities and group conditions.`,
                )}
                kind="whatsapp"
                placement={`group_${g.option.toLowerCase().replaceAll(" ", "_")}`}
                intent="group"
                className="underlined-link"
              >
                Enquire for this group ↗
              </BookingLink>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad enquiry-landing" id="group-enquiry">
        <div>
          <span className="eyebrow">LET’S START PLANNING</span>
          <h2>
            A little planning.
            <br />
            <em>A lot to share.</em>
          </h2>
          <p>
            Include your dates, adults, children and preferred type of visit.
            Ask the team to confirm meals, activity access, supervision and
            bathroom arrangements before booking.
          </p>
          <p>
            Ask us for a personalised group or corporate quote, including
            children’s charges and any special arrangements.
          </p>
          <Link href="/day-outing/" className="underlined-link">
            Explore day outings →
          </Link>
        </div>
        <EnquiryForm initialGroup="Corporate outing" />
      </section>
    </>
  );
}
