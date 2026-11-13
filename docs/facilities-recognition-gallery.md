# Facilities, recognition and expanded gallery

The owner approved the read-only audit follow-up: add a Facilities & Experiences menu/page, restore the cinema/facility/rental/picnic details, place affiliation and historical awards on About Us with logos, and add useful remaining original photographs to the gallery. Google configuration stays deferred. No landline, blog commenting or direct contact form is added.

## Facilities & Experiences

The new `/facilities-experiences/` page has its own metadata, main/mobile/footer navigation entry, HTML directory listing and canonical sitemap entry (107 indexable URLs; preview sitemap stays empty).

- Swimming: 25 × 50 ft pool, changing rooms, showers/restrooms and the existing water-slide/plunge-pool offering.
- Dining/shared spaces: covered dining hall with 50+ seating, local Malnad food and plantation setting.
- Cinema: private outdoor world-cinema screenings with English subtitles; easy chairs, ground beds and carpets on interlock flooring. The welcome drink, selected evening activity, dinner, non-alcoholic beverages and campfire/music are described as the cinema arrangement. The required purchase of the dinner/activity package is explicit; no unconditional free-screening claim, ticket sale, show date or price is invented. The WhatsApp schedule button asks the team for dates, package price and joining its schedule-update group.
- More outdoors: bike rentals/cycle tours and backwater picnics, with direct WhatsApp planning and the existing Activities & Tariffs link.

The owner confirmed these source details. Photos remain local; external logos and WordPress are not runtime asset dependencies. The longer navigation uses the existing right-hand dropdown through 1480px to avoid crowded/wrapping links, and a full horizontal menu above it.

## About Us: affiliations and historical recognition

Three separate cards display Allied member of ATOAI, Travelmyth top-10 Sakleshpur recognition **2020**, and TripAdvisor Certificate of Excellence **2019**. The historical years are visible and retained in the text. These are platform/association logos alongside the owner-confirmed claims; no award certificate or new current-year badge is fabricated.

Logo sources are recorded with SHA-256 in `lib/recognition-logos.json` and checked by build validation:

- [ATOAI official website logo](https://atoai.org/public/upload/atoai/images/logo.png). WordPress's `ATOAI.jpg` actually depicts “2018 Year of Indian Adventure”; it is not reused as the membership logo.
- [Travelmyth official press logo](https://www.travelmyth.com/images/press/travelmyth_logo.jpg), available from its [press page](https://www.travelmyth.com/press).
- TripAdvisor owl SVG already used in the WordPress About page's social link; now stored locally. The recognition card links to the existing resort TripAdvisor page.

## Gallery additions

Eleven distinct/alternate original photos were downloaded from the WordPress sources, resized within the existing pixel budget and saved as WebP. Source URLs, original dimensions and hashes are recorded in `lib/media.json`. The gallery grows from 27 to **38** photographs.

Added: plantation path, garden statue, three additional pinewood bedroom views, cottage toilet, bamboo room interior, bamboo dormitory exterior, army-tent cot beds, camping restroom door and netted garden passage. Captions describe the actual images rather than copying mismatched WordPress alt text.

Three source images already present under different filenames and one near-duplicate activity-area image are not duplicated. Decorative theme icons, the 2018 promotion graphic and intentionally removed car-stay photos are not added. Pepper Trail remains intact.

## Validation and release boundary

Validation covers original logo/video retention, 204 inventoried legacy paths, 160 redirects, 57 query permalinks, archives/RSS/indexing, source image hashes, local logo hashes and meaningful asset metadata. Browser coverage includes the new navigation at 390/1280/1600px, factual facility content and WhatsApp schedule message, historical year labels and actual logo loading, plus new gallery lightbox selection. Existing viewport and accessibility checks now include Facilities and About Us.

No Google tags, DNS, WordPress content, Hostinger settings or other deferred features are changed. This is a new PR for owner review; no merge/deployment occurs without approval. PR #7's separate removal of the two bottom accommodation cross-links is not folded into this change.

The first gallery row loads eagerly, with the first image at high priority, so thumbnails visible beneath the filters do not wait for native lazy-load scheduling. Remaining gallery images stay lazy-loaded. Additional garden photographs use the existing Nature filter rather than introducing a redundant category.
