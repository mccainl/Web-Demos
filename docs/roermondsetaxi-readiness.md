# Roermondse Taxi — Vercel quality and Hostnet readiness

Checked: 23 December 2026 (Europe/Amsterdam).

**Status: the production build is ready on Vercel. The custom domain is not live on Vercel yet because Hostnet email verification and DNS changes are pending.**

## Deployment

| Item | Confirmed value |
| --- | --- |
| Vercel team | MCC / mcc-0c18 |
| Project | roermondsetaxi |
| Project ID | prj_SENV58rEokHgi0XwG0lkb6f15YK8 |
| Environment / state | Production / READY |
| Deployment ID | dpl_CVzWxn8gZBsey1NKxLacUrzFSM2Z |
| Deployment | https://roermondsetaxi-mhh3oe8tr-mcc-0c18.vercel.app/ |
| Stable Vercel address | https://roermondsetaxi.vercel.app/ |
| Production source commit | 75998ed3e97a7efa231a3b96da16e7ba212060fd |
| Source repository | https://github.com/mccainl/Web-Demos |
| Source directory | clients/roermondsetaxi/ |
| Prior deployment for rollback | dpl_3bMvEeZjatzQz1qj5wBPHxqWEcD8 |

Vercel deployment addresses retain MCC's existing Vercel Authentication policy. The custom domains are configured to serve publicly once DNS points to Vercel. Temporary authenticated review links are deliberately excluded from this document.

The Vercel Git connection could not access mccainl/Web-Demos (repo_no_access). The verified source files were deployed directly instead. The source is committed in GitHub, but future GitHub pushes do not automatically update this project until the repository connection is authorized. Current deployment and DNS readiness do not depend on resolving that connection.

## MCC quality review

Reviewed against MCC AGENTS.md, frontend, performance, motion, creative quality, accessibility/mobile requirements and Vercel deployment/domain guidance. This is a scoped engineering review, not a formal accessibility or security certification.

| Area | Result and evidence |
| --- | --- |
| Design | Retained the approved midnight, ivory and gold design, editorial typography, rounded controls and depth. No redesign or generated media was introduced. |
| Client content | The four services, six airport destinations, opening text, reasons to choose the business and booking explanation remain present. Operational claims come from the client's supplied copy. |
| Booking | All eight booking/partner links use the supplied HTTPS root of Goedkopetaxi24.nl. New-tab links use noopener/noreferrer. No local demo checkout, payment fields or invented fare calculator is active. |
| Semantics | One H1, unique IDs, working internal anchors, image alt attributes and explicit image dimensions passed static checks. |
| Keyboard | Enter activates the service selection; selected state synchronizes between hero and services. Navigation anchors and the native FAQ disclosure work with the keyboard. |
| Motion | Pause resets the scene and changes its pressed state and label. Reduced-motion, offscreen and hidden-tab guards are present. Repeated idle layout reads were replaced with a passive scroll update. |
| Mobile | Existing responsive design retained. Final viewport verification is recorded below. This does not substitute for a physical phone test. |
| Performance | No third-party JavaScript dependency, map SDK, video or analytics script. Self-hosted WOFF fonts, WebP assets, deferred JavaScript and lazy below-fold images retained. Critical image/font hints added. |
| Payload | Stylesheet reduced from 31,711 to 23,309 bytes (about 26%). Combined homepage HTML, CSS and JavaScript is 45,322 bytes uncompressed. Asset bytes are not a Core Web Vitals result. |
| JavaScript | node --check passed. DOM/selector, link and data-flow checks passed. No website-source script errors were observed; browser-extension metadata errors were excluded. |
| Data handling | No local forms, tracking, browser storage, credentials or private phone data were introduced. There is no server-side taxi booking integration in this website. |
| Security headers | Served Content-Security-Policy, X-Content-Type-Options, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy and Vercel HSTS verified. CSP restricts scripts, fonts and other resources to the site's intended origins. |
| Caching | Static assets have an explicit one-week cache policy with revalidation support. HTML retains revalidation behavior. |
| Error handling | Branded 404 page returns HTTP 404. SVG favicon returns HTTP 200 with image/svg+xml. |
| SEO | Production canonical and social metadata target https://roermondsetaxi.nl/. robots.txt and sitemap.xml return HTTP 200 and reference that domain. No preview labels remain in production. |
| Runtime | Vercel error/fatal log query for this deployment returned no matching records. This static site has no application functions. |

