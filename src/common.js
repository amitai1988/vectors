/* ================= shared helpers (lessons 3+) ================= */
const vsum=(p,q)=>[p[0]+q[0],p[1]+q[1]],vdif=(p,q)=>[p[0]-q[0],p[1]-q[1]],vmul=(k,p)=>[k*p[0],k*p[1]];
const same=(p,q)=>Math.abs(p[0]-q[0])<1e-9&&Math.abs(p[1]-q[1])<1e-9;
const lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
function ptLab(B,p,n,others,dist=20){const [x,y]=B.P(p);let dx=0,dy=0;others.forEach(o=>{const [ox,oy]=B.P(o);const L=Math.hypot(x-ox,y-oy)||1;dx+=(x-ox)/L;dy+=(y-oy)/L});
  let L=Math.hypot(dx,dy);if(L<.3){dx=-.7;dy=-.7;L=1}B.text(x+dx/L*dist,y+dy/L*dist,n,{size:19})}
// a stacked fraction: numerator centred above the bar
const F=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
// a ratio of segments, written as a fraction (the teacher's rule): RFR('AP','PB',1,3) → AP/PB = 1/3; n = 1 → a whole number
const RFR=(p,q,m,n)=>M(F(p,q)+(m===undefined?'':' = '+(n===undefined||n===1||n==='1'?m:F(m,n))));
// the same from a string: 'AP : PB = 1 : 3', 'AK : KC' (no value) — a bare '2 : 1' (no segments) stays as it is
function RSTR(t){const un=s=>s.replace(/^\((.*)\)$/,'$1');
  let m=t.match(/^\s*([A-Z]+)\s*:\s*([A-Z]+)\s*=\s*(.+?)\s*:\s*(.+?)\s*$/);if(m)return RFR(m[1],m[2],un(m[3]),un(m[4]));
  m=t.match(/^\s*([A-Z]+)\s*:\s*([A-Z]+)\s*$/);if(m)return RFR(m[1],m[2]);
  return `<span class="ratio">${t}</span>`}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
// exact rational → HTML (stacked fraction when needed)
function Q(num,den=1){if(den<0){num=-num;den=-den}const g=gcd(Math.abs(num),den)||1;num/=g;den/=g;
  if(den===1)return (num<0?'−':'')+Math.abs(num);return (num<0?'−':'')+F(Math.abs(num),den)}
// coefficient in front of a vector: 1 → '', −1 → '−'
function coef(num,den=1,first=false){if(num===0)return null;const neg=num<0;const a=Math.abs(num);
  let body=(a===den)?'':Q(a,den);return (neg?(first?'−':'− '):(first?'':'+ '))+body}
// k·a + t·b as HTML, with exact rationals given as [num,den]
function combo(terms){let out=[];terms.forEach(([n,d,vec])=>{const c=coef(n,d,!out.length);if(c!==null)out.push(c+vec)});return out.length?out.join(' '):V('0')}

