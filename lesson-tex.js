/* Every formula of the lesson is set by KaTeX. The lessons keep writing math with the same small classes
   (.m formula, .v vector, .fr fraction); this file turns them into LaTeX, also when an applet changes them. */
function lessonTex(){
const HEB=/[\u0590-\u05ff]/;
const SUB='₀₁₂₃₄₅₆₇₈₉',SUP={'²':2,'³':3,'¹':1},VF={'½':'1}{2','⅓':'1}{3','⅔':'2}{3','¼':'1}{4','¾':'3}{4','⅕':'1}{5','⅖':'2}{5','⅗':'3}{5','⅘':'4}{5','⅙':'1}{6','⅚':'5}{6','⅛':'1}{8','⅜':'3}{8','⅝':'5}{8','⅞':'7}{8'};
const MAP={'−':'-','–':'-','·':'\\cdot ','×':'\\times ','≠':'\\neq ','≤':'\\le ','≥':'\\ge ','±':'\\pm ','√':'\\surd ','∥':'\\parallel ','⟂':'\\perp ','⊥':'\\perp ','∠':'\\angle ','△':'\\triangle ','∈':'\\in ','→':'\\to ','←':'\\leftarrow ','⇒':'\\Rightarrow ','⇐':'\\Leftarrow ','∞':'\\infty ','°':'^{\\circ}','…':'\\dots ','α':'\\alpha ','β':'\\beta ','γ':'\\gamma ','λ':'\\lambda ','μ':'\\mu ','θ':'\\theta ','π':'\\pi ','ℓ':'\\ell ','′':"'",'✗':'\\times ','\u00a0':' ','\u200e':'','\u200f':'','%':'\\%','#':'\\#','&':'\\&','_':'\\_','{':'\\{','}':'\\}','?':'\\,?'};
const str=s=>s.replace(/√\(([^()]*)\)/g,'\u0005$1\u0006').replace(/√(\d+)/g,'\u0005$1\u0006').replace(/(\d+)\/(\d+)/g,(m,a,b)=>`\u0001${a}\u0002${b}\u0003`).replace(/[₀-₉]+/g,m=>'_{'+[...m].map(c=>SUB.indexOf(c)).join('')+'}\u0004').replace(/[^\u0000-\u0004]/gu,c=>c==='}'||c==='{'||c==='_'?c:SUP[c]?`^{${SUP[c]}}`:VF[c]?`\\frac{${VF[c]}}`:c in MAP?MAP[c]:c).replace(/\u0001(\d+)\u0002(\d+)\u0003/g,'\\frac{$1}{$2}').replace(/\u0004/g,'').replace(/\u0005/g,'\\sqrt{').replace(/\u0006/g,'}').replace(/cos|sin|tan/g,m=>'\\'+m+' ');
function tex(n){
 if(n.nodeType===3)return str(n.nodeValue);if(n.nodeType!==1||n.nodeName==='BR')return'';
 const c=n.classList;let t;
 if(c.contains('fr')){const[a,b]=n.children;t=`\\${(n.querySelector('.v')||/[√π]/.test(n.textContent))&&n.closest('.mline,button')?'d':''}frac{${tex(a)}}{${tex(b)}}`}
 else if(c.contains('rt'))t=`\\sqrt{${tex(n.querySelector('.ri'))}}`;
 else{t=[...n.childNodes].map(tex).join('');if(c.contains('v')){const L=n.textContent.trim();t=(L.length>1?'\\overrightarrow':'\\vec')+`{${t.trim()}}`}}
 if([...c].some(k=>k.startsWith('c-'))){const p=n.parentElement;const w=n.closest('.wt,button.pri')?null:1;if(w)t=`\\htmlStyle{color:${getComputedStyle(n).color}}{${t}}`}
 return t}
const outer=n=>{let r=null;for(let p=n;p&&p.nodeType===1;p=p.parentElement){if(p.classList.contains('katex'))return null;if(p.matches('.m,.v,.ratio'))r=p}return r};
function set(n){if(!n.isConnected||n.closest('svg')||[...n.children].some(c=>c.classList.contains('katex'))||!n.textContent.trim())return;
 if(HEB.test(n.textContent)){n.querySelectorAll('.v,.m').forEach(set);return}
 // a little air between the arrow of a vector and the power after it
 const self=tex(n).replace(/(\\(vec|overrightarrow)\{[^{}]*\}\}?)\^\{(?=\d)/g,(m,v,k)=>v+`\\mkern${k==='vec'?3.5:2}mu\\vphantom{\\${k}{b}}^{`);try{const h=katex.renderToString(self,{throwOnError:true,strict:false,trust:c=>c.command==='\\htmlStyle'});if(n.classList.contains('v')&&!n.classList.contains('m')){n.classList.remove('v');n.classList.add('m','vv')}n.innerHTML=h;n.classList.add('tx')}catch(e){console.warn('LaTeX',self,e.message)}}
/* single Latin letters and point names written inside a Hebrew sentence */
function bare(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:t=>/[A-Za-z]/.test(t.nodeValue)&&!t.parentElement.closest('.m,.v,.fr,.ratio,.katex,svg,script,style,input,.demo')?1:2}),l=[];while(w.nextNode())l.push(w.currentNode);
 l.forEach(t=>{const f=document.createDocumentFragment();let k=0;t.nodeValue.replace(/[A-Za-z][A-Za-z'′₀-₉]*/g,(m,i)=>{f.append(t.nodeValue.slice(k,i));const s=document.createElement('span');s.className='m';s.textContent=m;f.append(s);k=i+m.length});f.append(t.nodeValue.slice(k));t.replaceWith(f)})}
function typeset(root){if(root.nodeType!==1||root.closest('.katex,svg'))return;const o=outer(root);if(o){set(o);return}bare(root);root.querySelectorAll('.m,.v,.ratio').forEach(n=>{if(n.isConnected&&outer(n)===n)set(n)})}
/* formulas wider than their box: answers go one under the other, and what is still too wide gets smaller letters */
const box=e=>{let p=e.parentElement;while(p&&getComputedStyle(p).display.startsWith('inline')&&!p.matches('button'))p=p.parentElement;return p};
function fit(){labels();const sc=document.querySelector('.screen.on');if(!sc)return;
 sc.querySelectorAll('.katex[style],.eqs[style]').forEach(e=>{e.style.fontSize=''});
 const over=e=>{const p=box(e);if(!p||!p.clientWidth)return 0;const c=getComputedStyle(p),w=p.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);return e.getBoundingClientRect().width/w};
 sc.querySelectorAll('.opts').forEach(o=>{o.classList.remove('col');if([...o.querySelectorAll('.katex,.eqs')].some(e=>over(e)>1))o.classList.add('col')});
 sc.querySelectorAll('.eqs,.katex').forEach(e=>{if(e.matches('.eqs .katex'))return;const r=over(e);if(r>1.005){const k=parseFloat(getComputedStyle(e).fontSize);e.style.fontSize=Math.max(11.5,k/r*.985)+'px'}})}
/* labels inside the figures: a proper arrow over every vector name (also in "2u" or "−a + b"), and no label cut at the edge */
const NS='http://www.w3.org/2000/svg',NAME=/[A-Z]['′]?[A-Z]['′]?|[abcdehpqrsuvwx]|^N/g,EXPR=/^[\d½⅓⅔¼¾⅕⅖⅗⅘⅙.\s=()+−-]*(?:(?:[A-Z]['′]?[A-Z]['′]?|[abcdehpqrsuvwx])[\d½⅓⅔¼¾⅕⅖⅗⅘⅙.\s=()+−-]*)+$/;
function labels(){const sc=document.querySelector('.screen.on');if(!sc)return;
 sc.querySelectorAll('svg text').forEach(t=>{if(t._done||t.closest('.katex,.who'))return;const s=t.textContent;let bb;try{bb=t.getBBox()}catch(e){return}if(!bb.width)return;t._done=1;
  const vb=t.ownerSVGElement.viewBox.baseVal;
  if(vb&&vb.width&&!t.getAttribute('transform')){const p=2;let dx=0,dy=0;if(bb.x<vb.x+p)dx=vb.x+p-bb.x;else if(bb.x+bb.width>vb.x+vb.width-p)dx=vb.x+vb.width-p-bb.x-bb.width;
   const h=bb.height*.36,cy=bb.y+bb.height/2;if(cy-h<vb.y+p)dy=vb.y+p-cy+h;else if(cy+h>vb.y+vb.height-p)dy=vb.y+vb.height-p-cy-h;
   if((dx||dy)&&Math.abs(dx)+Math.abs(dy)<30){t.setAttribute('x',+t.getAttribute('x')+dx);t.setAttribute('y',+t.getAttribute('y')+dy);bb=t.getBBox()}}
  const n=t.nextElementSibling;if(n&&n.tagName==='line'&&n.getAttribute('y1')===n.getAttribute('y2')&&/^1\.[89]$/.test(n.getAttribute('stroke-width'))){if(n.nextElementSibling)n.nextElementSibling.remove();n.remove()}
  if(t.closest('.sc'))return;const col=t.getAttribute('fill');if(!EXPR.test(s)&&!/^N[₁₂]?$/.test(s))return;if(/^#(172230|55627a)$/i.test(col))return;
  const fs=parseFloat(getComputedStyle(t).fontSize)||18,cy=bb.y+bb.height/2,g=document.createElementNS(NS,'g');g.setAttribute('stroke-linecap','round');let m;NAME.lastIndex=0;
  while(m=NAME.exec(s)){const e0=t.getExtentOfChar(m.index),e1=t.getExtentOfChar(m.index+m[0].length-1),big=/[A-Zbdh]/.test(m[0]),y=cy-fs*(big?.56:.4);
   let x1=e0.x+1,x2=e1.x+e1.width+1;const w=Math.max(x2-x1,fs*.62),c=(x1+x2)/2;x1=c-w/2;x2=c+w/2;
   const l=document.createElementNS(NS,'path');l.setAttribute('d',`M${x1} ${y}H${x2}M${x2-fs*.2} ${y-fs*.15}L${x2} ${y}L${x2-fs*.2} ${y+fs*.15}`);l.setAttribute('fill','none');l.setAttribute('stroke',col);l.setAttribute('stroke-width',Math.max(1.3,fs*.075));l.setAttribute('stroke-linejoin','round');g.append(l)}
  t.after(g)})}
let fr=0;const fitSoon=()=>{cancelAnimationFrame(fr);fr=requestAnimationFrame(fit)};
for(const ev of['click','resize','toggle'])addEventListener(ev,fitSoon,true);if(document.fonts)document.fonts.ready.then(fitSoon);window.fitMath=fitSoon;
const main=document.getElementById('app');typeset(main);fitSoon();
new MutationObserver(ms=>{const S=new Set();ms.forEach(m=>{const t=m.target;if(t.nodeType===1&&!t.closest('.katex,svg')&&m.addedNodes.length)S.add(t)});S.forEach(t=>t.isConnected&&typeset(t));labels();fitSoon()}).observe(main,{childList:true,subtree:true});
window.typeset=typeset;
}
