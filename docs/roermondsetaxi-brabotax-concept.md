# Roermondse Taxi — Brabotax reference revision

## 26 December: closer visual alignment requested by owner

The owner clarified that broad inspiration was insufficient and explicitly requested a substantially closer Brabotax layout. Re-inspected the reference's live hero, services and footer in Chrome. This revision replaces the editorial split hero with a compact centred heading above a 900 px two-column booking/benefits panel, with white form and pale benefit surface, gold top edge, photograph and navy overlay. It replaces oversized serif headings with a restrained sans-serif hierarchy. The R wordmark, business contact and navy/gold Roermondse Taxi identity remain.

Header: white full-width navigation, native accessible service dropdown, business/tariffs/area/about/contact destinations, telephone shortcut and primary taxi-request button. Mobile navigation exposes the same destinations. Shared header/footer and typography apply to all fourteen pages.

Home order: booking/benefits → dark contact feature → pale trust cards → photo-led service bento → tariffs explanation → photographic factual summary → six airport destinations → local coverage → business transport → full-width FAQ → photographic closing action → five-column footer. Reference-only app, reviews, discount, fleet-capacity, dispatch, tracking, invoice and payment claims have not been fabricated. The dark contact section occupies the reference app section's compositional role with real phone/WhatsApp actions. Trust cards use supported service information instead of invented testimonials.

The form now collects route/time/passengers, then name/service, then presents the review. It includes a real address-swap control, bounded passenger stepper, Amsterdam-local future-time validation on both stages, safe text-only summary, fixed encoded WhatsApp destination, editable preserved values and stale-link clearing. It remains disabled until handlers attach, with a no-script contact fallback. No network request, storage, third-party script, generated media or package was added. Existing OpenAI-generated photos remain illustrative. No video model or paid generation was selected.

Static checks passed for all fourteen pages; both JavaScript files pass node --check. New synthetic two-stage tests cover progression, review, edit, swap, passenger bounds, invalid/past data, expiry while editing and safe WhatsApp encoding. Existing production booking tests also pass. Production/Vercel/domain settings and the other seven sites remain outside this concept revision. Final browser/deployment verification follows below when observed.

### 26 December observed release verification

Published source: 1c4fa6c78dd684cdae168eddddf2d09478af9ce2. GitHub Pages run 51956872885 completed successfully. Review URL: https://mccainl.github.io/Web-Demos/taxi-concept/?v=2026122602

All fourteen pages returned HTTP 200 with noindex metadata and the new navigation. Initial revised layout checked at five frame settings: 320/360/390/768/1280 px, with actual content widths 305/345/375/753/1265 px due to the review frame scrollbar. Scroll width equalled content width in all five cases, with no failed loaded images observed. The final asset version was rechecked at 375 px with the shortened header action, no overflow and the correct city hero preload.

Visually inspected the centred desktop hero against the reference, the photo-led service section, mobile opening panel and final desktop version. Tested route → details → review with synthetic data on desktop and at 375 px, then edited and swapped the addresses. Summary showed the correct route, date, service and count, and editing cleared the prepared WhatsApp URL. No WhatsApp navigation, message, booking or payment was submitted. Schiphol selection prefilled the destination and airport service before the second step. Desktop service dropdown opened with Enter and closed with Escape; mobile navigation opened, and Escape was exercised. FAQ expanded with Enter. The inspected site-source error filter returned no entries.

Final polish shortens the header action to fit narrow phones and preloads the image actually used in the hero. All fonts, imagery and runtime code remain self-hosted. Physical iPhone/Safari, virtual keyboard and safe-area behavior and field Core Web Vitals remain unmeasured; these checks used Chrome and browser frames. Source includes reduced-motion, offscreen and hidden-tab motion guards.

## 25 December implementation and verification (historical)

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