The protected Vercel deployment hostname returns Vercel's noindex header. That is expected for its protected review URL; custom-domain indexing headers must be checked after DNS and HTTPS become active.

No new image/video generation, paid dependency, backend, database, analytics integration or expanded account access was added.

## Hostnet DNS change plan

Vercel's project-specific recommendations were checked on 23 December 2026. Re-read them immediately before saving DNS, because provider values can change.

Keep the nameservers at Hostnet: ns01.hostnet.nl and ns02.hostnet.nl. No registrar transfer or nameserver migration is required.

| Name | Type | Required value |
| --- | --- | --- |
| @ | A | 216.150.1.1 |
| @ | A | 216.150.16.1 |
| www | CNAME | 1b38d27f3efdd172.vercel-dns-016.com. |

Observed current public web records: apex A = 91.184.0.200; www CNAME = roermondsetaxi.nl. Both still lead to Hostnet's parking configuration. The complete Hostnet zone has not been inspected because login is awaiting email verification.

1. Complete secure Hostnet email verification. Capture the current DNS zone before editing.
2. Refresh the Vercel domain recommendations for this exact project.
3. Replace only the apex web A record(s) with the two current rank-1 Vercel IPv4 values. Replace the www CNAME with the exact current Vercel CNAME. Inspect any existing apex/www AAAA or conflicting web records before changing them.
4. Preserve every unrelated record, especially MX, SPF, DKIM, DMARC, mail/webmail and ownership-verification TXT records. Do not change email routing or unrelated subdomains.
5. Keep the existing TTL, or use 300 seconds if Hostnet supports it and propagation planning warrants it.
6. Recheck Vercel domain configuration until both names are correctly configured. Ownership is already verified for both names; that does not prove DNS has propagated.
7. Verify HTTPS certificates, apex HTTP-to-HTTPS behavior and the configured www-to-apex HTTP 308 redirect. No extra SSL purchase is needed for Vercel-managed certificates.
8. Open the custom-domain homepage, CSS, JS, images, favicon, robots.txt, sitemap.xml and a nonexistent URL. Verify indexing headers on the real domain and that no parking page remains.
9. Recheck browser controls and partner-link destinations. Submit no real taxi booking or payment as a test without separate instructions.

### Rollback

If domain cutover fails, restore only the web records changed in this cutover from the captured zone. The pre-change public values above are a reference, not a substitute for the current zone snapshot. Do not alter MX/TXT or other services. If the application build itself fails, redeploy or roll back to the prior deployment ID above, then verify the served page.

## Remaining limits

- Hostnet authentication, full zone inspection, DNS write, propagation, custom-domain HTTPS and redirect checks remain pending.
- Goedkopetaxi24.nl's availability, safety, successful booking and automatic dispatch have not been independently verified. The website links to the client-supplied platform; it does not prove that platform's integration.
- No physical iPhone/Safari, screen-reader certification, throttled Lighthouse or field Core Web Vitals result is claimed. Native reduced-motion behavior was reviewed in source; it was not tested by changing an actual operating-system preference.
- This project does not use a Node framework or package manifest, so npm lint/typecheck/build/test commands are not applicable. Syntax, static semantic/network checks and browser interactions were used instead.

## Final responsive verification

The production-aligned review uses the same final CSS and JavaScript as the Vercel build. The preview HTML differs only where needed for preview labels, indexing and relative asset paths.

| Review frame setting | Measured content width | Horizontal overflow | Failed images observed |
| --- | --- | --- | --- |
| 320 px | 305 px | None | None |
| 360 px | 345 px | None | None |
| 390 px | 375 px | None | None |
| 768 px | 753 px | None | None |
| 1280 px | 1265 px | None | None |

The 15 px difference is the iframe's desktop scrollbar, making these viewport checks slightly narrower than the selected frame width. At the narrowest setting, all four service choices were activated with Enter: both selected states synchronized, no horizontal overflow appeared, and the hero content and choice card remained separated (19 px minimum observed gap). The mobile menu opened with Enter, closed with Escape, and returned focus to its toggle. Desktop Vercel rendering, keyboard FAQ interaction, pause/reset and response/security behavior were checked directly on the deployed production build.

Preview: https://mccainl.github.io/Web-Demos/taxi-concept/?v=12
Responsive review: https://mccainl.github.io/Web-Demos/taxi-concept/review.html?v=12

