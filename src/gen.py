"""Build lesson-N.html from lesson-2.html's shell + per-lesson parts.
usage: python3 src/gen.py        all lessons
       python3 src/gen.py N      one lesson (parts live in src/lN/; lesson 1 is src/lesson-1.html)"""
import sys, re, os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
sys.path.insert(0, HERE)
from skin import skin
R = os.path.dirname(HERE.rstrip('/')) + '/'
TITLES = {2: 'חיבור, חיסור וכפל בסקלר', 3: 'צירוף לינארי', 4: 'תלות לינארית במישור', 5: 'תלות לינארית במרחב', 6: 'נקודה על ישר ונקודה במישור',
          7: 'מכפלה סקלרית', 8: 'הוכחות בעזרת מכפלה סקלרית', 9: 'מערכת צירים במרחב', 10: 'ישרים במרחב',
          11: 'מישורים', 12: 'מרחקים במרחב', 13: 'זוויות במרחב', 14: 'גליל, חרוט וכדור'}
if len(sys.argv) == 1:  # all lessons
    import subprocess
    for n in [1, *TITLES]:
        subprocess.run([sys.executable, __file__, str(n)], check=True)
    subprocess.run([sys.executable, __file__, 'check'], check=True)
    sys.exit()
if sys.argv[1] == 'check':  # the self-check after lesson 8 (src/check/, check-meta.js)
    from skin import ver
    rd = lambda f: open(HERE + f, encoding='utf-8').read()
    sh = rd('shell.html')
    css = re.search(r'<style>(.*?)</style>', sh, re.S)[1]
    links = ''.join(re.findall(r'<link[^>]*fonts[^>]*>', sh))
    cut = lambda a, b: sh[sh.index(a):sh.index(b)]
    js = cut('/* ================= helpers', '/* ================= lesson 2 widgets') + rd('common.js') + '\n' + rd('common7.js') + '\n' + cut('function figGrid(', 'function mountPractice(') + rd('check/questions.js') + rd('check/page.js')
    js = js.replace("'font-family':'Rubik, Arial, sans-serif'", "'font-family':'LxMath, Rubik, sans-serif'").replace("'font-size':size,'font-weight':w", "'font-size':size*1.16,'font-weight':400")
    js = re.sub(r"'font-size':(\d+),'font-weight':700", lambda m: f"'font-size':{round(int(m[1]) * 1.16)},'font-weight':400", js)
    page = f'''<!DOCTYPE html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>מבדק עצמי · שביל הווקטורים</title>{links}
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{ver('katex/katex.min.css')}">
<style>{css}
.fr{{display:inline-flex;flex-direction:column;align-items:stretch;text-align:center;vertical-align:middle;line-height:1.05;font-size:.82em;margin:0 .22em}}.fr>span{{display:block}}.fr>span:first-child{{border-bottom:2px solid currentColor}}
.mline{{text-align:center;margin:8px 0;font-size:19px;line-height:1.6}}.eqs{{display:inline-flex;flex-direction:column;align-items:flex-start;gap:2px;direction:ltr;unicode-bidi:isolate;text-align:left}}.eqs>span{{white-space:nowrap}}
details.enrich>summary{{cursor:pointer;list-style:none}}</style>
<link rel="stylesheet" href="{ver('lesson-skin.css')}">
<style>{rd('check/check.css')}</style></head>
<body><div class="credit">פותח על ידי אמתי צוברי · © כל הזכויות שמורות</div>
<header class="topbar"><div class="wrap"><div class="row1"><div class="ttl"><span class="nm"><b>מבדק עצמי</b><span class="where" id="where"></span></span><a href="index.html">ההר שלי</a></div></div><div id="who"></div></div></header>
<main id="app"></main>
<footer>פותח על ידי אמתי צוברי · © כל הזכויות שמורות</footer>
<script src="{ver('course-api.js')}"></script><script src="{ver('check-meta.js')}"></script>
<script type="text/plain" id="lesson-code">{js}</script>
<script src="{ver('katex/katex.min.js')}"></script><script src="{ver('lesson-tex.js')}"></script>
<script>(()=>{{const f=document.fonts?Promise.all(['A','1'].map(c=>document.fonts.load('20px LxMath',c))):Promise.resolve();
Promise.race([f,new Promise(r=>setTimeout(r,2500))]).catch(()=>{{}}).then(()=>{{const s=document.createElement('script');s.textContent=document.getElementById('lesson-code').textContent;document.body.append(s);if(window.katex&&!window.PLAIN)lessonTex()}})}})()</script>
</body></html>'''
    open(R + 'check.html', 'w', encoding='utf-8').write(page)
    print('self-check'); sys.exit()
N = int(sys.argv[1])
if N == 1:  # lesson 1 is written by hand in src/lesson-1.html
    open(R + 'lesson-1.html', 'w', encoding='utf-8').write(skin(open(HERE + 'lesson-1.html', encoding='utf-8').read()))
    print('lesson 1'); sys.exit()
