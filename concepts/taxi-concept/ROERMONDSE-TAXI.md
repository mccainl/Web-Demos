# Roermondse Taxi identity update

The owner requested renaming the selected taxi concept for the first client website, roermondsetaxi.nl. Updated browser title, metadata, header and footer wordmarks, regional label, image caption and example-invoice branding. Retained the existing design, illustrative assets, accessible motion and demo-only booking flow. Added responsive wordmark sizing and wrapping for the longer invoice name.

This change publishes only the requested business identity. The separate private draft containing the proposed WhatsApp integration has not been published; the public preview continues without a phone number. No domain/DNS or live booking/payment configuration was changed.

Validation: JavaScript syntax, unique IDs, anchors, absence of previous RIT brand and absence of phone/WhatsApp data checked before publishing. Browser verification follows deployment.

## Client homepage copy and partner booking — 23 December 2026

Source: the owner-provided Dutch RTF homepage copy for Roermondsetaxi.nl. Included the supplied introductory text, four services (regular, airport, business, care), all six named airport destinations, 24/7 availability and the four reasons to choose the business. These are client-supplied operational claims, not independently audited performance results.

Replaced the active local demo calculator, simulated checkout and example invoice with explicit outbound links to https://goedkopetaxi24.nl/. The top and bottom CTAs read “Bereken je prijs & boek direct”. A clickable typographic partner name appears beside the booking explanation; this is text, not an invented official partner logo. No visitor details or query parameters are passed. Links require a visitor click, open a new tab and use noopener/noreferrer; there is no automatic page redirect, iframe, partner script, local booking form or payment capture.

Partner availability and safety could not be independently verified: the web lookup could not load the supplied domain and returned no indexed search results. The owner supplied that exact root URL through the client's copy. No company-specific provider page, successful live booking, automatic dispatch integration or platform-security verification has been claimed as tested. This is a frontend booking handoff only; the copy describes the client's stated dispatch process.

The page remains a noindex MCC preview. Existing illustrative OpenAI stills, self-hosted fonts, responsive wordmark, motion pause, reduced motion and keyboard controls retained. No paid services, new runtime dependencies, generated media, DNS changes or public phone data added. No WhatsApp number was included in this change.

Checks before deployment: JavaScript syntax; unique IDs and internal anchors; all four service options; six airport names; eight exact, protected partner links; no active local form, payment simulation or phone data. Browser verification follows deployment.

Browser checks on the deployed preview passed on desktop and at 360/390/768-pixel iframe sizes: no horizontal document overflow, no failed images observed, all eight partner links have the exact supplied destination and protected new-tab attributes, no active booking forms, zorgvervoer selection synchronizes hero/service content, and pause updates its pressed state and label. Inspected desktop hero and mobile partner booking panel. Final polish preserves a word break in the mobile introduction and tightens the mobile hero gap. This is browser viewport testing, not physical iPhone/Safari verification. No external booking was submitted and no claim is made that the partner site was successfully opened.
