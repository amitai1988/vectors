"""Short math syntax for lessons 7+ (the same rules as TX in common7.js):
$...$      math inside a sentence          $$...$$        math on its own line
$$x // y$$ two lines                       $$x ;; y$$     numbered equations, one per line
[AB]       vector, [a:1] blue, :2 pink, :3 purple, :e green          {BD/DC}  stacked fraction"""
import re
COL = {'1': 'c-vec', '2': 'c-vec2', '3': 'c-dir', 'e': 'c-eq'}

def _in(s):
    s = re.sub(r'\{([^{}/]+)/([^{}]+)\}', r'<span class="fr"><span>\1</span><span>\2</span></span>', s)
    return re.sub(r"\[([A-Za-z0'′]{1,5})(?::([123e]))?\]", lambda m: f'<span class="v {COL.get(m[2], "")}">'.replace(' "', '"') + m[1] + '</span>', s)

def _block(m):
    b = m[1]
    if ';;' in b:
        return '<div class="mline"><span class="eqs">' + ''.join(f'<span>{i + 1}) <span class="m">{x.strip()}</span></span>' for i, x in enumerate(b.split(';;'))) + '</span></div>'
    return ''.join(f'<div class="mline"><span class="m">{x.strip()}</span></div>' for x in b.split('//'))

def mt(s):
    s = re.sub(r'(<div class="disc"><span class="t">[^<]*</span>)(?!<br>)', r'\1<br>', s)
    s = re.sub(r'\$\$(.+?)\$\$', _block, s, flags=re.S)
    s = re.sub(r'\$([^$]+)\$', r'<span class="m">\1</span>', s)
    return _in(s)
