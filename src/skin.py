"""Wrap a finished lesson page with the lesson look: lesson-skin.css/js, lesson-tex.js (KaTeX), lesson-boot.js.
Used by gen.py for every lesson."""
import hashlib, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'

def ver(f):  # a changed file gets a new address, so phones never keep an old copy
    return f + '?v=' + hashlib.md5(open(R + f, 'rb').read()).hexdigest()[:8]

def skin(html):
    # letters in the figures: the LaTeX letters
    html = html.replace("'font-family':'Rubik, Arial, sans-serif'", "'font-family':'LxMath, Rubik, sans-serif'")
    html = html.replace("'font-size':size,'font-weight':w", "'font-size':size*1.16,'font-weight':400")
    html = re.sub(r"'font-size':(\d+),'font-weight':700", lambda m: f"'font-size':{round(int(m[1]) * 1.16)},'font-weight':400", html)
    # text that was already replaced is skipped
    html = html.replace('if(skip(t))return;', 'if(!t.parentNode||skip(t))return;')
    a = html.index('<script src="course-api.js"></script>') + len('<script src="course-api.js"></script>')
    i = html.index('<script>', a)
    html = html[:i] + '<script type="text/plain" id="lesson-code">' + html[i + 8:]
    x = html.index('<script>', html.index('<style id="ui-extras">'))
    html = html[:x] + '<script type="text/plain" id="extras-code">' + html[x + 8:]
    assert '<script>' not in html
    if 'Fredoka' not in html:
        html = html.replace('</title>', '</title>\n<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600&display=swap" rel="stylesheet">', 1)
    tail = f'''<link rel="stylesheet" href="{ver('katex/katex.min.css')}">
<link rel="stylesheet" href="{ver('lesson-skin.css')}">
<script src="{ver('katex/katex.min.js')}"></script>
<script src="{ver('lesson-skin.js')}"></script>
<script src="{ver('lesson-tex.js')}"></script>
<script src="{ver('lesson-boot.js')}"></script>
</body>'''
    k = html.rindex('</body>')
    html = html[:k] + tail + html[k + 7:]
    html = html.replace('<script src="course-api.js"></script>', f'<script src="{ver("course-api.js")}"></script>', 1)
    return html.replace('</head>', '<style id="boot-hide">main{visibility:hidden}</style>\n</head>', 1)
