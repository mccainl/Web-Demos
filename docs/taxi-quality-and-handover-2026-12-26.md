# Eight taxi sites — complete-page quality and handover

Latest focused owner correction and live revision: [arrow-free UI release](taxi-arrow-free-release-2026-12-26.md), 2026122606. The complete-page evidence below remains historical; current deployment IDs are in taxi-current-release.json.

Owner request: make the design consistently beautiful across the websites and fully finish the repository handover. This extends the earlier homepage correction to inner pages and recovery states; it does not invent customer content or establish owner visual approval.

## What changed

- Shared photographic inner-page headers with navy/gold hierarchy, readable breadcrumbs and restrained decorative depth.
- Photo-backed service request sidebars, composed contact blocks, improved article rhythm, coverage panels, about-page imagery and calm narrow reading layouts.
- Shared branded 404 pages with clear recovery links and Website door MCCAI credit; the old error screens no longer use the obsolete styling.
- One asset revision in taxi_site_settings.py; one shared intro helper and error-page generator. Existing booking/navigation behaviour and security settings retained.
- The inspection utility now covers all eight brands and every customer page, including 404 recovery. It also exposes a matching live-domain link.

## Handover deliverables

| Item | Location | Purpose |
| --- | --- | --- |
| Agent entry point | AGENTS.md | Find the current customer brief before edits |
| Customer brief | docs/taxi-client-handoff.md | Customer messages, reference, preferences, rejections, content boundaries and pickup sequence |
| Exact target catalogue | docs/taxi-projects.json | All eight brands, source/preview paths, domains, project IDs and indexing status |
| Shared revision | docs/taxi_site_settings.py | Prevent asset-version drift across builders |
| Source map and commands | Customer brief | Rebuild and validate the actual files served |
| Regression/continuity checks | docs/check_taxi_handoff.py and existing page/request suites | Correct brands, links, footer, 404, indexing/CSP and safe request behaviour |
| Automated rebuild check | .github/workflows/verify-taxi.yml | Rebuild all eight and reject source/output drift |
| Complete-page visual tool | concepts/taxi-review/ | Site/page/viewport selection for future reviews |
| Live evidence and rollbacks | This record and previous dated release notes | Distinguish committed source, review publication and actual-domain deployments |

## Verification

The documented rebuild/check path passed locally and in GitHub CI. Full-page browser checks and actual-domain release comparisons completed. The handover is complete; final client texts/legal details, physical iPhone/Safari testing, field performance and owner/client visual approval are separate pending items.

## Completed handover and release evidence

The handover package is complete and committed: customer brief/preferences and Brabotax reference, explicit rejected directions and latest corrections, exact target catalogue, source map, build/test/pickup instructions, public review utility, automated rebuild verification, current live IDs and rollback references. Final client content and approval dependencies are documented separately; they are not missing handover work.

- Code/source commit: 133c42ef507824777ceed5e8559ec77c76743521; asset revision 2026122605.
- GitHub verification workflow [51977082920](https://github.com/mccainl/Web-Demos/actions/runs/51977082920): completed successfully, including full rebuild, page/continuity/request checks and zero generator drift.
- GitHub Pages workflow [51977083024](https://github.com/mccainl/Web-Demos/actions/runs/51977083024): completed successfully.
- Browser inspected all 113 preview pages (the 112 customer/concept/recovery pages plus Roermond's review-only owner checklist), at settings 390 and 1280: 226 layout checks. Effective iframe widths 359 and 1249. No horizontal document overflow, duplicate/missing H1, missing MCCAI credit or broken completed image was observed. This automated layout coverage is distinct from screenshot-based aesthetic review; representative desktop service/sidebar and mobile contact compositions were visually reviewed.
- The actual Roermond contact page was visibly checked with the new photographic header/contact composition, correct live revision and MCCAI credit.
- The actual Uitgaansbusje request page completed route → details → review with a synthetic 9+ passenger journey and next-day return. Both keyboard and pointer progression/editing were checked. The fixed WhatsApp recipient and summary were inspected without opening WhatsApp or sending a message. No payment or dispatch was attempted.
- All eight Vercel deployments are READY, production, with expected domain aliases and no alias error. All 104 customer/concept HTML pages, eight nested missing-route responses (HTTP 404 with matching branded source) and 32 CSS/JS assets matched committed bytes: 144 live comparisons, no errors. Existing security/CSP and seven-concept noindex headers were preserved. No DNS, mail, payment, account or protection setting changed.
- Current machine-readable status and targets: [taxi-current-release.json](taxi-current-release.json) and [taxi-projects.json](taxi-projects.json).

| Domain | Current deployment | Previous deployment for rollback |
| --- | --- | --- |
| roermondsetaxi.nl | dpl_C1M985vXRCSVxJfjAFQHStw9P5Ad | dpl_Gvb6h3BrHYv5CacAyDgaBYeQkW6m |
| taxihelden.nl | dpl_6BH1Yk68LBZx2TaV73ed1XiHVquj | dpl_2BDUHM9XB94tHp5GEhiDd2LzGcZD |
| taxisevenum.nl | dpl_5TggwZYn8CExsPZVuSabZDJQWPAA | dpl_HthoR3HbcLowk4NbBwYDvEdyuJeC |
| taxiarcen24.nl | dpl_BUuqSN1XHHqbyafQcQy1i8F5BGLR | dpl_734mnBLeFALJXLJv84hVoU2ivB3K |
| venraysetaxi.nl | dpl_hC66MJov842Xatj7zdQbFHESA4Yc | dpl_GXQ8YmjBFBjPZr5SSQHucSUPBf8X |
| venlosetaxi.nl | dpl_J4FdXqhntuCvmJov82GzhyTk3SFt | dpl_DfBqLrE2LuVCcWySmZ6AeyGZKcz8 |
| groepsvervoer24.nl | dpl_3abG8tJupHHfKC7hFAwsFpBf874Q | dpl_C5hANJycACDmGe7VGqKCbahDEDqK |
| uitgaansbusje.nl | dpl_G3KLHcytEMU1amaVwZkT73kMpZ6N | dpl_8UQ5bamLATCzgoEcmQoTZQD9Mwdg |

The shared finish CSS is 26,420 source bytes / approximately 6,274 gzip bytes locally. Images/fonts are reused, requests remain dependency-free, and no new model spend, trackers or WebGL runtime were introduced. Those size observations do not establish Core Web Vitals. Physical iPhone/Safari testing, field performance and owner/client visual acceptance remain unverified. Keep these limits explicit when continuing the work.
