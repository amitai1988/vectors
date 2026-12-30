"""Build word/lesson-N.docx: the full text of lesson N (screens, checks, steppers, practice), RTL Hebrew,
math as real Word equations (vector arrows, stacked fractions). For the teacher to comment on wording.
usage: python3 word/make_docx.py N [N ...]"""
import sys, os, json, subprocess
from xml.sax.saxutils import escape
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import parse_xml
from docx.oxml.ns import qn

HERE = os.path.dirname(os.path.abspath(__file__))
W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
MNS = 'xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math"'
FONT = 'David'
SHADE = {'def': 'EEECFF', 'recall': 'E8F6EE', 'disc': 'FDEEF1', 'note': 'FFF6E0', 'method': 'EEF1F6', 'say': 'F5F7FB',
         'widget': 'F1F4FA', 'check': 'F3F1FF', 'sum': 'F1F0FF', 'more': 'FFF9EC', 'hint': 'FFF9EC', 'exp': 'EEF8F2', 'opt': None}
BAR = {'def': '6C63FF', 'recall': '16935A', 'disc': 'D6336C', 'note': 'FFB547', 'method': '55627A', 'check': '6C63FF', 'sum': '6C63FF',
       'widget': '8FA3E8', 'say': 'C3CBD8', 'more': 'FFB547', 'hint': 'FFB547', 'exp': '4CB782'}


def mrun(t):
    return f'<m:r><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr><m:t xml:space="preserve">{escape(t)}</m:t></m:r>'


def mitems(items):
    out = []
    for i in items:
        if i['k'] == 't':
            out.append(mrun(i['t']))
        elif i['k'] == 'v':
            out.append(f'<m:acc><m:accPr><m:chr m:val="⃗"/></m:accPr><m:e>{mrun(i["t"])}</m:e></m:acc>')
        elif i['k'] == 'f':
            out.append(f'<m:f><m:num>{mitems(i["num"])}</m:num><m:den>{mitems(i["den"])}</m:den></m:f>')
    return ''.join(out)


def omath(items):
    return parse_xml(f'<m:oMath {MNS} {W}>{mitems(items)}</m:oMath>')


def rtl_para(p):
    pPr = p._p.get_or_add_pPr()
    pPr.append(parse_xml(f'<w:bidi {W}/>'))


def text_run(p, t, bold=False, size=None, color=None):
    r = p.add_run(t)
    rPr = r._r.get_or_add_rPr()
    rPr.append(parse_xml(f'<w:rtl {W}/>'))
    r.font.name = FONT
    rPr.get_or_add_rFonts().set(qn('w:cs'), FONT)
    r.font.bold = bold
    if bold:
        rPr.append(parse_xml(f'<w:bCs {W}/>'))
    if size:
        r.font.size = Pt(size)
        rPr.append(parse_xml(f'<w:szCs {W} w:val="{int(size * 2)}"/>'))
    if color:
        r.font.color.rgb = RGBColor.from_string(color)
    return r


def box_style(p, box):
    if not box:
        return
    pPr = p._p.get_or_add_pPr()
    sh = SHADE.get(box)
    if sh:
        pPr.append(parse_xml(f'<w:shd {W} w:val="clear" w:color="auto" w:fill="{sh}"/>'))
    bar = BAR.get(box)
    if bar:
        # the bar sits on the right side in an RTL paragraph ("start")
        pPr.append(parse_xml(f'<w:pBdr {W}><w:right w:val="single" w:sz="24" w:space="8" w:color="{bar}"/></w:pBdr>'))
    p.paragraph_format.right_indent = Cm(0.3)
    p.paragraph_format.left_indent = Cm(0.3)


PPR = ['pStyle', 'keepNext', 'keepLines', 'pageBreakBefore', 'framePr', 'widowControl', 'numPr', 'suppressLineNumbers', 'pBdr', 'shd', 'tabs',
       'suppressAutoHyphens', 'kinsoku', 'wordWrap', 'overflowPunct', 'topLinePunct', 'autoSpaceDE', 'autoSpaceDN', 'bidi', 'adjustRightInd',
       'snapToGrid', 'spacing', 'ind', 'contextualSpacing', 'mirrorIndents', 'suppressOverlap', 'jc', 'textDirection', 'textAlignment',
       'textboxTightWrap', 'outlineLvl', 'divId', 'cnfStyle', 'rPr', 'sectPr', 'pPrChange']
