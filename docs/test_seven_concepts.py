from pathlib import Path
from html.parser import HTMLParser
import json,re,subprocess
from taxi_site_settings import VERSION
ROOT=Path(__file__).resolve().parents[1]
sites=json.loads((ROOT/'docs/seven-concept-content.json').read_text())
class Page(HTMLParser):
 def __init__(self):super().__init__();self.ids=[];self.links=[];self.labels=[];self.fields=[];self.assets=[];self.h1=0
 def handle_starttag(self,t,a):
  a=dict(a)
  if a.get('id'):self.ids.append(a['id'])
  if t=='a':self.links.append(a.get('href',''))
  if t=='h1':self.h1+=1
  if t=='label':self.labels.append(a['for'])
  if t in ['input','select']:self.fields.append(a['id'])
  if t=='img':assert 'alt'in a and 'width'in a and 'height'in a
  if t in ['script','img'] and a.get('src'):self.assets.append(a['src'])
  if t=='link' and a.get('rel') in ['stylesheet','icon','preload']:self.assets.append(a['href'])
for s in sites:
 f=ROOT/'clients'/s['slug'];text=(f/'index.html').read_text();p=Page();p.feed(text)
 assert p.h1==1 and len(p.ids)==len(set(p.ids))
 assert all(v in p.labels for v in p.fields)
 assert all(x[1:] in p.ids for x in p.links if x.startswith('#'))
 assert all((f/x.split('?')[0]).exists() for x in p.assets)
 assert 'goedkopetaxi24' not in text.lower()
 assert 'noindex,follow' in text and 'id="booking-fields" disabled' in text
 assert 'maximum-scale' not in text
 assert len(re.findall('class="service-card service-card-',text))==3
 assert 'brand-hero' in text and 'hero-benefits' in text
 assert ('value="9+"' in text)==(s['theme'] in ['groep','nacht'])
 js=(f/'app.js').read_text()
 assert not re.search(r'innerHTML|localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon|eval\(',js)
 assert "encodeURIComponent(message)" in js and 'textContent = value' in js
 for name in ['index.html','app.js','style.css','finish.css','identity.css','navigation.js']:assert (f/name).read_bytes()==(ROOT/'concepts'/s['slug']/name).read_bytes()
 subprocess.run(['node','--check',str(f/'app.js')],check=True)
 cfg=json.loads((f/'vercel.json').read_text())
 assert any(h['key']=='X-Robots-Tag' and 'noindex' in h['value'] for h in cfg['headers'][0]['headers'])
 # Validate all detail pages and relative destinations, not only the homepage.
 for html in f.glob('*.html'):
  content=html.read_text()
  if html.name!='404.html':
   assert 'Illustratieve AI-sfeerbeelden' not in content
   assert 'Website door <strong>MCCAI</strong>' in content
   assert 'finish.css?v='+VERSION in content
  q=Page();q.feed(content);assert q.h1==1 and len(q.ids)==len(set(q.ids)),html
  for href in q.links:
   local=href.split('?')[0].split('#')[0]
   if local and not local.startswith(('http:','https:','tel:','mailto:')): assert (f/local).exists(),(html,href)
 print(s['slug']+'.nl: HTML, labels, anchors, assets, JS syntax, preview consistency and security checks passed; '+str(sum((f/n).stat().st_size for n in ['index.html','style.css','app.js']))+' source bytes')
