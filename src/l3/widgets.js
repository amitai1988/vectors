/* ================= lesson 3 widgets ================= */
const A3=[2,1],B3=[-1,2];                      // the two base vectors in w1/w2
const kTxt=k=>k===.5?'½':k===-.5?'−½':k===1.5?'1½':k===-1.5?'−1½':String(k).replace('-','−');
const cTxt=(k,first)=>k===0?'':(k<0?(first?'−':'− '):(first?'':'+ '))+(Math.abs(k)===1?'':kTxt(Math.abs(k)));

/* ---------- W1: build a linear combination, hit the target ---------- */
const W1=(()=>{
  const w=document.getElementById('w1'),st=w.querySelector('.status');
  const kr=document.getElementById('w1k'),tr=document.getElementById('w1t');let B,k=0,t=0,target=null,tk=0,tt=0,hits=0,asked=0,wasHit=false,timer=null;
  const qb=document.createElement('div');qb.className='w1q';qb.hidden=true;st.after(qb);
  function draw(){
    B.clear();const O=[0,0],ka=vmul(k,A3),P=vsum(ka,vmul(t,B3));
    B.arrow(O,A3,COL.vec,2.5,{op:.35});B.arrow(O,B3,COL.vec2,2.5,{op:.35});
    B.midLabel(O,A3,'a',{col:COL.vec,size:16,vec:true},14);B.midLabel(O,B3,'b',{col:COL.vec2,size:16,vec:true},-14);
    const hit=target&&same(P,target);
    if(target){const [x,y]=B.P(target);el('circle',{cx:x,cy:y,r:hit?17:13,fill:hit?'rgba(22,147,90,.15)':'none',stroke:hit?COL.eq:'#FF6B6B','stroke-width':3},B.dl);el('circle',{cx:x,cy:y,r:4,fill:hit?COL.eq:'#FF6B6B'},B.dl)}
    if(k)B.arrow(O,ka,COL.vec,4.5);
    if(t)B.arrow(ka,P,COL.vec2,4.5);
    if(!same(P,O))B.arrow(O,P,COL.eq,5);
    B.dot(O);B.text(B.X(0)-12,B.Y(0)+14,'O',{size:17});
    const expr=(cTxt(k,true)+(k?'<span class="v c-vec">a</span>':'')+' '+(t?cTxt(t,!k)+'<span class="v c-vec2">b</span>':'')).trim()||'<span class="v">0</span>';
    let m=`<span class="m"><span class="v c-eq">w</span> = ${expr}</span>`;
    if(hit)m+=`<br><b class="c-eq">🎯 פגיעה! כל הכבוד!</b> המקדמים: <span class="m">k = ${kTxt(k)}</span>, <span class="m">t = ${kTxt(t)}</span>.`;
    else m+=`<br>הזיזו את <span class="m">t</span> ואת <span class="m">k</span> עד שהווקטור הירוק (וקטור החיבור) יגיע בדיוק לעיגול האדום.`;
    st.innerHTML=m;
    if(hit&&!wasHit)onHit();
    wasHit=hit;
  }
  function onHit(){hits++;confetti(w.querySelector('.slot'));
    if(asked===0){asked=1;   // first hit: is there another way?
      qb.hidden=false;qb.innerHTML=`<b>שאלה:</b> האם יש צירוף <b>אחר</b> — עם <span class="m">k</span> ו־ <span class="m">t</span> אחרים — שגם פוגע בדיוק במטרה הזאת? נסו להזיז את המקדמים ולחפש!
        <div class="row"><button class="b" data-ans="more">יש עוד צירוף</button><button class="b" data-ans="one">זה הצירוף היחיד</button></div><div class="fbq"></div>`;
      return}
    if(asked===2){clearTimeout(timer);timer=setTimeout(()=>{newTarget();draw()},1600)}
  }
  qb.addEventListener('click',e=>{const b=e.target.closest('[data-ans]');if(!b)return;const fb=qb.querySelector('.fbq');
    if(b.dataset.ans==='one'){asked=2;qb.querySelectorAll('[data-ans]').forEach(x=>x.disabled=true);b.classList.add('on');
      fb.innerHTML=`<b class="c-eq">✔ נכון!</b> אם משנים את <span class="m">k</span>, הקצה זז בכיוון של <span class="v c-vec">a</span> — ואת זה <span class="m">t</span> לא יכול לתקן, כי <span class="v c-vec2">b</span> בכיוון אחר. לכן לכל מטרה יש <b>זוג מקדמים אחד בלבד</b>. זה נקרא <b>יחידות ההצגה</b> — נחזור לזה בהמשך.<div class="row"><button class="b pri" data-a2="next">🎯 למטרה הבאה</button></div>`}
    else{fb.innerHTML=`נסו למצוא אותו: הזיזו את <span class="m">k</span> — ואז נסו לחזור למטרה רק בעזרת <span class="m">t</span>. מצליחים?`}});
  qb.addEventListener('click',e=>{if(e.target.closest('[data-a2=next]')){qb.hidden=true;newTarget();draw()}});
  function build(slot){const W=slot.clientWidth;const svg=mkSvg(slot,Math.min(W,420));B=new Board(svg,{x0:-6.5,x1:6.5,y0:-6.5,y1:6.5});draw()}
  const sync=()=>{k=+kr.value;t=+tr.value;document.getElementById('w1kv').textContent=kTxt(k);document.getElementById('w1tv').textContent=kTxt(t);draw()};
  kr.addEventListener('input',sync);tr.addEventListener('input',sync);
  function newTarget(){const h=[-2,-1.5,-1,-.5,.5,1,1.5,2];let kk,t2;
    do{kk=h[Math.floor(Math.random()*8)];t2=h[Math.floor(Math.random()*8)]}while((kk===k&&t2===t)||(kk===tk&&t2===tt));
    tk=kk;tt=t2;target=vsum(vmul(kk,A3),vmul(t2,B3));wasHit=false}
  newTarget();   // יש מטרה כבר מההתחלה
  w.querySelector('[data-a=target]').onclick=()=>{clearTimeout(timer);newTarget();draw()};
  return {build};
})();

