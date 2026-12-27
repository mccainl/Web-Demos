"""Owner's public-label and arrow/emoji prohibition, including encoded glyphs."""
from html import unescape
from html.parser import HTMLParser
import re, unicodedata
FORBIDDEN=re.compile('[\u2190-\u21ff\u2304\u23e9-\u23ff\u2600-\u27ff\u2900-\u297f\u2b00-\u2bff\ufe0e\ufe0f\U0001f000-\U0001faff]')
CONCEPT=re.compile(r'\b(?:ontwerp)?concept(?:en|informatie|selectie)?\b|websiteconcept(?:en)?',re.I)
def decoded_ui(text):
    text=unescape(text)
    text=re.sub(r'\\u\{([0-9a-fA-F]{1,6})\}|\\u([0-9a-fA-F]{4})|\\x([0-9a-fA-F]{2})',lambda m:chr(int(next(v for v in m.groups() if v),16)),text)
    return re.sub(r'\\([0-9a-fA-F]{1,6})(?:\s|(?=[^0-9a-fA-F])|$)',lambda m:chr(int(m[1],16)) if int(m[1],16)<=0x10ffff else m[0],text)
class PublicText(HTMLParser):
    def __init__(self):super().__init__(convert_charrefs=True);self.parts=[];self.hidden=0
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag in ('script','style'):self.hidden+=1
        for key in ('alt','title','aria-label','placeholder'):
            if key in a:self.parts.append(a[key])
        if tag=='meta' and a.get('name',a.get('property','')) in ('description','og:title','og:description','twitter:title','twitter:description'):
            self.parts.append(a.get('content',''))
    def handle_endtag(self,tag):
        if tag in ('script','style'):self.hidden=max(0,self.hidden-1)
    def handle_data(self,data):
        if not self.hidden:self.parts.append(data)
def assert_clean_ui(path):
    text=path.read_text();found=sorted(set(FORBIDDEN.findall(decoded_ui(text))))
    assert not found,(str(path),'prohibited arrow/emoji UI characters',[(hex(ord(c)),unicodedata.name(c,'unknown')) for c in found])
    if path.suffix=='.html':
        public=PublicText();public.feed(text)
        assert not CONCEPT.search(' '.join(public.parts)),(str(path),'public concept label')
