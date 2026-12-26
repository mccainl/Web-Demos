# Arrow-free taxi UI — 26 December 2026

The owner rejected the boxed emoji-style arrow shown in the supplied screenshot. Decorative Unicode arrows had been inserted in service/business links, photographic feature CTAs and the MCCAI footer credit; operating-system fallback could render these as coloured emoji.

The correction removes decorative arrow characters rather than replacing them with another arrow. Links use carefully spaced typography and understated gold underlines. The footer remains a linked Website door MCCAI wordmark without an icon badge. The services disclosure uses a small CSS plus/minus; functional route-swap controls retain the consistent existing inline SVG. No icon fonts, emoji or new dependencies are introduced.

The rule is recorded in AGENTS.md and the customer handover. docs/taxi_visual_rules.py checks every active client/preview/review HTML, CSS and JavaScript surface through the existing CI handover check, including pseudo-element content and error pages. This prevents a future rebuild from restoring the rejected glyphs.

Asset revision: 2026122606. Deployment, CI and observed visual verification follow; owner aesthetic approval remains separate from technical verification.

## Observed release result

- Source commit: cbbcbbbcf2e35cca993c9dd9c59ad46932ad044e; asset revision 2026122606.
- GitHub verification workflow 51980891917 and Pages workflow 51980891863 both completed successfully. Verification includes the glyph prohibition, complete source rebuild, source/output drift check and existing request/page fixtures.
- All eight existing Vercel projects are READY in production with no alias error. The actual domains returned 112 matching HTML/recovery bodies and 32 matching CSS/JavaScript bodies (144 byte comparisons, zero errors). Every served text body passed the arrow/emoji prohibition, including CSS generated content. Nested nonexistent routes returned the matching branded 404. Security headers were preserved.
- Chrome visually showed the arrow-free service links and plain linked Website door MCCAI credit on roermondsetaxi.nl. The footer credit contained only its text and STRONG wordmark child, with no icon span. No horizontal overflow was observed.
- The published review utility completed 24 focused homepage checks across all eight brands at width settings 320, 390 and 1280 (effective content widths 289, 359 and 1249): no overflow, arrow text or decorative footer spans; each linked credit retained Website door MCCAI. These focused checks supplement the earlier complete-page review; they are not physical iPhone/Safari certification.
- No booking/navigation JavaScript, media, dependencies, contact destination, DNS, mail or account protection changes were introduced. No message, payment or real booking was sent. Owner aesthetic approval remains separate from the observed correction.

| Domain | New deployment | Rollback deployment |
| --- | --- | --- |
| roermondsetaxi.nl | dpl_CC2UbY9Zhu95KTZaqABjJwv9uZe5 | dpl_C1M985vXRCSVxJfjAFQHStw9P5Ad |
| taxihelden.nl | dpl_3a99WCqgEN3hdHXJCLN4HKg8s18L | dpl_6BH1Yk68LBZx2TaV73ed1XiHVquj |
| taxisevenum.nl | dpl_6Ht4BRDgvPdqd8VBXRf82Lp9Q8cc | dpl_5TggwZYn8CExsPZVuSabZDJQWPAA |
| taxiarcen24.nl | dpl_DD8myj3rNiV1s6U8DoXd9yG2MMVa | dpl_BUuqSN1XHHqbyafQcQy1i8F5BGLR |
| venraysetaxi.nl | dpl_4Vhd3Co887Y9AH7fAZPAW5fZ6z57 | dpl_hC66MJov842Xatj7zdQbFHESA4Yc |
| venlosetaxi.nl | dpl_354zsypZKkgw4cg38EuxDwcHxSa4 | dpl_J4FdXqhntuCvmJov82GzhyTk3SFt |
| groepsvervoer24.nl | dpl_5PmkZR1RPJvnyv7LHHtDjFYxvAL1 | dpl_3abG8tJupHHfKC7hFAwsFpBf874Q |
| uitgaansbusje.nl | dpl_2tPqYwrGjhCZB6Uc2jh8fm19JCyF | dpl_G3KLHcytEMU1amaVwZkT73kMpZ6N |

The current machine-readable deployment status is maintained in [taxi-current-release.json](taxi-current-release.json). The handover remains complete and now explicitly includes the no-arrow/no-emoji UI rule and its automated guard.
