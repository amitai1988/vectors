/* Every formula of the lesson is set by KaTeX. The lessons keep writing math with the same small classes
   (.m formula, .v vector, .fr fraction); this file turns them into LaTeX, also when an applet changes them. */
{
const HEB=/[\u0590-\u05ff]/;
const SUB='₀₁₂₃₄₅₆₇₈₉',SUP={'²':2,'³':3,'¹':1},VF={'½':'1}{2','⅓':'1}{3','⅔':'2}{3','¼':'1}{4','¾':'3}{4','⅕':'1}{5','⅖':'2}{5','⅗':'3}{5','⅘':'4}{5','⅙':'1}{6','⅚':'5}{6','⅛':'1}{8','⅜':'3}{8','⅝':'5}{8','⅞':'7}{8'};
const MAP={'−':'-','–':'-','·':'\\cdot ','×':'\\times ','≠':'\\neq ','≤':'\\le ','≥':'\\ge ','±':'\\pm ','√':'\\surd ','∥':'\\parallel ','⟂':'\\perp ','⊥':'\\perp ','∠':'\\angle ','△':'\\triangle ','∈':'\\in ','→':'\\to ','←':'\\leftarrow ','⇒':'\\Rightarrow ','⇐':'\\Leftarrow ','∞':'\\infty ','°':'^{\\circ}','…':'\\dots ','α':'\\alpha ','β':'\\beta ','γ':'\\gamma ','λ':'\\lambda ','μ':'\\mu ','θ':'\\theta ','π':'\\pi ','ℓ':'\\ell ','′':"'",'\u00a0':' ','\u200e':'','\u200f':'','%':'\\%','#':'\\#','&':'\\&','_':'\\_','{':'\\{','}':'\\}','?':'\\,?'};
const str=s=>s.replace(/(\d+)\/(\d+)/g,(m,a,b)=>`\u0001${a}\u0002${b}\u0003`).replace(/[₀-₉]+/g,m=>'_{'+[...m].map(c=>SUB.indexOf(c)).join('')+'}\u0004').replace(/[^\u0000-\u0004]/gu,c=>c==='}'||c==='{'||c==='_'?c:SUP[c]?`^{${SUP[c]}}`:VF[c]?`\\frac{${VF[c]}}`:c in MAP?MAP[c]:c).replace(/\u0001(\d+)\u0002(\d+)\u0003/g,'\\frac{$1}{$2}').replace(/\u0004/g,'');
function tex(n){
 if(n.nodeType===3)return str(n.nodeValue);if(n.nodeType!==1||n.nodeName==='BR')return'';
 const c=n.classList;let t;
 if(c.contains('fr')){const[a,b]=n.children;t=`\\frac{${tex(a)}}{${tex(b)}}`}
 else{t=[...n.childNodes].map(tex).join('');if(c.contains('v')){const L=n.textContent.trim();t=(L.length>1?'\\overrightarrow':'\\vec')+`{${t.trim()}}`}}
 if([...c].some(k=>k.startsWith('c-'))){const p=n.parentElement;const w=n.closest('.wt,button.pri')?null:1;if(w)t=`\\htmlStyle{color:${getComputedStyle(n).color}}{${t}}`}
 return t}
const outer=n=>{let r=null;for(let p=n;p&&p.nodeType===1;p=p.parentElement){if(p.classList.contains('katex'))return null;if(p.matches('.m,.v,.ratio'))r=p}return r};
function set(n){if(!n.isConnected||n.closest('svg')||[...n.children].some(c=>c.classList.contains('katex'))||!n.textContent.trim())return;
 if(HEB.test(n.textContent)){n.querySelectorAll('.v,.m').forEach(set);return}
 const self=tex(n);try{const h=katex.renderToString(self,{throwOnError:true,strict:false,trust:c=>c.command==='\\htmlStyle'});if(n.classList.contains('v')&&!n.classList.contains('m')){n.classList.remove('v');n.classList.add('m','vv')}n.innerHTML=h;n.classList.add('tx')}catch(e){console.warn('LaTeX',self,e.message)}}
/* single Latin letters and point names written inside a Hebrew sentence */
function bare(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:t=>/[A-Za-z]/.test(t.nodeValue)&&!t.parentElement.closest('.m,.v,.fr,.ratio,.katex,svg,script,style,input,.demo')?1:2}),l=[];while(w.nextNode())l.push(w.currentNode);
 l.forEach(t=>{const f=document.createDocumentFragment();let k=0;t.nodeValue.replace(/[A-Za-z][A-Za-z'′₀-₉]*/g,(m,i)=>{f.append(t.nodeValue.slice(k,i));const s=document.createElement('span');s.className='m';s.textContent=m;f.append(s);k=i+m.length});f.append(t.nodeValue.slice(k));t.replaceWith(f)})}
function typeset(root){if(root.nodeType!==1||root.closest('.katex,svg'))return;const o=outer(root);if(o){set(o);return}bare(root);root.querySelectorAll('.m,.v,.ratio').forEach(n=>{if(n.isConnected&&outer(n)===n)set(n)})}
const main=document.getElementById('app');typeset(main);
new MutationObserver(ms=>{const S=new Set();ms.forEach(m=>{const t=m.target;if(t.nodeType===1&&!t.closest('.katex,svg')&&m.addedNodes.length)S.add(t)});S.forEach(t=>t.isConnected&&typeset(t))}).observe(main,{childList:true,subtree:true});
window.typeset=typeset;
}
