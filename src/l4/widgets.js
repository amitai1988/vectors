/* ================= lesson 4 widgets ================= */
const gBox=slot=>{const W=slot.clientWidth,ph=W<520;return {ph,box:ph?{x0:0,x1:10,y0:0,y1:10}:{x0:0,x1:16,y0:0,y1:9},H:ph?W*1.0:360}};
// a long line through p in direction d, clipped by the svg itself
const longLine=(B,p,d,col='#9aa7bd')=>B.seg(vsum(p,vmul(-40,d)),vsum(p,vmul(40,d)),col,1.6,'6 6');

/* ---------- W1: are a and b dependent? ---------- */
const W1=(()=>{
  const w=document.getElementById('w1'),st=w.querySelector('.status');let B,box,O,Bh,h;const a=[3,1];
  function draw(){
    B.clear();const b=vdif(Bh,O),cr=a[0]*b[1]-a[1]*b[0];
    longLine(B,O,a);
    B.arrow(O,vsum(O,a),COL.vec,4.5);{const m=B.P(vsum(O,vmul(.6,a)));B.text(m[0]+6,m[1]+20,'a',{col:COL.vec,size:19,vec:true})}
    if(!same(b,[0,0])){B.arrow(O,Bh,cr===0?COL.eq:COL.vec2,4.5);B.midLabel(O,Bh,'b',{col:cr===0?COL.eq:COL.vec2,size:19,vec:true},b[0]*a[1]-b[1]*a[0]>0?18:-18)}
    B.dot(O);B.text(B.X(O[0])-12,B.Y(O[1])+14,'O',{size:17});h.place();
    if(same(b,[0,0]))st.innerHTML=`${V('b')} הוא וקטור האפס: <span class="m">${V('0')} = 0 · ${V('a')}</span>. הם <b class="c-eq">תלויים לינארית</b>.`;
    else if(cr===0)st.innerHTML=`<b class="c-eq">תלויים לינארית!</b> ${V('b')} הוא מתיחה או כיווץ של ${V('a')}:<br><span class="m">${V('b')} = ${Q(b[0],3)} · ${V('a')}</span>`;
    else st.innerHTML=`<b>אינם תלויים.</b> ${V('b')} לא באותו כיוון של ${V('a')} וגם לא בכיוון מנוגד, ואין מספר <span class="m">k</span> שעבורו <span class="m">${V('b')} = k${V('a')}</span>. נסו להביא את הראש של ${V('b')} אל הקו המקווקו.`;
  }
  function build(slot){const g=gBox(slot);box=g.box;const svg=mkSvg(slot,g.H);B=new Board(svg,box);
    O=g.ph?[2,3]:[4,3];Bh=Bh&&Bh[0]<=box.x1-.5?Bh:vsum(O,[2,3]);
    h=B.handle(()=>Bh,p=>{Bh=clampBox(p,box,.5).map(Math.round);draw()},{snap:true});draw()}
  return {build};
})();

