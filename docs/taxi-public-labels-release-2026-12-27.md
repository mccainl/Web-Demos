# Eight taxi websites: public labels and arrow-free UI

Released 27 December 2026 (Europe/Amsterdam). Owner requested removal of every public “Concept” label and decorative arrow/emoji, including diagonal corner symbols, while preserving MCCAI quality and distinct brand identities.

Source commit: **ea8ff6c06cd004579ef85632a78a3cedb1bc4277**. Asset revision: **2026122703**. All eight existing Vercel projects are READY, with their real domain aliases attached and no alias error. No DNS, mail, account protection or indexing policy changes.

## Result

- Removed review labels from document/Open Graph titles, descriptions, hero captions, footers, privacy copy and information pages. Home share titles use the actual brand; inner share titles use the page and brand.
- Seven owner-checklist pages became useful website-information pages. Old /concept and /concept.html routes redirect permanently to /website-informatie; Roermond redirects to /over-ons. Old files are removed by generators.
- Removed directional swap SVGs too: the functional control now reads “Wissel”, with a minimum 52×44px target. Links remain typographic, without decorative corner arrows or emoji icons.
- Narrow mobile review caught native date/time controls forcing the booking grid outside its card. Shared minimum-width and minmax grid rules resolve this; all eight inherited the correction.
- Preserved eight different vehicle images, individual palettes/layouts/fonts, dimensional photographic treatment, accessible motion, MCCAI credit, VAT-inclusive per-brand fares, manual kilometre entry and personally confirmed requests. No new dependencies or media.

## Verification

The taxi quality workflow **52094398318** and Pages workflow **52094398299** both succeeded for this source. Local checks covered production/preview structure, links, metadata/public-label/decoded-icon rules, legacy redirect configuration, unique identities/media, fare arithmetic/DOM fixtures and both request-flow suites. Generator output is committed and reproducible.

Actual domains: **175 exact source-byte comparisons** (120 HTML/recovery pages, 55 CSS/JS files), existing CSP/indexing headers, public-label/icon scans and **16 legacy-route redirects** passed. [Response hashes and checked URLs](taxi-public-labels-live-2026-12-27.json).

Browser: **32 homepage layout checks** across all eight preview sites at settings 320/390/768/1280 (effective iframe widths 289/359/737/1249). Final observations showed no page overflow or clipped booking fields, no public concept text, and 44px-high text swap controls. Eight synthetic route swaps passed. Actual Taxi Helden title/Open Graph title and control were separately observed. Screenshot review included the narrow Sevenum booking card. These are browser width simulations, not physical iPhone/Safari tests or field performance measurements. Earlier cached CSS was excluded and the final asset revision was checked.

## Production and rollback

| Real domain | Published deployment | Pre-task rollback deployment |
| --- | --- | --- |
| roermondsetaxi.nl | dpl_D5rx53sPaHCE2mtBCmoa9BMYdiRc | dpl_6DFHrqtnyKEZ7jVnzttBoZyrjqUi |
| taxihelden.nl | dpl_EK6ERUB6kdrgcjYey6A82uiTCuqu | dpl_Fo8cywspoEzxW6EqbKQHhb3Q3Ru9 |
| taxisevenum.nl | dpl_ErrQxyUvUahPzXvj4DsaBs1BWLMf | dpl_7evhUrFPKkiXBA9Yu8XxdmEtxKn9 |
| taxiarcen24.nl | dpl_842WBQYM5WwbbAsHza9ZKdCpD2D9 | dpl_5nBLeKUX8eoEWhqykZESaWu7yysv |
| venraysetaxi.nl | dpl_2wv9a33TbXg18tQH3nGXiSh7F5Yx | dpl_CR2NQAWLMSsD8r4wpLejV9cdFtpz |
| venlosetaxi.nl | dpl_6jSMLCGxDris7ScnRHLy8D4vyvJq | dpl_HfLxwbkuBCRf9DjbeMALJeaown5o |
| groepsvervoer24.nl | dpl_BV2BQPjai5Xc2tb9M8Zp5UWAKvL6 | dpl_5fuDJVvy42kn8suyzh3V1WCrCMT4 |
| uitgaansbusje.nl | dpl_BKvppGux38UbpvEb12qWSBdHfXPQ | dpl_BQPan3UaPRiCoYCsyE1XN2mjGxmT |

Deployment/source identifiers are also recorded in [taxi-current-release.json](taxi-current-release.json). GitHub Pages is the review surface; the eight custom domains were deployed separately.

## Handover and limits

Root AGENTS.md and [customer handoff](taxi-client-handoff.md) now preserve the public-label prohibition, exact source paths, Brabotax reference, distinct identities, no arrows/emojis, narrow-grid fix and truthful functionality. Regression guards cover HTML entities, CSS/JS escapes and extra corner-arrow Unicode blocks, not just literal glyphs.

Existing final business/legal/service information and owner/client visual acceptance remain documented dependencies. No WhatsApp messages were sent; no real reservation, payment or invoice was created. Automatic address-to-road-distance remains unimplemented.

Previously sent WhatsApp cards cannot be rewritten by a site deployment. Resend links with **?v=2026122703** for a fresh preview request. A third party's cache refresh is outside the site's control.
