# AYC Automotive — MCC concept

New client-facing website concept requested by MCC's owner on 12 December 2026. Published concept: https://mccainl.github.io/Web-Demos/ayc-automotive/ .

## Accepted scope

A new premium Dutch showroom website with existing VWE dealership, advertising/CRM, RDW and approved finance/insurance services retained in the intended production solution. The owner changed direction from a Shopify replacement after the client explained that the recurring VWE bill also covers multi-platform advertising. No promise of recurring cost savings or full VWE cancellation is made.

This static concept is not a migrated production website. No provider service is connected. Existing production website/domain/subscriptions remain untouched. No client message was sent.

## Experience

- Midnight/ivory/copper direction, editorial type, photographic foreground coupe, actual CSS perspective/parallax and subtle independent showroom camera/light motion.
- Pause, reduced motion, hidden/offscreen suspension and pointer-independent browsing. This is layered photographic depth, not a reconstructed or rotatable 3D car model.
- Ten reference vehicles, brand/budget filters, sorting, full-collection expansion and locally persisted favorites.
- Five-photo vehicle galleries, specifications, current-advertisement links and simulated test-drive form.
- Local amortisation demonstration, fictional fixed 8.9% annual nominal rate, variable deposit, term and balloon. Not a lender quote, approval, advice, application or partner integration.
- Simulated enquiries and local image-file selection. No enquiry/photo data is uploaded or persisted.
- Local example stock manager with price/status edits and reset. Not Shopify, VWE or a CRM replacement. No credentials or real administration access.
- Real AYC contact links are labelled. Contact tools require the visitor to act; nothing is sent automatically.
- Responsive preview at `review.html`; automated journey checks at `qa/verify-ayc.cjs`.

## Content and assets

AYC name, public business contact information, vehicle descriptions, prices/statuses and photographs are taken from the client's public website inspected on 12 December 2026, following the owner's request to create and publish a client concept. The snapshot is labelled and is not live availability. Missing source year/transmission fields are not invented. No reviews, memberships, measured performance outcomes or partnerships are fabricated.

Vehicle origins are recorded in each `cars.js` entry. Public vehicle galleries are served from `media-cdn.vwe.nl`; five photographs per car were retrieved and re-encoded as WebP for this concept. Card thumbnails use 720-pixel images. The editorial image is a grille/headlight detail from the GLE listing, not a generated image or fictional premises.

The site uses a proposed typographic AYC wordmark treatment, subject to client design review. The original source logo is retained in `assets/ayc-logo.webp` for reference. Exact final brand treatment remains a client decision.

Hero image: generated with OpenAI's built-in image generation through ChatGPT, not a paid external API or Higgsfield. Original 1536 × 1024 transparent PNG was encoded as WebP with alpha preserved for delivery. It is labelled an illustrative atmosphere image and is not included as an actual vehicle listing. Generation credits/cost are not exposed by the tool. No video model or paid video generation was used.

Executed hero prompt:

> Use case: ads-marketing. Asset type: transparent foreground hero photograph for a premium Dutch automotive dealership concept website. Create ONE extraordinarily refined photorealistic metallic silver performance grand touring coupe, low front three-quarter view, nose pointing toward the lower left and rear receding toward the upper right, full vehicle visible with generous clear margin around its outline, wheels entirely visible. Modern muscular understated European design, long sculpted bonnet, clean black grille, precise thin LED headlamps, five-spoke forged alloy wheels, black glass, polished but believable brushed metallic reflections. No visible brand emblems and no readable registration text. High-end automotive commercial studio photography, large soft ivory overhead light, subtle warm copper rim light, realistic glass and rubber, deep dimensional form and weight. Genuine transparent alpha background and a soft natural grounding shadow, no room or landscape, no pedestal, no floor slab, no labels, no typography, no watermark. Wide 3:2 composition. This is an illustrative design asset, not a photograph of an actual car for sale. Quality: crisp photographic detail without CGI plastic shine. Compose the complete vehicle as the main subject occupying about 85 percent width so it can be layered over a dark navy website hero in code.

Fonts: self-hosted Inter variable and Instrument Serif italic from Google Fonts; respective OFL licences in assets. All website resources are local; no remote font, analytics, financing widget or tracking scripts load automatically.

## Validation and release

Run JavaScript syntax checks, local asset/anchor integrity checks, and the responsive browser workflow before declaring verified. Chromium widths: 360, 390, 768 and 1440. WebKit: 390 CSS pixels with mobile/touch emulation. These are emulated checks, not a physical iPhone test. The browser workflow covers filtered stock, favorites persistence, gallery, finance limits, non-transmitting enquiry, local price/status management and reset, sort/search, mobile navigation, disclosures, reduced motion, images, fonts, overflow and errors.

Live Chrome visual inspection completed on 12 December 2026 for the desktop hero, finance section and 390 CSS-pixel collection/hero preview. This is not a physical device test. All five Chromium/WebKit journeys passed for commit `575ed1e402678e4a50f35b2d59cd0850e4323ee4`. Stylesheet URLs carry a release query version to refresh existing browser caches. Automated results and screenshot artifacts are available under the [AYC verification workflow](https://github.com/mccainl/Web-Demos/actions/workflows/verify-ayc.yml). Artifacts are retained for 14 days. Narrow layouts retain the sorting control; light-background eyebrow text and demo labels use a darker copper for contrast. No blog, advertising campaign or social publication is requested by this client-concept task.

## Production handover

Before a real rebuild is commissioned, confirm VWE's approved external module/feed route, client permissions and pricing; current finance/insurance widgets and referral arrangements; and domain/email continuity. Reusing the public webpage's code does not establish a right to use VWE proprietary plugins or service credentials. Any formal migration or changes to VWE accounts require the actual client agreement and production access.
