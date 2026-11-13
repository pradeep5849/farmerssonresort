# Phase 1 WordPress → Next.js content parity (PR #3)

Audited on 13 November 2026 (India time). Baseline: merged PRs #1/#2 on `main`. Sources were fetched read-only from the live WordPress homepage, `/about-us/`, `/activity-tariffs/`, `/gallery-pinterest/`, `/contact-us/` and `/faq-page/`, together with PR #2's post/taxonomy/URL inventories. No WordPress files, database, DNS or Hostinger configuration were changed.

## Comparison

| Area / WordPress source | Baseline web app | PR #3 result | Status / confirmation |
| --- | --- | --- | --- |
| Home: resort story, rustic/budget positioning, pool, activities and stays | Premium homepage and original photos present | Preserved; adds clear Book a Stay, Day Outing, Group Booking, Call and WhatsApp paths | Implemented; no luxury or new facility claims |
| About Us: location in Kittaganamane, coffee-country setting, family/group welcome | Present | Preserved; welcome video now app-local | Implemented |
| Pinewood cottages: veranda, TV, attached western bathroom, shower/geyser | Present | Preserved; interior photo and six-way comparison added | Capacity, current rate and exact package inclusions need confirmation |
| Bamboo cabins: balcony, TV, separate restrooms below rooms reserved for group | Present | Comparison and original restroom photographs added | Capacity and allocation need confirmation |
| Bamboo dormitory: cots/bunks, fan/cooler, separate group-exclusive restroom | Present | Preserved and compared | Group capacity and bed allocation need confirmation |
| Army tents: weatherproof, single beds, fan/cooler | Present | Interior image and comparison added | Capacity, bathroom arrangements and allocation need confirmation |
| Alpine tents: two-sharing, separate restroom within camping compound | Present | Preserved, compared; published ₹1,575/guest incl. GST retained | Confirm current rate, meals and activities |
| Mercedes car stay: converted bed, secured compound, separate restroom | Present | Interior image and comparison added | Capacity and rate need confirmation |
| Published ₹1,785 for bamboo cabins/dormitory/army tents | Broad tariff card present | Category comparison makes attribution clear; GST included | Dates, allocation and inclusions confirmed on enquiry |
| Published ₹2,310, category unlabelled | Deliberately not assigned | Remains unassigned | Business confirmation required; no cottage rate invented |
| Package meals/check-in/check-out/exclusions | Not clearly specified by the source | Explicit enquiry guidance added | Business confirmation required |
| Indoor games: PlayStation, mini golf, human snake and ladder, giant chess, chess, carrom, snake and ladder, Ludo, table tennis, Connect Four | Partial summary | Full published included list added | Confirm chosen package, equipment and timings |
| Outdoor games: cricket net, volleyball, football, badminton, basketball ring, children’s play, soft play/riders, gym | Partial summary | Full published included list added | Current operation, age/supervision conditions on enquiry |
| Light adventure: shooting, archery, sumo suit, trampoline | Partial | Full published included list added | Staff availability and restrictions need confirmation |
| Rope courses: wooden obstacle, vertical net, balancing plank, tyre swing, monkey tail, horizontal net, Burma loop, wall climbing | Generic summary | Individual published names restored | Timings/restrictions on enquiry |
| Pools, slide, rain dance and mud volleyball | Present | Included catalogue expanded, original pool/slide photos added | Confirm access for the selected package |
| Children’s pool, water games, flush volleyball and R3 racing (homepage) | Not individually listed | Restored as advertised options requiring confirmation | Charges/access/operation not assumed |
| Paintball, ATV, dirt bike, zipline, cycle, trekking guide, fish spa, bullock cart, body/water zorbing and horse riding | Paid list present | Preserved with published prices and units; kept separate from included games | Staff and timing conditions retained; “2 slabs” still requires clarification |
| Backwater games “₹1,350* for 7 riders” and separate min-10 group wording | Mentioned only | Published wording and ambiguity documented in arranged experiences | Price basis, riders, minimum group and transport must be confirmed |
| Drive-in cinema, movies, live cricket, karaoke, campfire/music | Brief reference | Restored in entertainment catalogue; dinner/activity purchase condition stated | Schedule and package price need confirmation; no unconditional free movie claim |
| Cinema arrangement: welcome drink, selected activity, dinner, non-alcoholic drinks, campfire/music | Not explained | Source inclusions described specifically as the cinema arrangement | Confirm current offering; not attributed to every stay/day outing |
| Trekking, plantation/river walks, cycle tours, cave exploration | Partial | Advertised nature experiences restored | Route, supervision, conditions, timing and charges on enquiry |
| Day activities ₹1,000/guest without stay, GST extra | Tariff card only | Dedicated `/day-outing/`, original photographs, enquiry planner and paid-extra links | Arrival/departure, meals, refreshments, children’s charges and exact inclusions need confirmation |
| Custom/group enquiries | General contact only | `/group-packages/` covers corporate, school/college, family, friends, team-building and custom-adventure **enquiry categories** | No fixed group product, price, discount or facilitated programme is invented |
| Gallery | 23 resort photos and 34 journal images | All preserved; five additional original resort photos optimized and integrated; gallery now 28 resort images | Existing 41 broken `blob:` references in an old article remain unrecoverable without originals |
| Original welcome film + embedded audio | Remote WordPress URL | Exact original MP4 stored at `public/videos/resort-welcome.mp4`; local poster, controls, playsinline, no autoplay; old media path redirects locally | Repository/local playback verified; actual Hostinger publication awaits approved deployment |
| Welcome audio | Original MP4 has AAC audio; no standalone file discovered | Original audio bytes retained, not removed/muted/replaced; unmuted browser decoding tested | No invented/replacement audio; physical-device listening remains a release check |
| Contact, address, phone, WhatsApp, email and directions | Present | Preserved; richer enquiry planner | Verified contact values unchanged |
| Enquiry planner | Arrival, combined guests, stay choice | Visit type, check-in/out, adults, children, stay and optional group; date/count validation; correct WhatsApp message | Enquiry only; no fake live availability or payments |
| Testimonials | Two source excerpts | Preserved; adds Gangadhara HG’s complete opening sentence from homepage | Truncated remainder is not completed or invented; no rating/aggregate fabricated |
| FAQs | Ten source FAQs | Preserved | Source travel advice retained; current local access should be checked by visitors |
| Articles/categories/tags/archives | PR #2 preserved 22 posts and 72 archive pages | Preserved | No original post slug, membership or archive removed |
| URLs, canonical, RSS, redirects and tracking parameters | 204 audited paths, 155 explicit redirects, 57 query permalinks | All retained; adds original-video redirect (156 explicit rules); canonical remains apex | Hidden historical URLs still require Search Console/log review before domain cutover |
| XML sitemap / robots | 104 canonical pages in indexable build; empty preview sitemap | Extends to 106 with two new landing pages; preview remains noindex | No live indexing setting changed |
| Google Ads / GA4 | Consent-gated contact clicks | Adds stay/day/group intent; valid planner submission only; no dates/counts/message text sent | Measurement IDs/account settings unchanged; clicks are not confirmed bookings |
| Browser QA | Previously unavailable | Local Chromium now available and exercised | See `phase1-validation.md` for actual results and limitations |
| StayPunch | Not implemented | Typed, validated enquiry model and message formatter provide an adapter boundary | No Phase 2 APIs, availability calendar, payment or booking-confirmation system added |
| WordPress demo shop/account/cart, generic demo stays and foreign-location URLs | Relevant permanent redirects from PR #2 | Preserved | Nonfunctional theme placeholders are not recreated as fake services |

## Decisions needing the business

1. The ₹2,310 category, current stay rates and whether prices are per guest per night or another duration.
2. Capacity and bed allocation for cottages, cabins, dormitory, army tents and car stay; army-tent bathroom access.
3. Actual check-in/out and day-visit hours; menus/refreshments, inclusions, exclusions and cancellation/deposit rules.
4. Children’s ambiguous “below 12 years or above 3 ft” wording, exact age/height/charge rules and activity supervision restrictions.
5. “2 slabs” duration/circuit; backwater price/rider/minimum-group conditions; activity availability and opening times.
6. Group prices/discounts, school-trip supervision, facilitated team-building availability and any transport requirements.
7. Cinema schedule and current dinner/activity arrangement price; full text of the truncated testimonial if desired.
8. Captions/transcript for the original welcome film. Audio is preserved; no speech/captions were invented.
9. Search Console/log exports for historical orphan URLs and original files for the already-broken `blob:` images.

All ambiguous information is either excluded from a definitive claim or presented as something to confirm with the resort. The original WordPress site stays intact until a separately approved cutover.
