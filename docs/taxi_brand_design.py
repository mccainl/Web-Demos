"""Distinct art direction for seven related brands; request behaviour stays shared."""
from pathlib import Path
from html import escape
import json
ROOT=Path(__file__).resolve().parents[1]
IDENTITIES=json.loads((ROOT/'docs/taxi-brand-identities.json').read_text())

def hero(s, form, benefits):
    p=IDENTITIES[s['slug']];mode=p['layout']
    if s['theme'] in ['groep','nacht']:
        form=form.replace('Vraag eenvoudig je taxi aan','Plan jullie gezamenlijke rit')
    copy=f'<div class="brand-hero-copy"><p class="eyebrow">{escape(s["eyebrow"])}</p><h1>{s["title"]}</h1><p class="brand-hero-lead">{escape(s["lead"])}</p><div class="brand-hero-actions"><a class="button" href="#ritplanner">{"Plan jullie rit" if s["theme"] in ["groep","nacht"] else "Vraag je rit aan"}</a><a class="text-link" href="diensten.html">Ontdek ons vervoer</a></div></div>'
    image='assets/city.webp' if mode in ['calm','panorama'] else 'taxi-hero.webp'
    visual=f'<div class="brand-hero-visual visual-{mode}"><div class="hero-image" aria-hidden="true"><img src="{image}" width="1536" height="1024" alt="" fetchpriority="high"><div class="hero-scrim"></div></div><div class="visual-frame" aria-hidden="true"></div><p class="visual-label">{escape(s["tag"])}</p>'
    if mode=='planner':
        visual+='<div class="journey-board"><span>JOUW REISPLAN</span><strong>Vertrekpunt</strong><i aria-hidden="true"></i><strong>Jouw bestemming</strong><small>Ophaalmoment en ritprijs in overleg</small></div>'
    elif mode=='gather':
        visual+='<div class="group-board"><span>JULLIE REISPLAN</span><div><b>Personen</b><b>Bagage</b><b>Ophaalpunten</b><b>Terugrit</b></div><small>Samen persoonlijk afstemmen</small></div>'
    elif mode=='night':
        visual+='<div class="night-itinerary"><span>01 <b>Heenreis</b></span><span>02 <b>De avond</b></span><span>03 <b>Terugrit</b></span></div>'
    else:
        visual+=f'<div class="visual-caption"><span>{escape(s["region"])}</span><strong>{escape(s["sceneEnd"])}</strong></div>'
    visual+='</div>'
    aside=f'<aside class="hero-benefits brand-benefits" aria-label="Waarom {escape(s["brand"])}">{benefits}</aside>'
    content=(copy+visual+f'<div class="brand-form-slot">{form}</div>')
    if mode in ['arrival','panorama','poster']:
        content=f'<div class="brand-hero-top">{copy}{visual}</div><div class="booking-benefits brand-request-band">{form}{aside}</div>'
    else:content='<div class="brand-hero-core">'+content+'</div>'+aside
    return f'<section class="hero brand-hero hero-{mode}"><div class="container">{content}<div class="hero-caption"><span>{escape(s["region"])} · CONCEPT TER BEOORDELING</span><button class="motion-control" type="button" aria-pressed="false">Beweging pauzeren</button></div></div></section>'

def stylesheet(s):
    p=IDENTITIES[s['slug']]
    css=f'''.identity-{p['theme']}{{--ink:{p['dark']};--navy:{p['dark']};--paper:{p['paper']};--pale:{p['pale']};--ivory:{p['pale']};--gold:{p['accent']};--gold-soft:{p['accent']};--copper:{p['copper']};--brand-dark:{p['dark']};--brand-deep:{p['deep']};--brand-accent:{p['accent']};--brand-pale:{p['pale']};--brand-paper:{p['paper']};--brand-copper:{p['copper']};--brand-rule:color-mix(in srgb,{p['dark']} 18%,transparent);}}\n'''
    return css+(ROOT/'docs/taxi-identities/base.css').read_text()+(ROOT/'docs/taxi-identities'/f"{p['theme']}.css").read_text()

def favicon(s):
    p=IDENTITIES[s['slug']];mark=escape(p['mark'])
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="{28 if p["theme"] in ["arcen","groep"] else 12}" fill="{p["dark"]}"/><text x="32" y="44" text-anchor="middle" fill="{p["accent"]}" font-family="Arial,sans-serif" font-size="{28 if len(mark)>1 else 40}" font-weight="600">{mark}</text></svg>'

def decorate_error(html,s):
    theme=IDENTITIES[s['slug']]['theme']
    prefix='./' if 'href="./favicon.svg"' in html else '/'
    return html.replace('class="error-page"',f'class="error-page identity identity-{theme}"').replace('</head>',f'<link rel="stylesheet" href="{prefix}identity.css?v=__VERSION__"></head>')