/* Path widget: a figure with base vectors; choosing a target shows a path along known segments */
function PathW(id,{pts,poly,base,targets,box,extraDots=[],h=330}){
  const w=document.getElementById(id),st=w.querySelector('.status'),tb=w.querySelector('.targets');let B,ti=-1;
  function renderT(){tb.innerHTML=targets.map((t,i)=>`<button class="b ${i===ti?'on':''}" data-t="${i}">${V(t.n)}</button>`).join('')}
  tb.addEventListener('click',e=>{const bt=e.target.closest('[data-t]');if(!bt)return;ti=+bt.dataset.t;renderT();draw()});
  const cen=()=>{const ps=poly.map(n=>pts[n]);return [ps.reduce((a,p)=>a+p[0],0)/ps.length,ps.reduce((a,p)=>a+p[1],0)/ps.length]};
  function draw(){
    B.clear();
    el('polygon',{points:poly.map(n=>B.P(pts[n]).join(',')).join(' '),fill:'rgba(108,99,255,.05)',stroke:'#9aa7bd','stroke-width':2},B.dl);
    if(ti<0)base.forEach(([p,q,lb,c,off])=>{B.arrow(pts[p],pts[q],c,4.5);B.midLabel(pts[p],pts[q],lb,{col:c,size:19,vec:true},off||18)});
    else{const t=targets[ti];
      t.path.forEach(([p,q,lb,c,off])=>{B.arrow(pts[p],pts[q],c,4,{dash:'9 6'});B.midLabel(pts[p],pts[q],lb,{col:c,size:16},off||18)});
      B.arrow(pts[t.n[0]],pts[t.n.slice(1)],COL.eq,5.5)}
    const C=cen();
    poly.forEach(n=>{B.dot(pts[n]);lab(B,pts[n],n,C,18,20)});
    extraDots.forEach(([n,off])=>{B.dot(pts[n],COL.navy,5);const p=B.P(pts[n]);B.text(p[0]+off[0],p[1]+off[1],n,{size:19})});
    st.innerHTML=ti<0?'בחרו וקטור. הוא יופיע בירוק, והדרך לאורך הקטעים — במקווקו.':targets[ti].txt;
  }
  function build(slot){const W=slot.clientWidth;const svg=mkSvg(slot,Math.min(h,W*.72));B=new Board(svg,{...box,grid:false});draw()}
  renderT();
  return {build};
}

/* Stepper widget: a figure that develops step by step, with the written step under it */
function Stepper(id,{box,steps,draw,h=320}){
  const w=document.getElementById(id),st=w.querySelector('.status'),list=w.querySelector('.steplist');let B,k=0,all=false;
  const nb=w.querySelector('[data-a=next]'),pb=w.querySelector('[data-a=prev]'),rb=w.querySelector('[data-a=reset]');
  // "show all steps" toggle (by default only the current step is shown, in place of the previous one)
  const ab=document.createElement('button');ab.className='b';ab.dataset.a='all';ab.textContent='📜 כל השלבים';rb.after(ab);
  function render(){B.clear();draw(B,k);
    const one=(s,i)=>`<div class="stp ${i===k?'cur':''}"><b>${i+1}</b><div>${s}</div></div>`;
    list.innerHTML=all?steps.map(one).join(''):one(steps[k],k);
    nb.disabled=k>=steps.length-1;pb.disabled=k<=0;st.textContent=`שלב ${k+1} מתוך ${steps.length}`;
    ab.textContent=all?'רק השלב הנוכחי':'📜 כל השלבים';ab.classList.toggle('on',all)}
  nb.onclick=()=>{if(k<steps.length-1){k++;render()}};pb.onclick=()=>{if(k>0){k--;render()}};rb.onclick=()=>{k=0;render()};
  ab.onclick=()=>{all=!all;render()};
  function build(slot){const W=slot.clientWidth;const svg=mkSvg(slot,Math.min(h,W*.72));B=new Board(svg,{...box,grid:false});render()}
  return {build};
}

/* confetti burst from an element (success feedback) */
function confetti(fromEl,n=70){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const r=fromEl.getBoundingClientRect(),x0=r.left+r.width/2,y0=r.top+r.height*.4;
  const cols=['#6C63FF','#FF6B6B','#FFB547','#16935a','#2f5bea','#d6336c','#FFD43B'];
  for(let i=0;i<n;i++){const p=document.createElement('span');const s=6+Math.random()*6;
    p.style.cssText=`position:fixed;left:${x0}px;top:${y0}px;width:${s}px;height:${s*.6}px;background:${cols[i%cols.length]};border-radius:2px;pointer-events:none;z-index:9999`;
    document.body.appendChild(p);const a=Math.random()*Math.PI*2,v=120+Math.random()*220,dx=Math.cos(a)*v,dy=Math.sin(a)*v-160;
    p.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${dx}px,${dy+260}px) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:1100+Math.random()*600,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>p.remove()}
}
// numbered equations, each on its own line: EQS('x + 1 = 3','y − 3 = 7')
const EQS=(...l)=>'<span class="eqs">'+l.map((x,i)=>`<span>${i+1}) <span class="m">${x}</span></span>`).join('')+'</span>';
