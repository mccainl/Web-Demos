# Eight taxi websites — customer brief and agent handoff

Updated: 27 December 2026, Europe/Amsterdam. Current source asset revision: **2026122701**. Start with [the latest quality/handover record](taxi-quality-and-handover-2026-12-26.md) and [verified target catalogue](taxi-projects.json). This document supersedes older taxi **design-direction** notes. Release evidence is separate: source preparation is never proof of deployment.

## Start here

Repository: https://github.com/mccainl/Web-Demos (MCC account, main branch). Real Roermond website: https://roermondsetaxi.nl/. Customer concept collection: https://mccainl.github.io/Web-Demos/taxi-collection/. All-eight-site / all-page responsive inspection utility: https://mccainl.github.io/Web-Demos/taxi-review/ (layout simulation, not physical-device certification).

**Reference chosen by the customer: https://www.brabotax.nl/**. The customer mentioned it repeatedly. Mário explicitly requested a substantially closer implementation, with Roermondse Taxi branding and MCC quality, and required the result on the actual domain. Broad inspiration alone was rejected.

## What the customer communicated

- The earlier sites felt bare/too simple and did not convey enough trust to local visitors.
- Use Brabotax's concept to make the sites feel substantial and professional.
- Show a complete concept first, so the customer can then provide texts and confirm the page list.
- Mário requires all eight websites to follow the same direction, and a durable repo handoff so another agent can continue without rediscovering the brief.
- The eighth site is Uitgaansbusje. Group and nightlife concepts need group sizes and an optional return trip, including journeys returning after midnight.

These are paraphrased requirements from the supplied customer conversation and Mário's instructions. Do not publish private chat screenshots, financial arrangements or unrelated customer details in this public repository.

## Required visual and content direction

Use this reference architecture as the complete-content baseline, adapting visual composition to each brand profile:

1. White header, compact wordmark, accessible Diensten dropdown, supporting navigation, phone shortcut, rounded gold request CTA.
2. Compact centred heading above a central two-column booking form and pale benefits panel with a gold top rule, over a photographic navy city background.
3. Dark contact feature, then compact trust rows on a warm unified strip. The owner rejected the earlier tall white card stacks on 26 December; that layout is superseded. Trust comes from clear factual process, never invented reviews.
4. Photo-led bento service cards; substantial tariff explanation; photographic factual band.
5. Destination links suited to the site's services; local coverage or group pickup planning; practical/business information.
6. Full-width native FAQ accordions, photographic closing CTA and a complete five-column footer.

Owner correction, 26 December: **decorative arrows and emoji-style icons are prohibited**. Remove Unicode arrow glyphs from links, CSS pseudo-elements, the MCCAI credit and review surfaces. Keep links typographic with subtle underlines and deliberate spacing. Functional controls such as route swapping may use a consistent inline SVG; disclosure state uses a CSS plus/minus, never an emoji glyph. The visual regression rule in docs/taxi_visual_rules.py runs through the existing CI handover check. Do not silently substitute another decorative arrow.

Use each brand’s recorded palette and display typography with self-hosted Inter for controls; preserve careful spacing, rounded controls, readable mobile typography, dimensional image/card depth and restrained background motion. Maintain pause controls, reduced-motion handling, keyboard focus, touch targets, visible labels and progressive enhancement. No autoplay audio/video, heavy 3D dependencies, decorative loading blockers or external font trackers. Strong MCC polish includes fast and reliable interactions.