/* ---------- W2: the skewed grid of a and b (P moves freely) ---------- */
const W2=(()=>{
  const w=document.getElementById('w2'),st=w.querySelector('.status');let B,P=[3,4],h,mode='ok';
  const BX={x0:-6.5,x1:6.5,y0:-6.5,y1:6.5};
  const solve=p=>[(2*p[0]+p[1])/5,(2*p[1]-p[0])/5];                 // p = k·a + t·b
  const B2=[-1,-.5];                                                  // "same direction" version of b (on the line of a)
  const nice=v=>{const r=Math.round(v*2)/2;return Math.abs(v-r)<1e-9?kTxt(r):fmt(v,1).replace('-','−')};
  const exprOf=(k,t)=>{let o='';if(Math.abs(k)>1e-9)o+=(k<0?'−':'')+(Math.abs(Math.abs(k)-1)<1e-9?'':nice(Math.abs(k)))+'<span class="v c-vec">a</span>';
    if(Math.abs(t)>1e-9)o+=(o?(t<0?' − ':' + '):(t<0?'−':''))+(Math.abs(Math.abs(t)-1)<1e-9?'':nice(Math.abs(t)))+'<span class="v c-vec2">b</span>';return o||'<span class="v">0</span>'};
  function place(p){
    p=clampBox(p,BX,.4);
    if(mode==='same'){const u=[2/Math.sqrt(5),1/Math.sqrt(5)];const d=p[0]*u[0]+p[1]*u[1];return [d*u[0],d*u[1]]}
    // magnet: snap to a grid crossing when close
    const [k,t]=solve(p),rk=Math.round(k*2)/2,rt=Math.round(t*2)/2,q=vsum(vmul(rk,A3),vmul(rt,B3));
    return Math.hypot(q[0]-p[0],q[1]-p[1])<.28?q:p}
  function draw(){
    B.clear();
    if(mode==='ok'){
      for(let i=-8;i<=8;i++){const c=i===0?'#8E86F0':'#C9C3FF',wd=i===0?2:1.3;
        B.seg(vsum(vmul(i,A3),vmul(-9,B3)),vsum(vmul(i,A3),vmul(9,B3)),c,wd);
        B.seg(vsum(vmul(i,B3),vmul(-9,A3)),vsum(vmul(i,B3),vmul(9,A3)),c,wd)}
      const [k,t]=solve(P),ka=vmul(k,A3);
      B.arrow([0,0],A3,COL.vec,3.5);B.arrow([0,0],B3,COL.vec2,3.5);
      B.midLabel([0,0],A3,'a',{col:COL.vec,size:17,vec:true},14);B.midLabel([0,0],B3,'b',{col:COL.vec2,size:17,vec:true},-14);
      if(Math.abs(k)>1e-9)B.arrow([0,0],ka,COL.vec,3,{dash:'7 5'});if(Math.abs(t)>1e-9)B.arrow(ka,P,COL.vec2,3,{dash:'7 5'});
      if(!same(P,[0,0]))B.arrow([0,0],P,COL.eq,5);
      st.innerHTML=`<span class="m"><span class="v c-eq">OP</span> = ${exprOf(k,t)}</span><br>המקדם של <span class="v c-vec">a</span> הוא <span class="m">${nice(k)}</span>, והמקדם של <span class="v c-vec2">b</span> הוא <span class="m">${nice(t)}</span>. לכל מקום יש זוג מקדמים אחד בלבד.`;
    }else{
      B.seg(vmul(-4,A3),vmul(4,A3),'#C9C3FF',3);
      B.arrow([0,0],A3,COL.vec,3.5);B.arrow([0,0],B2,COL.vec2,3.5);
      B.midLabel([0,0],A3,'a',{col:COL.vec,size:17,vec:true},16);B.midLabel([0,0],B2,'b',{col:COL.vec2,size:17,vec:true},16);
      if(!same(P,[0,0]))B.arrow([0,0],P,COL.eq,5);
      st.innerHTML=`כאן <span class="m"><span class="v c-vec2">b</span> = −½<span class="v c-vec">a</span></span> — שניהם על אותו ישר.<br>נסו לגרור את <span class="m">P</span> מחוץ לישר: <b>אי אפשר!</b> כל הצירופים של <span class="v c-vec">a</span> ו־ <span class="v c-vec2">b</span> נשארים על הישר הזה.`;
    }
    B.dot([0,0]);B.text(B.X(0)-12,B.Y(0)+14,'O',{size:17});B.text(B.X(P[0])+16,B.Y(P[1])-16,'P',{size:18});
    h.place();
  }
  w.querySelectorAll('[data-m]').forEach(bt=>bt.onclick=()=>{mode=bt.dataset.m;w.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===bt));P=mode==='same'?[3,1.5]:[3,4];if(B)draw()});
  function build(slot){const W=slot.clientWidth;const svg=mkSvg(slot,Math.min(W,400));B=new Board(svg,{...BX,grid:false});
    h=B.handle(()=>P,p=>{P=place(p);draw()});draw()}
  return {build};
})();

