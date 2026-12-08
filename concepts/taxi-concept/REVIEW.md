# RIT taxi concept — complete rebuild, 8 December 2026

Client review only; user has not approved the creative result. Earlier versions remain in Git history. Public concept is explicitly authorized on MCC GitHub Pages.

## Scope

Rebuilt the entire website: dark midnight/ivory/copper design, separate photographic scene layers, rounded controls, mobile menu, service selection, two-step ride planner, editable summary, FAQ, process section and footer. No fake ratings, pricing, availability, phone numbers or booking confirmations. Temporary RIT branding.

Read canonical MCC AGENTS.md, frontend, design-system, brand, motion patterns, creative quality and content lifecycle documentation. The website remains static HTML/CSS/vanilla JavaScript. No build runtime or third-party JS dependency was introduced.

## Motion and truthfulness

The hero uses separate OpenAI-generated background and transparent taxi images with independently moving CSS transforms. This is layered photographic parallax, not a fully modeled 3D car, a scan or generated video. Pointer and scroll influence depth; a gentle idle motion runs only while visible. Pause and reduced-motion support are included. No video model or paid video job was selected.

## Image provenance

OpenAI image generation via ChatGPT. The earlier parent taxi photograph and Dutch plate edit are preserved in previous commits and the current conversation. Plate T-482-KB is illustrative, not verified fleet data. No claim is made that the pictured vehicle belongs to the client.

Layer extraction prompt:
"Extract the exact taxi vehicle from the supplied image as a photographic transparent PNG cutout for a layered website. Preserve the entire car with all wheels, mirrors, roof TAXI sign, light blue Dutch taxi plate T-482-KB, colors, reflections and lighting, unchanged. Remove all background houses, sky, road, bicycles, canal and trees to genuine transparency. Preserve original landscape 1536 by 1024 canvas and the car's exact original pixel position and scale; do not center or enlarge the car and do not crop the canvas. Clean precise alpha edges, semi-transparent glass should retain dark car interior. No text added, no shadow background. Only the exact car remains on transparent canvas."

Background prompt:
"Create the clean background plate for this exact photograph. Remove ONLY the entire taxi car including its roof sign and shadow. Fill the formerly occluded region with physically coherent Dutch canal street cobblestones, canal railings and buildings consistent with the scene. Keep original camera view, 1536x1024 canvas, architecture, sky, tree branches, warm windows, bridges and atmospheric blue-hour lighting. Preserve exact perspective and composition. No cars, no people, no added text. This clean background will sit behind the original car on a website, so it must match closely."

Fonts: Inter and Fraunces from Google Fonts, self-hosted Latin subsets in WOFF, licenses bundled. No font requests to third parties at runtime.

## Checks observed

- JavaScript syntax check; unique IDs, all internal anchors and referenced images present.
- Browser preview at 360, 390, 768 and 1280 CSS pixel viewport widths: no horizontal document overflow before final font pass; final pass recorded separately in conversation.
- Mobile menu opens and navigation closes it.
- Airport selection updates service content, type and destination suggestion.
- Route form opens native modal; date, time, two passengers and notes produce the correct demonstration summary.
- Edit returns to the populated form; close restores the page.
- Browser visual inspection of desktop hero, mobile hero, services, modal and desktop process section.
- Browser console had extension metadata errors; no page-source errors observed in the inspected logs.

## Limits

No physical iPhone/Safari hardware test; viewport checks do not prove mobile keyboard/safe-area behavior. Inputs are at least 16px, zoom stays enabled and safe-area insets are respected. Real bookings, contact routing, final branding, service area, vehicle capacity and tariffs await client details. No data leaves the browser or persists on reload. `review.html` is a noindex viewport inspection utility, not part of customer navigation.

## Owner-approved direction refinement

The owner approved the complete website and requested replacing the floating hero car. Removed that layer and its preload from the active page. Added a compact three-choice ride panel with a grounded thumbnail from the existing photographic asset. Hero choices and service-section choices synchronize selected state and the booking type. The airport CTA suggests Schiphol only when the destination is empty. City background motion retains pause/reduced-motion support; no new generation or external dependency.
