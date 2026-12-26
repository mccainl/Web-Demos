# Roermondse Taxi production release — 26 December 2026

Owner explicitly requested the new Brabotax-aligned design on the real domain, not only the MCC review address.

Target verified through Vercel: team MCC / mcc-0c18 (team_20wPErU0KyKetRib6pI5Bkeb), project roermondsetaxi (prj_SENV58rEokHgi0XwG0lkb6f15YK8), production, roermondsetaxi.nl. Both apex and www are attached and verified. Apex resolves to the current recommended Vercel A records; Vercel reports misconfigured=false. www redirects to the apex with HTTP 308. No DNS, mail routing, registrar or account protection changes are needed.

Rollback reference before release: dpl_5uk3CEGx8dJqEAkN3RjPTMZFUBy8, production source f54ed3b6e4d1c5125f97f144fef361571c7d5a35. The stable domain returned the old site before deployment.

## Production source preparation

`python3 docs/build_roermond_production.py` prepares thirteen public pages in clients/roermondsetaxi from the reviewed concept, excluding the owner checklist and responsive inspection utility. It retains the reviewed layout, shared scripts, request flow and self-hosted media/fonts. Production metadata and canonical URLs target the custom domain; robots and sitemap cover the thirteen public routes. Removed review-only navigation and concept labels; retained truthful illustrative-image disclosure. Privacy copy describes the actual data flow and existing business contact without inventing legal identity, email, tariffs or conditions. The branded 404 uses the new stylesheet. Existing Vercel security headers and deployment protections remain.

Static checks passed for all thirteen pages: local links/assets/anchors, one H1, unique IDs, labels, indexability and production canonical URLs. JavaScript syntax and the synthetic two-stage booking fixtures pass for both review and production scripts. The production request and navigation scripts match the browser-tested review version. No real request, WhatsApp message or payment is submitted for testing.

## Deployment and verification

Deployment details, public-domain response checks and browser observations are appended after the actual release. Do not equate source preparation with a completed deployment.
