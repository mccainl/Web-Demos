# Confirmed VAT-inclusive taxi calculators — 27 December 2026

The owner supplied the customer's final confirmation: all stated amounts include VAT. Six local brands use €4.50 start + €1.75/km. Groepsvervoer24 and Uitgaansbusje use €8.70 start + €3.00/km; the final €3 correction supersedes the initial €2 message. This resolves the tariff/VAT gate recorded on 26 December. The private screenshots are not published in the repository.

## Implementation

- docs/taxi-fare-settings.json maps all eight sites to exactly one confirmed tariff group. All figures include VAT; no additional VAT is added and no VAT percentage is inferred.
- docs/taxi_customer_updates.py supplies the site-specific markup and integer-cent rate attributes. The calculator appears on the homepage, tariff page and booking page; the trip form shows its rate and a calculator link. Existing brand palettes, layouts, unique media, partnership pages, no-arrow rule and MCCAI credit remain intact.
- docs/taxi-fare-calculator.js validates a visitor-entered one-way distance (positive, up to 2,000 km, maximum three decimals, comma or decimal point). Integer metre arithmetic rounds the distance charge once to the nearest cent, then adds the start fare. It reads rates from generated configuration and fails closed on invalid/missing rates; there is no hardcoded standard-rate fallback.
- Output gives an inclusive-VAT estimate and breakdown. Input changes clear stale results and request links; errors are accessible and safe text rendering is used. A normalised distance can carry to the booking-page calculator via a local query parameter. No request is sent, no storage/API is used and no payment or invoice is created. Native form submission remains blocked by the existing CSP; controls enable only after listeners and a valid tariff attach.

## Boundary that remains

This is a **kilometre-entry calculator**, not automatic address-to-driving-distance routing. The label explicitly tells the visitor to enter their own distance. That separate integration remains unimplemented. Price and availability are personally confirmed. Return journeys, waiting, stops and vehicle requirements are not assigned invented prices or availability promises.

## Verification and release

Unit and DOM fixtures cover both groups (10 km: €22.00 / €38.70), decimal comma, cent rounding, bounds, invalid tariff, native-submit prevention, prefill, safe errors and stale-result/link clearing. Page checks cover the right configuration and inclusive-VAT wording on all 24 calculator surfaces. Existing trip-request fixtures are retained. Production deployments, source/rollback IDs, live-file and browser results will be recorded after publication. Physical-device testing, field performance and owner aesthetic approval are not established by these checks.


## Verified production release

Source commit `0acc25cf9af1982f1f69995a31ead3425b476c9d`, asset revision `2026122701`. GitHub taxi verification `52027367117` and Pages publication `52027367128` both succeeded. All eight real-domain Vercel deployments reached READY with correct custom aliases and no alias error. No DNS, mailbox, account protection or request-recipient changes were made.

175 live responses matched source exactly: 120 HTML/recovery pages and 55 CSS/JavaScript files. Canonical clean URLs, nested branded 404s and security/indexing policies were checked. Existing distinct media was unchanged from its prior verified release.

Browser verification exercised all 24 calculator views: homepage 10km estimate, internal request-link navigation carrying 10km into the booking-page calculator, and tariff-page decimal-comma calculation at 10.25km for every brand. The six local sites returned €22.00 / €22.44; group/night returned €38.70 / €39.45. No customer request or WhatsApp message was sent. The same 24 views passed 96 responsive checks at viewport settings 320, 390, 768 and 1280 (effective content widths 289, 359, 737 and 1249), including calculator/form/document widths. No horizontal overflow was observed. Screenshots were inspected at phone and desktop sizes. Roermond's and Groepsvervoer24's actual domains independently returned the expected 10km amounts.

Captured browser logs contained extension metadata errors; no application errors were observed in that captured scope. The native-submit/invalid-input/stale-output/tariff-config boundaries were also covered by local DOM fixtures. This does not certify physical Safari/iPhone behaviour or field performance.

| Domain | Production deployment | Previous deployment for rollback |
| --- | --- | --- |
| https://roermondsetaxi.nl | `dpl_6DFHrqtnyKEZ7jVnzttBoZyrjqUi` | `dpl_EezDVSDsKCJdcJGY9NdYvmUTbfLc` |
| https://taxihelden.nl | `dpl_Fo8cywspoEzxW6EqbKQHhb3Q3Ru9` | `dpl_FsBr9Cnm2FEq7DADbttGRSG48hND` |
| https://taxisevenum.nl | `dpl_7evhUrFPKkiXBA9Yu8XxdmEtxKn9` | `dpl_FDQmpsoaL9qjFtf6YHKQdrNFGan9` |
| https://taxiarcen24.nl | `dpl_5nBLeKUX8eoEWhqykZESaWu7yysv` | `dpl_DBMRChYyJZ2e3pWvKfHHWbgJZpai` |
| https://venraysetaxi.nl | `dpl_CR2NQAWLMSsD8r4wpLejV9cdFtpz` | `dpl_2vNKe1cuEhW97P9mGLUAULeXAK7X` |
| https://venlosetaxi.nl | `dpl_HfLxwbkuBCRf9DjbeMALJeaown5o` | `dpl_FyXdo1sQuC2cbr4vmb3YwQhsBpkA` |
| https://groepsvervoer24.nl | `dpl_5fuDJVvy42kn8suyzh3V1WCrCMT4` | `dpl_H5TFWfPbdoytSatA3xYfTTHzUFF7` |
| https://uitgaansbusje.nl | `dpl_BQPan3UaPRiCoYCsyE1XN2mjGxmT` | `dpl_FTXKiLw2FzAejsdNw65sRKFaNhDX` |

Future changes: edit the rate-group config and shared component/JS, rebuild all affected sites and both previews, run fixtures and CI, then separately deploy/verify real domains. Do not reintroduce the old pending-VAT state, use €2/km for groups, add VAT again, or imply automatic address routing exists.
