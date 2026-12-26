"""Approved customer copy/media updates; tariff activation is separately confirmed."""
from pathlib import Path
from html import escape
import json,re
from taxi_site_settings import VERSION
ROOT=Path(__file__).resolve().parents[1]
IMAGE='assets/journey-2026122608.webp'
FARES=json.loads((ROOT/'docs/taxi-fare-settings.json').read_text())
def media(text):
 return text.replace('assets/city.webp',IMAGE).replace('taxi-hero.webp',IMAGE).replace('Illustratief sfeerbeeld van een taxi bij avond','Illustratief sfeerbeeld van taxivervoer').replace('Illustratief sfeerbeeld van taxivervoer bij avond','Illustratief sfeerbeeld van taxivervoer')
def partner_body(brand,region):
 b=escape(brand);r=escape(region)
 context='Samen reizen begint met heldere afspraken.' if brand in ['Groepsvervoer24','Uitgaansbusje'] else f'Voor {r} begint je rit met heldere afspraken.'
 return f'''<section class="section container partner-story"><div class="partner-story-copy"><p class="eyebrow">SAMENWERKING IN LIMBURG</p><h2>Jouw plannen.<br><em>Ons persoonlijk contact.</em></h2><p>{b} werkt samen met <a href="https://goedkopetaxi24.nl/" target="_blank" rel="noopener noreferrer">Goedkopetaxi24.nl<span class="sr-only"> (nieuw tabblad)</span></a>, een platform voor taxivervoer in Limburg.</p><p>{context} Geef je vertrekpunt, bestemming en ophaalmoment door. Wij bespreken de ritprijs en beschikbare vervoersmogelijkheden persoonlijk met je.</p><a class="button" href="https://goedkopetaxi24.nl/" target="_blank" rel="noopener noreferrer">Bezoek Goedkopetaxi24.nl<span class="sr-only"> (nieuw tabblad)</span></a></div><figure class="partner-photo"><img src="{IMAGE}" width="1536" height="1024" alt="Illustratief sfeerbeeld bij {b}" loading="lazy"><figcaption>{b} · Persoonlijk afgestemd</figcaption></figure></section><section class="section partner-process"><div class="container"><p class="eyebrow">ZO BLIJFT HET DUIDELIJK</p><h2>Van je eerste vraag.<br><em>Tot de afspraken voor je rit.</em></h2><div class="partner-steps"><article><span>01</span><h3>Geef je plannen door</h3><p>Vertel waar je wilt vertrekken, waar je naartoe gaat en met hoeveel personen je reist.</p></article><article><span>02</span><h3>Stem je rit persoonlijk af</h3><p>Bespreek prijs, bagage, een eventuele terugreis en de beschikbare vervoersmogelijkheden vooraf.</p></article><article><span>03</span><h3>Ontvang je bevestiging</h3><p>Je aanvraag wordt pas een reservering na onze persoonlijke bevestiging. Deze website schrijft geen betaling af.</p></article></div><a class="text-link" href="taxi-boeken.html">Vraag je rit aan bij {b}</a></div></section>'''
def partner_strip(brand):
 return f'''<section class="partner-strip"><div class="container"><div><p class="eyebrow">SAMENWERKING</p><h2>{escape(brand)} &amp; Goedkopetaxi24.nl</h2><p>Persoonlijk taxivervoer, met een verbinding in Limburg.</p></div><a class="text-link" href="samenwerking.html">Over onze samenwerking</a></div></section>'''
SITES=json.loads((ROOT/'docs/taxi-projects.json').read_text())['sites']
def tariff(brand):
 slug=next(site['slug'] for site in SITES if site['brand']==brand)
 matches=[g for g in FARES['groups'].values() if slug in g['sites']]
 assert len(matches)==1,slug
 return slug,matches[0]
