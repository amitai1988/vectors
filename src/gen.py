"""Build lesson-N.html from lesson-2.html's shell + per-lesson parts.
usage: python3 src/gen.py N "title" lN   (parts live in src/lN/)"""
import sys, re, os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
N = int(sys.argv[1]); TITLE = sys.argv[2]; D = sys.argv[3]
R = os.path.dirname(HERE.rstrip('/')) + '/'
src = open(HERE + 'shell.html').read()
common = open(HERE + 'common.js').read()
D = D if os.path.isabs(D) else HERE + D
main = open(D + '/main.html').read()
widgets = open(D + '/widgets.js').read()
practice = open(D + '/practice.js').read()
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
tail = tail.replace('CourseAPI.start(2,', f'CourseAPI.start({N},')
assert f'CourseAPI.start({N},' in tail
shuffle = "// סדר התשובות מעורבב לכל תלמיד\nconst shuffled=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};\n"
out = head + main + '\n' + footer + '<script>\n' + helpers + common + '\n' + widgets + '\n' + shuffle + practice + '\n' + f'const LESSON_NO={N};\n' + engine + tail
open(R + f'lesson-{N}.html', 'w').write(out)
print('lesson', N, 'screens', nscreens, 'checks', practice.count('\n  ') and len(re.findall(r'^\s+\d+:\{q:', practice, re.M)))
