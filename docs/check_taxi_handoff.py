"""Check continuity boundaries the next agent must preserve. No network or dependencies."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import json,re
from taxi_site_settings import VERSION
from taxi_visual_rules import assert_clean_ui
ROOT=Path(__file__).resolve().parents[1]
manifest=json.loads((ROOT/'docs/taxi-projects.json').read_text())
brief=(ROOT/'docs/taxi-client-handoff.md').read_text()
assert 'docs/taxi-client-handoff.md' in (ROOT/'AGENTS.md').read_text()
assert 'docs/taxi-client-handoff.md' in (ROOT/'README.md').read_text()
for phrase in ['https://www.brabotax.nl/','Website door MCCAI','finish.css','taxi-projects.json','verify-taxi.yml',VERSION]:
 assert phrase in brief,('missing handoff detail',phrase)
class Page(HTMLParser):
 def __init__(self):super().__init__();self.h1=0;self.ids=[];self.refs=[];self.credit=False
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='h1':self.h1+=1
  if a.get('id'):self.ids.append(a['id'])
  if tag=='a' and 'mcc-credit' in a.get('class','').split():self.credit=a.get('href')=='https://mccai.nl/'
  for key in ['href','src']:
   if a.get(key):self.refs.append(a[key])
for site in manifest['sites']:
 folder=ROOT/site['source'];preview=ROOT/site['concept']
 for surface in [folder,preview]:
  for file in surface.iterdir():
   if file.suffix in ['.html','.css','.js']:assert_clean_ui(file)
 pages=list(folder.glob('*.html'));assert len(pages)==15,(site['slug'],len(pages))
 assert folder.is_dir() and preview.is_dir()
 for p in pages:
  text=p.read_text();q=Page();q.feed(text)
  assert q.h1==1 and len(q.ids)==len(set(q.ids)) and q.credit,(p,'structure/credit')
  assert 'Illustratieve AI-sfeerbeelden' not in text
  if 'id="swap-route"' in text:
   swap=re.search(r'<button[^>]+id="swap-route"[^>]*>(.*?)</button>',text).group(1)
   assert '<svg' not in swap and 'Wissel' in swap,(p,'plain route-swap control')
  assert 'finish.css?v='+VERSION in text and 'data-page="'+p.stem+'"' in text,(p,'revision/page identity')
  assert site['brand'] in text,(p,'brand')
  assert ('noindex,follow' if p.stem=='404' else site['indexing']) in text,(p,'indexing')
  for ref in q.refs:
   url=urlsplit(ref)
   if url.scheme or url.netloc:continue
   local=unquote(url.path).lstrip('/')
   dest=folder/local if local else p
   if local=='':
    if ref.startswith('/'):dest=folder/'index.html'
   if dest.is_dir():dest=dest/'index.html'
   assert dest.is_file(),(p,ref,'missing destination')
 for name in ['finish.css','app.js','navigation.js']:
  assert (folder/name).read_bytes()==(preview/name).read_bytes(),(site['slug'],name,'preview divergence')
 config=json.loads((folder/'vercel.json').read_text())
 headers={h['key'].lower():h['value'] for row in config['headers'] if row['source']=='/(.*)' for h in row['headers']}
 assert "form-action 'none'" in headers['content-security-policy']
 destination='/over-ons' if site['slug']=='roermondsetaxi' else '/website-informatie'
 assert all(any(row['source']==old and row['destination']==destination and row['permanent'] for row in config['redirects']) for old in ['/concept','/concept.html'])
 assert not (folder/'concept.html').exists()
 assert ('noindex' in headers.get('x-robots-tag',''))==(site['slug']!='roermondsetaxi')
 print(site['domain']+': 14 pages + 404, brand, links, credit, revision, source consistency and indexing/CSP passed')
# Every newly documented local source path must exist, not merely look plausible.
for ref in re.findall(r'\]\(([^)#]+)',brief):
 if not urlsplit(ref).scheme and not ref.startswith('#'):assert (ROOT/'docs'/ref).exists(),ref
print('PASS: repository entry points, current brief, all eight targets and reproducible-source boundaries.')

for surface in ['concepts/taxi-review','concepts/taxi-collection']:
 for path in (ROOT/surface).iterdir():
  if path.suffix in ['.html','.css','.js']:assert_clean_ui(path)
print('PASS: no decorative Unicode arrows or emoji-style glyphs on any active taxi surface.')
