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

/* ---------- W4: three points on a line ---------- */
const W4=(()=>{
  const w=document.getElementById('w4'),st=w.querySelector('.status');let B,box,A,Bp,C,h;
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
    st.innerHTML=`<b class="c-eq">על ישר אחד!</b> <span class="m">${V('AC')} = ${kk} · ${V('AB')}</span>, ולכן ${where}.`;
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
const WIDGETS={w1:W1,w2:W2,w3:W3,w4:W4};

// static figures
(()=>{
  const MID={K:[[.5,0,0],[0,16]],L:[[1,.5,0],[16,4]],M:[[1,1,.5],[16,0]],N:[[.5,1,1],[0,-15]]};
  document.getElementById('l4box1').appendChild(boxFig({pts:MID,path:[['K','L',COL.vec,'',null],['K','M',COL.vec2,'',null],['K','N',COL.eq,'',null]]}));
  document.getElementById('l4box2').appendChild(boxFig({pts:{...MID,P:[[0,.5,1],[-4,-15]],Q:[[0,0,.5],[-16,0]]},plane:['K','L','M','N','P','Q']}));
  const f=document.getElementById('l4line');const svg=el('svg',{viewBox:'0 0 420 220',style:'max-width:460px;width:100%;display:block;margin:auto'});
  const B=new Board(svg,{x0:-.8,x1:10,y0:-1.4,y1:5,grid:false});const O=[0,0],A=[2,4],Bq=[9,2],P=lerp(A,Bq,2/3);
  B.seg(vsum(A,vmul(-.3,vdif(Bq,A))),vsum(A,vmul(1.25,vdif(Bq,A))),'#9aa7bd',2);
  B.arrow(O,A,COL.vec,3.5);B.arrow(O,Bq,COL.vec2,3.5);B.arrow(O,P,COL.eq,4.5);B.midLabel(O,A,'OA',{col:COL.vec,size:16,vec:true},16);B.midLabel(O,Bq,'OB',{col:COL.vec2,size:16,vec:true},16);B.midLabel(O,P,'OP',{col:COL.eq,size:16,vec:true},-16);
  [['O',O,[-12,12]],['A',A,[-6,-18]],['B',Bq,[12,-16]],['P',P,[4,-20]]].forEach(([n,p,o])=>{B.dot(p);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19})});
  f.appendChild(svg)})();
