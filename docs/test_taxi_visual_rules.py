"""Guard real copy/metadata and encoded arrow regressions, without network access."""
from taxi_visual_rules import FORBIDDEN, CONCEPT, PublicText, decoded_ui
for encoded in ['&#8599;','&#x2196;','&nearr;',r'\2197',r'\u2197',r'\u{2197}','⬈','🡕','↗️','👉']:
    assert FORBIDDEN.search(decoded_ui(encoded)),repr(encoded)
for title in ['Taxi Helden · Concept','WEBSITECONCEPT','Ontwerpconcept voor een taxi']:
    p=PublicText();p.feed('<meta property="og:title" content="'+title+'">')
    assert CONCEPT.search(' '.join(p.parts)),title
p=PublicText();p.feed('<a href="/concept.html">Website-informatie</a><script>const concept = true;</script>')
assert not CONCEPT.search(' '.join(p.parts))
print('PASS: public label detection, HTML entities, CSS/JS escapes and corner-arrow/emoji blocks.')
