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