/* ---------- median: shared triangle ---------- */
const TA_=[2.2,4.6],TB_=[0,0],TC_=[8.4,.6],TM_=lerp(TB_,TC_,.5),TD_=vdif(vsum(TB_,TC_),TA_);
const triPts=(B,more=[])=>[['A',TA_,[0,-16]],['B',TB_,[-14,8]],['C',TC_,[14,8]],['M',TM_,[4,18]],...more].forEach(([n,p,o])=>{B.dot(p);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19})});
const triBase=(B,{ab=true,ac=true,op=1}={})=>{B.seg(TB_,TC_,'#9aa7bd',2);
  if(ab){B.arrow(TA_,TB_,COL.vec,4,{op});B.midLabel(TA_,TB_,'AB',{col:COL.vec,size:16,vec:true},16)}
  if(ac){B.arrow(TA_,TC_,COL.vec2,4,{op});B.midLabel(TA_,TC_,'AC',{col:COL.vec2,size:16,vec:true},-16)}};
const ticksBC=B=>[lerp(TB_,TM_,.5),lerp(TM_,TC_,.5)].forEach(p=>{const [x,y]=B.P(p);el('line',{x1:x-2,y1:y-7,x2:x+2,y2:y+7,stroke:COL.navy,'stroke-width':2},B.dl)});
const vAB='<span class="v c-vec">AB</span>',vAC='<span class="v c-vec2">AC</span>',vAM='<span class="v c-eq">AM</span>',vAD='<span class="v c-dir">AD</span>',
      vBM='<span class="v c-len">BM</span>',vCM='<span class="v c-len">CM</span>';
