# Seven taxi website concepts

Prepared 23 December 2026 for owner/client design review. This is the first concept release; January revisions and client approval remain pending. The existing Roermondse Taxi website is unchanged.

| Website | Concept direction |
| --- | --- |
| taxihelden.nl | Warm ivory, copper, local journeys and a layered photographic hero |
| taxisevenum.nl | Quiet forest green, reversed hero composition and everyday journeys |
| taxiarcen24.nl | Burgundy, sand and a tall panoramic arch |
| venraysetaxi.nl | Ivory/navy itinerary composition for stations, work and onward travel |
| venlosetaxi.nl | Dark urban typography and copper accents |
| groepsvervoer24.nl | Sage/forest group planning, group-size selectors and shared journey cards |
| uitgaansbusje.nl | Warm night palette, group outings and optional return journeys |

Collection: https://mccainl.github.io/Web-Demos/taxi-collection/

Responsive review: https://mccainl.github.io/Web-Demos/taxi-review/

Each concept lives in clients/<domain-name>/ with a matching GitHub Pages copy in concepts/<domain-name>/. The two Python builders are the source for shared structure, design variants and the review pages. Run the builders before checks and keep both outputs aligned. Source contains no private commercial arrangement, customer address or infrastructure identifiers.

## Scope and truthful presentation

Every page is explicitly labelled Websiteconcept. Placeholder copy describes requestable journeys without invented fares, operating hours, licences, fleet capacity, testimonials or guaranteed availability. The selected passenger count does not guarantee a vehicle; the operator confirms the transport arrangements. Concepts are noindex in HTML, robots.txt and Vercel response headers until approval for launch. This is a concept disclosure, not a paid SEO deliverable.

Ride requests collect pickup, destination, Amsterdam-local date/time, persons, trip type, name and an optional later return journey. Visitors review their details, then choose to open WhatsApp to the same already published business contact +31 6 87511403 and send the message themselves. No real request was sent during QA. There is no database, storage, email delivery, fare engine, payment, invoice or dispatch automation. SEO, Mollie/payment integration and email purchases remain separate later work.

No third-party packages, scripts, trackers or remote fonts were added. Trip data is rendered via textContent and encoded only into the fixed WhatsApp URL; it is not sent by entering or reviewing it. Form controls stay disabled until handlers are attached, and the CSP blocks native form submission. No new secrets, certificate payloads or cryptographic code were introduced. Existing HTTPS and protections remain.

## Visual sources and motion

Reuse of the existing OpenAI-generated taxi-concept city and car WebP artwork. These are illustrative images, not actual photographs of the towns or fleet, disclosed on every page. No paid video or new image generation was used. Font files and their existing licences are copied with the pages. Hero depth comes from live CSS perspective/layers, drifting artwork, route movement and pointer response. It is not a scanned or navigable 3D city. Motion has a pause control, reduced-motion CSS fallback and offscreen/hidden-tab suspension. Mobile uses a single-column hero and native 16px form inputs without blocking browser zoom.

## Verification

`python docs/test_seven_concepts.py`: HTML structure, labels, unique IDs, anchors, local assets, correct per-domain branding, concept indexing state, source parity and JavaScript syntax checked on all seven.

`node docs/test_seven_booking.cjs`: all seven pass synthetic request-review, fixed WhatsApp recipient, encoding, literal-text rendering, edit invalidation, return-trip validation, future Dutch time and whitespace rejection. No messages are submitted by this test.

All seven initial production deployments reached READY. Each custom-domain page was independently opened in Chrome: expected title/headline, enabled form, no page-width overflow at desktop, and no broken completed images. The first responsive pass checked 320/390/768/1280 review frames (actual inner widths 289/359/737/1249). Arcen's long service name caused phone overflow; the shared mobile service layout was corrected to stacked rows. The other six passed that initial pass. Final follow-up results should accompany the handoff; do not infer physical phone testing or Lighthouse scores from these browser checks.

Physical iPhone/Safari, screen-reader certification and real operator receipt of a booking remain unverified. These concepts are review-ready, not approval of final business content or automated booking/payment functionality.

## Final browser follow-up

Reviewed CSS revision 2: all seven passed the two narrow follow-up layouts (actual content widths 289 and 359px), with scrollWidth equal to clientWidth. The original 737/1249px tablet/desktop checks passed before the mobile-only layout refinement. Every custom-domain form produced the expected review and fixed WhatsApp destination; no WhatsApp link was opened or message sent. Enter-key submission focused the review heading. Editing invalidated the prepared link. Uitgaansbusje's 9+ group selection and next-day return request appeared correctly in the review. Service and group-size controls synchronized with the form. Mobile menu opening and Escape/focus return passed. The inspected page console showed no page-origin errors; extension metadata errors were excluded.

All seven custom domains returned HTTPS 200 with the form, CSP and deliberate concept noindex header. All seven HTTP addresses and all seven www addresses returned 308 to the canonical HTTPS homepage. All seven refined Vercel deployments reached READY. The collection contains seven correctly targeted concept cards; final collection links were opened/inspected. No broken completed images were observed. Source checks remain scoped as described above; these are not physical-phone, Lighthouse or full accessibility certification results.
