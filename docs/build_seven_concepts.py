"""Build seven Brabotax-aligned customer concepts. See taxi-client-handoff.md.
Content JSON is the source of truth; these remain noindex concepts pending approval.
No network calls, packages, payments or message sending.
"""
from pathlib import Path
from html import escape as esc
import json, re, shutil
import taxi_reference_components as ui
import taxi_brand_design as design
import taxi_customer_updates as updates
ROOT=Path(__file__).resolve().parents[1]
from taxi_site_settings import VERSION
from taxi_error_page import error_page
SITES=json.loads((ROOT/'docs/seven-concept-content.json').read_text())

def plain(value): return re.sub('<[^>]+>','',value)
def brand(s):
 p=design.IDENTITIES[s['slug']]
 return f'<span class="brand-mark" aria-hidden="true">{esc(p["mark"])}</span><span>{esc(s["brand"])}<strong>{esc(p["tagline"])}</strong></span>'

def header(s,active):
 ui.services=[(k,'car',lab,title,copy,k) for k,lab,title,copy in s['services']]
 h=ui.header(active).replace('zakelijk-vervoer.html','business.html').replace('<span class="brand-mark" aria-hidden="true">R<span>.</span></span><span>Roermondse<strong>Taxi<span>.</span></strong></span>',brand(s)).replace('Roermondse Taxi',esc(s['brand']))
 if not any(k=='business' for k,*_ in s['services']):h=h.replace('href="business.html"','href="diensten.html"').replace('>Zakelijk</a>','>Jouw plannen</a>')
 return h

def booking(s):
 h=ui.booking_panel().replace('id="booking-form"','id="booking-form" data-domain="'+s['slug']+'.nl"')
 a=h.index('<div class="passenger-stepper">');b=h.index('</div></div><div class="schedule-fields">',a)
 people=[str(i) for i in range(1,9)]+(['9+'] if s['theme'] in ['groep','nacht'] else [])
 h=h[:a]+'<select id="booking-passengers" name="passengers" required>'+''.join(f'<option value="{n}">{n if n!="9+" else "9 of meer · afstemmen"}</option>' for n in people)+'</select>'+h[b+6:]
 a=h.index('<option value="region">');b=h.index('</select>',a)
 h=h[:a]+''.join(f'<option value="{k}">{esc(lab)}</option>' for k,lab,*_ in s['services'])+h[b:]
 extra='''<div class="booking-field"><label for="booking-return">TERUGRIT</label><select id="booking-return" name="return"><option value="no">Alleen heenreis</option><option value="yes">Ook een terugrit aanvragen</option></select></div><div id="return-fields" class="schedule-fields return-fields" hidden><div class="booking-field"><label for="booking-return-date">DATUM TERUG</label><input id="booking-return-date" name="return-date" type="date" disabled></div><div class="booking-field"><label for="booking-return-time">TIJD TERUG</label><input id="booking-return-time" name="return-time" type="time" disabled></div></div>'''
 return h.replace('<p class="booking-hint" id="booking-time-hint">',extra+'<p class="booking-hint" id="booking-time-hint">')

def cards(s):
 out='<div class="service-grid">'
 for i,(k,label,title,copy) in enumerate(s['services']):
  out+=f'<article class="service-card service-card-{i}"><div class="service-photo"><img src="{"taxi-hero.webp" if i!=1 else "assets/city.webp"}" width="1536" height="1024" alt="Illustratief sfeerbeeld bij {esc(label.lower())}" loading="lazy"></div><div class="service-card-copy"><span class="service-category">{ui.icon("car")} Persoonlijk vervoer</span><h3><a href="{k}.html">{esc(label)}</a></h3><p>{esc(copy)}</p><a class="text-link" href="{k}.html">Meer over {esc(label.lower())}</a></div></article>'
 return out+'</div>'

