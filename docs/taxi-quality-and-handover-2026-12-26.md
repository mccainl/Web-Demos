# Eight taxi sites — complete-page quality and handover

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

Source, CI, browser review and live release observations will be added after they complete. The handover is ready only when the documented rebuild/check path passes and current release evidence has been recorded. Final client texts/legal details, physical iPhone/Safari testing, field performance and owner/client visual approval are separate pending items.
