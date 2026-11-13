# Owner reference cards: stay pricing refresh

The owner's four supplied promotional cards supersede the earlier WordPress data for these categories:

- Premium Pinewood Cottage: ₹2,200/person; 300 sq. ft.; two queen-size beds; attached bathroom; hot water; TV + DTH; generator backup; good mobile network; no Wi-Fi.
- Bamboo Cabin Room: ₹1,700/person; 200 sq. ft.; one queen-size bed; suitable for two adults and one child; TV + DTH; private restroom approximately 10 metres away; no attached bathroom; hot water; generator backup; good mobile network; no Wi-Fi.
- Army Tent Stay: ₹1,700/person; seven-sharing tent and two three-sharing tents; individual cot beds; fans and air coolers; private restrooms nearby/outside the tents; no attached bathroom; hot water; generator backup; good mobile network; no Wi-Fi.
- Bamboo Dormitory – 5 Sharing: ₹1,700/person/day; five individual beds; bamboo-style interiors; coffee plantation surroundings; dedicated private restroom next to the room; no attached bathroom; hot water; generator backup; good mobile network; no Wi-Fi.

Only the dormitory card specifies a day basis. No night/day basis is invented for the other three prices, and no tax, meal or activity-inclusion claims are added to these cards.

Two existing categories have no new reference: Alpine Tent Camping (existing ₹1,575/person retained) and Mercedes Car Stay (price on enquiry retained). Owner was asked for updated details; these categories remain visible rather than being removed or assigned invented prices.

`lib/site.ts` is the single source of current stay prices, bathroom arrangements and occupancy. The home cards, accommodation cards, comparison table and Activities & Tariffs prices all consume it. The former ₹1,785 shared rate and cottage-rate-on-enquiry copy are replaced. Stay anchor IDs and page URLs are preserved, and no day outing/paid-activity prices change.

Full cards use original local resort photos, a prominent price and amenity icons with readable HTML labels. Desktop uses side-by-side photos/details; mobile stacks them. Existing interior photos remain behind “See inside.” Book Now opens a category-specific WhatsApp message; it does not claim a reservation is confirmed. Below the full cards, external links point to the owner's Instagram and YouTube accounts without third-party embeds or unrelated example photos.

This change is a new PR. It does not alter WordPress or DNS, merge itself or deploy without approval.

## Pepper Trail replacement

The owner subsequently replaced Mercedes Car Stay with Pepper Trail Room – 2 Sharing, ₹2,000/person. Its double bed, plantation window views, wooden seating/table, mirror/shelf, attached modern bathroom with geyser/hot water, naturally refreshing surroundings, private sit-out and wooden ceiling are taken directly from the owner's supplied description. No air conditioning is inferred from the snowflake emoji. The booking selector, accommodation metadata, cards, comparison and tariffs all reflect this replacement. Car-stay copy, the former fragment alias, gallery entries and the two public car-stay photographs are removed. Alpine is the only category still awaiting an updated reference.

The owner supplied the original 900×1600 JPEG inside `myzip_1794577587.zip`. It is now included byte-for-byte at `/images/pepper-trail-room.jpg`, with its source SHA-256 recorded in `lib/media.json`. The portrait collage renders at its original aspect ratio on desktop and mobile so the entrance, bedroom and bathroom are all visible. It also appears in the accommodation gallery. No photo remains outstanding.

Instagram and YouTube links are present on every stay card, including the home cards; they link to the resort accounts rather than claiming to be category-specific videos.