def footer(s):
 links=''.join(f'<a href="{k}.html">{esc(lab)}</a>' for k,lab,*_ in s['services'])
 return f'''<section class="closing"><img src="taxi-hero.webp" width="1536" height="1024" alt="" loading="lazy"><div class="container closing-inner"><p class="eyebrow">JOUW VOLGENDE RIT</p><h2>{s['closing']}</h2><p>Geef je plannen door. Wij bevestigen de prijs en beschikbaarheid persoonlijk.</p><div class="closing-actions"><a class="button" href="taxi-boeken.html">Vraag je rit aan</a><a class="button button-outline" href="tel:+31687511403">Bel {ui.PHONE}</a></div></div></section><footer class="footer"><div class="container footer-grid"><div><a class="brand" href="./">{brand(s)}</a><p>{esc(s['introBody'])}</p><a class="footer-contact" href="tel:+31687511403">{ui.PHONE}</a><a href="https://wa.me/31687511403" target="_blank" rel="noopener noreferrer">Open WhatsApp <span class="sr-only">(nieuw tabblad)</span></a></div><div><h2>Diensten</h2>{links}</div><div><h2>Jouw rit</h2><a href="taxi-boeken.html">Rit aanvragen</a><a href="tarieven.html">Tarieven</a><a href="veelgestelde-vragen.html">Veelgestelde vragen</a></div><div><h2>{esc(s['brand'])}</h2><a href="over-ons.html">Over ons</a><a href="werkgebied.html">Werkgebied</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy</a></div><div><h2>Persoonlijk afgestemd</h2><p>Route en ophaalmoment.<br>Personen en bagage.<br>Heenreis en terugrit.</p><a href="website-informatie.html">Website-informatie</a></div></div><div class="container footer-bottom"><span>© 2026 {esc(s['brand'])}</span><a class="mcc-credit" href="https://mccai.nl/" aria-label="Website ontwikkeld door MCCAI">Website door <strong>MCCAI</strong></a></div></footer><a class="whatsapp-contact" href="https://wa.me/31687511403" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp met {esc(s['brand'])} (nieuw tabblad)">{ui.icon('phone')}<span>WhatsApp</span></a>'''

def faqs(s):return [
 ('Hoe vraag ik een rit aan?','Vul de route, datum, tijd en het aantal personen in. Voeg je naam toe, controleer je gegevens en open WhatsApp. Verstuur daar zelf je bericht. Wij bevestigen de prijs en beschikbaarheid persoonlijk.'),
 ('Wanneer staat mijn reservering vast?','Je aanvraag is pas een reservering na onze persoonlijke bevestiging van prijs, beschikbaarheid en ophaalmoment. Je betaalt op deze website niets.'),
 ('Kan ik ook een terugrit aanvragen?','Ja, kies ook een terugrit in het formulier. De terugrit moet na de heenreis liggen. Kies bij een rit na middernacht de volgende datum. Beide ritten worden persoonlijk afgestemd.'),
 ('Met hoeveel personen kunnen we reizen?','Geef de groepsgrootte en eventuele bagage door. De beschikbare vervoersmogelijkheden en benodigde voertuigen worden vooraf bevestigd. Een selectie in het formulier is geen garantie van voertuigcapaciteit.'),
 ('Wat kost mijn rit?','De prijs hangt af van je route en wensen. Vraag je ritprijs aan en ontvang een persoonlijke bevestiging voordat de reservering vaststaat.'),
 ('Hoe wijzig ik mijn aanvraag?',f'Bel {ui.PHONE} of reageer op het WhatsApp-gesprek van je aanvraag. Laat een wijziging persoonlijk bevestigen. Bespreek de geldende voorwaarden bij je reservering.')]

def page(s,folder,filename,title,body,hero=False):
 description=esc(s['lead'],quote=True);domain=s['slug']+'.nl'
 h=f'''<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content"><meta name="robots" content="noindex,follow"><meta name="theme-color" content="{design.IDENTITIES[s['slug']]['dark']}"><meta name="description" content="{description}"><title>{esc(title if title == s['brand'] else title + ' | ' + s['brand'])}</title><meta property="og:title" content="{esc(title if title == s['brand'] else title + ' | ' + s['brand'])}"><meta property="og:description" content="{description}"><meta property="og:type" content="website"><meta property="og:locale" content="nl_NL"><meta property="og:url" content="https://{domain}/{'' if filename=='index.html' else filename}"><meta property="og:image" content="https://{domain}/taxi-hero.webp"><link rel="icon" href="favicon.svg"><link rel="preload" as="font" href="assets/inter-400.woff" type="font/woff" crossorigin>{'<link rel="preload" as="image" href="assets/city.webp" fetchpriority="high">' if hero else ''}<link rel="stylesheet" href="style.css?v={VERSION}"><link rel="stylesheet" href="finish.css?v={VERSION}"><link rel="stylesheet" href="identity.css?v={VERSION}"><script src="app.js?v={VERSION}" defer></script><script src="navigation.js?v={VERSION}" defer></script></head><body class="identity identity-{s['theme']}" data-page="{Path(filename).stem}">{header(s,filename)}<main id="main">{body}</main>{footer(s)}</body></html>'''
 (folder/filename).write_text(updates.enhance(h,filename,s["brand"]))

