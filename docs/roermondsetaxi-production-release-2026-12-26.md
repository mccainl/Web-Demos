# Roermondse Taxi production release — 26 December 2026

Subsequent owner correction and latest live release: [photographic finish and linked MCCAI footer credit](taxi-visual-refinement-2026-12-26.md), revision 2026122604. The original source/deployment record below is retained as history; the new record identifies the current deployment and visual checks.

Owner explicitly requested the new Brabotax-aligned design on the real domain, not only the MCC review address.

Target verified through Vercel: team MCC / mcc-0c18 (team_20wPErU0KyKetRib6pI5Bkeb), project roermondsetaxi (prj_SENV58rEokHgi0XwG0lkb6f15YK8), production, roermondsetaxi.nl. Both apex and www are attached and verified. Apex resolves to the current recommended Vercel A records; Vercel reports misconfigured=false. www redirects to the apex with HTTP 308. No DNS, mail routing, registrar or account protection changes are needed.

Rollback reference before release: dpl_5uk3CEGx8dJqEAkN3RjPTMZFUBy8, production source f54ed3b6e4d1c5125f97f144fef361571c7d5a35. The stable domain returned the old site before deployment.

## Production source preparation

`python3 docs/build_roermond_production.py` prepares thirteen public pages in clients/roermondsetaxi from the reviewed concept, excluding the owner checklist and responsive inspection utility. It retains the reviewed layout, shared scripts, request flow and self-hosted media/fonts. Production metadata and canonical URLs target the custom domain; robots and sitemap cover the thirteen public routes. Removed review-only navigation and concept labels; retained truthful illustrative-image disclosure. Privacy copy describes the actual data flow and existing business contact without inventing legal identity, email, tariffs or conditions. The branded 404 uses the new stylesheet. Existing Vercel security headers and deployment protections remain.

Static checks passed for all thirteen pages: local links/assets/anchors, one H1, unique IDs, labels, indexability and production canonical URLs. JavaScript syntax and the synthetic two-stage booking fixtures pass for both review and production scripts. The production request and navigation scripts match the browser-tested review version. No real request, WhatsApp message or payment is submitted for testing.

## Deployment and verification

Deployment details, public-domain response checks and browser observations are appended after the actual release. Do not equate source preparation with a completed deployment.

## Observed production result

- Source commit: d650a09d7c47a9117f17f1a82750848916df8130.
- Deployment: dpl_3S9WDdKSoATdQ3NozyyMeg6cRzJq, target production, state READY, no alias error. Static build took approximately 2.1 seconds.
- Live domain: https://roermondsetaxi.nl/. Both apex and www are assigned to the new deployment. HTTP and www requests return HTTP 308 to the HTTPS apex.
- All thirteen public routes returned HTTP 200 with correct production canonical URLs and index,follow metadata. The security headers, including the restrictive CSP, X-Frame-Options, nosniff, permissions/referrer policy and HSTS, remain served. There is no custom-domain X-Robots-Tag blocking indexing.
- Served CSS, both JavaScript files, favicon, robots.txt, sitemap and city image matched the local production source byte for byte. A nonexistent route returned the branded HTTP 404 page.
- Chrome opened the actual domain and visibly showed the new centred booking/benefits layout. Synthetic route → details → review worked under the production CSP; the prepared WhatsApp link contained the expected data. No WhatsApp navigation, message, payment or real request was sent. The airport service link resolved to the correct clean production URL and rendered without document overflow or failed loaded images. The inspected domain-filtered browser error log returned no entries.
- The deployment-scoped Vercel error/fatal runtime-log query over the last fifteen minutes returned no matching records. This static site has no application function backend, so this is not a field performance or comprehensive monitoring claim. Physical iPhone/Safari testing remains unverified, as recorded with the reviewed layout.

Deployed via the authenticated Vercel files API using the existing project. Unchanged binary assets were referenced by their already uploaded content hashes. No DNS, mail, domain ownership, Git authentication, security protection or account permissions were changed. Repository source and release evidence are committed; the review address remains separate from the real production domain.
