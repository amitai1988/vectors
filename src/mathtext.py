"""Short math syntax for lessons 7+ (the same rules as TX in common7.js):
$...$      math inside a sentence          $$...$$        math on its own line
$$x // y$$ two lines                       $$x ;; y$$     numbered equations, one per line
[AB]       vector, [a:1] blue, :2 pink, :3 purple, :e green          {BD/DC}  stacked fraction"""
import re
COL = {'1': 'c-vec', '2': 'c-vec2', '3': 'c-dir', 'e': 'c-eq'}

def _roots(s):
    """√(…) that holds a vector or inner brackets: mark the inside, so that lesson-tex.js draws one root over all of it"""
    i = s.find('√(')
    while i >= 0:
        d, j = 0, i + 1
        while j < len(s):
            d += {'(': 1, ')': -1}.get(s[j], 0)
            if d == 0: break
            j += 1
        if j >= len(s): break
        x = s[i + 2:j]
        if x:
            s = s[:i] + '<span class="rt">√(<span class="ri">' + x + '</span>)</span>' + s[j + 1:]
            i = s.find('√(', i + 20)
        else: i = s.find('√(', j)
    return s

def _in(s):
    s = re.sub(r'\{([^{}/]+)/([^{}]+)\}', r'<span class="fr"><span>\1</span><span>\2</span></span>', s)
    return _roots(re.sub(r"\[([A-Za-z0'′₁₂]{1,5})(?::([123e]))?\]", lambda m: f'<span class="v {COL.get(m[2], "")}">'.replace(' "', '"') + m[1] + '</span>', s))

def _block(m):
    b = m[1]
    if ';;' in b:
        return '<div class="mline"><span class="eqs">' + ''.join(f'<span>{i + 1}) <span class="m">{x.strip()}</span></span>' for i, x in enumerate(b.split(';;'))) + '</span></div>'
    return ''.join(f'<div class="mline"><span class="m">{x.strip()}</span></div>' for x in b.split('//'))

PILE = """<div class="widget" id="%s">
      <div class="wt">%s</div>
      <div class="slot"></div>
      <div class="steplist"></div>
      <div class="ctl"><button class="b pri" data-a="next">השלב הבא ↓</button><button class="b" data-a="prev">חזרה שלב</button><button class="b" data-a="reset">מההתחלה</button><span class="status"></span></div>
    </div>"""
LEGEND = """<h3>סמלים שתפגשו בשיעור</h3>
    <div class="legend"><span>💡 רעיון חדש או משפט</span><span>🔁 תזכורת</span><span>🤔 חשבו / דיון</span><span>📌 לזכור</span><span>🛠️ איך פותרים</span><span>✏️ דוגמה</span><span>✅ בדיקת הבנה</span></div>"""
PRACTICE = """<div class="screen" data-t="תרגול בסיסי">
  <span class="badge self">לבד</span>
  <h2>תרגול בסיסי</h2>
  <p class="small">אפשר לנסות שוב אחרי טעות. תשובה נכונה בניסיון הראשון — נקודה שלמה; בניסיון נוסף — חצי נקודה.</p>
  <div class="scorebar"><span>ניקוד: <b id="scB">0</b> מתוך <b id="totB">0</b></span><span id="doneB"></span></div>
  <div id="basicQ"></div>
</div>
<div class="screen" data-t="תרגול מתקדם">
  <span class="badge self">לבד</span>
  <h2>תרגול מתקדם</h2>
  <p class="small">בשאלות האלה יש רמז, ובחלקן אפשר לראות פתרון מלא — נסו קודם לבד!</p>
  <div class="scorebar"><span>ניקוד: <b id="scA">0</b> מתוך <b id="totA">0</b></span><span id="doneA"></span></div>
  <div id="advQ"></div>
</div>
<div class="navbtns" id="nav">
  <button class="b" id="prev">→ הקודם</button>
  <span class="gate" id="gate"></span>
  <button class="b pri" id="next">הבא ←</button>
</div>
</main>"""

def _macros(s):
    """@pile w3 title@ · @legend@ · @plan class|alone@ · @practice@ · @slider id label min max step value colour@ · @keys a // b@"""
    s = re.sub(r'@pile (\w+) ([^@]+)@', lambda m: PILE % (m[1], m[2]), s)
    s = s.replace('@legend@', LEGEND).replace('@practice@', PRACTICE)
    s = re.sub(r'@plan ([^|@]+)\|([^@]+)@', r'<div class="plan">\n      <div class="cls"><b>בכיתה, יחד</b>\1</div>\n      <div class="self"><b>לבד</b>\2</div>\n    </div>', s)
    s = re.sub(r'@slider (\S+) (.+?) (-?[\d.]+) (-?[\d.]+) ([\d.]+) (-?[\d.]+) (#\w+)@', r'<div class="ctl"><span>\2</span><input type="range" dir="ltr" id="\1" min="\3" max="\4" step="\5" value="\6" style="flex:1;min-width:120px;accent-color:\7"><b class="m" id="\1v"></b></div>', s)
    return re.sub(r'@keys ([^@]+)@', lambda m: ''.join(f'<div class="keypt"><b>{i + 1}</b><div>{x.strip()}</div></div>' for i, x in enumerate(m[1].split(' // '))), s)

def mt(s):
    s = _macros(s)
    s = re.sub(r'(<div class="disc"><span class="t">[^<]*</span>)(?!<br>)', r'\1<br>', s)
    s = re.sub(r'\$\$(.+?)\$\$', _block, s, flags=re.S)
    s = re.sub(r'\$([^$]+)\$', r'<span class="m">\1</span>', s)
    return _in(s)