/* ---------- W3: three vectors in a box ---------- */
const W3=(()=>{
  const w=document.getElementById('w3'),st=w.querySelector('.status'),tb=document.getElementById('w3t');let svg,ti=0;
  const pr=(x,y,z)=>[60+x*48+y*26,250-z*46-y*16];const a=6,b=3,h=3.4;
  const P={A:[0,0,0],B:[a,0,0],C:[a,b,0],D:[0,b,0],"A'":[0,0,h],"B'":[a,0,h],"C'":[a,b,h],"D'":[0,b,h]};
  const T=[
    {v:['AB','AD','AC'],dep:true,plane:['A','B','C','D'],why:`הווקטור ${V('AC')} נמצא במישור הבסיס, כמו ${V('AB')} ו־ ${V('AD')}, ולכן אפשר לבנות אותו מהם: ${S3('AC','=','AB','+','AD')}.`},
    {v:['AB','AD',"AA'"],dep:false,why:`הווקטור ${V("AA'")} נמצא מחוץ למישור הבסיס, ולכן אי אפשר לבנות אותו מ־ ${V('AB')} ומ־ ${V('AD')} — כל צירוף שלהם נשאר בבסיס.`},
    {v:['AB',"AA'","AB'"],dep:true,plane:['A','B',"B'","A'"],why:`הווקטור ${V("AB'")} נמצא במישור הפאה הקדמית, כמו ${V('AB')} ו־ ${V("AA'")}, ולכן אפשר לבנות אותו מהם: ${S3("AB'",'=','AB','+',"AA'")}.`},
    {v:['AC',"AA'","AC'"],dep:true,plane:['A','C',"C'","A'"],why:`הווקטור ${V("AC'")} נמצא במלבן האלכסוני ${M("ACC'A'")}, כמו ${V('AC')} ו־ ${V("AA'")}, ולכן אפשר לבנות אותו מהם: ${S3("AC'",'=','AC','+',"AA'")}.`},
    {v:["AB'","AD'",'AC'],dep:false,why:`הווקטור ${V('AC')} נמצא מחוץ למישור של ${V("AB'")} ו־ ${V("AD'")} (המישור ${M("AB'D'")} נוגע בבסיס רק בנקודה ${M('A')}), ולכן אי אפשר לבנות אותו מהם.`},
  ];
  function S3(...p){return M(p.map(x=>/^[A-Z]/.test(x)?V(x):x).join(' '))}
  const cols=[COL.vec,COL.vec2,COL.dir];
  function arrow(p,q,col){const [x1,y1]=p,[x2,y2]=q;const L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,hh=14,hw=7;
    el('line',{x1,y1,x2:x2-ux*hh*.8,y2:y2-uy*hh*.8,stroke:col,'stroke-width':4,'stroke-linecap':'round'},svg);
    el('polygon',{points:`${x2},${y2} ${x2-ux*hh-uy*hw},${y2-uy*hh+ux*hw} ${x2-ux*hh+uy*hw},${y2-uy*hh-ux*hw}`,fill:col},svg)}
  function draw(){
    svg.innerHTML='';const Q2=n=>pr(...P[n]);const t=T[ti];
    if(t.dep)el('polygon',{points:t.plane.map(n=>Q2(n).join(',')).join(' '),fill:'rgba(22,147,90,.16)',stroke:'#16935a','stroke-width':1.5},svg);
    const ln=(p,q,dash)=>el('line',{x1:Q2(p)[0],y1:Q2(p)[1],x2:Q2(q)[0],y2:Q2(q)[1],stroke:dash?'#b5bfd0':'#55627a','stroke-width':dash?1.4:1.8,'stroke-dasharray':dash?'6 5':''},svg);
    [['A','B'],['B','C'],["A'","B'"],["B'","C'"],["C'","D'"],["D'","A'"],['A',"A'"],['B',"B'"],['C',"C'"]].forEach(e=>ln(...e));
    [['C','D'],['D','A'],['D',"D'"]].forEach(e=>ln(...e,true));
    t.v.forEach((n,i)=>arrow(Q2(n[0]),Q2(n.slice(1)),cols[i]));
    const off={A:[-14,12],B:[12,14],C:[16,6],D:[-16,-4],"A'":[-16,-6],"B'":[8,-14],"C'":[16,-8],"D'":[-6,-15]};
    for(const n in P){const [x,y]=Q2(n);const tx=el('text',{x:x+off[n][0],y:y+off[n][1],'font-size':18,'font-weight':700,'text-anchor':'middle','dominant-baseline':'middle','font-family':'Rubik, Arial, sans-serif',fill:'#172230',direction:'ltr',stroke:'#fff','stroke-width':4,'paint-order':'stroke'},svg);tx.textContent=n}
    st.innerHTML=t.why+'<br>'+(t.dep?'<b class="c-eq">לכן הם תלויים לינארית.</b>':'<b>לכן הם אינם תלויים.</b>');
  }
  tb.innerHTML=T.map((t,i)=>`<button class="b ${i===ti?'on':''}" data-i="${i}">${M(t.v.map(n=>V(n)).join(', '))}</button>`).join('');
  tb.addEventListener('click',e=>{const bt=e.target.closest('[data-i]');if(!bt)return;ti=+bt.dataset.i;tb.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===bt));draw()});
  function build(slot){slot.innerHTML='';svg=el('svg',{viewBox:'0 0 480 290',style:'width:100%;max-width:520px;display:block;margin:auto'},slot);draw()}
  return {build};
})();