def euro(cents):return f'€{cents/100:.2f}'.replace('.',',')
def calculator(brand,booking=False):
 if not FARES['published']:return ''
 assert FARES['vatIncluded'] is True
 slug,r=tariff(brand);start=euro(r['startCents']);rate=euro(r['perKmCents'])
 request='#ritplanner' if booking else 'taxi-boeken.html'
 label='Terug naar je ritaanvraag' if booking else 'Vraag je rit aan'
 return f'''<section class="fare-calculator" id="ritprijs" aria-labelledby="fare-title"><div class="fare-intro"><p class="eyebrow">WEET WAAR JE AAN TOE BENT</p><h2 id="fare-title">Jouw afstand.<br><em>Je prijsindicatie.</em></h2><p>Vul de afstand van je enkele rit in kilometers in. Je ziet direct een indicatie voor {escape(brand)}.</p><dl class="fare-tariffs"><div><dt>Starttarief</dt><dd>{start}</dd></div><div><dt>Per kilometer</dt><dd>{rate}</dd></div></dl><p class="fare-vat">Alle bedragen inclusief btw.</p></div><form id="fare-form" class="fare-form" data-site="{slug}" data-start-cents="{r['startCents']}" data-per-km-cents="{r['perKmCents']}" novalidate><fieldset disabled><legend class="sr-only">Bereken de prijsindicatie van één enkele rit</legend><label for="fare-distance">Afstand enkele rit</label><div class="fare-distance-field"><input id="fare-distance" name="distance" type="text" inputmode="decimal" maxlength="9" placeholder="Bijvoorbeeld 10" required aria-describedby="fare-distance-help fare-note"><span aria-hidden="true">km</span></div><p id="fare-distance-help" class="fare-help">Vul zelf de gereden afstand in. Adressen worden hier niet automatisch omgerekend.</p><button type="submit" class="button">Bereken mijn ritprijs</button><p id="fare-error" role="alert" hidden></p><output id="fare-result" aria-live="polite" hidden></output><p class="fare-breakdown" hidden></p><p id="fare-note">Indicatie voor de ingevulde afstand. Ritprijs en beschikbaarheid worden persoonlijk bevestigd. Terugreis, wachttijd en extra stops bespreken we vooraf.</p><a class="text-link fare-request" href="{request}">{label}</a></fieldset></form><noscript><p>JavaScript is nodig om te rekenen. Je kunt rekenen met {start} + het aantal kilometers × {rate}, inclusief btw. Bel <a href="tel:+31687511403">+31 6 87511403</a> voor je ritprijs.</p></noscript></section>'''
def enhance(html,filename,brand):
 html=media(html)
 html=html.replace('as="image" href="'+IMAGE+'"', 'as="image" href="'+IMAGE+'" imagesrcset="assets/journey-2026122608-640.webp 640w, assets/journey-2026122608-960.webp 960w, '+IMAGE+' 1536w" imagesizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1100px) 50vw, 650px"')
 html=html.replace('src="'+IMAGE+'"', 'src="'+IMAGE+'" srcset="assets/journey-2026122608-640.webp 640w, assets/journey-2026122608-960.webp 960w, '+IMAGE+' 1536w" sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1100px) 50vw, 650px"')
 html=html.replace('</head>',f'<link rel="stylesheet" href="customer.css?v={VERSION}"></head>')
 head,sep,foot=html.partition('<footer class="footer">')
 assert sep, 'Expected site footer'
 html=head+sep+foot.replace('<a href="privacy.html"', '<a href="samenwerking.html">Samenwerking</a><a href="privacy.html"',1)
 html=html.replace('<em>Goedkopetaxi24.nl</em>', '<em>Goedkope<wbr>taxi24.nl</em>')
 if filename in ['index.html','over-ons.html']:html=html.replace('</main>',partner_strip(brand)+'</main>')
 if filename in ['index.html','tarieven.html','taxi-boeken.html'] and FARES['published']:
  slug,r=tariff(brand)
  calc='<section class="section tariff-section"><div class="container">'+calculator(brand,filename=='taxi-boeken.html')+'</div></section>'
  pattern=r'<section class="section tariff-section">.*?</section>'
  if re.search(pattern,html,re.S):html=re.sub(pattern,lambda _:calc,html,count=1,flags=re.S)
  elif filename=='tarieven.html':html=html.replace('</section>','</section>'+calc,1)
  else:html=html.replace('</main>',calc+'</main>')
  html=html.replace('</head>',f'<script src="fare-calculator.js?v={VERSION}" defer></script></head>')
  line=f'<p class="booking-fare-line">{euro(r["startCents"])} start + {euro(r["perKmCents"])}/km · incl. btw <a href="#ritprijs">Bereken je indicatie</a></p>'
  html=html.replace('</ol></div><div class="booking-panel">','</ol>'+line+'</div><div class="booking-panel">',1)
  html=html.replace('Geen automatische prijsberekening: je ontvangt een persoonlijk voorstel voor jouw route en wensen.','Bereken een indicatie voor je enkele rit met de afstand in kilometers. Alle bedragen inclusief btw.')
 html=html.replace('Er is geen automatische ritprijs, online betaling, factuur, chauffeursapp, live tracking of directe boekingsbevestiging.','Je kunt een prijsindicatie berekenen met zelf ingevulde kilometers. Adressen worden niet automatisch omgerekend naar afstand. Er is geen online betaling, factuur, chauffeursapp, live tracking of directe boekingsbevestiging.')
 return html
