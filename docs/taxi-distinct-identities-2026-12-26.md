# Seven distinct taxi identities — 26 December 2026

The owner corrected the visual direction: the seven related websites must not look like copies of Roermondse Taxi. This supersedes the earlier requirement to apply the same navy/gold composition everywhere. Brabotax remains the reference for complete content, service clarity and a working request journey. The no-arrow/no-emoji rule, no bare card stacks, truthful content, mobile usability and Website door MCCAI credit remain mandatory.

## Brand directions

| Brand | Palette/type | Composition and details |
| --- | --- | --- |
| Taxi Helden | Cream, forest, copper; serif display | Arrival story beside a tall landscape arch; separate request band; horizontal photographic service rows |
| Taxi Sevenum | Sage, green, soft sans serif | Form-first split hero; softly arched photography; rounded controls and service panels |
| Taxi Arcen 24 | Burgundy, oat, champagne; serif display | Panoramic heading, framed request panel, centred editorial service triptych and restrained square buttons |
| Venrayse Taxi | Cobalt, ice blue, structured sans serif | Journey board, right-hand form, compact geometry and travel-planning hierarchy |
| Venlose Taxi | Charcoal, apricot, bold sans serif | Large urban headline, angular image framing, request band and graphic service tiles |
| Groepsvervoer24 | Sand, terracotta, olive | Group-planning board, people/baggage/pickup/return hierarchy and warm rounded proportions |
| Uitgaansbusje | Dark wine, champagne | Evening stage, three-part itinerary, right-hand form and event-led service hierarchy |

Each direction includes its own proposed wordmark/initial mark and favicon, homepage heading, section sequence, palette, typography, image framing, service presentation and inner-page/404 styling. These are concepts for customer review; definitive client logos, photos and operational details remain pending where already documented.

Roermond's visual styling remains unchanged. Its asset URLs receive the common revision bump so the documented rebuild and deployment catalogue remain consistent.

## Source of truth

- docs/taxi-brand-identities.json: seven profiles, palettes, layout keys, wordmarks and section sequences.
- docs/taxi_brand_design.py: hero composition and compiled identity stylesheet/favicon.
- docs/taxi-identities/base.css and seven individual theme files: shared usability and per-brand visual decisions.
- docs/build_seven_concepts.py: retains the existing complete page set and shared request logic, then applies each identity across every page and error state.
- docs/test_taxi_identities.py: checks seven unique compositions, palettes and sequences, correct per-brand inheritance, contrast of selected palette pairs and preservation of Roermond's existing design.
- .github/workflows/verify-taxi.yml: includes the identity checks and reproducible generation.

No new dependencies, image models or media spend. Existing original illustrative taxi/city images are reused with different compositions and crops; they do not establish an actual fleet or verified town photography. Imagery treatment is varied, not claimed to be newly commissioned local photography. The unused cutout asset was not introduced. Request flow, recipient, return-trip validation, indexing rules and security configuration stay intact.

## Verification and release

Asset revision 2026122607. Published visual inspection, automated checks, exact live deployment IDs and byte comparisons are recorded here after completion. Technical verification does not substitute for the owner's aesthetic approval.


### Verified implementation

- Source commit: `69fc7a751b58f793f7d9f6b4fc3a3af809fd8678`; asset revision `2026122607`.
- GitHub Actions: Verify eight taxi websites run `51994508753` and Pages publication run `51994508717` both succeeded. Rebuild reproducibility, all-page consistency, glyph restrictions, request fixtures and selected palette contrast checks passed.
- Browser: 196 checks across all 14 pages/error states of each redesigned brand at viewport settings 390 and 1280, plus 14 homepage checks at 320 and 768. No horizontal overflow; one H1 and MCCAI credit per checked page. Effective iframe content widths are 289, 359, 737 and 1249 pixels. These are browser layout checks, not physical-device certification.
- Screenshots reviewed for all seven homepages at desktop and mobile widths, plus Helden photographic service rows and the evening contact page. Venlo's actual custom domain was inspected and shows the new graphic identity. Shared motion controls and reduced-motion handling remain in place.
- All eight production deployments reached READY, with their actual custom-domain aliases and no alias errors. Roermond received the revision bump only.
- Automated request fixtures still pass route/details/review, editing, swap, return timing, 9+ group handling, invalid dates and safe encoded WhatsApp preparation. No customer message, booking or payment was sent.
- No new dependencies, generation charges, DNS/mail/security changes or analytics were introduced.

| Domain | Production deployment | Previous deployment for rollback |
| --- | --- | --- |
| https://roermondsetaxi.nl | `dpl_74WBDHP3b3kNnyT3RRGHk3cPea89` | `dpl_CC2UbY9Zhu95KTZaqABjJwv9uZe5` |
| https://taxihelden.nl | `dpl_HScTaUq895HHWk252BXVuKJhbdPJ` | `dpl_3a99WCqgEN3hdHXJCLN4HKg8s18L` |
| https://taxisevenum.nl | `dpl_C2zcZczvofePZyqcHmCNffZMyc6G` | `dpl_6Ht4BRDgvPdqd8VBXRf82Lp9Q8cc` |
| https://taxiarcen24.nl | `dpl_4QuusEx2kiiVGFqRcjNjh19pvhKx` | `dpl_DD8myj3rNiV1s6U8DoXd9yG2MMVa` |
| https://venraysetaxi.nl | `dpl_AMtzFZDeGnyuymwxw6EWZHydkFtU` | `dpl_4Vhd3Co887Y9AH7fAZPAW5fZ6z57` |
| https://venlosetaxi.nl | `dpl_CyqfQtyzfUg4o7JBKCqSNzDUU9qC` | `dpl_354zsypZKkgw4cg38EuxDwcHxSa4` |
| https://groepsvervoer24.nl | `dpl_DEsCPwqSVCzsjMNNFvQFyBrMji2K` | `dpl_5PmkZR1RPJvnyv7LHHtDjFYxvAL1` |
| https://uitgaansbusje.nl | `dpl_4LcqA1AihT3t3rdt9MtiEqMV72ZZ` | `dpl_2tPqYwrGjhCZB6Uc2jh8fm19JCyF` |

The owner's aesthetic approval and any pending final client details are still review decisions. Physical iPhone/Safari testing and field Core Web Vitals remain unverified. Existing illustrative media is reused; it does not claim to depict actual fleet vehicles or verified local scenery.

### Final production verification

159 live responses matched their committed files: 112 HTML/recovery pages and 47 stylesheets, scripts and favicons. Expected `.html` redirects resolve to canonical clean URLs; missing nested routes return the branded 404. Content Security Policy and the seven noindex response policies remain present. Zero body mismatches or failed final checks.

Footer contrast polish commit `129c6b967be8ce03ae99a695308acf77dde5b4de` makes Helden and Arcen's initial marks readable on their dark footers. Both stylesheets were redeployed, matched against the actual domains and visually checked. The other six deployment source files remain identical to the initial identity commit. Per-deployment source commits, IDs and previous-release rollback IDs are in `taxi-current-release.json`.

Final source checks also passed after footer polish: taxi verification run `51995844376` and Pages publication run `51995844367`, both successful.
