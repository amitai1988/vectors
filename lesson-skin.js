/* The look of the lesson screens (the language of the mountain): top bar with the hiker on the trail, opening picture,
   proofs by choice, practice one question at a time. Checking, scoring and saving stay in the lesson engine.
   Runs after the lesson script (see lesson-boot.js). */
function lessonSkin(){
const $q=(s,r=document)=>r.querySelector(s),$a=(s,r=document)=>[...r.querySelectorAll(s)];
/* ---- the hiker's face, drawn from the same choices as in the 3D designer ---- */
const O={skin:['#FFE0C4','#F2C39B','#D9A077','#A8714A','#6E4A2E'],hairColor:['#2B2B2B','#6B4226','#C98B3F','#E8C46A','#B5452E','#7B61FF','#FF8CC6'],hatColor:['#FF6B6B','#3D8BFD','#4CB782','#FFB547','#26324A','#F5F5F5'],shirt:['#6C63FF','#FF6B6B','#3D8BFD','#4CB782','#FFB547','#FF8CC6','#26324A','#F5F5F5']};
function bust(a){const c=k=>O[k][a[k]||0]||O[k][0],S=c('skin'),H=c('hairColor'),K=c('hatColor'),h=a.hair||0,t=a.hat||0,f=a.face||0,I='#3a2a52',s=`stroke="${I}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;let o='';
 if(h===1)o+=`<path d="M17 34 Q13 60 20 66 H60 Q67 60 63 34Z" fill="${H}" ${s}/>`;
 if(h===2)o+=`<path d="M60 30 Q78 34 70 58 Q62 52 58 42Z" fill="${H}" ${s}/>`;
 o+=`<path d="M14 80 Q15 61 40 61 T66 80Z" fill="${c('shirt')}" ${s}/>`;
 if(a.extra===1)o+=`<path d="M24 62 Q40 72 56 62 L55 69 Q40 78 25 69Z" fill="${K}" ${s}/>`;
 o+=`<circle cx="18" cy="41" r="4.5" fill="${S}" ${s}/><circle cx="62" cy="41" r="4.5" fill="${S}" ${s}/><circle cx="40" cy="39" r="23" fill="${S}" ${s}/>`;
 o+=`<g fill="#ff8f7d" opacity=".55"><ellipse cx="25" cy="47" rx="4.5" ry="3"/><ellipse cx="55" cy="47" rx="4.5" ry="3"/></g>`;
 const eye=(x,r)=>`<ellipse cx="${x}" cy="40" rx="3.1" ry="${r}" fill="${I}"/><circle cx="${x+1}" cy="38.4" r="1.1" fill="#fff"/>`,r=f===3?5.6:4.3;
 o+=eye(32,r)+(f===2?`<path d="M44 41 Q48 36 52 41" fill="none" ${s}/>`:eye(48,r));
 o+=f===1?`<path d="M33 48 H47 Q46 57 40 57 T33 48Z" fill="#7a2638" ${s}/>`:f===3?`<ellipse cx="40" cy="52" rx="3" ry="4" fill="#7a2638"/>`:`<path d="M34 49 Q40 55 46 49" fill="none" ${s}/>`;
 if(h!==5){if(h===4)o+=`<path d="M17 34 L16 20 L25 23 L27 11 L36 18 L42 8 L48 18 L57 12 L57 23 L66 22 L63 34 Q52 24 40 27 T17 34Z" fill="${H}" ${s}/>`;
  else if(h===3)o+=`<path d="M17 36 Q9 30 16 23 Q15 13 26 14 Q31 6 40 11 Q50 6 55 14 Q66 13 64 23 Q71 30 63 36 Q58 27 50 28 Q40 23 30 28 Q21 28 17 36Z" fill="${H}" ${s}/>`;
  else o+=`<path d="M17 36 Q16 13 40 13 T63 36 Q56 25 44 27 Q28 30 17 36Z" fill="${H}" ${s}/>`}
 if(t===1)o+=`<path d="M17 29 Q18 10 40 10 T63 29Z" fill="${K}" ${s}/><path d="M17 29 H56 Q70 29 72 34 Q52 31 17 31Z" fill="${K}" ${s}/>`;
 if(t===2)o+=`<path d="M17 28 Q18 8 40 8 T63 28Z" fill="${K}" ${s}/><rect x="14" y="24" width="52" height="8" rx="4" fill="#fff" ${s}/><circle cx="40" cy="6" r="5" fill="#fff" ${s}/>`;
 if(t===3)o+=`<path d="M22 25 Q23 6 40 6 T58 25Z" fill="${K}" ${s}/><path d="M22 25 Q40 29 58 25 V20 Q40 24 22 20Z" fill="#7a3f3a"/><ellipse cx="40" cy="26" rx="33" ry="5" fill="${K}" ${s}/>`;
 if(t===4)o+=`<path d="M24 23 L21 7 L31 14 L40 4 L49 14 L59 7 L56 23Z" fill="#ffc93c" ${s}/>`;
 if(t===5)o+=`<path d="M16 38 Q15 9 40 9 T64 38" fill="none" stroke="${I}" stroke-width="5"/><rect x="11" y="33" width="10" height="16" rx="5" fill="${K}" ${s}/><rect x="59" y="33" width="10" height="16" rx="5" fill="${K}" ${s}/>`;
 if(a.glasses===1)o+=`<g fill="none" ${s}><circle cx="32" cy="40" r="7"/><circle cx="48" cy="40" r="7"/><path d="M39 40H41"/></g>`;
 if(a.glasses===2)o+=`<path d="M23 35 H57 V40 Q56 47 49 47 T41 39 H39 Q38 47 31 47 T23 40Z" fill="${I}"/>`;
 return `<svg viewBox="4 0 72 80" aria-hidden="true">${o}</svg>`}
const DEFAULT={skin:1,hair:0,hairColor:1,hat:3,hatColor:3,shirt:1,face:0};
const me=()=>{let a=null;try{a=CourseAPI.getAvatar&&CourseAPI.getAvatar()}catch(e){}return bust(a||DEFAULT)};
const faces=()=>{const f=me();$a('.say .who').forEach(w=>w.innerHTML=f)};

/* ---- background landscape ---- */
document.body.insertAdjacentHTML('afterbegin','<svg class="land" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 210 L110 90 L200 180 L330 40 L470 190 L600 110 L740 200 L880 60 L1010 180 L1110 100 L1200 170 V420 H0Z" fill="#b9b0dd"/><path d="M330 40 L288 88 L316 82 L338 98 L356 80 L378 90Z M880 60 L842 102 L868 98 L886 112 L906 94 L926 106Z" fill="#fff"/><path d="M0 290 Q200 220 520 268 T1200 250 V420 H0Z" fill="#a5dc77"/><path d="M0 350 Q300 280 640 330 T1200 320 V420 H0Z" fill="#7ecb67"/></svg>');

/* ---- opening picture and top bar ---- */
const L=LESSON_NO,NAME=document.title.replace(/^וקטורים · /,'').split(' · ')[1]||'';
{const hero=document.createElement('div');hero.className='hero';hero.innerHTML=`<img src="stations/${L}.jpg" alt="תחנה ${L} על ההר"><h2></h2>`;hero.lastChild.textContent=NAME;
 const h0=$q('h2',screens[0]);if(/^שיעור \d/.test(h0.textContent.trim()))h0.remove();screens[0].prepend(hero)}
$q('.topbar .ttl').innerHTML=`<img src="stations/${L}-small.jpg" alt=""><span class="nm"><b>תחנה ${L}</b></span><a href="index.html">ההר שלי</a>`;
const wh=document.createElement('div');wh.className='where';$q('.topbar .nm').append(wh);
let lastX=null;const base=updNav;
updNav=function(){base();wh.textContent=`מסך ${cur+1} מתוך ${N} · ${screens[cur].dataset.t}`;const c=$q('.dots .cur'),d=$q('#dots');
 const m=document.createElement('span');m.className='me';m.innerHTML=me();c.append(m);
 d.lastElementChild.insertAdjacentHTML('beforeend','<svg class="flag" viewBox="0 0 20 28"><path d="M3 27V2" stroke="#3a2a52" stroke-width="2.6"/><path d="M3 2 L18 8 L3 14Z" fill="#f2553d" stroke="#3a2a52" stroke-width="2"/></svg>');
 const x=c.offsetLeft;if(lastX!==null&&lastX!==x&&!matchMedia('(prefers-reduced-motion:reduce)').matches)m.animate([{transform:`translateX(${lastX-x}px)`},{transform:`translateX(${(lastX-x)/2}px) translateY(-9px) rotate(5deg)`},{transform:'none'}],{duration:650,easing:'ease-in-out'});lastX=x;
 const pr=!!$q('.one',screens[cur]),open=pr&&$q('.pgr button:not(.ok):not(.half):not(.skip)',screens[cur]);$q('#prev').textContent=pr?'→ למסך הקודם':'→ הקודם';$q('#next').textContent=pr?'למסך הבא ←':'הבא ←';$q('#next').classList.toggle('pri',!open);
 faces();if(window.fitMath)fitMath()};
/* slider thumbs in the colour of their vector */
$a('input[type=range]').forEach(r=>{const c=r.style.accentColor;if(c)r.style.setProperty('--c',c)});
/* joy when a check is solved */
document.addEventListener('click',e=>{const b=e.target.closest('.check .opts button,.q .opts button');if(b)setTimeout(()=>{if(b.classList.contains('ok')&&!b.dataset.j2){b.dataset.j2=1;if(typeof confetti==='function')confetti(b,26)}},0)});

/* ---- proofs: closed until the student chooses to open one ---- */
screens.forEach((sc,si)=>{const st=$a(':scope>.step',sc).filter(s=>{const h=$q('h3',s);return h&&/^\s*הוכחה/.test(h.textContent)});if(!st.length)return;
 const box=document.createElement('div');box.className='proofs';box.innerHTML='<h3>רוצים לראות למה זה נכון?</h3><p>ההוכחה היא לבחירתכם. אפשר להמשיך גם בלעדיה.</p><div class="pbt"></div>';const w=document.createElement('div');w.className='step';if(st[0].classList.contains('shown'))w.classList.add('shown');st[0].before(w);w.append(box);
 st.forEach(s=>{const h=$q('h3',s),b=document.createElement('button');b.className='b';const nm=h.textContent.trim();b.setAttribute('aria-expanded','false');b.textContent=nm;const p=document.createElement('div');p.className='pf';p.hidden=true;p.append(...s.childNodes);s.remove();box.append(p);$q('.pbt',box).append(b);
  b.onclick=()=>{const open=p.hidden;$a('.pf',box).forEach(x=>x.hidden=true);$a('.pbt button',box).forEach(x=>x.setAttribute('aria-expanded','false'));if(open){p.hidden=false;b.setAttribute('aria-expanded','true');buildWidget(si)}}})});

/* ---- practice: one question at a time ---- */
$a('#basicQ,#advQ').forEach(root=>{const qs=$a(':scope>.q',root),n=qs.length;let k=0;root.classList.add('one');
 const pg=document.createElement('div');pg.className='pgr';pg.setAttribute('aria-label','מעבר בין שאלות');root.before(pg);
 const nv=document.createElement('div');nv.className='qnav';nv.innerHTML='<button class="b">לשאלה הקודמת</button><button class="b pri">לשאלה הבאה</button>';root.after(nv);
 const state=q=>{const box=q.querySelector('.part')?$a('.part',q):[q],gave=box.some(b=>b.classList.contains('gaveup')),done=box.every(b=>b.classList.contains('gaveup')||$q('.fb.ok',b));return!done?'':gave?'skip':$q('.opts .no,.fb.no',q)?'half':'ok'};
 qs.forEach((q,i)=>$q('.qn',q).textContent=`שאלה ${i+1}`);
 const draw=()=>{pg.innerHTML=qs.map((q,i)=>`<button class="${state(q)} ${i===k?'on':''}" data-i="${i}" aria-label="שאלה ${i+1}">${i+1}</button>`).join('');qs.forEach((q,i)=>q.classList.toggle('on',i===k));
  const[a,b]=nv.children;a.style.visibility=k?'visible':'hidden';b.style.visibility=k<n-1?'visible':'hidden';b.classList.toggle('pri',!!state(qs[k]));if(qs.every(state)&&screens[cur].contains(root))$q('#next').classList.add('pri')};
 const to=i=>{k=i;draw();const y=pg.getBoundingClientRect().top;if(y<120)scrollBy({top:y-150,behavior:'smooth'})};
 pg.onclick=e=>{const b=e.target.closest('button');if(b)to(+b.dataset.i)};nv.children[0].onclick=()=>to(k-1);nv.children[1].onclick=()=>to(k+1);
 for(const ev of['click','keydown'])root.addEventListener(ev,()=>setTimeout(draw,0));
 // answers came back from an earlier visit: open the first question that is still waiting
 root.addEventListener('restored',()=>{const i=qs.findIndex(q=>!state(q));if(i>=0&&qs.some(state))k=i;draw()});draw()});

/* ---- the figure stays with the text that explains it, everywhere in the lesson: explanations, solutions, checks, practice.
   As long as the figure itself is off the screen and a long text about it goes on, a small copy is shown: at the top of the
   sheet, or beside the sheet when the window is wide enough. Solutions in steps and practice questions stand in two columns
   on a wide screen (.two and .q in lesson-skin.css), so there the figure itself never leaves. ---- */
const top0=()=>$q('.topbar').offsetHeight,mini=document.createElement('div'),hid=new WeakSet();let now=null,last='';
mini.className='mini';mini.innerHTML='<div class="mf" aria-hidden="true"></div><button class="mb" type="button"></button>';document.body.append(mini);
const mf=mini.firstChild,mb=mini.lastChild;
$a('.widget').forEach(w=>{const list=$q('.steplist',w),slot=$q('.slot',w);if(!list||!slot)return;
 if(!(list.nextElementSibling&&list.nextElementSibling.classList.contains('ctl'))){w.classList.add('pile1');return}
 w.classList.add('pile');const box=document.createElement('div');box.className='two';slot.before(box);box.append(slot,list);
 // after "next step", bring the whole new step into view, under the figure
 const nb=$q('[data-a=next]',w),ctl=$q('.ctl',w);if(nb)nb.addEventListener('click',()=>setTimeout(()=>{if(list.children.length<2)return;const s=list.lastElementChild.getBoundingClientRect(),c=ctl.getBoundingClientRect(),room=top0()+(now&&!mini.classList.contains('side')?mini.offsetHeight+10:14),d=Math.min(s.top-room,c.bottom-innerHeight+12);
  if(d>4)scrollBy({top:d,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},60))});
/* how far the text about a figure goes: until the next figure, applet, check or heading, inside the same frame */
const STOP='figure,.widget,.check,.navbtns,.stepmore,h3,.sumcards,.legend,.plan,.qnav,.endbox,.proofs',FRAME='.screen,.check,.q,details,.pf,.widget';
function textEnd(src){let y=0;const own=src.closest('.widget,.check,.q,details,.pf');
 if(own&&own.matches('.widget')&&src.matches('.slot')&&$q('.steplist',own))return own.getBoundingClientRect().bottom;
 if(own&&own.matches('.q'))return own.getBoundingClientRect().bottom;
 for(let n=src;n&&!n.matches(FRAME)||n===src;n=n.parentElement){for(let e=n.nextElementSibling;e;e=e.nextElementSibling){if(e.matches(STOP))return y;const r=e.getBoundingClientRect(),k=$q(STOP,e);
   if(k&&k.offsetParent){return Math.max(y,k.previousElementSibling||k.getBoundingClientRect().top>r.top+30?k.getBoundingClientRect().top:0)}if(r.height)y=Math.max(y,r.bottom)}}
 return y}
const pics=e=>[...e.querySelectorAll('svg')].filter(g=>!g.closest('.katex,.who')&&!g.parentElement.closest('svg'));
function findFig(){const sc=screens[cur],T=top0();let best=null;
 for(const e of $a('figure,.widget .slot',sc)){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(!r.height||r.bottom>=T+40)continue;const g=pics(e);if(!g.length||g.length>3)continue;
  const end=textEnd(e);if(end<T+(hid.has(e)?60:180)+60)continue;const steps=e.matches('.slot')&&e.closest('.pile,.pile1')||e.closest('.q')&&$q('.part',e.closest('.q'));
  if(!steps&&end-r.bottom<(innerHeight-T)*.5)continue;best=e}
 return best}
function look1(){const T=top0(),e=findFig();if(e!==now){now=e;last='';mini.classList.toggle('on',!!e)}
 document.documentElement.style.setProperty('--mini',e&&!hid.has(e)&&!mini.classList.contains('side')?mini.offsetHeight+'px':'0px');if(!e)return;
 const sh=hid.has(e),r=screens[cur].getBoundingClientRect(),side=r.left>=215;mini.classList.toggle('side',side);mini.classList.toggle('shut',sh);mb.textContent=sh?'הצגת השרטוט':'הסתרה';
 mini.style.top=T+(side?16:0)+'px';if(side){const w=Math.min(320,r.left-26);mini.style.width=w+'px';mini.style.left=r.left-w-14+'px'}else{mini.style.left=r.left+8+'px';mini.style.width=r.width-16+'px'}
 if(sh)return;const g=pics(e),h=g.map(x=>x.outerHTML).join('');if(h===last)return;last=h;mf.innerHTML=h;
 // only the drawing itself, without the empty space around it
 [...mf.children].forEach((s,i)=>{const o=g[i],q=o.getBoundingClientRect(),v=o.viewBox.baseVal&&o.viewBox.baseVal.width?o.viewBox.baseVal:{x:0,y:0,width:q.width,height:q.height},b=o.getBBox(),p=6,x0=Math.max(v.x,b.x-p),y0=Math.max(v.y,b.y-p),x1=Math.min(v.x+v.width,b.x+b.width+p),y1=Math.min(v.y+v.height,b.y+b.height+p);
  s.setAttribute('viewBox',`${x0} ${y0} ${Math.max(10,x1-x0)} ${Math.max(10,y1-y0)}`);for(const a of['width','height','style'])s.removeAttribute(a)})}
mb.onclick=()=>{if(now){hid.has(now)?hid.delete(now):hid.add(now);last='';look1()}};
let mq=0;const look=()=>{if(!mq)mq=requestAnimationFrame(()=>{mq=0;look1()})};
for(const ev of['scroll','resize','click','toggle'])addEventListener(ev,look,{capture:true,passive:true});new MutationObserver(look).observe(document.getElementById('app'),{childList:true,subtree:true,attributes:true,attributeFilter:['class','open','hidden']});

/* the screen that is already open may have been rebuilt above */
{const b=$q('.stepmore',screens[cur]);if(b)b.remove();if(typeof setupSteps==='function')setupSteps(screens[cur],cur);buildWidget(cur)}
updNav();
}
