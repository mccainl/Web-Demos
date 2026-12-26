# Taxi visual refinement — 26 December 2026

## Owner correction

The owner rejected the sparse white card stacks shown in a long mobile screenshot of Roermondse Taxi. The circled trust, care and business blocks needed substantial art direction. The owner also requested removal of the footer phrase “Illustratieve AI-sfeerbeelden · Ontwerp door MCC” and a direct credit to MCC's website.

## Implementation

All eight sites retain the Brabotax reference structure and each brand's factual boundaries. A shared, dependency-free finish.css introduces a warm unified assurance strip with compact icon/text rows; photographic service panels with deep gradients, outlined inset frames and gold links; a photographic care panel replacing the oversized isolated heart; a dark business/planning feature pairing a layered image with ruled information rows; tighter mobile spacing; refined buttons, borders, fact bands, destination tiles and closing imagery. The desktop image panels use restrained CSS perspective, with reduced-motion fallbacks. This is CSS dimensional presentation, not a WebGL scene or a real 3D vehicle model. Existing hero motion remains pausable and stops when reduced motion, offscreen state or hidden tabs require it.

The footer on every generated customer/review page now says “Website door MCCAI” and links to https://mccai.nl/. The requested phrase is absent. Image provenance stays in the internal project record and truthful image alt text. Existing original OpenAI-generated taxi/city WebPs and self-hosted fonts are reused; no stock purchases, new model spend or extra dependencies. The visuals do not establish an actual client fleet or photographed town.

Source: docs/build_roermond_concept.py and concepts/taxi-concept/finish.css; production adaptation through docs/build_roermond_production.py. Seven related sites inherit the same finish through docs/build_seven_concepts.py. The request JavaScript, approved phone/WhatsApp recipient, security headers, indexing status and domain/mail configuration are unchanged.

## Validation and release

Published checks and exact release evidence follow. Do not treat source preparation or an older readiness note as visual approval from the owner.

## Observed release result

- Source commit: a5902089265f4dff7c12f3eaf2ced25ef85b53f5; asset revision 2026122604.
- GitHub Pages workflow 51974619664 completed successfully. The review utility and seven-brand collection point to this revision.
- All eight existing Vercel projects report READY, production, the correct apex/www aliases and no alias error. No DNS, mail, payment, account or protection setting was changed.

| Domain | New deployment | Previous deployment for rollback |
| --- | --- | --- |
| roermondsetaxi.nl | dpl_Gvb6h3BrHYv5CacAyDgaBYeQkW6m | dpl_3S9WDdKSoATdQ3NozyyMeg6cRzJq |
| taxihelden.nl | dpl_2BDUHM9XB94tHp5GEhiDd2LzGcZD | dpl_BGzdepSh2j5zY2t311R9oYhQB9Sv |
| taxisevenum.nl | dpl_HthoR3HbcLowk4NbBwYDvEdyuJeC | dpl_HBDAipsJ7VxK95zBaBstsnYWdqFG |
| taxiarcen24.nl | dpl_734mnBLeFALJXLJv84hVoU2ivB3K | dpl_BSeDaca6bjt78JDrNYHnLJkpY9oW |
| venraysetaxi.nl | dpl_GXQ8YmjBFBjPZr5SSQHucSUPBf8X | dpl_Bdwqasw8RH51F3RM7rreHBprkHyj |
| venlosetaxi.nl | dpl_DfBqLrE2LuVCcWySmZ6AeyGZKcz8 | dpl_FCUhTAHqFvcHjehAfiLtMVmSwFdR |
| groepsvervoer24.nl | dpl_C5hANJycACDmGe7VGqKCbahDEDqK | dpl_6Z4uK3g5G8Bdih3tNBVf2sVyug1j |
| uitgaansbusje.nl | dpl_8UQ5bamLATCzgoEcmQoTZQD9Mwdg | dpl_14SDFNVnh72JguTgz8R8HMQDee9N |

Every custom domain's 13 customer HTML pages plus four CSS/JavaScript files returned HTTP 200 and matched the local committed bytes: 136 successful comparisons across eight sites. The removed footer phrase was absent from every customer page, the linked MCCAI credit was present, and existing CSP/security and seven-site noindex headers remained served.

Browser inspection of Roermond covered width settings 320, 360, 390, 768 and 1280 (effective content widths 305, 345, 375, 753 and 1265). No horizontal document overflow or broken completed images was observed. The exact mobile sections marked by the owner were inspected visually: the three trust rows measured approximately 115/137/95 px at 375 px content width, the photographic care panel approximately 297 px, and the business information rows 152/173/151 px. These are observed layout measurements, not claimed field-performance gains. The care heart placeholder is gone. The linked bottom credit and photographic services were also visually checked on the actual roermondsetaxi.nl domain. Its sampled browser errors came from the browser extension, with no site-origin error in that returned sample.

All seven related concepts passed 28 further browser width checks at 320/390/768/1280 settings (effective widths 289/359/737/1249): matching finish stylesheet, MCCAI credit, no horizontal overflow and no broken completed images. The separate Uitgaansbusje request page was inspected on desktop and mobile; its shared wrapper now lays out the form and supporting contact information correctly. The synthetic request fixtures and all-page link/label/asset/indexing checks passed; no real WhatsApp message or booking was sent. Request/navigation JavaScript and Vercel security configurations are unchanged.

The extra shared finish stylesheet is 18,354 source bytes, approximately 4,616 gzip bytes locally. This is a source-size observation, not a Lighthouse/Core Web Vitals result. No new dependencies, image downloads, image generations, videos, trackers or model spend were added.

Physical iPhone/Safari testing and real-world performance metrics remain unverified. The revision is deployed for the owner's visual review; technical checks do not substitute for the owner's design approval.

