import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bike,
  Film,
  GlassWater,
  Music,
  Trees,
  Waves,
  Utensils,
} from "lucide-react";
import { Heading, Photo } from "./sections";
import BookingLink from "./booking-link";
import { business, whatsapp } from "@/lib/site";

export function Facilities() {
  return (
    <>
      <nav
        className="facility-jump section-pad"
        aria-label="Explore facilities"
      >
        <a href="#swimming">Swimming & pools</a>
        <a href="#dining">Dining & shared spaces</a>
        <a href="#cinema">Drive-in cinema</a>
        <a href="#more-outdoors">More outdoors</a>
      </nav>
      <section id="swimming" className="section-pad facility-section">
        <div className="editorial-pair">
          <Image src="/images/hero/pool.webp" width={1440} height={1440}
            alt="Swimming pool and changing rooms at Farmers Son Resort in Sakleshpur"
            sizes="(max-width: 700px) 90vw, 45vw" priority />
          <div>
            <span className="eyebrow">01 / MAKE A SPLASH</span>
            <h2>
              Room to swim.
              <br />
              <em>Time to play.</em>
            </h2>
            <p>
              Cool off in the resort’s 25 × 50 ft swimming pool, with changing
              rooms, showers and restrooms nearby.
            </p>
            <p>
              Coming for a swim? Before you pack, confirm pool hours, swimwear rules
              and slide availability for your date. Ask about access with your{" "}
              <Link className="underlined-link" href="/day-outing/">day outing</Link> or{" "}
              <Link className="underlined-link" href="/accommodation/">overnight stay</Link>.
            </p>
            <ul className="facility-facts">
              <li>
                <Waves aria-hidden="true" />
                <span>
                  <strong>25 × 50 ft pool</strong>A refreshing part of your day
                  outdoors.
                </span>
              </li>
              <li>
                <Waves aria-hidden="true" />
                <span>
                  <strong>Water slide & plunge pool</strong>More splashes and
                  shared fun.
                </span>
              </li>
              <li>
                <GlassWater aria-hidden="true" />
                <span>
                  <strong>Changing rooms & showers</strong>Convenient facilities
                  beside the swimming area.
                </span>
              </li>
            </ul>
            <Link href="/day-outing/" className="underlined-link">
              Plan a day outing <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section
        id="dining"
        className="section-pad facility-section facility-tint"
      >
        <div className="editorial-pair">
          <div>
            <span className="eyebrow">02 / GATHER AROUND</span>
            <h2>
              Good food.
              <br />
              <em>Better company.</em>
            </h2>
            <p>
              Share local Malnad food in our covered dining hall, with seating
              for 50+ guests. It’s a place to come together between swimming,
              games and time outside.
            </p>
            <ul className="facility-facts">
              <li>
                <Utensils aria-hidden="true" />
                <span>
                  <strong>50+ seats</strong>A shared dining space for families,
                  friends and groups.
                </span>
              </li>
              <li>
                <Trees aria-hidden="true" />
                <span>
                  <strong>Plantation surroundings</strong>Greenery, garden paths
                  and places to slow down.
                </span>
              </li>
            </ul>
            <BookingLink
              href={whatsapp(
                "Hello Farmers Son Resort, please share dining arrangements, menus and options for our group.",
              )}
              kind="whatsapp"
              placement="facilities_dining"
              className="underlined-link"
            >
              Ask about dining <ArrowRight size={17} />
            </BookingLink>
          </div>
          <Photo name="resort-dining-hall" />
        </div>
      </section>
      <section id="cinema" className="section-pad facility-cinema">
        <div className="cinema-heading">
          <span className="eyebrow light">03 / EVENINGS UNDER THE STARS</span>
          <Film size={42} strokeWidth={1.2} aria-hidden="true" />
          <h2>
            A different kind
            <br />
            of <em>movie night.</em>
          </h2>
          <p>
            Private outdoor screenings bring world cinema to the countryside,
            with foreign-language films and English subtitles.
          </p>
        </div>
        <div className="cinema-grid">
          <article>
            <Film aria-hidden="true" />
            <h3>Your outdoor screen</h3>
            <p>
              Private screenings with no separate movie ticket charge. Settle
              into easy chairs, ground beds and carpets on interlock flooring.
            </p>
          </article>
          <article>
            <Utensils aria-hidden="true" />
            <h3>An evening together</h3>
            <p>
              The cinema arrangement includes a welcome drink, selected evening
              activity, dinner, non-alcoholic beverages and campfire with music.
            </p>
          </article>
          <article>
            <Music aria-hidden="true" />
            <h3>Make plans for the night</h3>
            <p>
              Ask about movie dates, live cricket on the big screen and karaoke.
              The resort team can share the current schedule.
            </p>
          </article>
        </div>
        <div className="cinema-booking">
          <p>
            <strong>
              The screening is complimentary with the required dinner and
              activity package.
            </strong>{" "}
            Guests must purchase that package to attend; ask the resort for its
            current price and schedule.
          </p>
          <BookingLink
            href={whatsapp(
              "Hello Farmers Son Resort, please share your drive-in cinema schedule, dinner/activity package price and how to join the WhatsApp schedule-update group.",
            )}
            kind="whatsapp"
            placement="facilities_cinema_schedule"
            className="btn btn-gold"
          >
            Get cinema schedule <ArrowRight size={17} />
          </BookingLink>
        </div>
      </section>
      <section id="more-outdoors" className="section-pad facility-section">
        <Heading
          label="04 / KEEP EXPLORING"
          description="Spend a little more time outside, at your own pace."
        >
          More ways to
          <br />
          <em>enjoy the outdoors.</em>
        </Heading>
        <div className="outdoor-options">
          <article>
            <Bike size={32} aria-hidden="true" />
            <h3>Bike rentals & cycle tours</h3>
            <p>
              Explore the surroundings by bicycle. Ask the team about available
              bikes, routes and rental arrangements for your visit.
            </p>
          </article>
          <article>
            <Trees size={32} aria-hidden="true" />
            <h3>Picnic by the backwaters</h3>
            <p>
              Make time for a peaceful backwater picnic. Contact the resort to
              arrange your outing and discuss access and what to bring.
            </p>
          </article>
        </div>
        <div className="action-row">
          <BookingLink
            href={whatsapp(
              "Hello Farmers Son Resort, I would like details about bike rentals, cycle tours or a backwater picnic for our visit.",
            )}
            kind="whatsapp"
            placement="facilities_outdoors"
            className="btn btn-gold"
          >
            Plan an experience <ArrowRight size={17} />
          </BookingLink>
          <Link href="/activity-tariffs/" className="underlined-link">
            Explore activities & tariffs <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}

export function Recognition() {
  return (
    <section
      className="section-pad recognition"
      aria-labelledby="recognition-title"
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">PART OF OUR STORY</span>
          <h2 id="recognition-title">
            Affiliations &<br />
            <em>recognition.</em>
          </h2>
        </div>
        <p>Our adventure community and milestones along the way.</p>
      </div>
      <div className="recognition-grid">
        <article>
          <a
            href="https://www.atoai.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="recognition-logo"
          >
            <Image
              src="/images/recognition/atoai.png"
              alt="Adventure Tour Operators Association of India (ATOAI)"
              width={664}
              height={376}
              sizes="220px"
            />
          </a>
          <span className="eyebrow">AFFILIATION</span>
          <h3>Allied member of ATOAI</h3>
          <p>Adventure Tour Operators Association of India.</p>
        </article>
        <article>
          <a
            href="https://www.travelmyth.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="recognition-logo"
          >
            <Image
              src="/images/recognition/travelmyth.jpg"
              alt="Travelmyth"
              width={1920}
              height={458}
              sizes="220px"
            />
          </a>
          <span className="eyebrow">2020 RECOGNITION</span>
          <h3>Top 10 in Sakleshpur</h3>
          <p>
            Recognised among the top 10 accommodations in Sakleshpur by
            Travelmyth in 2020.
          </p>
        </article>
        <article>
          <a
            href={business.reviews}
            target="_blank"
            rel="noopener noreferrer"
            className="recognition-logo"
          >
            <Image
              src="/images/recognition/tripadvisor.svg"
              alt="TripAdvisor"
              width={120}
              height={107}
              unoptimized
            />
          </a>
          <span className="eyebrow">2019 RECOGNITION</span>
          <h3>Certificate of Excellence</h3>
          <p>Awarded the TripAdvisor Certificate of Excellence in 2019.</p>
        </article>
      </div>
    </section>
  );
}
