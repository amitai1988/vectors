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
      `${vA} ו־ ${vB} אינם תלויים. הם <b>פורשים מישור</b> (המשטח הכחול): כל וקטור שנמצא במישור הזה נבנה מהם.<br>ניקח וקטור שלישי ${vC} באותו מישור.`,
      `${vC} נמצא <b>באותו מישור</b>. בונים אותו מ־ ${vA} ומ־ ${vB}, חץ אחרי חץ:<div class="mline"><span class="m">${vC} = 1.5${vA} + ${vB}</span></div>לכן ${vA}, ${vB}, ${vC} <b>תלויים לינארית</b>.`],
    draw(B,k){
      el('polygon',{points:[pr(-1.2,-1.2),pr(7,-1.2),pr(7,4.6),pr(-1.2,4.6)].map(p=>B.P(p).join(',')).join(' '),fill:'rgba(47,91,234,.08)',stroke:'#8fa3e8','stroke-width':1.5},B.dl);
      B.arrow(O,A,COL.vec,4.5);B.midLabel(O,A,'a',{col:COL.vec,size:18,vec:true},18);
      B.arrow(O,Bv,COL.vec2,4.5);B.midLabel(O,Bv,'b',{col:COL.vec2,size:18,vec:true},-16);
      if(k===1){const A15=pr(4.5,0);B.arrow(O,A15,COL.vec,3,{dash:'7 5'});B.midLabel(O,A15,'1.5a',{col:COL.vec,size:15},34);
        B.arrow(A15,C,COL.vec2,3,{dash:'7 5'});B.midLabel(A15,C,'b',{col:COL.vec2,size:16,vec:true},16);
        B.arrow(O,C,COL.eq,5);B.midLabel(O,C,'c',{col:COL.eq,size:18,vec:true},-16)}
      B.dot(O);B.text(B.X(O[0])-12,B.Y(O[1])+14,'O',{size:17});
    }});
})();
const WIDGETS={w1:W1,w2:W2,w4:W4,w6:W6};

// static figures
(()=>{
  // three points: by eye
  {const mk=(id,pts,line)=>{const f=document.getElementById(id);const svg=el('svg',{viewBox:'0 0 200 140',style:'width:100%;max-width:220px;display:block;margin:auto'});
     const B=new Board(svg,{x0:-.5,x1:8.5,y0:-.5,y1:5.5,grid:false});if(line)B.seg(vsum(pts[0][1],vmul(-.4,vdif(pts[2][1],pts[0][1]))),vsum(pts[0][1],vmul(1.3,vdif(pts[2][1],pts[0][1]))),'#c3cbd8',2,'6 5');
     else el('polygon',{points:pts.map(q=>B.P(q[1]).join(',')).join(' '),fill:'rgba(255,107,107,.08)',stroke:'#f5a3a3','stroke-width':1.5,'stroke-dasharray':'5 4'},B.dl);
     pts.forEach(([n,q])=>{B.dot(q,COL.navy,5);B.text(B.X(q[0]),B.Y(q[1])+20,n,{size:17})});f.appendChild(svg)};
   mk('l4c1',[['A',[.5,1]],['B',[3.5,2.5]],['C',[7.5,4.5]]],true);
   mk('l4c2',[['A',[.5,1]],['B',[4,4.5]],['C',[7.5,1.5]]],false)}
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
