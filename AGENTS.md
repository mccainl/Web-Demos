# MCC repository working instructions

## Eight taxi websites only

Before changing `clients/roermondsetaxi`, the seven taxi client folders listed below, their corresponding `concepts` folders, `concepts/taxi-concept`, `concepts/taxi-collection`, or taxi generators/tests, read **[docs/taxi-client-handoff.md](docs/taxi-client-handoff.md)**. This is the current customer brief, reference direction, truthfulness rules, source map and release checklist. Older taxi documents are historical when they conflict with it.

Seven related slugs: `taxihelden`, `taxisevenum`, `taxiarcen24`, `venraysetaxi`, `venlosetaxi`, `groepsvervoer24`, `uitgaansbusje`.

The customer explicitly chose https://www.brabotax.nl/. Closely follow its layout and hierarchy with each customer's own branding/content. Latest owner correction: the seven related sites must have distinct identities instead of cloning Roermond. Use docs/taxi-brand-identities.json and docs/taxi-identities/ for their own palettes, hero layouts, type and composition; preserve the reference content depth and working request flows. Do not revive the rejected sparse templates. Keep the MCC standard: polished dimensional presentation, restrained accessible animation, high performance, strong mobile usability and complete working navigation.

Use docs/taxi-projects.json to resolve the exact target and docs/taxi_site_settings.py for the shared asset revision. The all-page review utility and .github/workflows/verify-taxi.yml cover inner pages and generator reproducibility.

Generated files must be changed through the documented generators/shared sources, then rebuilt and checked. A GitHub Pages concept update does not deploy a Vercel custom domain. Record the actual target and verify its served result. Do not alter DNS/mail/account protections as part of design changes.

Use OpenAI image generation for generated stills. Before selecting a Higgsfield video model, ask Mário to choose it; prefer the cheapest appropriate model. Existing illustrative media is sufficient unless replacement is requested. Never claim illustrations depict the client's real fleet or location.

Do not use decorative arrow glyphs, emoji arrows or emoji icons in the taxi UI, CSS generated content, link labels or footer credit. Keep CTAs typographic; functional controls use consistent inline SVG or CSS rather than Unicode icon characters. This explicit owner correction is enforced by docs/taxi_visual_rules.py.

Do not invent prices, reviews, operational claims, booking confirmations, payment or invoice capabilities. Do not send customer messages or real booking requests without explicit authorization.

These taxi instructions do not redefine unrelated client projects in this repository. Follow their own applicable instructions.

Latest taxi correction, revision 2026122608: the eight websites must also have different vehicle imagery, not the same car under different palettes. Use docs/taxi-media-2026-12-26.json and the brand-local assets/journey-2026122608.webp. Maintain the new samenwerking.html partnership page on all eight sites and the Waarom [brand] assurance headings. Tariffs were confirmed on 27 December 2026 and are active: six local brands €4.50 + €1.75/km; group/night €8.70 + €3.00/km, all including VAT. Use docs/taxi-fare-settings.json and read the current handoff. Calculators use visitor-entered one-way kilometres. Do not claim automatic route calculation is implemented.

Latest owner correction, 27 December 2026: none of the eight websites may have public “Concept” labels, including Open Graph/WhatsApp metadata, footer, captions and information pages. Preserve the noindex policy independently. No decorative arrows or emoji icons, including diagonal corner symbols or encoded variants. Route swapping uses the plain text “Wissel”. Read the current handoff and enforce docs/taxi_visual_rules.py.