/* ---------- W6: proof with a parallelogram ---------- */
const W6=Stepper('w6',{box:{x0:-1,x1:9.6,y0:-4.8,y1:5.4},h:330,
  steps:[
    `משלימים את המשולש למקבילית <span class="m">ABDC</span>.`,
    `לפי כלל המקבילית, האלכסון מ־ <span class="m">A</span> הוא הסכום:<br><span class="m">${vAD} = ${vAB} + ${vAC}</span>`,
    `האלכסונים של מקבילית חוצים זה את זה. <span class="m">M</span> אמצע <span class="m">BC</span>, ולכן היא גם אמצע <span class="m">AD</span>.`,
    `לכן ${vAM} הוא חצי מ־ ${vAD}:<br><span class="m">${vAM} = ½${vAD} = ½(${vAB} + ${vAC})</span> &nbsp;✔`],
  draw(B,k){
    B.seg(TB_,TD_,'#9aa7bd',2,'7 5');B.seg(TC_,TD_,'#9aa7bd',2,'7 5');triBase(B);ticksBC(B);
    if(k>=1){B.arrow(TA_,TD_,COL.dir,k>=3?2.5:4.5,{op:k>=3?.5:1});B.midLabel(TM_,TD_,'AD',{col:COL.dir,size:16,vec:true},-16)}
    if(k>=2){[lerp(TA_,TM_,.5),lerp(TM_,TD_,.5)].forEach(p=>{const [x,y]=B.P(p);el('circle',{cx:x,cy:y,r:4.5,fill:'none',stroke:COL.dir,'stroke-width':2},B.dl)})}
    if(k>=3){B.arrow(TA_,TM_,COL.eq,5);B.midLabel(TA_,TM_,'AM',{col:COL.eq,size:16,vec:true},-14)}
    triPts(B,[['D',TD_,[14,10]]]);
  }});
/* ---------- W7: proof with two paths ---------- */
const W7=Stepper('w7',{box:{x0:-1,x1:9.6,y0:-1,y1:5.4},h:250,
  steps:[
    `מסלול 1: מתחילים ב־ <span class="m">A</span>, הולכים ל־ <span class="m">B</span>, ומשם ל־ <span class="m">M</span>:<br><span class="m">${vAM} = ${vAB} + ${vBM}</span>`,
    `מסלול 2: מתחילים ב־ <span class="m">A</span>, הולכים ל־ <span class="m">C</span>, ומשם ל־ <span class="m">M</span>:<br><span class="m">${vAM} = ${vAC} + ${vCM}</span>`,
    `מחברים את שתי המשוואות:<br><span class="m">2${vAM} = ${vAB} + ${vAC} + ${vBM} + ${vCM}</span>`,
    `<span class="m">M</span> אמצע <span class="m">BC</span>, ולכן ${vBM} ו־ ${vCM} נגדיים (אותו אורך, כיוונים הפוכים):<br><span class="m">${vBM} + ${vCM} = 0</span>`,
    `נשאר:<br><span class="m">2${vAM} = ${vAB} + ${vAC}</span><br><span class="m">${vAM} = ½(${vAB} + ${vAC})</span> &nbsp;✔`],
  draw(B,k){
    const p1=k===0||k===2,p2=k===1||k===2;
    triBase(B,{ab:true,ac:true,op:(k===0||k===1)?.25:1});ticksBC(B);
    if(k===0){B.arrow(TA_,TB_,COL.vec,4.5);B.midLabel(TA_,TB_,'AB',{col:COL.vec,size:16,vec:true},16)}
    if(k===1){B.arrow(TA_,TC_,COL.vec2,4.5);B.midLabel(TA_,TC_,'AC',{col:COL.vec2,size:16,vec:true},-16)}
    if(p1||k>=3){B.arrow(TB_,TM_,COL.len,4.5);B.midLabel(TB_,TM_,'BM',{col:COL.len,size:16,vec:true},-16)}
    if(p2||k>=3){B.arrow(TC_,TM_,COL.len,4.5);B.midLabel(TC_,TM_,'CM',{col:COL.len,size:16,vec:true},16)}
    if(k!==3){B.arrow(TA_,TM_,COL.eq,4.5);B.midLabel(TA_,TM_,'AM',{col:COL.eq,size:16,vec:true},-14)}
    triPts(B);
  }});
