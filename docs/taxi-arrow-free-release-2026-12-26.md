# Arrow-free taxi UI — 26 December 2026

The owner rejected the boxed emoji-style arrow shown in the supplied screenshot. Decorative Unicode arrows had been inserted in service/business links, photographic feature CTAs and the MCCAI footer credit; operating-system fallback could render these as coloured emoji.

The correction removes decorative arrow characters rather than replacing them with another arrow. Links use carefully spaced typography and understated gold underlines. The footer remains a linked Website door MCCAI wordmark without an icon badge. The services disclosure uses a small CSS plus/minus; functional route-swap controls retain the consistent existing inline SVG. No icon fonts, emoji or new dependencies are introduced.

The rule is recorded in AGENTS.md and the customer handover. docs/taxi_visual_rules.py checks every active client/preview/review HTML, CSS and JavaScript surface through the existing CI handover check, including pseudo-element content and error pages. This prevents a future rebuild from restoring the rejected glyphs.

Asset revision: 2026122606. Deployment, CI and observed visual verification are recorded below after release; owner aesthetic approval remains separate from technical verification.
