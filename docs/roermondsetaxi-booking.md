# Roermondse Taxi — in-page ride requests

Updated 23 December 2026 at the owner's request: collect trip details on the taxi website rather than sending visitors to Goedkopetaxi24.nl.

## Visitor flow

All six ride-request buttons link to the form on this page. The form collects pickup, destination, Dutch pickup date/time, passenger count, service type and name. Visitors review their details, then explicitly open a prefilled WhatsApp message to the already approved business number +31 6 87511403. They must send the message in WhatsApp themselves. Nothing is sent by editing or reviewing the form.

The site labels this as an unconfirmed request. The operator must personally confirm availability, price and reservation. No fare calculation, payment, invoice, dispatch automation, database, email delivery or guaranteed vehicle capacity is implied. Medical notes are not collected; the page asks visitors not to include medical information. Direct phone and WhatsApp contact remain available.

## Implementation and security review

Dependency-free browser code. No new packages, credentials, certificate material or cryptographic functionality. Credential rules applied by keeping secrets out of the public client; certificate and cryptographic implementation rules are not applicable to the changed functionality. Existing HTTPS destinations and Vercel protections remain. The existing CSP still denies native form submission and network connections outside self. The form is disabled until submit handlers are installed, preventing accidental native GET submission when scripting is absent. A no-script contact alternative is visible.

Trip details remain in page memory until an explicit WhatsApp click. No storage, analytics, fetch or background submission is added. Form fields use length/range/type validation, Amsterdam-local future-time checks, textContent for review output and encodeURIComponent for a fixed wa.me destination. Editing invalidates the prepared link and summary. The page explains the WhatsApp transfer before that click. These controls cover this client-side handoff; there is no server-side booking endpoint to secure or certify.

## Checks

`node --check clients/roermondsetaxi/app.js` and `node docs/test_booking.cjs` pass. The latter uses synthetic fixtures without contacting WhatsApp: review output, fixed destination and encoding, safe text rendering, Amsterdam time comparison, whitespace rejection and stale-link clearing. Static HTML checks cover unique IDs, working internal anchors, labels, six internal booking CTAs, no remaining partner links, and identical preview/production CSS and JavaScript. Home HTML/CSS/JavaScript total 57,879 bytes before compression, plus unchanged self-hosted media/fonts.

Physical iPhone/Safari input, keyboard and safe-area behavior are separate from browser layout checks. No real request or message was sent during verification. Domain DNS remains a separate pending Hostnet step. Vercel still requires inline-source deployments until the existing Git connection can access this repository. Paid SEO work is outside this change.

Earlier readiness notes describe the pre-form deployment and remain historical. Use the current Git commit and Vercel deployment status for current release identity.
