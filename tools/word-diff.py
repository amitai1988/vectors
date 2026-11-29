"""usage: python tools/word-diff.py ORIGINAL.docx EDITED.docx
(ORIGINAL = the committed version: git show HEAD:word/lesson-N.docx > orig.docx)
Prints: tracked changes, paragraph-level diff (accepted text), and comments with their anchored text."""
import sys, zipfile, difflib, re
from lxml import etree

W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
M = 'http://schemas.openxmlformats.org/officeDocument/2006/math'
NS = {'w': W, 'm': M}


def load(path, name):
    with zipfile.ZipFile(path) as z:
        if name not in z.namelist():
            return None
        return etree.fromstring(z.read(name))


def para_text(p, mode):
    """mode 'new': accepted text (skip deletions); 'old': original (skip insertions)."""
    out = []
    for el in p.iter():
        tag = etree.QName(el).localname
        anc = [etree.QName(a).localname for a in el.iterancestors()]
        if mode == 'new' and 'del' in anc:
            continue
        if mode == 'old' and 'ins' in anc:
            continue
        if tag in ('t', 'delText') and el.text:
            if tag == 'delText' and mode == 'new':
                continue
            out.append(el.text)
        elif tag == 'tab':
            out.append('\t')
    return ''.join(out)


def paras(doc, mode):
    return [para_text(p, mode) for p in doc.iter(f'{{{W}}}p')]


orig = load(sys.argv[1], 'word/document.xml')
ed = load(sys.argv[2], 'word/document.xml')

# section header tracking for context
def screen_of(lines, i):
    for j in range(i, -1, -1):
        if re.match(r'^(מסך \d+|תרגול|בדיקת)', lines[j]):
            return lines[j]
    return ''

print('=== TRACKED CHANGES ===')
ins = ed.findall('.//w:ins', NS); dels = ed.findall('.//w:del', NS)
print(f'insertions: {len(ins)}, deletions: {len(dels)}')

print('\n=== TEXT DIFF (original vs edited, with tracked changes accepted) ===')
a = paras(orig, 'new'); b = paras(ed, 'new')
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == 'equal':
        continue
    print(f'\n--- [{op}] near: {screen_of(b, max(j1-1,0)) or screen_of(a, max(i1-1,0))}')
    for x in a[i1:i2]:
        print('  - ' + x)
    for x in b[j1:j2]:
        print('  + ' + x)

print('\n=== COMMENTS ===')
com = load(sys.argv[2], 'word/comments.xml')
if com is None:
    print('(no comments part)')
else:
    # anchored text per comment id
    anchors = {}
    body = ed.find('w:body', NS)
    openids = set()
    for el in body.iter():
        tag = etree.QName(el).localname
        if tag == 'commentRangeStart':
            cid = el.get(f'{{{W}}}id'); openids.add(cid); anchors.setdefault(cid, [])
        elif tag == 'commentRangeEnd':
            openids.discard(el.get(f'{{{W}}}id'))
        elif tag in ('t', 'delText') and el.text:
            for cid in openids:
                anchors[cid].append(el.text)
    plist = list(ed.iter(f'{{{W}}}p')); btxt = paras(ed, 'new')
    loc = {}
    for i, p in enumerate(plist):
        for s in p.iter(f'{{{W}}}commentRangeStart'):
            loc[s.get(f'{{{W}}}id')] = screen_of(btxt, i)
    for c in com.findall('w:comment', NS):
        cid = c.get(f'{{{W}}}id')
        txt = '\n'.join(para_text(p, 'new') for p in c.findall('.//w:p', NS))
        print(f'\n[{cid}] {loc.get(cid, "")}')
        print('  on: ' + ''.join(anchors.get(cid, [])))
        print('  says: ' + txt)