RPR = ['rStyle', 'rFonts', 'b', 'bCs', 'i', 'iCs', 'caps', 'smallCaps', 'strike', 'dstrike', 'outline', 'shadow', 'emboss', 'imprint', 'noProof',
       'snapToGrid', 'vanish', 'webHidden', 'color', 'spacing', 'w', 'kern', 'position', 'sz', 'szCs', 'highlight', 'u', 'effect', 'bdr', 'shd',
       'fitText', 'vertAlign', 'rtl', 'cs', 'em', 'lang', 'eastAsianLayout', 'specVanish', 'oMath']


def schema_order(root):
    """python-docx and our own appends can leave pPr/rPr children out of schema order; Word is strict about it."""
    for tag, order in (('pPr', PPR), ('rPr', RPR)):
        for el in root.iter(qn('w:' + tag)):
            kids = list(el)
            key = lambda c: order.index(c.tag.split('}')[1]) if c.tag.split('}')[1] in order else len(order)
            kids.sort(key=key)
            for c in kids:
                el.remove(c)
            for c in kids:
                el.append(c)


def build(n):
    js = subprocess.run(['node', os.path.join(HERE, 'extract.js'), str(n)], capture_output=True, text=True, check=True).stdout
    data = json.loads(js)
    doc = Document()
    sec = doc.sections[0]
    sec._sectPr.append(parse_xml(f'<w:bidi {W}/>'))
    st = doc.styles['Normal']
    st.font.name = FONT
    st.font.size = Pt(12)
    st.element.get_or_add_rPr().get_or_add_rFonts().set(qn('w:cs'), FONT)
    st.paragraph_format.space_after = Pt(2)

    p = doc.add_paragraph(); rtl_para(p); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    text_run(p, data['title'], bold=True, size=20, color='2B2E83')
    p = doc.add_paragraph(); rtl_para(p); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    text_run(p, ('המלל המלא, ' + ('שאלה אחרי שאלה' if n == 'check' else 'מסך אחרי מסך') + ', לתיקון ניסוחים. אפשר לכתוב הערות או לשנות את הטקסט ישירות. שרטוטים ויישומונים מופיעים רק כסימון.'), size=10, color='7D8BA6')

    prev_box = None
    for b in data['blocks']:
        kind, box = b['kind'], b.get('box')
        p = doc.add_paragraph(); rtl_para(p)
        if kind == 'h1':
            p.paragraph_format.space_before = Pt(18)
            p.paragraph_format.keep_with_next = True
            pPr = p._p.get_or_add_pPr()
            pPr.append(parse_xml(f'<w:pBdr {W}><w:bottom w:val="single" w:sz="8" w:space="2" w:color="6C63FF"/></w:pBdr>'))
            text_run(p, b['segs'][0]['t'], bold=True, size=16, color='6C63FF')
            prev_box = None
            continue
        if kind in ('h2', 'h3'):
            p.paragraph_format.space_before = Pt(8 if kind == 'h3' else 4)
            p.paragraph_format.keep_with_next = True
            size = 14 if kind == 'h2' else 12.5
            for s in b['segs']:
                if s['s'] == 't':
                    text_run(p, s['t'], bold=True, size=size, color='172230')
                else:
                    p._p.append(omath(s['items']))
            prev_box = None
            continue
        if box != prev_box and box:
            p.paragraph_format.space_before = Pt(6)
        prev_box = box
        box_style(p, box)
        if kind == 'label':
            p.paragraph_format.keep_with_next = True
        if b.get('align') == 'center' or b.get('alignC'):
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        for s in b['segs']:
            if s['s'] == 't':
                text_run(p, s['t'], bold=s.get('b', False), color='7D8BA6' if b.get('note') else None)
            else:
                p._p.append(omath(s['items']))
    schema_order(doc.element.body)
    schema_order(doc.styles.element)
    out = os.path.join(HERE, 'self-check.docx' if n == 'check' else f'lesson-{n}.docx')
    doc.save(out)
    print('wrote', out)


if __name__ == '__main__':
    for a in sys.argv[1:]:
        build(a if a == 'check' else int(a))
