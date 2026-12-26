"""Check the preview's page, asset, anchor and disclosure integrity using stdlib."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
from collections import Counter
import sys

production = '--production' in sys.argv
root = Path(__file__).resolve().parents[1] / ('clients/roermondsetaxi' if production else 'concepts/taxi-concept')

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path, self.ids, self.refs, self.h1, self.labels, self.controls = path, [], [], 0, [], []
        self.robots = None
        self.feed(path.read_text())
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get('id'): self.ids.append(a['id'])
        if tag == 'h1': self.h1 += 1
        if tag == 'label': self.labels.append(a.get('for'))
        if tag in ('input','select'): self.controls.append(a.get('id'))
        if tag == 'meta' and a.get('name') == 'robots': self.robots = a.get('content')
        if tag == 'img':
            assert 'alt' in a and a.get('width') and a.get('height'), (self.path, 'image dimensions/alt')
        if tag == 'a' and a.get('target') == '_blank':
            assert {'noopener','noreferrer'} <= set(a.get('rel','').split()), (self.path,'unsafe new tab')
        for key in ('href','src'):
            if a.get(key): self.refs.append(a[key])

pages = {p.name: Page(p) for p in root.glob('*.html') if p.name not in ('review.html','404.html')}
for name,p in pages.items():
    assert p.h1 == 1, (name, p.h1)
    assert not [i for i,n in Counter(p.ids).items() if n > 1], (name,'duplicate ids')
    assert p.robots == ('index,follow' if production else 'noindex,nofollow'), (name,'indexing')
    assert set(p.controls) <= set(p.labels), (name,'missing form labels')
    for ref in p.refs:
        u = urlsplit(ref)
        if u.scheme or u.netloc: continue
        target = (root / unquote(u.path).lstrip('/')) if u.path else p.path
        if target.is_dir(): target = target / 'index.html'
        assert target.is_file(), (name,ref,'missing file')
        if u.fragment and target.name in pages:
            assert unquote(u.fragment) in pages[target.name].ids, (name,ref,'missing anchor')
    text = p.path.read_text()
    assert 'goedkopetaxi24.nl' not in text
    assert 'finish.css?v=' in text
    assert 'Illustratieve AI-sfeerbeelden' not in text
    assert 'Website door <strong>MCCAI</strong>' in text and 'https://mccai.nl/' in text
assert len(pages) == (13 if production else 14), len(pages)
if production:
    for name,p in pages.items():
        canonical='https://roermondsetaxi.nl'+('/' if name=='index.html' else '/'+Path(name).stem)
        assert f'<link rel="canonical" href="{canonical}">' in p.path.read_text(), (name,'canonical')
        assert 'concept.html' not in p.path.read_text(), (name,'owner review link')
for f in ('index.html','taxi-boeken.html'):
    assert 'id="booking-fields" disabled' in pages[f].path.read_text()
print(f'PASS: {len(pages)} pages; internal destinations, assets, anchors, H1s, labels, unique IDs, indexing and disclosures.')