TITLE = sys.argv[2] if len(sys.argv) > 2 else TITLES[N]; D = sys.argv[3] if len(sys.argv) > 3 else f'l{N}'
src = open(HERE + 'shell.html', encoding='utf-8').read()
common = open(HERE + 'common.js', encoding='utf-8').read()
D = D if os.path.isabs(D) else HERE + D
main = open(D + '/main.html', encoding='utf-8').read()
widgets = open(D + '/widgets.js', encoding='utf-8').read()
practice = open(D + '/practice.js', encoding='utf-8').read()
if N >= 7:  # short math syntax (see src/mathtext.py) and the helpers shared by lessons 7+
    from mathtext import mt
    main = mt(main)
    common += '\n' + open(HERE + 'common7.js', encoding='utf-8').read()
nscreens = main.count('<div class="screen"')

head = src[:src.index('<main id="app">')]
head = re.sub(r'<title>[^<]*</title>', f'<title>שיעור {N} · {TITLE} · שביל הווקטורים</title>', head)
head = head.replace('<span class="stn">תחנה 2</span> חיבור, חיסור וכפל בסקלר', f'<span class="stn">תחנה {N}</span> {TITLE}')
assert f'תחנה {N}' in head
css = '''
.fr{display:inline-flex;flex-direction:column;align-items:stretch;text-align:center;vertical-align:middle;line-height:1.05;font-size:.82em;margin:0 .22em}
.fr>span{display:block;text-align:center}
.fr>span:first-child{border-bottom:2px solid currentColor;padding:0 .18em 1px}
.fr>span:last-child{padding:0 .18em}
.steplist{display:flex;flex-direction:column;gap:6px;padding:10px 14px 14px}
.stp{display:flex;gap:10px;align-items:flex-start;background:#F7F8FC;border-radius:14px;padding:8px 12px;opacity:.75}
.stp.cur{opacity:1;background:#F1F0FF;box-shadow:inset 0 0 0 2px #E3E0FF}
.stp>b{flex:none;width:26px;height:26px;border-radius:50%;background:var(--vio);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:500}
.widget .ctl .status{border:0;padding:0 6px;font-size:13px;color:var(--mut)}
.ratio{direction:ltr;unicode-bidi:isolate;display:inline-block}
ul.sumcards{list-style:none;padding:0;margin:12px 0;display:flex;flex-direction:column;gap:12px}
ul.sumcards li{background:#fff;border-radius:18px;padding:12px 16px;box-shadow:0 2px 10px rgba(40,60,90,.08),inset 4px 0 0 0 #6C63FF;line-height:1.9}
details.enrich{margin:12px 0;background:#FFF9EC;border-radius:18px;padding:4px 16px;box-shadow:inset 4px 0 0 0 #FFB547}
details.enrich>summary{cursor:pointer;padding:8px 0;font-weight:500;color:#8A5A00;list-style:none}
details.enrich>summary::before{content:"✦ "}
details.enrich[open]>summary{border-bottom:1px dashed #F2D9A8;margin-bottom:6px}
/* numbered equations, one per line, no Hebrew in between */
.mline{text-align:center;margin:8px 0;font-size:19px;line-height:1.6}
.eqs{display:inline-flex;flex-direction:column;align-items:flex-start;gap:2px;direction:ltr;unicode-bidi:isolate;font-family:Rubik,Arial,sans-serif;text-align:left}
.eqs>span{white-space:nowrap}
.w1q{margin:8px 14px 12px;padding:10px 12px;background:#FFF9EC;border-radius:14px;box-shadow:inset 4px 0 0 0 #FFB547;line-height:1.8}
.w1q .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.q .part{border-top:1px dashed #dde3ee;margin-top:14px;padding-top:10px}
.q .part .plab{color:#5149D6}
details.enrich h4{margin:10px 0 4px;font-size:15.5px;color:#5149D6;font-weight:500}
'''
head = head.replace('</style>', css + '</style>', 1)
body_from = src.index('<footer>')
footer = src[body_from:src.index('<script>', body_from)]
i = src.index('/* ================= helpers'); j = src.index('/* ================= lesson 2 widgets')
helpers = src[i:j]
i = src.index('/* ================= screen engine'); j = src.index('/* ================= practice figures ================= */')
engine = src[i:j].replace("'vec-l2-progress-'", f"'vec-l{N}-progress-'")
tail = src[j:]
# practice-figure helpers stay; everything from mountPractice on is the runner
basic_screen = nscreens - 2
tail = tail.replace('onclick="show(11)"', f'onclick="show({basic_screen + 1})"')
tail = tail.replace('כבשתם את תחנה 2!', f'כבשתם את תחנה {N}!')
if N == 14:  # the last station
    a = 'הדמות שלכם כבר מחכה לצאת לתחנה הבאה.'
    assert a in tail
    tail = tail.replace(a, 'זו הייתה התחנה האחרונה, והדרך לפסגה פתוחה!')
tail = tail.replace('CourseAPI.start(2,', f'CourseAPI.start({N},')
assert f'CourseAPI.start({N},' in tail
shuffle = "// סדר התשובות מעורבב לכל תלמיד\nconst shuffled=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};\n"
out = head + main + '\n' + footer + '<script>\n' + helpers + common + '\n' + widgets + '\n' + shuffle + practice + '\n' + f'const LESSON_NO={N};\n' + engine + tail
open(R + f'lesson-{N}.html', 'w', encoding='utf-8').write(skin(out))
print('lesson', N, 'screens', nscreens, 'checks', practice.count('\n  ') and len(re.findall(r'^\s+\d+:\{q:', practice, re.M)))
