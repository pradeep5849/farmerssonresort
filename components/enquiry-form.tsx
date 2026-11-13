"use client";
import { useState } from "react";
import { whatsapp } from "@/lib/site";
import BookingLink from "./booking-link";
export default function EnquiryForm() {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [stay, setStay] = useState("Help me choose");
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const href = whatsapp(
    `Hello Farmers Son Resort, I would like to enquire about ${stay.toLowerCase()} for ${guests} guests${date ? ` arriving on ${date}` : ""}. Please share availability, current rates and inclusions.`,
  );
  return (
    <div className="enquiry-form">
      <h3>Make it your kind of getaway.</h3>
      <div className="form-fields">
        <label>
          Arrival date
          <input
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label>
          Guests
          <select value={guests} onChange={(e) => setGuests(e.target.value)}>
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Stay preference
          <select value={stay} onChange={(e) => setStay(e.target.value)}>
            {[
              "Help me choose",
              "Pinewood cottages",
              "Bamboo cabins",
              "Bamboo dormitory",
              "Army tents",
              "Alpine tents",
              "Car stay",
              "Day visit",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <BookingLink
        href={href}
        kind="whatsapp"
        placement="enquiry_form"
        className="btn btn-gold"
      >
        Continue on WhatsApp ↗
      </BookingLink>
      <p>
        This opens WhatsApp with your choices. Availability and booking are
        confirmed directly by the resort.
      </p>
    </div>
  );
}
