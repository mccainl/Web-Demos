# Roermondse Taxi — Brabotax reference revision

25 December 2026. Owner requested implementing the reviewed plan and showing the updated concept.

## Scope and sources

- Preview implementation: `concepts/taxi-concept/`. Existing production sources in `clients/roermondsetaxi/` and the other seven websites are preserved for review.
- Reference: https://www.brabotax.nl/ — public homepage, tariffs and booking structure reviewed; desktop hero visually inspected in Chrome. Adopted prominent booking, supporting trust information, service navigation, local coverage, airports, FAQ and fuller footer. No reference copy, photographs, reviews, brand assets or operational platform were copied.
- Read canonical MCC AGENTS.md, frontend, design system, brand, performance, creative quality/content lifecycle guidance and mobile guidance. Web-Demos has no additional AGENTS.md in the inspected tree.
- Preserve the client-supplied four services and six airports already in production source. Phone/WhatsApp number is the existing approved business contact. No new business identity, ratings, prices, fleet ownership or certification claims.

## Implementation

Fourteen public-facing review pages: home, service overview, regular taxi, airport, business, care, request, tariffs, about, region, contact, FAQ, concept privacy and owner-facing concept/content checklist. Existing responsive review utility is separate. All pages are noindex review material.

Self-hosted Inter/Fraunces, existing OpenAI-generated WebP images and their provenance remain. Layered photographic hero motion is a CSS transform controlled by browser JavaScript, not a fully modeled 3D taxi or generated video. Pause, reduced motion, offscreen and hidden-tab suspension retained. No paid models, new generated media, packages, SDKs or runtime dependencies.

Generator: `python3 docs/build_roermond_concept.py`. Shared navigation/styles/scripts remain separate and the generated pages work without a build server. The first booking IIFE in `app.js` retains the reviewed production validation and encoded fixed WhatsApp destination. The review step hides the editable form; editing restores it. Whitelisted airport/service/destination links preselect the booking fields. No tracking, persistent storage, background submission, native GET submission, payment or dispatch backend.

## Security review

Scope: changed static HTML/CSS/JavaScript and the local Python generator/checker. No executable dependency adopted or installed. No credentials, certificate handling or cryptographic functionality. Form data remains in memory until the explicit WhatsApp handoff. Safe `textContent` rendering and `encodeURIComponent` retained. Query preselection accepts only known destinations/services. No arbitrary redirect. External new-tab links use noopener/noreferrer. Existing production CSP and deployment are unchanged.

## Checks

Run the Python generator and structural check, JavaScript syntax checks, and existing booking regression fixtures against both production and preview scripts. Browser and deployment observations are appended after inspection; do not infer them from static checks.

## Remaining content and rollout

The concept checklist requests final logo, actual photos, company story and legal identity, email, service/capacity confirmations, fares and conditions, and genuine review links. Local landmarks are example destinations, not claimed affiliations. Existing images are illustrative and are not represented as the client's fleet or verified Roermond photography. No fabricated reviews or placeholder contact information.

Review this first-site direction with the owner/client before applying it to the other seven websites or deploying production/domain changes. Online payment/invoices, expanded SEO work, live tracking and apps remain separate scope.

## Observed final verification

- Published source: 9c524b0af2941eacdea294bc46e3689d5979da67; GitHub Pages run 51698337612. Public review: https://mccainl.github.io/Web-Demos/taxi-concept/?v=2026122502
- All fourteen HTML review pages returned HTTP 200 with the expected titles and noindex,nofollow metadata.
- Final five browser-frame settings: 320, 360, 390, 768 and 1280 px. Measured content widths were 305, 345, 375, 753 and 1265 px respectively because the review frame includes a desktop scrollbar. Document scroll widths matched in every case; no failed loaded images were observed.
- A 12 px overflow at the intermediate 390 px setting was traced to service-card minimum content sizing. Fixed by stacking service and airport cards below 540 px. Final 375 px content viewport shows four service cards at 335 px each and no document overflow. Versioned asset URLs ensure the corrected stylesheet is served.
- Inspected the desktop home and service overview, the mobile hero and airport service page, and the mobile contact layout.
- Synthetic ride request produced the correct review, date/time, two-person count and fixed encoded WhatsApp destination. No WhatsApp navigation, message, booking or payment was submitted. Editing restored the form and cleared the prepared link.
- Schiphol selection prefilled the destination and airport service. Motion pause set aria-pressed=true and reset the image offsets. FAQ opened with Enter. Mobile menu opened and Escape closed it.
- No site-source errors returned in the inspected github.io error log filter. Unrelated browser-extension metadata errors were present and excluded.
- Physical iPhone/Safari, virtual keyboard, device safe-area behavior and field Core Web Vitals remain unmeasured. Browser-frame checks do not establish those results. Reduced-motion/visibility guards were inspected in source; no physical reduced-motion device test was performed.
- Final homepage HTML + CSS + JavaScript total approximately 62 KB uncompressed, excluding existing images/fonts. No runtime package or additional network service was introduced.

Security disposition: allowed for this scoped static review concept; no unresolved material issue found in the changed source. Credential rules informed public-source handling; cryptographic implementation and certificate rules were not applicable to this code. This is not a security certification of the hosting or WhatsApp services.
