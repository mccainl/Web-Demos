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


## Production release

Production source commit: `bd51e38ab5bb81ebb034ccfd7b812008efb14bf9`. GitHub taxi verification `52007772940` and Pages publication `52007772967` succeeded. Review-only cache refresh commit: `007ca5b07c6093fe4fa43513d18abc6632cedd13`; production files do not change in that commit.

All eight Vercel deployments reached READY with actual custom-domain aliases and no alias errors. 207 live responses matched the source: 120 HTML/recovery pages plus 87 CSS/JavaScript/favicon/responsive image assets. Canonical clean URLs and branded nested 404 responses were checked. Existing content-security/indexing policies remain intact. No DNS, mail, payment, account protection or request-recipient changes were made.

| Domain | Production deployment | Previous deployment for rollback |
| --- | --- | --- |
| https://roermondsetaxi.nl | `dpl_EezDVSDsKCJdcJGY9NdYvmUTbfLc` | `dpl_74WBDHP3b3kNnyT3RRGHk3cPea89` |
| https://taxihelden.nl | `dpl_FsBr9Cnm2FEq7DADbttGRSG48hND` | `dpl_HScTaUq895HHWk252BXVuKJhbdPJ` |
| https://taxisevenum.nl | `dpl_FDQmpsoaL9qjFtf6YHKQdrNFGan9` | `dpl_C2zcZczvofePZyqcHmCNffZMyc6G` |
| https://taxiarcen24.nl | `dpl_DBMRChYyJZ2e3pWvKfHHWbgJZpai` | `dpl_4QuusEx2kiiVGFqRcjNjh19pvhKx` |
| https://venraysetaxi.nl | `dpl_2vNKe1cuEhW97P9mGLUAULeXAK7X` | `dpl_AMtzFZDeGnyuymwxw6EWZHydkFtU` |
| https://venlosetaxi.nl | `dpl_FyXdo1sQuC2cbr4vmb3YwQhsBpkA` | `dpl_CyqfQtyzfUg4o7JBKCqSNzDUU9qC` |
| https://groepsvervoer24.nl | `dpl_H5TFWfPbdoytSatA3xYfTTHzUFF7` | `dpl_DEsCPwqSVCzsjMNNFvQFyBrMji2K` |
| https://uitgaansbusje.nl | `dpl_FTXKiLw2FzAejsdNw65sRKFaNhDX` | `dpl_4LcqA1AihT3t3rdt9MtiEqMV72ZZ` |

Prepared code/security review scope: original Python templates, CSS, vanilla JS arithmetic, static generated pages and WebP assets. No added executable dependencies, third-party scripts, credentials, application cryptography, certificates, address API calls or payment services. Input validation uses bounded decimal parsing; output uses textContent. Existing TLS validation and CSP are retained. The SHA identifiers record file/deployment identity, not a security guarantee. This is a scoped review, not certification of the whole repository.


## Final observations

- 64 focused browser checks: all eight homepages and partnership pages at 320, 390, 768 and 1280 settings (effective iframe widths 289, 359, 737 and 1249). No document or H1 overflow, required footer link present and pending fare UI unpublished. These are browser layout checks, not physical-device certification.
- Screenshots reviewed across the eight distinct imagery directions, Roermond's new partnership page on its actual domain, and small-phone partnership/Helden layouts. Two initially found issues — footer placement in booking pages and long heading wrapping — were fixed before the production release. The review utility's cache key was refreshed so an older preview does not hide those corrections.
- Group/evening partnership introductions received a final sentence-only polish in `f14eb8374bbe0b8408f962d4c4ed9a5bb7c8b6ef`; both sites were redeployed READY and their served partnership pages re-matched to source. Other six production folders are byte-identical to `bd51e38ab5bb81ebb034ccfd7b812008efb14bf9`. Per-deployment source commits are in taxi-current-release.json.
- Taxi verification for final copy commit: `52008636154` succeeded. The refreshed review Pages workflow `52008229270` succeeded. No real request, customer message, payment, invoice or dispatch event was sent.
- Public calculator activation is still pending. The arithmetic code is prepared and tested; VAT/group rules and automatic address routing must not be represented as complete.

Final copy Pages workflow `52008636203` also completed successfully. The media manifest preserves all eight executed generation prompts, exposed parameters, conversion settings and file hashes for future handover.
