"""Meaningful customer-release boundaries: media isolation, partnership and tariff gating."""
from pathlib import Path
import hashlib,json,re,subprocess
from taxi_visual_rules import assert_clean_ui
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parents[1]
config=json.loads((ROOT/'docs/taxi-fare-settings.json').read_text())
projects=json.loads((ROOT/'docs/taxi-projects.json').read_text())['sites']
media=json.loads((ROOT/'docs/taxi-media-2026-12-26.json').read_text())
assert len({m['sha256'] for m in media})==8
for site in projects:
 folder=ROOT/site['source'];preview=ROOT/site['concept']
 photo=folder/'assets/journey-2026122608.webp'
 record=next(m for m in media if m['slug']==site['slug'])
 assert hashlib.sha256(photo.read_bytes()).hexdigest()==record['sha256']
 assert photo.read_bytes()==(preview/'assets'/photo.name).read_bytes()
 assert photo.stat().st_size<400000
 html=(folder/'index.html').read_text()
 assert 'Waarom '+site['brand'] in html
 for page in folder.glob('*.html'):
  if page.name=='404.html':continue
  text=page.read_text();assert 'href="samenwerking.html"' in text.split('<footer class="footer">',1)[1],page
  assert 'taxi-hero.webp' not in text and 'assets/city.webp' not in text,page
  assert 'customer.css?v=' in text,page
  if page.name in ['index.html','tarieven.html','taxi-boeken.html']:
   assert text.count('id="fare-form"')==1,page
   group=next(g for g in config['groups'].values() if site['slug'] in g['sites'])
   assert f'data-start-cents="{group["startCents"]}"' in text,page
   assert f'data-per-km-cents="{group["perKmCents"]}"' in text,page
   assert 'Alle bedragen inclusief btw.' in text,page
   assert 'Adressen worden hier niet automatisch omgerekend.' in text,page
   assert 'fare-calculator.js?v=' in text,page
   assert '<fieldset disabled><legend class="sr-only">Bereken' in text,page
  else:assert 'id="fare-form"' not in text,page
 p=(folder/'samenwerking.html').read_text()
 assert 'https://goedkopetaxi24.nl/' in p and site['brand'] in p
 assert '<em>Goedkope<wbr>taxi24.nl</em>' in p
 for css in folder.glob('*.css'):
  assert 'taxi-hero.webp' not in css.read_text() and 'assets/city.webp' not in css.read_text(),css
 assert_clean_ui(folder/'customer.css')
 print(site['slug']+': unique current media, linked partnership page, correct heading and correct VAT-inclusive per-site tariff passed')
subprocess.run(['node','--check',str(ROOT/'docs/taxi-fare-calculator.js')],check=True)
