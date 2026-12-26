"""Prepare the reviewed taxi design for the existing custom-domain Vercel project."""
from pathlib import Path
from html import escape, unescape
import re
import shutil

root=Path(__file__).resolve().parents[1]
source=root/'concepts/taxi-concept'
target=root/'clients/roermondsetaxi'
domain='https://roermondsetaxi.nl'
pages=[]
for path in sorted(source.glob('*.html')):
    if path.name in ('concept.html','review.html'): continue
    text=path.read_text()
    text=text.replace('noindex,nofollow','index,follow')
    text=text.replace('Ontwerpconcept: ','').replace('Ontwerpconcept voor ','')
    text=text.replace('© 2026 Roermondse Taxi · Concept ter beoordeling','© 2026 Roermondse Taxi')
    text=text.replace('ROERMONDSE TAXI · ONTWERPCONCEPT','ROERMONDSE TAXI · PERSOONLIJK VERVOER')
    text=text.replace('<a href="concept.html" class="">Over dit concept</a>','')
    text=text.replace('<a href="concept.html">Inhoud ter beoordeling</a> · ','')
    text=text.replace('https://mccainl.github.io/Web-Demos/taxi-concept/taxi-hero.webp',domain+'/taxi-hero.webp')
    if path.name=='privacy.html':
        text=text.replace('Privacy van dit concept','Privacy')
        text=text.replace('Hoe dit concept met ingevulde ritgegevens omgaat.','Hoe Roermondse Taxi omgaat met de ritgegevens die je op deze website invult.')
        text=text.replace('Deze uitleg beschrijft de werking van dit ontwerpconcept en de overdracht naar WhatsApp.','Hier lees je wat er gebeurt met de gegevens die je invult en hoe je deze via WhatsApp met ons deelt.')
        text=text.replace('Dit concept gebruikt geen database, browseropslag of eigen analytics om je aanvraag te bewaren.','Deze website gebruikt geen database, browseropslag of eigen analytics om de ingevulde aanvraag te bewaren.')
        text=text.replace('Dit concept plaatst zelf geen cookies','Deze website plaatst zelf geen cookies')
        text=text.replace('<h2>Voor de definitieve website</h2><p>De volledige identiteit van de verwerkingsverantwoordelijke, contactgegevens voor privacyvragen en bewaartermijnen moeten vóór de definitieve publicatie worden aangevuld en gecontroleerd. Dit is de privacy-uitleg voor het concept, geen definitief bedrijfsbeleid.</p>','<h2>Een vraag over je gegevens?</h2><p>Neem contact op met Roermondse Taxi via <a href="tel:+31687511403">+31 6 87511403</a> als je een vraag hebt over je ritaanvraag of de gegevens die je met ons hebt gedeeld. Houd de datum van je aanvraag bij de hand. Vermeld geen medische gegevens.</p>')
    canonical=domain+('/' if path.name=='index.html' else '/'+path.stem)
    description=unescape(re.search(r'<meta name="description" content="([^"]*)"',text).group(1))
    text=re.sub(r'<meta property="og:description" content="[^"]*">',lambda _:f'<meta property="og:description" content="{escape(description,quote=True)}">',text)
    text=text.replace('</head>',f'<link rel="canonical" href="{canonical}"><meta property="og:url" content="{canonical}"></head>')
    (target/path.name).write_text(text)
    pages.append(canonical)
for name in ('design.css','finish.css','app.js','navigation.js','taxi-hero.webp','favicon.svg'):
    shutil.copyfile(source/name,target/name)
shutil.copytree(source/'assets',target/'assets',dirs_exist_ok=True)
(target/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n')
(target/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+u+'</loc></url>' for u in pages)+'</urlset>\n')
# The existing branded 404 remains, with the current stylesheet and a simple matching layout.
error=(target/'404.html').read_text().replace('/style.css?v=12','/design.css?v=2026122602')
if '.error-content{min-height:80svh' not in error:
    error=error.replace('<body class="error-page">','<body class="error-page"><style>.error-content{min-height:80svh;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:24px;padding-block:60px}.error-content p{max-width:560px}</style>')
(target/'404.html').write_text(error)
(target/'style.css').unlink(missing_ok=True)
assert len(pages)==13
print('Prepared thirteen production pages, canonical metadata, sitemap, assets and branded 404. Vercel security settings preserved.')
