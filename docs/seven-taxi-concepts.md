# Seven taxi concepts — 26 December 2026

Latest visual revision: [owner-directed photographic finish and MCCAI credit](taxi-visual-refinement-2026-12-26.md), asset revision 2026122604. The owner rejected the earlier sparse white cards after the first technical-readiness review. The later record supersedes the visual/deployment version below; owner design approval remains separate.

The earlier seven unrelated visual directions are superseded. Read [the current customer brief and agent handoff](taxi-client-handoff.md), also linked from root AGENTS.md and README.md.

All seven now use the Brabotax-aligned structure of the reviewed Roermond design, with their own brands and proposed local/service content. Each includes 13 concept pages plus a 404, working navigation, a two-stage request form and review, optional later return, and explicit WhatsApp handoff. Groepsvervoer24 and Uitgaansbusje preserve 9+ requests. No payments, price engine, dispatch, automatic bookings or invoices are claimed.

Customer collection: https://mccainl.github.io/Web-Demos/taxi-collection/?v=2026122603. Cards point to the existing custom domains, with alternate Pages previews. Layout utility: https://mccainl.github.io/Web-Demos/taxi-review/?v=2026122603.

## Local verification

HTML/asset/link/anchor/label/unique-ID/H1 checks pass across all pages. All seven share consistent client/concept source. JavaScript syntax, fixed WhatsApp recipient, escaped literal summary, edit invalidation, route/detail/review transitions, future Dutch time, strict later return (including next day), group9+ and whitespace rejection pass synthetic fixtures. Roermond production checks and request tests remain passing. No message, payment or real request was sent.

## Publication evidence

Concepts remain noindex pending customer approval and final business/content details. The customer-facing overview describes the working request behaviour and illustrative media honestly.

## Observed publication result

Source commit: e96ce315724f3ff9dc876a680ee589642dedcca4. All seven were deployed to their existing Vercel projects in the MCC team using the authenticated files API. No DNS, mail or protection settings changed. Each is READY with its apex/www aliases attached and no alias error.

| Domain | New deployment | State | Previous deployment for rollback |
| --- | --- | --- | --- |
| taxihelden.nl | dpl_BGzdepSh2j5zY2t311R9oYhQB9Sv | READY | dpl_R4GNdqxAvbUuJhmqaqaUfjux6NnP |
| taxisevenum.nl | dpl_HBDAipsJ7VxK95zBaBstsnYWdqFG | READY | dpl_ARh6cQkXberMB6hcmYE225kUqaaW |
| taxiarcen24.nl | dpl_BSeDaca6bjt78JDrNYHnLJkpY9oW | READY | dpl_7QFscFyZ1j2rZ42xk1tSyycmweT3 |
| venraysetaxi.nl | dpl_Bdwqasw8RH51F3RM7rreHBprkHyj | READY | dpl_G5fNrSoNBCQsXRviAFao3QW6W4eB |
| venlosetaxi.nl | dpl_FCUhTAHqFvcHjehAfiLtMVmSwFdR | READY | dpl_7dT3oJR5d75Cy3MJUyPRr8Wyrj8r |
| groepsvervoer24.nl | dpl_6Z4uK3g5G8Bdih3tNBVf2sVyug1j | READY | dpl_AcUmqWQdrV3yJWRgu7fGikAXdjEA |
| uitgaansbusje.nl | dpl_14SDFNVnh72JguTgz8R8HMQDee9N | READY | dpl_346z55gGMgUk1Y6PzH9RX2PzVdm5 |

The actual HTTPS custom domains served all 13 HTML pages per site with HTTP 200; their bodies and the three CSS/JavaScript files matched the committed client sources byte for byte (91 pages plus 21 assets). Concept noindex response headers and restrictive CSP remained present. HTTP and HTTPS www requests returned HTTP 308 to the HTTPS apex; a nonexistent route returned HTTP 404 on every domain. The Pages review utility and collection visibly served revision 2026122603.

Browser layout inspection covered all seven at viewport settings 320, 390, 768 and 1280 (effective iframe content widths 289, 359, 737 and 1249). No document overflow or broken completed images was observed. Screenshots of the desktop/mobile reference layout and published overview were reviewed. On the actual uitgaansbusje.nl domain under its production CSP, a synthetic 9+ passenger outward journey on 15 January 2027 at 20:00 with a return on 16 January at 02:00 successfully progressed through route, details and review. The encoded link had the correct domain, route, group size, return and fixed business recipient. It was inspected without opening WhatsApp or sending anything.

The collection links all seven real domains and the separate Roermond production site. These are ready to send for **customer concept review**; final service/operational/legal details and customer sign-off remain as described in the handoff. Physical iPhone/Safari testing and field performance metrics have not been verified.