/* ---------- W4: P on the line AB, AP = k·AB (slider) ---------- */
const LA=[1.5,1],LB=[5.5,2.6];
const W4=(()=>{
  const w=document.getElementById('w4'),st=w.querySelector('.status'),kr=document.getElementById('w4k'),kv=document.getElementById('w4kv');let B,n=4;   // k = n/12
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const frac=(p,q)=>{if(p===0)return '0';const g=gcd(Math.abs(p),q);p/=g;q/=g;const sg=p<0?'−':'';p=Math.abs(p);return q===1?sg+p:`${sg}<span class="fr"><span>${p}</span><span>${q}</span></span>`};
  function draw(){
    B.clear();const k=n/12,ab=vdif(LB,LA),P=vsum(LA,vmul(k,ab));kv.innerHTML=frac(n,12);
    B.seg(vsum(LA,vmul(-1.35,ab)),vsum(LA,vmul(2.3,ab)),'#c3cbd8',2);
    B.arrow(LA,LB,COL.vec,4);B.midLabel(LA,LB,'AB',{col:COL.vec,size:16,vec:true},22);
    if(n!==0){B.arrow(LA,P,COL.eq,5.5);B.midLabel(LA,P,'AP',{col:COL.eq,size:16,vec:true},-20)}
    [['A',LA,[0,24]],['B',LB,[0,24]]].forEach(([nm,p,o])=>{B.dot(p);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],nm,{size:19})});
    // P: big, with a white halo, label above
    const [px,py]=B.P(P);el('circle',{cx:px,cy:py,r:11,fill:'rgba(201,42,42,.15)'},B.dl);el('circle',{cx:px,cy:py,r:7,fill:'#c92a2a',stroke:'#fff','stroke-width':2.5},B.dl);
    B.text(px,py-26,'P',{size:22,col:'#c92a2a'});
    let m=`<span class="m"><span class="v c-eq">AP</span> = ${n===12?'':frac(n,12)}<span class="v c-vec">AB</span></span><br>`;
    if(n<0)m+=`<b>k שלילי:</b> ${M('P')} בצד השני של ${M('A')}. הכיוון מתהפך.`;
    else if(n===0)m+=`${M('P')} בדיוק על ${M('A')}.`;
    else if(n>12)m+=`<b>k גדול מ־1:</b> ${M('P')} אחרי ${M('B')}. זו מתיחה.`;
    else if(n===12)m+=`${M('P')} בדיוק על ${M('B')}.`;
    else{const g=gcd(n,12-n);m+=`${M('P')} בין ${M('A')} ל־${M('B')}, ${n<6?`קרובה יותר ל־${M('A')}`:n>6?`קרובה יותר ל־${M('B')}`:'בדיוק באמצע'}.<br>היחס: <span class="ratio">AP : PB = ${n/g} : ${(12-n)/g}</span>`}
    st.innerHTML=m;
  }
  kr.addEventListener('input',()=>{n=+kr.value;draw()});
  function build(slot){const W=slot.clientWidth;const svg=mkSvg(slot,Math.min(260,W*.62));B=new Board(svg,{x0:-4.5,x1:11,y0:-2.4,y1:6.4,grid:false});draw()}
  return {build};
})();
/* ---------- W6: drag C — are A, B, C on one line? ---------- */
const W6=(()=>{
  const w=document.getElementById('w6'),st=w.querySelector('.status');let B,box,A,Bp,C,h;
  function draw(){
    B.clear();const ab=vdif(Bp,A),ac=vdif(C,A),cr=ab[0]*ac[1]-ab[1]*ac[0];
    longLine(B,A,ab);
    B.arrow(A,Bp,COL.vec,4.5);{const m=B.P(lerp(A,Bp,.5));B.text(m[0]+8,m[1]+22,'AB',{col:COL.vec,size:17,vec:true})}
    if(!same(C,A)){B.arrow(A,C,cr===0?COL.eq:COL.vec2,3.5,{dash:'8 6'});B.midLabel(A,C,'AC',{col:cr===0?COL.eq:COL.vec2,size:17,vec:true},cr>0?-20:20)}
    [['A',A],['B',Bp]].forEach(([n,p])=>{B.dot(p);B.text(B.X(p[0]),B.Y(p[1])+22,n,{size:19})});
    B.text(B.X(C[0])+18,B.Y(C[1])-16,'C',{size:19});h.place();
    if(same(C,A)){st.innerHTML=`<span class="m">C</span> נמצאת על <span class="m">A</span>.`;return}
    if(cr!==0){st.innerHTML=`<span class="m">${V('AC')}</span> אינו כפולה של <span class="m">${V('AB')}</span>, ולכן <span class="m">A, B, C</span> <b>לא</b> על ישר אחד.`;return}
    const k=ac[0]/ab[0],kk=Q(ac[0],ab[0]);
    const where=k>1?'<span class="m">C</span> אחרי <span class="m">B</span>':k===1?'<span class="m">C = B</span>':k>0?'<span class="m">C</span> בין <span class="m">A</span> ל־ <span class="m">B</span>':'<span class="m">C</span> בצד השני של <span class="m">A</span>';
    st.innerHTML=`<b class="c-eq">על ישר אחד!</b><br> <span class="m">${V('AC')} = ${kk} · ${V('AB')}</span>, ולכן ${where}.`;
  }
  function build(slot){const g=gBox(slot);box=g.box;const svg=mkSvg(slot,g.H);B=new Board(svg,box);
    if(g.ph){A=[1,3];Bp=[4,4]}else{A=[3,2];Bp=[6,3]};C=C&&C[0]<=box.x1-.5?C:vsum(A,[5,4]);
    h=B.handle(()=>C,p=>{C=clampBox(p,box,.5).map(Math.round);draw()},{snap:true});draw()}
  return {build};
})();
/* ---------- W2: two vectors span a plane ---------- */
const W2=(()=>{
  const pr=(u,v)=>[u+.62*v,.42*v];              // oblique view of a horizontal plane
  const O=pr(0,0),A=pr(3,0),Bv=pr(0,2.6),C=pr(4.5,2.6),D=[1.4,3.6];
  const vA='<span class="v c-vec">a</span>',vB='<span class="v c-vec2">b</span>',vC='<span class="v c-eq">c</span>',vD='<span class="v c-len">d</span>';
  return Stepper('w2',{box:{x0:-1.4,x1:8.6,y0:-.9,y1:4.3},h:290,
    steps:[
      `${vA} ו־ ${vB} אינם תלויים. הם <b>פורשים מישור</b> (המשטח הכחול): כל וקטור שנמצא במישור הזה נבנה מהם.`,
      `${vC} נמצא <b>באותו מישור</b>. בונים אותו מ־ ${vA} ומ־ ${vB}, חץ אחרי חץ:<div class="mline"><span class="m">${vC} = 1.5${vA} + ${vB}</span></div>לכן ${vA}, ${vB}, ${vC} <b>תלויים לינארית</b>.`,
      `${vD} <b>יוצא מהמישור</b>. שום צירוף של ${vA} ו־ ${vB} לא יגיע אליו — הם תמיד נשארים במישור.<br>לכן ${vA}, ${vB}, ${vD} <b>אינם תלויים</b>.`],
    draw(B,k){
      el('polygon',{points:[pr(-1.2,-1.2),pr(7,-1.2),pr(7,4.6),pr(-1.2,4.6)].map(p=>B.P(p).join(',')).join(' '),fill:'rgba(47,91,234,.08)',stroke:'#8fa3e8','stroke-width':1.5},B.dl);
      B.arrow(O,A,COL.vec,4.5);B.midLabel(O,A,'a',{col:COL.vec,size:18,vec:true},18);
      B.arrow(O,Bv,COL.vec2,4.5);B.midLabel(O,Bv,'b',{col:COL.vec2,size:18,vec:true},-16);
      if(k===1){const A15=pr(4.5,0);B.arrow(O,A15,COL.vec,3,{dash:'7 5'});B.midLabel(O,A15,'1.5a',{col:COL.vec,size:15},34);
        B.arrow(A15,C,COL.vec2,3,{dash:'7 5'});B.midLabel(A15,C,'b',{col:COL.vec2,size:16,vec:true},16);
        B.arrow(O,C,COL.eq,5);B.midLabel(O,C,'c',{col:COL.eq,size:18,vec:true},-16)}
      if(k===2){B.seg(D,[D[0],0],'#9aa7bd',1.4,'4 4');B.arrow(O,D,COL.len,5);B.midLabel(O,D,'d',{col:COL.len,size:18,vec:true},-16)}
      B.dot(O);B.text(B.X(O[0])-12,B.Y(O[1])+14,'O',{size:17});
    }});
})();
/* ---------- box steppers: one step at a time, the box redrawn for each step ---------- */
function BoxSteps(id,steps){
  const w=document.getElementById(id),st=w.querySelector('.status'),list=w.querySelector('.steplist'),slot=w.querySelector('.slot');let k=0,all=false;
  const nb=w.querySelector('[data-a=next]'),pb=w.querySelector('[data-a=prev]'),rb=w.querySelector('[data-a=reset]');
  const ab=document.createElement('button');ab.className='b';rb.after(ab);
  function render(){slot.innerHTML='';slot.appendChild(boxFig(steps[k].fig));
    const one=(s,i)=>`<div class="stp ${i===k?'cur':''}"><b>${i+1}</b><div>${s.t}</div></div>`;
    list.innerHTML=all?steps.map(one).join(''):one(steps[k],k);
    nb.disabled=k>=steps.length-1;pb.disabled=k<=0;st.textContent=`שלב ${k+1} מתוך ${steps.length}`;ab.textContent=all?'רק השלב הנוכחי':'📜 כל השלבים'}
  nb.onclick=()=>{if(k<steps.length-1){k++;render()}};pb.onclick=()=>{if(k>0){k--;render()}};rb.onclick=()=>{k=0;render()};ab.onclick=()=>{all=!all;render()};
  render();
  return {build(){render()}};
}
const vA='<span class="v c-vec">a</span>',vB='<span class="v c-vec2">b</span>',vC='<span class="v c-dir">c</span>';
const ML4=t=>`<div class="mline"><span class="m">${t}</span></div>`;
const EQ4=(...l)=>`<div class="mline">${EQS(...l)}</div>`;
const W8=BoxSteps('w8',(()=>{const P=[['A','C',COL.vec,'AC',[12,14]],['A',"B'",COL.vec2,"AB'",[-4,-16]],['A',"D'",COL.dir,"AD'",[-24,0]]];return [
  {t:`מביעים את הווקטורים מ־${M('A')}:${EQ4(V('AC')+' = '+vA+' + '+vB,V("AB'")+' = '+vA+' + '+vC,V("AD'")+' = '+vB+' + '+vC)}`,fig:{path:P}},
  {t:`מנסים לבנות את ${V("AD'")} מ־${V('AC')} ומ־${V("AB'")}:${ML4(V("AD'")+' = k'+V('AC')+' + t'+V("AB'"))}`,fig:{path:P}},
  {t:`מסדרים את אגף ימין לפי ${vA}, ${vB}, ${vC}:${ML4('k('+vA+' + '+vB+') + t('+vA+' + '+vC+')')}${ML4('= (k + t)'+vA+' + k'+vB+' + t'+vC)}`,fig:{path:P}},
  {t:`משווים מקדמים מול:${ML4(V("AD'")+' = 0'+vA+' + 1'+vB+' + 1'+vC)}${EQ4('k + t = 0','k = 1','t = 1')}`,fig:{path:P}},
  {t:`ממשוואות 2 ו־3: ${M('k = 1')}, ${M('t = 1')}. בודקים במשוואה 1:${ML4('1 + 1 = 2 ≠ 0 ✗')}סתירה, ולכן ${M("A, C, B', D'")} <b>לא</b> במישור אחד.<br>(${M("D'")} מחוץ למישור של המשולש הצבוע.)`,fig:{path:P,plane:['A','C',"B'"],planeCol:'rgba(255,107,107,.14)'}},
]})());
const W9=BoxSteps('w9',(()=>{const pts={M:[[1,0,.5],[16,4]],N:[[0,1,.5],[-16,0]]};const P=[['A','M',COL.vec,'AM',[10,14]],['A','N',COL.vec2,'AN',[-22,4]],['A',"C'",COL.dir,"AC'",[-4,-16]]];return [
  {t:`מביעים את הווקטורים מ־${M('A')}:${EQ4(V('AM')+' = '+vA+' + ½'+vC,V('AN')+' = '+vB+' + ½'+vC,V("AC'")+' = '+vA+' + '+vB+' + '+vC)}`,fig:{pts,path:P}},
  {t:`מנסים לבנות את ${V("AC'")} מ־${V('AM')} ומ־${V('AN')}:${ML4(V("AC'")+' = k'+V('AM')+' + t'+V('AN'))}`,fig:{pts,path:P}},
  {t:`מסדרים את אגף ימין:${ML4('k('+vA+' + ½'+vC+') + t('+vB+' + ½'+vC+')')}${ML4('= k'+vA+' + t'+vB+' + (½k + ½t)'+vC)}`,fig:{pts,path:P}},
  {t:`משווים מקדמים מול:${ML4(V("AC'")+' = 1'+vA+' + 1'+vB+' + 1'+vC)}${EQ4('k = 1','t = 1','½k + ½t = 1')}`,fig:{pts,path:P}},
  {t:`ממשוואות 1 ו־2: ${M('k = 1')}, ${M('t = 1')}. בודקים במשוואה 3:${ML4('½ + ½ = 1 ✓')}מתקיים! לכן ${M("A, M, C', N")} <b>במישור אחד</b>: מעוין שחותך את התיבה באלכסון.`,fig:{pts,plane:['A','M',"C'",'N'],path:P}},
]})());
const WIDGETS={w1:W1,w2:W2,w3:W3,w4:W4,w6:W6,w8:W8,w9:W9};

