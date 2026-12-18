# DKG B.V. client concept

Public preview: https://mccainl.github.io/Web-Demos/dkg/

Original Dutch one-page concept inspired by the two-audience clarity of https://proflex.nl. No Proflex branding, imagery or copy is reused.

## Business copy

Based on the client-supplied KVK screenshots: DKG B.V., KVK 42154328, headquarters Jarmuiden 27 A, 1046 AC Amsterdam. Visible activities: “Bemiddelingsbureau het aannemen van opdrachten en wegzetten van deze opdrachten” and “Bemiddeling het aannemen van opdrachten en deze uitbesteden aan derde parti…” (truncated in the screenshot).

The website therefore describes assignment brokerage, accepting assignments and placing/subcontracting them with third parties. It does not assert that DKG employs candidates, offers recruitment/payroll services, has vacancies, serves specific sectors, holds certifications or has a proven track record. Planning and communication copy is proposed positioning for client approval. No invented contact email or phone number.

## Experience and boundaries

- Lightweight static HTML/CSS/JavaScript, one local WebP image; no framework or JavaScript dependency.
- Original typographic concept mark, forest green/cream/lime palette, CSS perspective treatment and restrained pointer motion.
- Client and executing-company enquiry routes use accessible native dialogs and HTML validation.
- Forms explicitly demonstrate the interaction; no submission, backend, storage or outbound writes. Inputs reset when closed.
- Responsive menu, native service accordions, keyboard dismissal, reduced-motion support, visible focus states.
- Preview marked `noindex, nofollow`; no analytics, cookies or invented reviews/statistics.
- Google Fonts is the only external page dependency. Replace/self-host fonts before production if required.
- Published through the repository's existing Pages workflow, which copies `concepts/` into the Pages artifact.

## Illustration

`hero-business.webp` is an OpenAI-generated illustrative photograph of professionals discussing an assignment in a general office setting, not DKG employees or a documented DKG project. The on-page preview information discloses this. It replaces the construction-specific hero at the client's request.

Generation prompt: "Premium Dutch business brokerage website hero; three business professionals in smart casual clothing having a natural productive discussion around a laptop and documents in a contemporary neutral office meeting room; broad business collaboration applicable to many sectors; warm natural daylight, charcoal and warm bronze accents; no construction sites, hard hats, high visibility clothing, sector-specific equipment, text or logos."

## Before production

Obtain approval for the complete activity description, intended sectors, design, copy, domain and contact details. Connect enquiries to the approved business mailbox and agree the handling of personal data. Add the approved privacy information before accepting real enquiries. This concept does not provision domain, email or paid hosting.

## Visual refinement - 15 December 2026

Rebuilt the visual system with a forest-green editorial hero, deliberate typography, consistently aligned enquiry routes, fewer decorative surfaces and no decorative arrows. Styles and behavior now live in `styles.css` and `app.js`, both versioned in the HTML for cache refresh.

Removed every font-based icon, including the hidden mobile arrow that was exposed by a media-query font-size override. Navigation, accordion and close controls use CSS lines or inline SVG paths; the removed floating arrow badge cannot reappear at any breakpoint.

Added a CSS 3D assembly with layered metallic planes for the assignment, DKG's brokerage and execution. All three stages are selectable by keyboard, mouse or touch; explanatory text remains accessible. Pointer movement uses one requested animation frame per event batch. Motion stops for reduced-motion preference, and there is no continuously running render loop or 3D library.

The responsive QA now covers Chromium at 320, 360, 390, 768, 1024 and 1440 pixels plus WebKit at 390 and 1440 pixels. It checks emoji regressions, heading overflow, navigation, accordions, 3D controls, both form previews, focus restoration, data clearing, reduced/normal motion, JavaScript errors and unexpected data transmission. Browser-emulated mobile coverage is not physical iPhone testing.

## Contact channels - client supplied

The interim email address Dkg_bv@outlook.com remains available as a direct `mailto:` link. On 17 December 2026 the client requested removal of WhatsApp and telephone contact. All telephone links, numbers, WhatsApp links, floating buttons and related preview text were removed from the website.
The embedded contact form and both enquiry dialogs prepare a properly encoded email addressed to Dkg_bv@outlook.com, including the visitor's message and contact details. The visitor must send it in their own mail app; no claim of automatic delivery or server-side receipt is made. The page has no form backend and does not persist entered data. Contact-form tests verify recipient, message encoding, links, focus restoration and that no outbound write request occurs.

The initial logo explorations were rejected by the owner and are not published as the client's identity. The page uses a typographic DKG B.V. wordmark while new logo directions are reviewed.

## Approved DKG identity

The owner confirmed that the client selected option 03 from the first three-option board: angular charcoal DKG lettering with a brushed bronze diagonal detail. OpenAI image editing isolated this chosen design from the supplied board without intentionally redesigning the geometry. The standalone original is `logo-dkg.png`; the approximately 26 KB `logo-dkg.webp` is used in the header, footer and interactive 3D assembly. The site palette now follows the approved charcoal/bronze identity. The browser icon uses the same PNG.

The QA runner is pinned to Ubuntu 24.04 after an unrelated Microsoft apt repository on an `ubuntu-latest` runner returned HTTP 403 during browser dependency installation. No package signature verification or security check is disabled.

## Client refinements - 17 December 2026

Replaced construction imagery with a general business collaboration photo so the website does not imply DKG only handles building work. Removed telephone and WhatsApp channels, preserving email and the email-composition forms. Regression checks now require the removed contact channels to be absent.

## Production deployment - 18 December 2026

The owner requested publication on Vercel using the purchased domain `bkgjoubv.nl` (the spelling was reconfirmed by the owner). Vercel project `dkg-bv`, project ID `prj_ZV7U5QyYFSq1wYYLbrpQn5Q5cRj8`, belongs to MCC team `team_20wPErU0KyKetRib6pI5Bkeb`.

Run `node build-production.mjs` in this directory. The dependency-free exporter writes an explicit asset allowlist to `public/`; it replaces concept notices with production wording, adds canonical/social metadata, robots.txt, sitemap.xml and a 404 page. The source concept remains unchanged for GitHub Pages. `vercel.json` sets the output directory and basic browser security headers. Exported files contain no credentials or form backend. The existing Outlook recipient remains until the owner configures the separately purchased Hostingbaas Mail Solo mailbox.

Initial production deployment: `dpl_CDwF5ErnSKHuJrYKWdPhmJ19WQYn`, https://dkg-bv.vercel.app/ (READY). Both apex and www are assigned; www redirects to the apex with HTTP 308. Domain ownership verified, but external DNS was still misconfigured at verification time. Registrar DNS changes and successful HTTPS verification are still required before claiming that the custom domain is live.

Vercel's Git linking failed with `repo_no_access`; this release uses a source-file API upload from the verified GitHub snapshot plus the production exporter/configuration. GitHub pushes do **not** automatically deploy this project until Vercel's GitHub access is connected. For subsequent releases, review and test the source, upload the same explicit deployment file allowlist, and inspect deployment status. Do not copy secrets into public source or deployment metadata.

Required DNS returned by Vercel for this project: apex A records `216.150.1.1` and `216.150.16.1`; www CNAME `0b3c0e1ac96514f6.vercel-dns-016.com.`. Replace conflicting apex website A/AAAA and explicit www website records only. Leave nameservers, MX, SPF, DKIM, DMARC and unrelated subdomains unchanged. Recheck Vercel domain configuration and HTTPS after saving; assigned/verified ownership does not prove DNS readiness.
