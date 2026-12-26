"""Owner's explicit UI prohibition, checked on generated HTML/CSS/JS as well as previews."""
import re,unicodedata
# Arrow blocks, icon/emoji blocks, emoji variation selectors and the old text caret.
# Ordinary Dutch punctuation, math minus and copyright text remain permitted.
FORBIDDEN=re.compile('[\u2190-\u21ff\u2304\u23e9-\u23ff\u2600-\u27bf\ufe0e\ufe0f\U0001f000-\U0001faff]')
def assert_clean_ui(path):
    found=sorted(set(FORBIDDEN.findall(path.read_text())))
    assert not found,(str(path),'prohibited arrow/emoji UI characters',[(hex(ord(c)),unicodedata.name(c,'unknown')) for c in found])