// static figures
(()=>{
  // three points: by eye
  {const mk=(id,pts,line)=>{const f=document.getElementById(id);const svg=el('svg',{viewBox:'0 0 200 140',style:'width:100%;max-width:220px;display:block;margin:auto'});
     const B=new Board(svg,{x0:-.5,x1:8.5,y0:-.5,y1:5.5,grid:false});if(line)B.seg(vsum(pts[0][1],vmul(-.4,vdif(pts[2][1],pts[0][1]))),vsum(pts[0][1],vmul(1.3,vdif(pts[2][1],pts[0][1]))),'#c3cbd8',2,'6 5');
     else el('polygon',{points:pts.map(q=>B.P(q[1]).join(',')).join(' '),fill:'rgba(255,107,107,.08)',stroke:'#f5a3a3','stroke-width':1.5,'stroke-dasharray':'5 4'},B.dl);
     pts.forEach(([n,q])=>{B.dot(q,COL.navy,5);B.text(B.X(q[0]),B.Y(q[1])+20,n,{size:17})});f.appendChild(svg)};
   mk('l4c1',[['A',[.5,1]],['B',[3.5,2.5]],['C',[7.5,4.5]]],true);
   mk('l4c2',[['A',[.5,1]],['B',[4,4.5]],['C',[7.5,1.5]]],false)}
  document.getElementById('l4e1').appendChild(boxFig({pts:{},path:[['A','B',COL.vec,'',null],['A','D',COL.vec2,'',null],['A',"A'",COL.len,'',null]]}));
  document.getElementById('l4e2').appendChild(boxFig({plane:['A','B',"C'","D'"]}));
  // P on the line, AP = k·AB
  {const f=document.getElementById('l4kfig');const svg=el('svg',{viewBox:'0 0 420 190',style:'max-width:440px;width:100%;display:block;margin:auto'});
   const B=new Board(svg,{x0:-1.5,x1:9.5,y0:-.6,y1:4.6,grid:false});const A=[0,.6],Bq=[6,2.6],P=lerp(A,Bq,1.35);
   B.seg(vsum(A,vmul(-.25,vdif(Bq,A))),vsum(A,vmul(1.55,vdif(Bq,A))),'#c3cbd8',2);
   B.arrow(A,Bq,COL.vec,4);B.midLabel(A,Bq,'AB',{col:COL.vec,size:16,vec:true},20);B.arrow(A,P,COL.eq,3,{dash:'8 6'});B.midLabel(lerp(A,P,.8),P,'AP',{col:COL.eq,size:16,vec:true},22);
   [['A',A,[0,22]],['B',Bq,[0,22]]].forEach(([n,p,o])=>{B.dot(p);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19})});
   {const [px,py]=B.P(P);el('circle',{cx:px,cy:py,r:12,fill:'rgba(201,42,42,.15)'},B.dl);el('circle',{cx:px,cy:py,r:7,fill:'#c92a2a',stroke:'#fff','stroke-width':2.5},B.dl);B.text(px+4,py-28,'P',{size:22,col:'#c92a2a'})}
   f.appendChild(svg)}
  // a segment in 5 equal parts, AP : PB = 2 : 3
  {const f=document.getElementById('l4seg');const svg=el('svg',{viewBox:'0 0 420 80',style:'max-width:440px;width:100%;display:block;margin:auto'});
   const B=new Board(svg,{x0:-.8,x1:10.8,y0:-1,y1:1.2,grid:false});B.seg([0,0],[10,0],'#9aa7bd',3);B.arrow([0,0],[4,0],COL.eq,5);
   for(let i=1;i<5;i++){const [x,y]=B.P([2*i,0]);el('line',{x1:x,y1:y-7,x2:x,y2:y+7,stroke:'#9aa7bd','stroke-width':2},B.dl)}
   [['A',[0,0]],['B',[10,0]]].forEach(([n,p])=>{B.dot(p);B.text(B.X(p[0]),B.Y(p[1])+20,n,{size:18})});B.dot([4,0],'#c92a2a',6);B.text(B.X(4),B.Y(0)+20,'P',{size:18,col:'#c92a2a'});
   f.appendChild(svg)}
})();
