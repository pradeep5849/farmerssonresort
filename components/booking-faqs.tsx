import { Heading } from "./sections";
import BookingLink from "./booking-link";
import { business, whatsapp } from "@/lib/site";

export default function BookingFaqs() {
  return (
    <section
      className="section-pad booking-faqs"
      aria-label="Booking information"
    >
      <Heading label="BEFORE YOU BOOK">
        Booking <em>information.</em>
      </Heading>

      <div className="faq-list">
        <details>
          <summary>What are the stay check-in and check-out times?</summary>
          <p>
            Check-in is at {business.stayCheckIn}. Check-out is at{" "}
            {business.stayCheckOut} the next day.
          </p>
        </details>
        <details>
          <summary>What are the day-outing hours?</summary>
          <p>Day outings run from 10 am to 5 pm.</p>
        </details>
        <details>
          <summary>How do I book a stay?</summary>
          <p>
            Choose a stay and select Book Now. This opens WhatsApp with the stay
            name, so you can discuss dates and availability directly with the
            resort.
          </p>
        </details>
        <details>
          <summary>Does Book Now confirm my reservation immediately?</summary>
          <p>
            No. Book Now and the online planner send an enquiry to the resort
            through WhatsApp. The resort team confirms availability and booking
            arrangements directly.
          </p>
        </details>
        <details>
          <summary>
            Are the displayed stay prices per room or per person?
          </summary>
          <p>
            The displayed starting prices are per person per day. Confirm
            availability and your final quote with the resort team before
            booking.
          </p>
        </details>
        <details>
          <summary>Which stays have an attached bathroom?</summary>
          <p>
            Premium Pinewood Cottage and Pepper Trail Room have attached
            bathrooms. Bamboo Cabin Room has a private restroom approximately 10
            metres away; Bamboo Dormitory has a dedicated private restroom next
            to the room. Army-tent restrooms are outside the tents, and Alpine
            Tent Camping uses separate restrooms within the camping compound.
          </p>
        </details>
        <details>
          <summary>
            Where can I confirm children’s charges and cancellation terms?
          </summary>
          <p>
            Ask the resort team for children’s charges, meal arrangements,
            deposit requirements and cancellation terms before confirming your
            booking.
          </p>
          <BookingLink
            href={whatsapp(
              "Hello Farmers Son Resort, please share children's charges, meal arrangements, deposit requirements and cancellation terms for my visit.",
            )}
            kind="whatsapp"
            placement="booking_faq"
            className="underlined-link"
          >
            Ask the resort team →
          </BookingLink>
        </details>
      </div>
    </section>
  );
}
