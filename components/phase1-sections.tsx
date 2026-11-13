import Link from "next/link";
import { Photo, Heading } from "@/components/sections";
import { business, whatsapp, stays } from "@/lib/site";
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
            image: "pool-slide-and-gardens",
          },
          {
            title: "Group booking",
            detail: "Talk to the team about an outing together.",
            href: "/group-packages/",
            image: "resort-dining-hall",
          },
        ].map((v) => (
          <article key={v.href}>
            <Photo name={v.image} />
            <div>
              <h3>{v.title}</h3>
              <p>{v.detail}</p>
              <Link className="underlined-link" href={v.href}>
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
  const rows = [
    {
      bathroom: "Attached western-style bathroom; shower and hot water geyser",
      occupancy: "Capacity on enquiry",
      rate: "Rate on enquiry",
    },
    {
      bathroom:
        "Separate western-style restrooms below the rooms; reserved for your group",
      occupancy: "Capacity on enquiry",
      rate: "Published ₹1,785/guest incl. GST; confirm allocation and inclusions",
    },
    {
      bathroom: "Separate western-style restroom, exclusive for the group",
      occupancy: "Group size and bed allocation on enquiry",
      rate: "Published ₹1,785/guest incl. GST; confirm allocation and inclusions",
    },
    {
      bathroom: "Bathroom location and access to be confirmed",
      occupancy: "Capacity on enquiry",
      rate: "Published ₹1,785/guest incl. GST; confirm allocation and inclusions",
    },
    {
      bathroom: "Separate western-style restroom in the camping compound",
      occupancy: "Two-sharing tents, as published",
      rate: "Published ₹1,575/guest incl. GST; confirm inclusions",
    },
    {
      bathroom: "Separate western-style restroom in the camping compound",
      occupancy: "Sleeping capacity on enquiry",
      rate: "Rate on enquiry",
    },
  ];
  return (
    <section className="section-pad stay-comparison">
      <Heading
        label="CHOOSE WITH CONFIDENCE"
        description="Compare the published details. The team will confirm room allocation, capacity and your final package before booking."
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
            All six verified stay categories · published rates are per guest,
            not a room price
          </caption>
          <thead>
            <tr>
              <th scope="col">Stay</th>
              <th scope="col">Bathroom arrangement</th>
              <th scope="col">Occupancy</th>
              <th scope="col">Published rate</th>
            </tr>
          </thead>
          <tbody>
            {stays.map((s, i) => (
              <tr key={s.id}>
                <th scope="row">
                  <Link href={`/accommodation/#${s.id}`}>{s.name}</Link>
                </th>
                <td>{rows[i].bathroom}</td>
                <td>{rows[i].occupancy}</td>
                <td>{rows[i].rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bathroom-photos">
        <Photo name="separate-guest-restroom" />
        <Photo name="separate-restroom-interior" />
      </div>
      <h3>Confirm your package before you book.</h3>
      <p>
        Meals, refreshments, activity access, check-in and check-out times, and
        any exclusions need confirmation for your dates and chosen category.
        Optional adventures are priced separately on the activities page.
        Children’s age/height rules also need clarification.
      </p>
      <div className="action-row">
        <Link href="/activity-tariffs/" className="underlined-link">
          Activities & paid extras →
        </Link>
        <Link href="/group-packages/" className="underlined-link">
          Enquire for a group →
        </Link>
      </div>
    </section>
  );
}
export function DayOuting() {
  return (
    <>
      <section className="section-pad">
        <div className="editorial-pair">
          <Photo name="pool-slide-and-gardens" priority />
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
            <div className="published-day-rate">
              <strong>
                ₹1,000 <small>/ guest</small>
              </strong>
              <span>
                Published day-activity tariff · without stay · GST extra
              </span>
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
              The published package catalogue includes pool and water-slide
              activities, indoor games, outdoor games and light adventure
              activities. Confirm which are included in your day outing and
              operating that day.
            </p>
            <Link
              href="/activity-tariffs/#included-activities"
              className="underlined-link"
            >
              Explore included activities →
            </Link>
          </article>
          <article>
            <h3>Arrival, meals & refreshments</h3>
            <p>
              Day-visit arrival and departure times, meals and refreshments are
              not clearly specified with the ₹1,000 tariff. Ask the team to
              confirm the schedule and everything included before paying.
            </p>
          </article>
          <article>
            <h3>Children & optional adventures</h3>
            <p>
              The published children’s age/height wording needs clarification;
              ask for the rate for your children. Paintball, ATV, dirt bike,
              zipline and other paid extras are listed separately.
            </p>
            <Link href="/activity-tariffs/" className="underlined-link">
              View published paid extras →
            </Link>
          </article>
        </div>
        <p className="fine-print">
          The ₹1,000 published tariff is not a confirmed quote. GST is extra;
          current price, available activities, children’s charges and package
          inclusions are confirmed by the team.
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
    detail:
      "Discuss the games and group activities available. No fixed facilitated team-building programme is promised.",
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
          <Photo name="resort-dining-hall" priority />
          <div>
            <span className="eyebrow">GOOD COMPANY, GOOD MEMORIES</span>
            <h2>
              Better
              <br />
              <em>together.</em>
            </h2>
            <p>
              From friends and family to a team day out, start with your group’s
              plans. The resort advertises custom and group enquiries; rates and
              arrangements are confirmed individually.
            </p>
            <p>
              These are enquiry categories, not pre-priced packages or a
              guarantee of specific services.
            </p>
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
            There is no published fixed group or corporate package price.
            Children’s charges, any group discount and special arrangements are
            confirmed on enquiry.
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
