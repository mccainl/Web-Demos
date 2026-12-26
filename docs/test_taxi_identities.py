"""Prevent a rebuild from flattening the seven brands back into Roermond clones."""
from pathlib import Path
import json
from taxi_site_settings import VERSION
from taxi_visual_rules import assert_clean_ui
ROOT=Path(__file__).resolve().parents[1]
profiles=json.loads((ROOT/'docs/taxi-brand-identities.json').read_text())
assert len(profiles)==7
assert len({p['layout'] for p in profiles.values()})==7
assert len({(p['dark'],p['accent']) for p in profiles.values()})==7
assert len({tuple(p['sectionOrder']) for p in profiles.values()})==7

def luminance(color):
 rgb=[int(color[i:i+2],16)/255 for i in [1,3,5]]
 rgb=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]
 return sum(v*w for v,w in zip(rgb,[.2126,.7152,.0722]))
def ratio(a,b):
 x,y=sorted([luminance(a),luminance(b)])
 return (y+.05)/(x+.05)
for slug,p in profiles.items():
 folder=ROOT/'clients'/slug;preview=ROOT/'concepts'/slug
 html=(folder/'index.html').read_text();css=(folder/'identity.css').read_text()
 assert f'hero-{p["layout"]}' in html and f'identity-{p["theme"]}' in html
 assert 'brand-hero-copy' in html and 'brand-hero-visual' in html
 assert (folder/'identity.css').read_bytes()==(preview/'identity.css').read_bytes()
 assert p['dark'] in css and p['accent'] in css and f'.identity-{p["theme"]}' in css
 assert '<strong>'+p['tagline'].replace('&','&amp;')+'</strong>' in html
 for page in folder.glob('*.html'):
  text=page.read_text()
  assert 'identity.css?v='+VERSION in text and 'identity identity-'+p['theme'] in text,(slug,page)
 assert_clean_ui(folder/'identity.css')
 assert ratio(p['dark'],p['accent'])>=4.5,(slug,'button contrast')
 assert ratio(p['copper'],p['paper'])>=4.5,(slug,'light-background link contrast')
 print(slug+': distinct composition, palette, sequence, wordmark, inner-page inheritance, clean icons and palette contrast passed')
assert 'identity.css' not in (ROOT/'clients/roermondsetaxi/index.html').read_text()
print('PASS: seven recorded identities; Roermond retains its existing visual design.')
