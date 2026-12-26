"""Approved customer copy/media updates; tariff activation is separately confirmed."""
from pathlib import Path
from html import escape
import json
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
def calculator():
 if not FARES['published']:return ''
 return '''<section class="fare-calculator" aria-labelledby="fare-title"><div><p class="eyebrow">JE RITPRIJS VOORBEREIDEN</p><h2 id="fare-title">Wat kost jouw rit?</h2><p>Bereken een indicatie voor een enkele rit op basis van de afstand.</p><p>Starttarief €4,50 · €1,75 per kilometer.</p></div><form id="fare-form"><label for="fare-distance">Afstand van de enkele rit in kilometers</label><input id="fare-distance" name="distance" type="text" inputmode="decimal" maxlength="9" placeholder="Bijvoorbeeld 10" required aria-describedby="fare-note"><button type="submit" class="button">Bereken mijn ritprijs</button><p id="fare-error" role="alert" hidden></p><output id="fare-result" aria-live="polite"></output><p id="fare-note">Prijsindicatie voor de ingevulde afstand. Ritprijs en beschikbaarheid worden persoonlijk bevestigd. Extra stops, wachttijd en terugreis bespreken we vooraf.</p><a class="text-link" href="taxi-boeken.html">Vraag deze rit aan</a></form></section>'''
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
 if filename=='tarieven.html' and FARES['published']:
  html=html.replace('</main>','<div class="container section">'+calculator()+'</div></main>').replace('</head>',f'<script src="fare-calculator.js?v={VERSION}" defer></script></head>')
 return html
