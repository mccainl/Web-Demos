# Customer changes and independent imagery — 26 December 2026

Revision 2026122608 implements the customer's heading correction and cooperation page on all eight sites, and the owner's explicit rejection of identical vehicle photography. The current handoff is docs/taxi-client-handoff.md. Brabotax remains the content/journey reference; each brand retains its own visual identity.

## Delivered source changes

- Assurance headings now read Waarom [brand], including Waarom Roermondse Taxi.
- Every site has a complete samenwerking.html page explaining the customer-confirmed partnership with Goedkopetaxi24.nl. Homepage/about strips and footer links make it discoverable. Each page uses its brand's typography, palette, photo, location/context and existing request path. It makes no invented claims about platform popularity, traffic, rankings, membership, fleet or dispatch integration.
- Eight independent OpenAI photographs replace the shared sedan/canal imagery throughout active HTML/CSS and the collection. Vehicle, setting, view, lighting and palette differ. Full 1536px WebPs are 128–365KB; 640px derivatives are 35–82KB and 960px derivatives are 61–165KB. DOM images use srcset/sizes; new filenames avoid stale media cached under the old assets. No heavy animation dependencies or video/audio were added.
- Source prompts used the OpenAI ChatGPT image tool. Its exact model/version, subscription usage accounting and credit debit were not exposed. No Higgsfield image model or new paid service was used. Media hashes/provenance are in taxi-media-2026-12-26.json. The images are illustrative, not the customer's actual fleet or verified town photography.

| Brand | Independent visual direction |
| --- | --- |
| Roermondse Taxi | Graphite fastback, river plaza, navy/brass blue hour, rear-side view |
| Taxi Helden | Bronze estate, rural lane/fields, golden morning, forest/cream |
| Taxi Sevenum | Pearl-white crossover, garden/woodland, soft daylight/sage |
| Taxi Arcen 24 | Silver estate, hotel courtyard, dusk hospitality/burgundy |
| Venrayse Taxi | Cobalt electric hatchback, railway forecourt, cool architectural morning |
| Venlose Taxi | Copper electric crossover, contemporary urban brick/steel, graphic city mood |
| Groepsvervoer24 | Ivory passenger minibus, park entrance, golden afternoon/sand/olive |
| Uitgaansbusje | Burgundy passenger van, concert-hall evening, warm wine/stage reflections |

## Tariff work: not yet activated

The customer supplied €4.50 start + €1.75/km. Mário requested a message to ask whether this includes VAT and whether it applies to all eight sites, specifically groups and evening transport. Those answers are pending. Do not invent them or interpret absence of an answer as confirmation.

A tested one-way distance-entry calculator and optional template are prepared, with input validation, decimal-comma support, cent rounding and stale-result clearing. Settings explicitly keep it unpublished. 10 km yields €22.00. It does not currently calculate road distances between addresses. Automatic address routing is not implemented and would require a separately verified production integration; no demo routing services were added. There is no payment, automatic invoice, instant confirmation or message delivery.

This release completes heading/partnership/imagery work. It does **not** complete the public fare-calculator request until the customer supplies the missing tariff answers and the applicable distance workflow is agreed/implemented. Keep this distinction in customer updates.

## Verification and release evidence

Local checks cover every page, unique media across brands, responsive asset presence, partnership links, heading corrections, no decorative arrows/emoji, tariff gate, request fixtures and all generators. Each site now contains 14 public pages plus a branded 404. Deployment/source IDs, live-file comparisons and browser observations will be recorded after publication in this record and taxi-current-release.json. Existing DNS/mail/security settings must remain unchanged.

The review does not certify subjective beauty, physical iPhone/Safari behaviour, field performance or the customer's final business details. External platform uptime was not established by the research tool; the domain is linked as explicitly supplied by the customer.
