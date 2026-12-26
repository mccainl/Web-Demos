# MCC Web Demos

The official public demo repository for [MCC AI Automation](https://mccai.nl).

This repository is reserved for original, interactive MCC concept projects (websites, web applications, automation demos, and AI-assistant demos).

## Taxi client websites — current brief

For the eight actual taxi client websites, read [the current customer brief and handoff](docs/taxi-client-handoff.md) before making changes. It records the customer’s Brabotax reference, MCC quality expectations, content boundaries, generators, tests, domain deployment process and review status. See [the customer concept collection](https://mccainl.github.io/Web-Demos/taxi-collection/) and [release evidence](docs/seven-taxi-concepts.md). Use [the all-page inspection tool](https://mccainl.github.io/Web-Demos/taxi-review/) for all eight sites, [target catalogue](docs/taxi-projects.json) for exact source/project mappings and [the quality/handover record](docs/taxi-quality-and-handover-2026-12-26.md) for current evidence. The [seven distinct brand identities](docs/taxi-distinct-identities-2026-12-26.md) and [current live release](docs/taxi-current-release.json) record the latest visual direction and deployment evidence. The Verify eight taxi websites workflow checks generator reproducibility and handover boundaries. These client sites are separate from the fictional portfolio demos described below.

Latest taxi customer update: [heading, partnership and independent imagery](docs/taxi-customer-release-2026-12-26.md). The [27 December confirmed tariff release](docs/taxi-fare-release-2026-12-27.md) activates the VAT-inclusive kilometre-entry calculators. See the current handoff for both tariff groups and the separate address-routing limitation.

## Publication process

1. Build the interactive project and test both visitor and owner journeys.
2. Add it to this gallery and publish through GitHub Pages.
3. Verify its public URL and its demo-data disclosures.
4. Publish its matching article at [mccai.nl](https://mccai.nl).
5. Only then prepare the campaign's two carousel posts and, **last**, its Reel for individual review.
6. Never schedule or publish social content without explicit approval.

All shown businesses and records are fictional examples. No real reservations, payments, CRM sync, or AI calls occur in the static demos unless separately identified and verified.

**Source image policy:** OpenAI image generation for generated still images. **Video tool policy:** Higgsfield for video only, and audio only if separately approved.

**Live gallery:** https://mccainl.github.io/Web-Demos/ — deployed and opened successfully on 27 October 2026. The archive is extracted into the Pages artifact by GitHub Actions.

See the [MCC agent lifecycle playbook](https://github.com/mariocarloschaves/MCC/blob/main/docs/content-lifecycle.md) (available to authorized team members).


## Deploy the eight completed demos

The complete prepared eight-project artifact is **`MCC_8_Demos_GitHub_Pages_Upload_Ready.zip`** (about 1.7 MB). The verified archive was generated in the MCC ChatGPT project and contains the interactive portfolio and the static image assets.

Place this file in the **repository root** with its exact filename. The assistant can validate and commit it after the original ZIP is attached to the active conversation; a manual GitHub upload is also possible through **Add file → Upload files → Commit changes**. The checked-in [Pages workflow](./.github/workflows/pages.yml) then:

- verifies the archive contains the gallery and all eight required projects;
- rejects unsafe archive paths, symlinks and overlarge individual files;
- extracts everything in GitHub Actions and deploys the static website.

**GitHub Pages setup completed on 27 October 2026:** Settings → Pages → Build and deployment → Source is now **GitHub Actions**. GitHub confirmed “GitHub Pages source saved.” Keep the existing workflow; no additional template workflow is needed.

**Release status — verified 27 October 2026:** The owner's four uploaded parts were reconstructed into the original archive, checksum-verified, committed to `main`, and deployed successfully in [run 40484015104](https://github.com/mccainl/Web-Demos/actions/runs/40484015104). Both build and deploy jobs succeeded. SHA256: `dc9d55df76d78b9fb1e4156bf7b4c62ea04b27628fe24c4ccd61bde74ac9ccac`.

All eight live customer-to-owner smoke tests passed in the browser. Automated responsive and persistence verification is tracked in [run 40485982266](https://github.com/mccainl/Web-Demos/actions/runs/40485982266). All 36 Chromium checks passed at 360, 390, 768 and 1440 px, including all eight customer/owner journeys and reload persistence at 390 and 1440 px. No page-level horizontal overflow, broken images, JavaScript errors, failed asset requests or outbound write requests were detected. Mobile coverage uses browser emulation.

The original article pack, all eight JPEG carousel packs and the SHA256-verified 80-slide original PNG archive are preserved in [production-packs](./production-packs/README.md). All eight articles are published in [Dutch](https://mccai.nl/v3/nl/blog) and [English](https://mccai.nl/v3/en/blog) as of 27 October 2026. All 16 article URLs returned HTTP 200 with matching demo links. Revised [bilingual captions](./production-packs/review-captions/) remain review drafts, not scheduled posts. Reels target 35–40 seconds at 720p, individually reviewed; future campaign dates still need agreement.

Verified live project routes:

- `/Web-Demos/`
- `/Web-Demos/marea-stay/`
- `/Web-Demos/factuurflow/`
- `/Web-Demos/haven-interiors/`
- `/Web-Demos/leadpilot/`
- `/Web-Demos/pulse-studio/`
- `/Web-Demos/vraagassistent/`
- `/Web-Demos/rivier-coffee/`
- `/Web-Demos/orderbridge/`

Verify customer/owner interactions, mobile layouts, genuine browser persistence and that sample booking data never leaves the browser. Only then publish matching MCC blog posts and, lastly, produce the eight Reels for individual approval.

## Upload the demos without the original large ZIP

If the original 1.7 MB file is difficult to download, use **four smaller standard ZIP files** instead (each approximately 430 KB):

- MCC_WebDemos_Part_1_of_4.zip
- MCC_WebDemos_Part_2_of_4.zip
- MCC_WebDemos_Part_3_of_4.zip
- MCC_WebDemos_Part_4_of_4.zip

Download the four pieces from the MCC ChatGPT conversation. Visit https://github.com/mccainl/Web-Demos/upload/main and select **all four unchanged ZIP files**, then commit them to main. Do not extract them. Each ZIP contains one piece of the original package.

The GitHub Actions deployment workflow recognizes the four files, verifies SHA256 dc9d55df76d78b9fb1e4156bf7b4c62ea04b27628fe24c4ccd61bde74ac9ccac, reconstructs the original 70-file archive, and publishes the static demo gallery. The workflow intentionally skips deployment until all four parts have been committed.

If needed, set Settings → Pages → Build and deployment → Source to **GitHub Actions**.

A green check before all four pieces arrive means only that the workflow skipped deployment safely—not that the site is online.

## BRISÉNN client concept

Interactive product configurator: https://mccainl.github.io/Web-Demos/brisenn/

This is an independent concept using BRISÉNN product references, not a fictional business or a live checkout. Source: `concepts/brisenn/`. The Pages workflow includes this folder after extracting the original demo gallery.

**MCC hosting rule:** publish concepts through GitHub Pages. Do not use OpenAI Sites for MCC client concepts.