def build():
 for s in SITES:
  folder=ROOT/'clients'/s['slug'];group=s['theme'] in ['groep','nacht']
  benefit=[('Persoonlijk contact','Bel of stuur je aanvraag via WhatsApp.'),('Ritprijs vooraf afgestemd','Prijs en beschikbaarheid persoonlijk bevestigd.'),(('Samen onderweg' if group else s['scene']+' & omgeving'),('Groepsgrootte, bagage en ophaalpunten in overleg.' if group else 'Geef altijd je volledige vertrekadres door.')),('Heenreis én terugrit','Vraag beide ritten in één keer aan.'),('Jouw plannen centraal','Bespreek het ophaalmoment en je wensen vooraf.'),('Duidelijk vóór vertrek','Je reservering staat vast na onze bevestiging.')]
  benefits=''.join(f'<div class="hero-benefit"><span class="benefit-check">{ui.icon("check")}</span><div><h2>{esc(t)}</h2><p>{esc(d)}</p></div></div>' for t,d in benefit)
  hero=design.hero(s,booking(s),benefits)

  contact=f'''<section class="contact-feature"><div class="container contact-feature-grid"><div><p class="eyebrow">CONTACT ZOALS JIJ DAT FIJN VINDT</p><h2>{s['intro']}</h2><p>{esc(s['lead'])}</p><div class="feature-actions"><a class="button" href="tel:+31687511403">Bel {ui.PHONE}</a><a class="button button-outline" href="https://wa.me/31687511403" target="_blank" rel="noopener noreferrer">Open WhatsApp <span class="sr-only">(nieuw tabblad)</span></a></div><p class="feature-caption">Je reservering staat vast na onze persoonlijke bevestiging.</p></div><div class="feature-photo"><img src="taxi-hero.webp" width="1536" height="1024" alt="Illustratief sfeerbeeld van een taxi bij avond" loading="lazy"><span>{esc(s['region'])} · PERSOONLIJK CONTACT</span></div></div></section>'''
  trust='<section class="section trust-section"><div class="container"><h2>Waarom {brand}</h2><p class="section-lead">Eén duidelijke aanvraag. Persoonlijke afstemming over je plannen.</p><div class="trust-grid">'+''.join(f'<article><span class="icon-box">{ui.icon(i)}</span><h3>{t}</h3><p>{d}</p></article>' for i,t,d in [('pin','Jouw route','Geef het volledige vertrekadres en je bestemming door.'),('clock','Jouw ophaalmoment','Bespreek je heenreis, eventuele terugrit en planning vooraf.'),('check','Duidelijk afgesproken','Prijs en beschikbaarheid worden persoonlijk bevestigd.')])+'</div></div></section>'
  trust=trust.replace('{brand}',esc(s['brand']))
  services=f'<section class="section container" id="diensten"><p class="eyebrow">DIENSTEN</p><h2>{s["section"]}</h2><p class="section-lead">{esc(s["lead"])}</p>{cards(s)}</section>'
  tariffs='''<section class="section tariff-section"><div class="container"><p class="eyebrow">TARIEVEN</p><h2>Jouw route. Een duidelijke ritprijs.</h2><p class="section-lead">Ontvang een persoonlijke prijs voordat je reservering vaststaat.</p><div class="info-columns"><article><h3>De route</h3><p>Geef de adressen en het gewenste ophaalmoment door.</p></article><article><h3>Je wensen</h3><p>Bespreek personen, bagage, extra stops en een eventuele terugrit.</p></article><article><h3>De bevestiging</h3><p>Je aanvraag is nog geen reservering. Je betaalt hier niets.</p></article></div><a class="button" href="taxi-boeken.html">Vraag je ritprijs aan</a></div></section>'''
  facts='''<section class="facts-banner"><img src="taxi-hero.webp" width="1536" height="1024" alt="" loading="lazy"><div class="container"><h2>Jouw plannen.<br>Persoonlijk afgestemd.</h2><dl><div><dt>Contact</dt><dd>Direct</dd></div><div><dt>Ritprijs</dt><dd>Vooraf</dd></div><div><dt>Reservering</dt><dd>Bevestigd</dd></div></dl></div></section>'''
  plans='<section class="section container"><p class="eyebrow">JOUW BESTEMMING</p><h2>Waar gaat de reis naartoe?</h2><p class="section-lead">Kies het soort rit en geef je plannen door.</p><div class="airport-grid">'+''.join(f'<a class="airport-link" href="taxi-boeken.html?service={k}"><span class="airport-code">0{i+1}</span><span>{esc(lab)}<small>Vraag je rit aan</small></span>{ui.icon("car")}</a>' for i,(k,lab,*_) in enumerate(s['services']))+'</div></section>'
  region=f'<section class="section region-section"><div class="container"><p class="eyebrow">WERKGEBIED</p><h2>{"Jullie vertrekpunt. Jullie bestemming." if group else "Vanuit "+esc(s["scene"])+" op weg"}</h2><p class="section-lead">{esc(s["introBody"])}</p><div class="region-links"><a href="werkgebied.html">Over het werkgebied</a><a href="taxi-boeken.html">Geef je adressen door</a><a href="contact.html">Bespreek je plannen</a></div></div></section>'
  preparation='<section class="section business-section"><div class="container"><p class="eyebrow">SAMEN AFSTEMMEN</p><h2>Een rit die bij je plannen past</h2><p class="section-lead">Met een paar gegevens kunnen we gericht met je meedenken.</p><div class="business-layout"><figure class="business-visual"><img src="taxi-hero.webp" width="1536" height="1024" alt="Illustratief sfeerbeeld van taxivervoer bij avond" loading="lazy"><figcaption><span>JOUW PLANNEN, JOUW ROUTE</span><strong>Van vertrekpunt<br>naar bestemming.</strong><a href="taxi-boeken.html">Vraag je rit aan</a></figcaption></figure><div class="business-grid">'+''.join(f'<article><span class="icon-box">{ui.icon(i)}</span><h3>{t}</h3><p>{d}</p><a class="text-link" href="taxi-boeken.html">Vraag je rit aan</a></article>' for i,t,d in [('car','Personen en bagage','Vermeld het aantal reizigers. Bespreek bagage en benodigde vervoersmogelijkheden vooraf.'),('clock','Heenreis en terugrit','Vraag beide ritten samen aan. Kies voor een terugrit na middernacht de volgende datum.'),('phone','Even overleggen?','Bel om je route, eventuele extra stops of andere wensen persoonlijk te bespreken.')])+'</div></div></div></section>'
  faq='<section class="section container faq-section"><p class="eyebrow">VEELGESTELDE VRAGEN</p><h2>Veelgestelde vragen</h2>'+ui.faq_html(faqs(s))+'</section>'
  sections=dict(contact=contact,trust=trust,services=services,tariffs=tariffs,facts=facts,plans=plans,region=region,preparation=preparation,faq=faq)
  page(s,folder,'index.html',s['brand'],hero+''.join(sections[key] for key in design.IDENTITIES[s['slug']]['sectionOrder']),True)
  page(s,folder,'samenwerking.html','Samenwerking met Goedkopetaxi24.nl',ui.intro('Samenwerking',esc(s['brand'])+' &amp;<br><em>Goedkopetaxi24.nl</em>','Samenwerking voor persoonlijk taxivervoer in Limburg.')+updates.partner_body(s['brand'],s['scene']))
  page(s,folder,'diensten.html','Onze diensten',ui.intro('Diensten','Voor jouw plannen.<br><em>Persoonlijk vervoer.</em>',s['lead'])+services)
  for k,lab,title,copy in s['services']:
   page(s,folder,k+'.html',lab,ui.intro(lab,esc(title),esc(copy))+f'<section class="section container detail-grid"><div class="article-content"><h2>Vertel ons over je reis</h2><p>{esc(copy)}</p><h2>Duidelijkheid vooraf</h2><p>Geef de adressen, het ophaalmoment en het aantal personen door. Bespreek ook bagage, een extra stop of een terugrit. De prijs en beschikbare vervoersmogelijkheden bevestigen we persoonlijk.</p></div><aside class="service-aside"><h2>Jouw rit aanvragen</h2><p>Een aanvraag is nog geen bevestigde reservering.</p><a class="button" href="taxi-boeken.html?service={k}">Vraag deze rit aan</a></aside></section>')
  page(s,folder,'taxi-boeken.html','Rit aanvragen',ui.intro('Rit aanvragen','Waar gaat<br><em>jouw reis naartoe?</em>','Vul je rit in. Controleer het overzicht en verstuur zelf je aanvraag via WhatsApp.')+'<section class="section container booking-page"><div class="booking-page-grid">'+booking(s)+'<aside class="booking-aside"><h2>Liever even bellen?</h2><p>Voor vragen over je route, bagage of vervoersmogelijkheden.</p><a class="button" href="tel:+31687511403">Bel '+ui.PHONE+'</a></aside></div></section>')
  page(s,folder,'tarieven.html','Tarieven',ui.intro('Tarieven','Jouw rit.<br><em>Een duidelijke prijs.</em>','Geen automatische prijsberekening: je ontvangt een persoonlijk voorstel voor jouw route en wensen.')+tariffs)
  page(s,folder,'werkgebied.html','Werkgebied',ui.intro('Werkgebied','Dichtbij vertrekken.<br><em>Verder onderweg.</em>',esc(s['lead']))+region)
  page(s,folder,'over-ons.html','Over ons',ui.intro('Over ons','Persoonlijk contact.<br><em>Duidelijke afspraken.</em>',esc(s['introBody']))+f'<section class="section container about-grid"><figure class="about-image"><img src="taxi-hero.webp" width="1536" height="1024" alt="Illustratief sfeerbeeld van een taxi bij avond" loading="lazy"></figure><div class="article-content"><section><p class="eyebrow">{esc(s["brand"])}</p><h2>Een goede rit begint met overleg.</h2><p>{esc(s["introBody"])}</p></section><section><h2>Ruimte voor jouw plannen.</h2><p>{esc(s["lead"])}</p></section><a class="button" href="contact.html">Bespreek je rit</a></div></section>'+trust)
  page(s,folder,'contact.html','Contact',ui.intro('Contact','Even overleggen?<br><em>We denken mee.</em>','Bespreek je plannen rechtstreeks. Je rit staat vast na onze persoonlijke bevestiging.')+contact)
  page(s,folder,'veelgestelde-vragen.html','Veelgestelde vragen',ui.intro('Veelgestelde vragen','Goed voorbereid.<br><em>Fijn onderweg.</em>','Antwoorden over het aanvragen, afstemmen en wijzigen van je rit.')+faq)
  privacy='''<section class="section container article-content reading"><h2>Gegevens in de pagina</h2><p>Het formulier bewaart je invoer alleen tijdelijk in de geopende pagina. De site verstuurt geen formuliergegevens op de achtergrond en gebruikt geen cookies, analytics of lokale opslag.</p><h2>WhatsApp openen</h2><p>Als je de voorbereide WhatsApp-link opent, worden de ritgegevens aan WhatsApp doorgegeven. Verstuur daar zelf je bericht. De privacyvoorwaarden van WhatsApp gelden daar. Vermeld geen medische of andere gevoelige gegevens.</p><h2>Hosting en contact</h2><p>De hostingprovider verwerkt technische verzoekgegevens voor het aanbieden en beveiligen van deze website. Vraag via het telefoonnummer op de contactpagina naar inzage of verwijdering van ontvangen aanvraaggegevens.</p><h2>Een vraag over je gegevens?</h2><p>Neem contact op via <a href="contact.html">de contactpagina</a> voor vragen over je aanvraag of de gegevens die je hebt gedeeld. Houd de datum van je aanvraag bij de hand.</p></section>'''
  page(s,folder,'privacy.html','Privacy',ui.intro('Privacy','Je ritgegevens.<br><em>Jouw keuze.</em>','Zo werkt het formulier en de overdracht naar WhatsApp op deze website.')+privacy)
  (folder/'concept.html').unlink(missing_ok=True)
  (ROOT/'concepts'/s['slug']/'concept.html').unlink(missing_ok=True)
  page(s,folder,'website-informatie.html','Website-informatie',ui.intro('Website-informatie','Jouw rit.<br><em>Helder geregeld.</em>','Zo gebruik je deze website voor je ritprijs en persoonlijke aanvraag.')+'<section class="section container article-content reading"><h2>Je ritprijs berekenen</h2><p>Vul op de tariefpagina de kilometers voor één heenreis in. De calculator toont een prijsindicatie inclusief btw. Extra stops, wachttijd en een eventuele terugrit stemmen we persoonlijk af.</p><h2>Een rit aanvragen</h2><p>Vul je route en gegevens in en controleer het overzicht. Open daarna WhatsApp en verstuur daar zelf je bericht. Je reservering staat vast na onze persoonlijke bevestiging van prijs en beschikbaarheid. Je betaalt op deze website niets.</p><h2>Beelden op de website</h2><p>De sfeerbeelden zijn illustratief en tonen geen geverifieerde locatie of eigen wagenpark.</p><a class="text-link" href="privacy.html">Lees hoe we met je ritgegevens omgaan</a></section>')
  # The same small tested layout, with long-brand and third-card refinements.
  css=(ROOT/'concepts/taxi-concept/design.css').read_text()+'''\n/* Seven-site adaptation of the approved reference structure. */\n.brand>span:last-child{font-size:15px;overflow-wrap:anywhere;max-width:180px}.brand strong{font-size:9px;letter-spacing:.04em;margin-top:3px}.return-fields{margin-top:12px}.passenger-field>select{width:100%;min-height:48px}.booking-card .booking-field:has(>select[name=return]){margin-top:14px}.service-grid .service-card-2:last-child{grid-column:1/-1}.facts-banner dd{font-size:clamp(21px,3vw,42px)}@media(max-width:600px){.brand>span:last-child{font-size:12px;max-width:140px}.brand strong{font-size:8px}.service-grid .service-card-2:last-child{grid-column:auto}}\n'''
  (folder/'style.css').write_text(updates.media(css))
  (folder/'customer.css').write_text((ROOT/'docs/taxi-customer.css').read_text())
  (folder/'fare-calculator.js').write_text((ROOT/'docs/taxi-fare-calculator.js').read_text())
  shutil.copyfile(ROOT/'concepts/taxi-concept/finish.css',folder/'finish.css')
  (folder/'identity.css').write_text(updates.media(design.stylesheet(s)))
  (folder/'favicon.svg').write_text(design.favicon(s))
  (folder/'app.js').write_text((ROOT/'docs/seven-booking.js').read_text())
  nav=(ROOT/'concepts/taxi-concept/navigation.js').read_text();a=nav.index('    const airports =');b=nav.index('\n  const hero =',a)
  nav=nav[:a]+'''    const allowed = new Set([...form.elements.namedItem('service').options].map(option => option.value));
    const service = params.get('service');
    if (allowed.has(service)) form.elements.namedItem('service').value = service;
  }
''' + nav[b:]
  (folder/'navigation.js').write_text(nav)
  (folder/'404.html').write_text(design.decorate_error(error_page(s['brand'],'style.css',VERSION),s).replace('__VERSION__',VERSION))
  (folder/'robots.txt').write_text('User-agent: *\nDisallow: /\n')
  preview=ROOT/'concepts'/s['slug'];shutil.copytree(folder,preview,dirs_exist_ok=True)
  (preview/'404.html').write_text(design.decorate_error(error_page(s['brand'],'style.css',VERSION,preview=True),s).replace('__VERSION__',VERSION))
  print(s['slug']+': 14 pages built, distinct brand identity, local services, return trip'+(', 9+ group requests' if group else ''))
if __name__=='__main__':build()