const WIDGETS={w1:W1,w2:W2,w6:W6,w7:W7};

// static figures
(()=>{
  document.getElementById('l3box').appendChild(boxFig({vecs:true}));
  document.getElementById('l3boxP1').appendChild(boxFig({path:[['A','B',COL.vec,'a',[0,22]],['B','C',COL.vec2,'b',[16,6]],['C',"C'",COL.dir,'c',[16,0]]],hl:['A',"C'",'',null]}));
  document.getElementById('l3boxP2').appendChild(boxFig({path:[['B','A',COL.vec,'−a',[0,16]],['A','D',COL.vec2,'b',[-14,6]],['D',"D'",COL.dir,'c',[-14,0]]],hl:['B',"D'",'',null]}));
  // the same line twice: y = m x + b
  {const f=document.getElementById('l3line');const svg=el('svg',{viewBox:'0 0 420 200',style:'max-width:440px;width:100%;display:block;margin:auto'});
   const B=new Board(svg,{x0:-3,x1:5,y0:-1.5,y1:5.5,grid:true});
   B.seg([-3,0],[5,0],'#9aa7bd',1.6);B.seg([0,-1.5],[0,5.5],'#9aa7bd',1.6);
   const f1=x=>.75*x+1.5;B.seg([-3,f1(-3)],[5,f1(5)],COL.vec,4);
   B.seg([1,f1(1)],[3,f1(1)],COL.len,2.5,'6 4');B.seg([3,f1(1)],[3,f1(3)],COL.len,2.5,'6 4');B.text(B.X(2),B.Y(f1(1))+14,'1',{size:15,col:COL.len});B.text(B.X(3)+26,B.Y(2.75),'m',{size:16,col:COL.len});
   B.dot([0,1.5],COL.vec2,6);B.text(B.X(0)-18,B.Y(1.5)-14,'b',{size:17,col:COL.vec2});
   B.text(B.X(-1.2),B.Y(f1(4.2))-6,'y = mx + b',{size:17,col:COL.vec});
   f.appendChild(svg)}
  // the triangle, then the median
  const mkTri=(id,withMed)=>{const f=document.getElementById(id);const svg=el('svg',{viewBox:'0 0 420 230',style:'max-width:440px;width:100%;display:block;margin:auto'});
   const B=new Board(svg,{x0:-1,x1:9.6,y0:-1,y1:5.4,grid:false});triBase(B);
   if(withMed){ticksBC(B);B.arrow(TA_,TM_,COL.eq,4.5);B.midLabel(TA_,TM_,'AM',{col:COL.eq,size:16,vec:true},-14);triPts(B)}
   else [['A',TA_,[0,-16]],['B',TB_,[-14,8]],['C',TC_,[14,8]]].forEach(([n,p,o])=>{B.dot(p);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19})});
   f.appendChild(svg)};
  mkTri('l3tri',false);mkTri('l3med',true);
})();