Canonical MCC engineering/design instructions are in the authorized [MCC repository AGENTS.md](https://github.com/mariocarloschaves/MCC/blob/main/AGENTS.md) plus [frontend](https://github.com/mariocarloschaves/MCC/blob/main/agent-skills/frontend.md), [performance](https://github.com/mariocarloschaves/MCC/blob/main/agent-skills/performance.md), [design system](https://github.com/mariocarloschaves/MCC/blob/main/docs/design-system.md), [creative quality](https://github.com/mariocarloschaves/MCC/blob/main/docs/creative-quality-standard.md) and [content lifecycle](https://github.com/mariocarloschaves/MCC/blob/main/docs/content-lifecycle.md). Read applicable current instructions when changing the implementation; this handoff records the customer-specific direction.

Latest owner correction: **the seven related websites must not look like copies of Roermondse Taxi or of each other**. Brabotax remains the reference for complete content, service clarity and a usable request journey; it is not an instruction to repeat Roermond's palette and exact composition everywhere. Apply the distinct profiles in [taxi-brand-identities.json](taxi-brand-identities.json), the shared identity component and per-brand CSS under docs/taxi-identities/. Roermond keeps its existing navy/gold visual design. The seven new directions deliberately vary hero composition, palette, display typography, image framing, service layout, page order, wordmark and inner-page styling. Preserve the customer-specific content and request logic; do not restore the earlier sparse templates.

Latest owner correction, 26 December 2026: remove the public footer phrase “Illustratieve AI-sfeerbeelden · Ontwerp door MCC”. Use a discreet “Website door MCCAI” credit linking to https://mccai.nl/ on every page. Keep accurate alt text and media provenance in the project notes; do not describe illustrative material as an actual fleet or location. The owner also rejected the empty white trust/business cards and oversized care icon. Use photographic service panels, tighter mobile spacing, compact assurances, and a dark split-image business section. These corrections extend the Brabotax structure and take precedence over older screenshots.

Use original copy and approved/owned media. Do not copy Brabotax's logo, photos, exact copy, testimonials, prices, app, tracking, customer account, dispatch or business claims. The existing OpenAI-generated taxi/city WebPs are illustrative, not verified fleet or town photographs; retain that provenance in project notes and accurate image descriptions. Replace with actual client photography if supplied and authorized.

## Sites and content boundaries

| Site | Source folder under clients/ | Concept focus |
| --- | --- | --- |
| https://roermondsetaxi.nl/ | roermondsetaxi | Roermond; regular, airport, business, care |
| https://taxihelden.nl/ | taxihelden | Helden/Peel en Maas; local, airport, business |
| https://taxisevenum.nl/ | taxisevenum | Sevenum; daily, leisure, airport |
| https://taxiarcen24.nl/ | taxiarcen24 | Arcen; local, visits/leisure, airport |
| https://venraysetaxi.nl/ | venraysetaxi | Venray; station, business, airport |
| https://venlosetaxi.nl/ | venlosetaxi | Venlo; city, business, airport |
| https://groepsvervoer24.nl/ | groepsvervoer24 | Family/friends, teams/business, joint travel; 9+ request option |
| https://uitgaansbusje.nl/ | uitgaansbusje | Concerts/events, nights out, occasions; 9+ request option |

Roermond's four service categories, 24/7 reachability and six named airports were supplied in the earlier customer materials. Airports: Eindhoven Airport, Maastricht Aachen Airport, Düsseldorf Airport, Airport Weeze, Schiphol, Brussels Airport. Do not propagate those exact operational promises to the other seven without confirmation. A brand containing “24” alone is not proof of 24/7 availability. The other seven service texts are proposals for customer review, not independently verified operations.

The business contact already used and approved across the eight sites is +31 6 87511403 / https://wa.me/31687511403. Confirm requested changes against the customer, never substitute MCC's number. Tariff groups and VAT inclusion were confirmed on 27 December and are recorded below. No verified email/legal identity/fleet sizes/ratings/years in business/certifications are available for the seven; never fabricate them.

## Actual request behaviour

- Route → personal details → review → explicit WhatsApp handoff. No request is sent by viewing or submitting the local form.
- Customer checks the summary and opens WhatsApp; opening transfers the encoded details to WhatsApp, where the visitor must send the message.
- Fixed approved recipient, safe textContent rendering, bounded inputs, Netherlands-local future pickup time, optional return strictly after departure. Group/night sites accept 9+ **as a request**, not a capacity guarantee.
- The seven related sites have explicit return-date/time controls. Roermond currently asks visitors to discuss a return directly; do not assume those extra controls already exist on Roermond.
- Data remains in page memory before the handoff: no local/session storage, analytics, background API submission, database or dispatch service.
- Fare indications calculate from visitor-entered one-way kilometres using the confirmed, VAT-inclusive per-brand rates. There is no automatic address-to-road-distance calculation, instant booking confirmation, payment or invoice service. Do not present these as implemented.
- Form stays disabled until scripts attach. Preserve CSP form-action none so a script failure cannot leak addresses through native GET.
- Price, availability, capacity and reservation are personally confirmed. Do not label an unsent local review as a successful booking.

## Sources and rebuilds

| Area | Edit here | Output |
| --- | --- | --- |
| Distinct brand profiles | docs/taxi-brand-identities.json | Palette, hero mode, wordmark, typography direction and homepage sequence per brand |
| Distinct brand layout/style | docs/taxi_brand_design.py and docs/taxi-identities/ | Seven individual hero compositions and identity.css on all inner pages/404s |
| Shared asset revision | docs/taxi_site_settings.py | All generators and inspection links; change once and rebuild |
| Shared inner-page heading | docs/taxi_reference_components.py / intro | Photographic inner headers on all eight sites |
| Branded recovery pages | docs/taxi_error_page.py | All client and preview 404 pages, each with MCCAI credit |
| Roermond concept markup | docs/build_roermond_concept.py | concepts/taxi-concept/*.html |
| Roermond concept behaviour/style | concepts/taxi-concept/app.js, navigation.js, design.css, finish.css | copied into production by its builder |
| Roermond production adaptation | docs/build_roermond_production.py | clients/roermondsetaxi/ (14 public pages) |
| Seven brands and proposed service text | docs/seven-concept-content.json | consumed by seven-site builder; do not overwrite from old code |
| Seven page/layout generation | docs/build_seven_concepts.py, docs/taxi_reference_components.py | clients/<seven slugs>/ and matching concepts/<slug>/ |
| Seven request logic | docs/seven-booking.js | each seven-site app.js |
| Seven style/navigation baseline | concepts/taxi-concept/design.css, finish.css, navigation.js plus documented builder adaptations | each seven-site style.css/navigation.js |
| Customer hub and layout utility | docs/build_concept_hub.py | concepts/taxi-collection/, concepts/taxi-review/ |

Seven site folders contain 14 customer concept pages plus a branded 404. Public pages and link previews must not say concept. The existing noindex policy remains while customer service copy, business details and final approval are pending. Roermond production is separate, indexable and excludes review utilities/owner checklist. Do not accidentally enable indexing on the seven sites or restore public concept labels.

From repo root:

```sh
python3 docs/build_seven_concepts.py
python3 docs/build_concept_hub.py
python3 docs/test_seven_concepts.py
node docs/test_seven_booking.cjs
python3 docs/check_roermond_concept.py
python3 docs/check_roermond_concept.py --production
python3 docs/check_taxi_handoff.py
node docs/test_roermond_steps.cjs
```

If changing Roermond, first rebuild its concept and production via the two Roermond builders, then run its check in both modes and its tests against both app.js copies. Seven fixtures cover phases, safe encoding, fixed recipient, editing, swap, future times, optional next-day return and group9+. They are synthetic, not delivery tests. Structural checks cover each page's links, assets, labels, unique IDs, H1, noindex/CSP and matching concept/client sources.

## Hosting and releases

Vercel team MCC, slug mcc-0c18, team ID team_20wPErU0KyKetRib6pI5Bkeb. Existing projects match site slugs. Custom domains are already attached; DNS is at Hostnet. **Do not change DNS, mail routing, registrar, deployment protections or account permissions for a content/design update.** Existing Vercel SSO protects deployment hostnames while custom domains remain public.

GitHub Pages publishes concepts via .github/workflows/pages.yml on main. A successful Pages workflow updates the collection/review addresses only. The real domains use separate Vercel projects and must be deployed and verified separately. Vercel's Git connection previously returned repo_no_access, so authenticated files deployments were used. Do not assume a repository commit automatically updates the domains.

Release safely: verify exact project/team/domain and existing rollback deployment; run checks; commit the reviewed source; deploy clients/<slug> to that same existing Vercel project with the main commit SHA in metadata; wait for READY and no alias error; fetch actual custom-domain HTML/CSS/JS and compare against source; verify redirects, headers, linked pages and branded 404; inspect desktop/mobile layouts and harmless synthetic form journeys. Never send real test requests. Record deployment IDs, source commit, observed checks and limitations in a dated release note. Reused unchanged binary hashes are valid only when uploaded assets exist in that account.

## Customer-review readiness versus final sign-off

A complete, working, deployed concept can be sent for feedback. Final service wording, precise work areas, reachability, actual photos, legal identity/privacy retention/terms and operational pricing still require the customer's input/approval. Those dependencies must not prevent preparing a polished concept, and must not be silently presented as confirmed facts. Physical iPhone/Safari testing and real-world performance metrics require separate observation; browser width simulation is not evidence of those.

Current release evidence: [Roermond production release](roermondsetaxi-production-release-2026-12-26.md) and [seven-site release](seven-taxi-concepts.md). Read them before claiming a live version is verified.

Visual refinement record: [26 December owner corrections and release](taxi-visual-refinement-2026-12-26.md). The shared finish.css deliberately replaces the sparse card styling; do not remove it or reintroduce the old footer when rebuilding.

## Current handover delivery

Current verified releases and rollback IDs are in [taxi-current-release.json](taxi-current-release.json).

The handover package is the combination of root AGENTS.md, this brief, taxi-projects.json, the source generators and shared revision, automated checks, and the latest dated release record. The README links this entry point. `.github/workflows/verify-taxi.yml` rebuilds all eight websites, checks their links/labels/brands/footer/indexing, runs the request fixtures and rejects uncommitted generator drift. It does not publish to Vercel.

The review utility offers a site selector (all eight), a page selector (all customer pages and 404; the Roermond owner checklist is review-only), viewport widths and a link to the matching actual domain. Use it for inner pages as well as homepages. Source/preview checks do not prove an actual-domain deployment; retain the live-response comparisons and IDs in the release record.

The latest design pass extends the shared photographic language to service, booking, about, contact, tariffs, coverage, FAQ and reading pages. Trust/business white-card stacks and the giant care icon remain rejected directions. Keep legal/reading pages calm and legible. Never interpret “extremely beautiful” as permission for invented content, heavy dependencies, inaccessible effects or broken forms. Visual approval is the owner's decision; record concrete observations and unresolved content instead of declaring subjective perfection.

## Pickup sequence for the next person or agent

1. Read root AGENTS.md, this brief and the latest quality/release record. Check main and local status before editing; preserve concurrent changes.
2. Resolve the exact brand/domain/source/project in taxi-projects.json. Read the site content JSON and current pages rather than copying operational claims from another brand.
3. Edit generators/shared sources, rebuild all affected outputs, run the commands above plus both request-fixture suites. Check the CI job and generator drift.
4. Review the affected inner pages and homepage at desktop and mobile widths, keyboard/form states, reduced motion and error recovery. Do not send WhatsApp test messages.
5. Deploy the correct existing Vercel projects when authorized; verify READY, aliases, served source and headers. Record immutable deployment/source identifiers and rollback references.
6. Update this brief/release record when facts or requirements change. Keep the final client content/approval list explicit; never revive superseded designs.

No credentials or secrets belong in these public handover documents. Known pending client input is listed above and does not mean the handover documentation is unfinished. Physical-device checks, field performance and owner/client visual acceptance must remain explicitly unverified until actually observed.

Latest focused correction: [arrow-free UI release](taxi-arrow-free-release-2026-12-26.md). Earlier visual records are historical where this explicit prohibition applies.

Latest identity diversification: [seven distinct brand directions](taxi-distinct-identities-2026-12-26.md). This owner correction overrides the earlier instruction to visually match Roermond across all sites. The arrow/emoji prohibition, no empty card stacks and MCCAI footer credit remain in force.


## Latest customer changes — 26 December, revision 2026122608

The customer corrected the heading to **Waarom Roermondse Taxi**. All eight homepage assurance headings now use **Waarom [brand]**. Each site has a dedicated **samenwerking.html** page describing its customer-confirmed cooperation with https://goedkopetaxi24.nl/, linked from the footer and homepage/about strip. Present the partnership truthfully; do not invent popularity, members, rankings, platform activity, guarantees or a shared dispatch/payment system. External platform uptime was not established by the research tool. Original per-brand copy and the existing request recipient remain intact.

The owner rejected the same vehicle/photo across all sites. There are now eight independently generated OpenAI images, with different vehicles, settings, viewpoints, time of day and colour treatments. Active HTML/CSS and the collection use **assets/journey-2026122608.webp** within each brand's own folder; the identical relative name does not imply identical bytes. Media hashes/provenance are in [taxi-media-2026-12-26.json](taxi-media-2026-12-26.json). Do not restore the old shared car/canal background. Media remains illustrative, not actual fleet or verified town photography. Existing distinct palettes, layouts and fonts remain mandatory.

### Confirmed fares and active kilometre-entry calculator — 27 December 2026

The customer confirmed **all amounts include VAT**. This supersedes the earlier pending-VAT and same-rate assumptions.

| Brands | Start tariff | Per kilometre |
| --- | --- | --- |
| Roermondse Taxi, Taxi Helden, Taxi Sevenum, Taxi Arcen 24, Venrayse Taxi, Venlose Taxi | €4.50 | €1.75 |
| Groepsvervoer24, Uitgaansbusje | €8.70 | **€3.00** |

The customer's final €3.00/km correction overrides his initial €2.00/km message. Do not apply the local rate to group/night transport. Do not add VAT again or assume an unconfirmed VAT percentage.

**docs/taxi-fare-settings.json** is the rate source of truth: one group mapping per site, published true, VAT included. The Python generator embeds the right integer-cent rates and site slug in the form. Browser JS reads those values; it never guesses a local rate when configuration is absent. Both groups have arithmetic and DOM-behaviour fixtures. Examples: 10 km = €22.00 for local sites; 10 km = €38.70 for group/night, including VAT.

A complete calculator appears on each homepage, tariff page and booking page. The booking card links to its calculator. The visitor explicitly enters the kilometres for **one outward journey**; this is clearly labelled. The local calculation displays a VAT-inclusive indication and breakdown, not an instant confirmed reservation. A request link carries the normalised distance to the booking-page calculator; it does not send a WhatsApp message or turn the estimate into a charge. Editing the input clears stale amounts and stale request links. Invalid input gets an accessible error. Controls stay disabled until listeners and a valid tariff are available; CSP form-action none remains in place. No API, browser storage, tracking or new dependency is added.

**Automatic address-to-driving-distance lookup remains unimplemented.** No route-service credentials were supplied and no public demo-routing dependency was added. Do not claim that typing addresses calculates kilometres. Return fares, waiting, extra stops, applicable terms and vehicle/capacity confirmations remain personally agreed. Do not invent a return-start-fare formula or a payment/invoice capability.

New shared source files: docs/taxi_customer_updates.py (media remapping, partnership and optional calculator markup), docs/taxi-customer.css (brand-aware responsive styles), docs/taxi-fare-settings.json and docs/taxi-fare-calculator.js. The two main builders integrate these; regenerate, do not hand-edit output pages. There are now **14 public pages + branded 404 per production site**, with a separate website-information page on Roermond's preview. Existing noindex/security policy boundaries stay as before.

Latest tariff release record: [VAT-inclusive calculator activation](taxi-fare-release-2026-12-27.md).

## Latest owner correction — 27 December, revision 2026122703

**None of the eight websites may say “Concept” publicly**, including document titles, Open Graph/WhatsApp previews, hero captions, footer text, privacy explanations and website-information pages. This overrides earlier public review labels; internal filenames and historical records may retain their original names. The seven sites now use website-informatie.html; legacy /concept and /concept.html routes redirect there (Roermond redirects to /over-ons). Do not reintroduce the old files when rebuilding. Existing indexing/security settings remain unchanged.

**No decorative arrows or emoji icons**, especially diagonal corner arrows. The functional route swap now uses the plain text “Wissel”. Keep dimensional photography, distinct brand layouts/colours/fonts, responsive spacing, keyboard focus, touch targets, accessible motion and fast local interactions. docs/taxi_visual_rules.py checks rendered copy/metadata and arrow/emoji Unicode, HTML entities and CSS/JS escapes; docs/test_taxi_visual_rules.py guards the rule itself. Honest price-indication, manual-distance, personal-confirmation and illustrative-photo disclosures remain.

Old WhatsApp messages may retain cached link previews; editing the site cannot rewrite those cards. Resend a URL with ?v=2026122703 to request a fresh preview.

Narrow-screen QA correction in this release: booking fieldsets/grid children must have min-width:0 and date/time columns must use minmax(0,...), so native date controls do not force fields outside the card. The text swap control has a 52×44px minimum target. Preserve these shared finish.css rules.

Latest verified release: [public labels, arrow-free controls and mobile card correction](taxi-public-labels-release-2026-12-27.md). Current deployment/source IDs and rollback references are recorded in taxi-current-release.json.
