/* ================= lesson 2 widgets ================= */
const mv=(d)=>{const r=[];if(d[0])r.push(`${Math.abs(d[0])} ${d[0]>0?'ימינה':'שמאלה'}`);if(d[1])r.push(`${Math.abs(d[1])} ${d[1]>0?'למעלה':'למטה'}`);return r.length?r.join(' ו־ '):'בלי תזוזה'};
// a named point label placed away from the given neighbours
function gridBox(slot){const W=slot.clientWidth,ph=W<520;return {ph,box:ph?{x0:0,x1:10,y0:0,y1:10}:{x0:0,x1:16,y0:0,y1:9},H:ph?W*1.0:360}}

/* ---------- W1: triangle rule ---------- */
const W1=(()=>{
  const w=document.getElementById('w1'),st=w.querySelector('.status');let B,box,A,Bp,C,showSum=false,hs=[];
  const sets=[[[1,2],[5,6],[8,3]],[[2,6],[6,2],[9,7]],[[1,1],[3,7],[8,5]],[[2,4],[7,8],[6,1]]];let si=0;
  const fit=s=>s.map(p=>clampBox(p,box,.6).map(Math.round));
  function draw(){
    B.clear();
    if(same(A,Bp)||same(Bp,C)){}
    B.arrow(A,Bp,COL.vec,4.5);B.arrow(Bp,C,COL.vec2,4.5);
    B.midLabel(A,Bp,'AB',{col:COL.vec,size:19,vec:true},-22);B.midLabel(Bp,C,'BC',{col:COL.vec2,size:19,vec:true},-22);
    if(showSum&&!same(A,C)){B.arrow(A,C,COL.eq,5);B.midLabel(A,C,'AC',{col:COL.eq,size:20,vec:true},22)}
    [A,Bp,C].forEach(p=>B.dot(p,COL.navy,4));
    ptLab(B,A,'A',[Bp,C]);ptLab(B,Bp,'B',[A,C]);ptLab(B,C,'C',[A,Bp]);
    hs.forEach(h=>h.place());
    const d1=vdif(Bp,A),d2=vdif(C,Bp),d=vdif(C,A);
    st.innerHTML=`התזוזה ${vecHTML('AB')}: ${mv(d1)} · התזוזה ${vecHTML('BC','c-vec2')}: ${mv(d2)}<br>`+
      (showSum?(same(A,C)?`המטיילת חזרה לנקודת ההתחלה! התזוזה הכוללת היא וקטור האפס.`:`<b class="c-eq">התזוזה הכוללת</b> ${vecHTML('AC','c-eq')}: ${mv(d)}. <span class="m">${vecHTML('AB')} + ${vecHTML('BC','c-vec2')} = ${vecHTML('AC','c-eq')}</span>`)
       :'מה התזוזה הכוללת מ־ <span class="m">A</span> אל <span class="m">C</span>? חשבו, ואז לחצו על "הצגת התזוזה הכוללת".');
  }
  function build(slot){
    const g=gridBox(slot);box=g.box;const svg=mkSvg(slot,g.H);B=new Board(svg,box);
    [A,Bp,C]=fit(sets[si]);
    const mk=(get,set)=>B.handle(get,p=>{set(clampBox(p,box,.6).map(Math.round));draw()},{snap:true});
    hs=[mk(()=>A,p=>A=p),mk(()=>Bp,p=>Bp=p),mk(()=>C,p=>C=p)];draw();
  }
  w.querySelector('[data-a=sum]').onclick=e=>{showSum=!showSum;e.currentTarget.textContent=showSum?'הסתרת התזוזה הכוללת':'הצגת התזוזה הכוללת';draw()};
  w.querySelector('[data-a=rnd]').onclick=()=>{si=(si+1)%sets.length;[A,Bp,C]=fit(sets[si]);draw()};
  return {build};
})();

/* ---------- W2: parallelogram rule ---------- */
const W2=(()=>{
  const w=document.getElementById('w2'),st=w.querySelector('.status');let B,box,O,U,Vv,mode='raw',hs=[],anim=1,raf=0;
  function draw(){
    B.clear();const v=vdif(Vv,O),S=vsum(U,v);
    if(mode==='par'){const poly=[O,U,S,Vv].map(p=>B.P(p).join(',')).join(' ');el('polygon',{points:poly,fill:'rgba(108,99,255,.06)',stroke:'none'},B.dl)}
    if(mode==='tri1'){ // the copy of v slides from O to the head of u
      const t=anim,T0=lerp(O,U,t),T1=vsum(T0,v);
      if(t<1)B.arrow(O,Vv,COL.vec2,4.5,{op:.25});
      B.arrow(T0,T1,COL.vec2,4,{dash:'8 6'});if(t>=1)B.midLabel(T0,T1,'v',{col:COL.vec2,size:18,vec:true},-18)}
    if(mode==='sum'||mode==='par'){B.arrow(U,S,COL.vec2,3.5,{dash:'8 6',op:mode==='par'?.75:1});B.midLabel(U,S,'v',{col:COL.vec2,size:18,vec:true},-18)}
    if(mode==='par'){B.arrow(Vv,S,COL.vec,3.5,{dash:'8 6',op:.75});B.midLabel(Vv,S,'u',{col:COL.vec,size:18,vec:true},18)}
    B.arrow(O,U,COL.vec,4.5);if(!(mode==='tri1'&&anim<1))B.arrow(O,Vv,COL.vec2,4.5);
    B.midLabel(O,U,'u',{col:COL.vec,size:19,vec:true},-18);B.midLabel(O,Vv,'v',{col:COL.vec2,size:19,vec:true},18);
    if((mode==='sum'||mode==='par')&&!same(S,O)){B.arrow(O,S,COL.eq,5);B.midLabel(O,S,'u + v',{col:COL.eq,size:18,vec:false},-24)}
    hs.forEach(h=>h.place());
    st.innerHTML=mode==='raw'?`שני הווקטורים יוצאים מאותה נקודה. תחילת ${V('v','c-vec2')} <b>אינה</b> על סוף ${V('u','c-vec')} — ולכן אי אפשר לחבר אותם לפי ההגדרה. מה עושים? לחצו על שלב 2.`
      :mode==='tri1'?`מזיזים את ${V('v','c-vec2')} בהזזה מקבילה — זה עדיין אותו וקטור — עד שהתחלה שלו נמצאת על סוף ${V('u','c-vec')}. עכשיו אפשר לחבר לפי ההגדרה. לחצו על שלב 3.`
      :mode==='sum'?`לפי ההגדרה: הסכום יוצא מתחילת ${V('u','c-vec')} ומגיע לסוף ${V('v','c-vec2')}. זה הווקטור <span class="m c-eq">${V('u')} + ${V('v')}</span>.`
      :`שימו לב לצורה: <b>מקבילית</b>! הסכום <span class="m c-eq">${V('u')} + ${V('v')}</span> הוא האלכסון שלה, שיוצא מהנקודה המשותפת.`;
  }
  function play(){cancelAnimationFrame(raf);const t0=performance.now();const step=now=>{anim=Math.min(1,(now-t0)/1400);anim=anim<.5?2*anim*anim:1-Math.pow(-2*anim+2,2)/2;draw();if(now-t0<1400)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
  function build(slot){
    const g=gridBox(slot);box=g.box;const svg=mkSvg(slot,g.H);B=new Board(svg,box);
    if(g.ph){O=[1,1];U=U&&U[0]<=9?U:[6,2];Vv=Vv&&Vv[0]<=9?Vv:[2,5]}else{O=[2,1];U=U||[8,2];Vv=Vv||[4,5]}
    const ok=(p,which)=>{const u=which==='U'?vdif(p,O):vdif(U,O),v=which==='V'?vdif(p,O):vdif(Vv,O);const S=vsum(vsum(O,u),v);return S[0]>=box.x0+.5&&S[0]<=box.x1-.5&&S[1]>=box.y0+.5&&S[1]<=box.y1-.5};
    hs=[B.handle(()=>U,p=>{p=clampBox(p,box,.6).map(Math.round);if(ok(p,'U')&&!same(p,O)){U=p;anim=1;draw()}},{snap:true}),
        B.handle(()=>Vv,p=>{p=clampBox(p,box,.6).map(Math.round);if(ok(p,'V')&&!same(p,O)){Vv=p;anim=1;draw()}},{snap:true})];
    draw();
  }
  w.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{mode=b.dataset.a;w.querySelectorAll('[data-a]').forEach(x=>x.classList.toggle('on',x===b));if(mode==='tri1'){anim=0;play()}else draw()});
  return {build};
})();

/* ---------- W3: chain / polygon rule ---------- */
const W3=(()=>{
  const w=document.getElementById('w3'),st=w.querySelector('.status');let B,box,P=[],hs=[],showS=false;
  const setsW=[[[1,1],[4,3],[6,7],[9,6],[13,2]],[[2,2],[3,6],[8,8],[12,5],[9,2]],[[1,4],[5,8],[10,7],[13,3],[7,1]]];
  const setsP=[[[1,1],[2,5],[5,8],[8,6],[8,2]],[[1,2],[2,7],[6,9],[9,5],[6,1]],[[1,5],[4,9],[8,7],[9,3],[4,1]]];let si=0;
  const cols=[COL.vec,COL.vec2,COL.dir,COL.len],names=['AB','BC','CD','DE'],L='ABCDE';
  const fit=i=>(box.x1<16?setsP:setsW)[i].map(p=>clampBox(p,box,.6).map(Math.round));
  function draw(){
    B.clear();
    for(let i=0;i<4;i++)if(!same(P[i],P[i+1])){B.arrow(P[i],P[i+1],cols[i],4);B.midLabel(P[i],P[i+1],names[i],{col:cols[i],size:17,vec:true},-18)}
    const closed=same(P[0],P[4]);
    if(showS&&!closed){B.arrow(P[0],P[4],COL.eq,5.5);B.midLabel(P[0],P[4],'AE',{col:COL.eq,size:19,vec:true},20)}
    P.forEach((p,i)=>{B.dot(p);const nb=[P[i-1],P[i+1]].filter(Boolean);ptLab(B,p,closed&&i===4?'A = E':closed&&i===0?'':L[i],nb.length?nb:[P[1]])});
    hs.forEach(h=>h.place());
    st.innerHTML=!showS?`מתחילים ב־ <span class="m">A</span>, ממשיכים ל־ <span class="m">B</span>, <span class="m">C</span>, <span class="m">D</span> ומסיימים ב־ <span class="m">E</span>. איזה וקטור הוא הסכום של ארבעתם? חשבו — ואז לחצו על "הצגת הסכום".`
      :closed?`הנקודות <span class="m">A</span> ו־ <span class="m">E</span> מתלכדות — המסלול חזר להתחלה. על המקרה הזה — ביישומון הבא, למטה.`
      :`<span class="m">${vecHTML('AB')} + ${vecHTML('BC','c-vec2')} + ${vecHTML('CD','c-dir')} + ${vecHTML('DE','c-len')} = ${vecHTML('AE','c-eq')}</span><br>גררו את הנקודות: הסכום תלוי רק בנקודת ההתחלה ובנקודת הסיום.`;
  }
  function build(slot){
    const g=gridBox(slot);box=g.box;const svg=mkSvg(slot,g.H);B=new Board(svg,box);
    if(!P.length||P.some(p=>p[0]>box.x1||p[1]>box.y1))P=fit(si);
    hs=[1,2,3,4].map(i=>B.handle(()=>P[i],p=>{P[i]=clampBox(p,box,.6).map(Math.round);draw()},{snap:true}));draw();
  }
  w.querySelector('[data-a=sum]').onclick=e=>{showS=!showS;e.currentTarget.textContent=showS?'הסתרת הסכום':'הצגת הסכום';draw()};
  w.querySelector('[data-a=rnd]').onclick=()=>{si=(si+1)%3;P=fit(si);draw()};
  return {build};
})();

/* ---------- W3z: walk along a closed path → the zero vector ---------- */
const W3z=(()=>{
  const w=document.getElementById('w3z'),st=w.querySelector('.status');let B,t=0,raf=0;
  const A=[1,1],Bq=[8,2],C=[4,6],pts=[A,Bq,C,A],names=['AB','BC','CA'],cols=[COL.vec,COL.vec2,COL.dir];
  function draw(){
    B.clear();const cen=[13/3,3];
    for(let i=0;i<3;i++){if(t<=i)break;const k=Math.min(1,t-i),end=lerp(pts[i],pts[i+1],k);
      if(k>=1){B.arrow(pts[i],pts[i+1],cols[i],4.5);B.midLabel(pts[i],pts[i+1],names[i],{col:cols[i],size:18,vec:true},-18)}
      else B.seg(pts[i],end,cols[i],4.5)}
    if(t>=3){const [x,y]=B.P(A);el('circle',{cx:x,cy:y,r:18,fill:'rgba(22,147,90,.15)',stroke:COL.eq,'stroke-width':3},B.dl)}
    [['A',A],['B',Bq],['C',C]].forEach(([nm,p])=>{B.dot(p);lab(B,p,nm,cen,18,20)});
    if(t>0&&t<3){const i=Math.floor(t),pos=lerp(pts[i],pts[i+1],t-i);const [x,y]=B.P(pos);el('circle',{cx:x,cy:y,r:9,fill:'#FFB547',stroke:'#fff','stroke-width':3},B.dl)}
    st.innerHTML=t===0?`מתחילים בנקודה <span class="m">A</span>. לחצו על "יוצאים לדרך".`
      :t<3?`הולכים: מ־ <span class="m">A</span> אל <span class="m">B</span>, משם אל <span class="m">C</span>, ומשם אל <span class="m">A</span>…`
      :`<b class="c-eq">חזרנו בדיוק לנקודת ההתחלה!</b> התזוזה הכוללת היא מ־ <span class="m">A</span> אל <span class="m">A</span> — כלומר אין תזוזה בכלל.<br><span class="m">${V('AB')} + ${V('BC')} + ${V('CA')} = ${V('AA')} = ${V('0')}</span>`;
  }
  w.querySelector('[data-a=go]').onclick=()=>{cancelAnimationFrame(raf);const t0=performance.now();const step=now=>{t=Math.min(3,(now-t0)/1100);draw();if(t<3)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
  w.querySelector('[data-a=reset]').onclick=()=>{cancelAnimationFrame(raf);t=0;draw()};
  function build(slot){const W=slot.clientWidth;const svg=mkSvg(slot,Math.min(280,W*.62));B=new Board(svg,{x0:-.5,x1:9.5,y0:-.3,y1:7,grid:false});draw()}
  return {build};
})();

/* ---------- W4: subtraction, step by step ---------- */
const W4=(()=>{
  const O=[4,1],U=[9,4],Vv=[2,5],v=vdif(Vv,O),N=vdif(O,v),D=vsum(U,vmul(-1,v));
  const steps=[
    `שני הווקטורים ${V('u','c-vec')} ו־ ${V('v','c-vec2')} יוצאים מאותה נקודה. רוצים לחשב <span class="m">${V('u')} − ${V('v')}</span>.`,
    `<b>הנגדי של ${V('v')}:</b> הווקטור <span class="m c-vec2">−${V('v')}</span> — אותו אורך כמו ${V('v')}, בכיוון ההפוך.`,
    `<span class="m">${V('u')} − ${V('v')} = ${V('u')} + (−${V('v')})</span>. כדי לחבר לפי ההגדרה, <b>מזיזים</b> את <span class="m">−${V('v')}</span> כך שיתחיל בסוף של ${V('u')}.`,
    `<b>מחברים:</b> מתחילת ${V('u')} עד סוף <span class="m">−${V('v')}</span>. זה הווקטור <span class="m c-dir">${V('u')} − ${V('v')}</span>.`,
    `<b>תגלית:</b> אותו וקטור בדיוק מחבר את <b>הסוף של ${V('v')}</b> אל <b>הסוף של ${V('u')}</b>. זו דרך קיצור: כששני וקטורים יוצאים מאותה נקודה, ההפרש הולך מסוף המחוסר לסוף הראשון.`,
  ];
  function draw(B,k){
    B.arrow(O,U,COL.vec,4.5);B.midLabel(O,U,'u',{col:COL.vec,size:19,vec:true},k>=3?20:-18);
    B.arrow(O,Vv,COL.vec2,4.5);B.midLabel(O,Vv,'v',{col:COL.vec2,size:19,vec:true},18);
    if(k===1||k===2){B.arrow(O,N,COL.vec2,3.5,{dash:'8 6'});B.midLabel(O,N,'−v',{col:COL.vec2,size:18},18)}
    if(k>=2){B.arrow(U,D,COL.vec2,3.5,{dash:'8 6',op:k>=4?.45:1});B.midLabel(U,D,'−v',{col:COL.vec2,size:18},-18)}
    if(k===2){el('path',{d:`M${B.P(lerp(O,N,.6)).join(',')} Q${B.P([6,0]).join(',')} ${B.P(lerp(U,D,.35)).join(',')}`,fill:'none',stroke:'#9aa7bd','stroke-width':2,'stroke-dasharray':'3 5'},B.dl)}
    if(k>=3){B.arrow(O,D,COL.dir,5,{op:k>=4?.45:1});B.midLabel(O,D,'u − v',{col:COL.dir,size:17},-20)}
    if(k>=4){B.arrow(Vv,U,COL.dir,5);B.midLabel(Vv,U,'u − v',{col:COL.dir,size:17},-20)}
    B.dot(O);B.text(B.X(O[0])-6,B.Y(O[1])+20,'O',{size:17});
  }
  return Stepper('w4',{box:{x0:-.3,x1:12.6,y0:-2.6,y1:6},steps,draw,h:320});
})();

/* ---------- W5: scalar multiplication ---------- */
const W5=(()=>{
  const w=document.getElementById('w5'),st=w.querySelector('.status'),kr=document.getElementById('kRange'),kv=document.getElementById('kVal');
  let B,box,k=2,vi=0;const VS=[[2,1],[1,2],[2,-1],[-2,1]];
  const kTxt=k=>(k===.5?'½':k===-.5?'−½':String(k).replace('-','−'));
  function draw(){
    B.clear();const a=VS[vi];const T1=[box.x0+(box.x1-box.x0)/2-a[0]/2,box.y1-2.2-Math.max(0,a[1])+ (a[1]<0?0:0)];
    // a on the upper row, k·a centered on the lower row
    const yA=box.y1-2,yK=(box.y1+box.y0)/2-1.2;
    const tA=[(box.x0+box.x1)/2-a[0]/2,yA-a[1]/2],hA=vsum(tA,a);
    B.arrow(tA,hA,COL.vec,4.5);B.midLabel(tA,hA,'u',{col:COL.vec,size:19,vec:true},-18);
    const ka=vmul(k,a),tK=[(box.x0+box.x1)/2-ka[0]/2,yK-ka[1]/2],hK=vsum(tK,ka);
    if(k!==0){B.arrow(tK,hK,COL.len,5);const lb=kTxt(k)+'u';B.midLabel(tK,hK,lb,{col:COL.len,size:19,vec:false},20)}
    else{B.dot(tK,COL.len,6);B.text(B.X(tK[0]),B.Y(tK[1])+22,'0',{col:COL.len,size:19,vec:true})}
    const La=Math.hypot(...a);
    let msg;
    if(k===0)msg=`כאשר <span class="m">k = 0</span> מקבלים את <b>וקטור האפס</b>.`;
    else if(k===1)msg=`כאשר <span class="m">k = 1</span> הווקטור לא משתנה: <span class="m">1<span class="v">u</span> = <span class="v">u</span></span>.`;
    else if(k===-1)msg=`כאשר <span class="m">k = −1</span> מקבלים את הווקטור <b>הנגדי</b>: אותו אורך, כיוון מנוגד.`;
    else if(k>1)msg=`<span class="m">k &gt; 1</span>: אותו כיוון, והווקטור <b>מתארך</b> פי ${kTxt(k)}.`;
    else if(k>0)msg=`<span class="m">0 &lt; k &lt; 1</span>: אותו כיוון, והווקטור <b>מתקצר</b>.`;
    else msg=`<span class="m">k &lt; 0</span>: הכיוון <b>מתהפך</b>, והאורך פי ${kTxt(Math.abs(k))}.`;
    st.innerHTML=msg+`<br><span class="m">|${kTxt(k)}<span class="v">u</span>| = |${kTxt(k)}| · |<span class="v">u</span>| = ${fmt(Math.abs(k)*La)}</span> &nbsp; (כאן <span class="m">|<span class="v">u</span>| = ${fmt(La)}</span>)`;
  }
  function build(slot){const W=slot.clientWidth,ph=W<520;box=ph?{x0:0,x1:14,y0:0,y1:12}:{x0:0,x1:20,y0:0,y1:10};const svg=mkSvg(slot,ph?W*.86:340);B=new Board(svg,box);draw()}
  kr.addEventListener('input',()=>{k=+kr.value;kv.textContent=kTxt(k);draw()});
  w.querySelector('[data-a=other]').onclick=()=>{vi=(vi+1)%VS.length;draw()};
  return {build};
})();

/* ---------- W8: expressing vectors in a parallelogram ---------- */
const W8=(()=>{
  const w=document.getElementById('w8'),st=w.querySelector('.status'),tb=document.getElementById('w8targets');
  let B,ti=-1;const P={A:[0,0],B:[6,1],D:[2,4]};P.C=vsum(P.B,vdif(P.D,P.A));P.M=vmul(.5,vsum(P.B,P.C));
  const a=V('a','c-vec'),b=V('b','c-vec2');
  const T=[
    {n:'AC',path:[['A','B','a'],['B','C','b']],txt:`${M(`${V('AC','c-eq')} = ${V('AB')} + ${V('BC')}`)}<br>${M(`${V('AB')} = ${a}`)}, ${M(`${V('BC')} = ${V('AD')} = ${b}`)}<br>לכן ${M(`${V('AC','c-eq')} = ${a} + ${b}`)}`},
    {n:'BD',path:[['B','A','-a'],['A','D','b']],txt:`${M(`${V('BD','c-eq')} = ${V('BA')} + ${V('AD')}`)}<br>${M(`${V('BA')} = −${a}`)}, ${M(`${V('AD')} = ${b}`)}<br>לכן ${M(`${V('BD','c-eq')} = −${a} + ${b} = ${b} − ${a}`)}`},
    {n:'DB',path:[['D','A','-b'],['A','B','a']],txt:`${M(`${V('DB','c-eq')} = ${V('DA')} + ${V('AB')}`)}<br>לכן ${M(`${V('DB','c-eq')} = −${b} + ${a} = ${a} − ${b}`)} — הנגדי של ${V('BD')}.`},
    {n:'AM',path:[['A','B','a'],['B','M','½b']],txt:`${M(`${V('AM','c-eq')} = ${V('AB')} + ${V('BM')}`)}<br>${M(`${V('BM')} = ½${V('BC')} = ½${b}`)}, כי ${M('M')} אמצע ${M('BC')}<br>לכן ${M(`${V('AM','c-eq')} = ${a} + ½${b}`)}`},
    {n:'DM',path:[['D','C','a'],['C','M','-½b']],txt:`${M(`${V('DM','c-eq')} = ${V('DC')} + ${V('CM')}`)}<br>${M(`${V('DC')} = ${a}`)}, ${M(`${V('CM')} = −½${b}`)}<br>לכן ${M(`${V('DM','c-eq')} = ${a} − ½${b}`)}`},
  ];
  function renderT(){tb.innerHTML=T.map((t,i)=>`<button class="b ${i===ti?'on':''}" data-t="${i}">${V(t.n)}</button>`).join('')}
  let ph=2,tm=[];tb.addEventListener('click',e=>{const bt=e.target.closest('[data-t]');if(!bt)return;ti=+bt.dataset.t;renderT();tm.forEach(clearTimeout);ph=0;draw();tm=[setTimeout(()=>{ph=1;draw()},900),setTimeout(()=>{ph=2;draw()},1800)]});
  function draw(){
    B.clear();const pts=['A','B','C','D'].map(n=>P[n]);
    el('polygon',{points:pts.map(p=>B.P(p).join(',')).join(' '),fill:'rgba(108,99,255,.05)',stroke:'#9aa7bd','stroke-width':2},B.dl);
    if(ti<0){B.arrow(P.A,P.B,COL.vec,4.5);B.midLabel(P.A,P.B,'a',{col:COL.vec,size:19,vec:true},18);
      B.arrow(P.A,P.D,COL.vec2,4.5);B.midLabel(P.A,P.D,'b',{col:COL.vec2,size:19,vec:true},-18)}
    else{const t=T[ti];
      t.path.forEach(([p,q,lb],k)=>{if(k>=ph)return;const c=lb.includes('a')?COL.vec:COL.vec2;B.arrow(P[p],P[q],c,4,{dash:'9 6'});B.midLabel(P[p],P[q],lb.replace('-','−'),{col:c,size:17},lb.includes('a')?18:-18)});
      B.arrow(P[t.n[0]],P[t.n[1]],COL.eq,5.5)}
    const cen=vmul(.25,vsum(vsum(P.A,P.B),vsum(P.C,P.D)));
    ['A','B','C','D'].forEach(n=>{B.dot(P[n]);lab(B,P[n],n,cen,18,20)});
    B.dot(P.M,COL.navy,5);lab(B,P.M,'M',cen,18,20);
    st.innerHTML=ti<0?`בחרו וקטור. קודם הוא יופיע בירוק — ואחר כך, צלע אחר צלע, הדרך שבונה אותו.`:ph<2?`איך מגיעים מ־ <span class="m">${T[ti].n[0]}</span> אל <span class="m">${T[ti].n[1]}</span> לאורך הצלעות?`:T[ti].txt;
  }
  function build(slot){const W=slot.clientWidth;const svg=mkSvg(slot,Math.min(330,W*.7));B=new Board(svg,{x0:-1.2,x1:9.2,y0:-1.1,y1:5.6,grid:false});draw()}
  renderT();
  return {build};
})();
const WIDGETS={w1:W1,w2:W2,w3:W3,w3z:W3z,w4:W4,w5:W5,w8:W8};

// enrichment figure: k(u + v) = ku + kv (similar triangles)
(()=>{const f=document.getElementById('l2dist');if(!f)return;const svg=el('svg',{viewBox:'0 0 420 200',style:'max-width:440px;width:100%;display:block;margin:auto'});
  const B=new Board(svg,{x0:-.5,x1:10.5,y0:-.6,y1:4.6,grid:false});const O=[0,0],u=[3,0],v=[1,1.6],k=2;
  const P1=u,P2=vsum(u,v),Q1=vmul(k,u),Q2=vmul(k,vsum(u,v));
  B.arrow(O,Q1,COL.vec,3,{op:.35});B.arrow(Q1,Q2,COL.vec2,3,{op:.35});B.arrow(O,Q2,COL.eq,3,{op:.35});
  B.arrow(O,P1,COL.vec,4);B.arrow(P1,P2,COL.vec2,4);B.arrow(O,P2,COL.eq,4);
  B.midLabel(O,P1,'u',{col:COL.vec,size:16,vec:true},16);B.midLabel(P1,P2,'v',{col:COL.vec2,size:16,vec:true},-14);
B.text(B.X(4.6),B.Y(0)+16,'2u',{col:COL.vec,size:16});B.text(B.X(7.4),B.Y(1.6),'2v',{col:COL.vec2,size:16});
  B.text(B.X(3.6),B.Y(3.2),'2(u + v)',{col:COL.eq,size:16});f.appendChild(svg)})();

// commutativity figure: u then v, or v then u — same corner
(()=>{const f=document.getElementById('l2comm');if(!f)return;const svg=el('svg',{viewBox:'0 0 420 270',style:'max-width:440px;width:100%;display:block;margin:auto'});
  const B=new Board(svg,{x0:-.8,x1:9.8,y0:-.8,y1:6,grid:false});const O=[0,0],U=[6,1],Vv=[2,3.6],S=vsum(U,vdif(Vv,O));
  el('polygon',{points:[O,U,S,Vv].map(p=>B.P(p).join(',')).join(' '),fill:'rgba(108,99,255,.06)',stroke:'none'},B.dl);
  B.arrow(O,U,COL.vec,4);B.arrow(U,S,COL.vec2,4);B.arrow(O,Vv,COL.vec2,4,{dash:'8 6'});B.arrow(Vv,S,COL.vec,4,{dash:'8 6'});
  B.midLabel(O,U,'u',{col:COL.vec,size:18,vec:true},16);B.midLabel(U,S,'v',{col:COL.vec2,size:18,vec:true},-16);
  B.midLabel(O,Vv,'v',{col:COL.vec2,size:18,vec:true},16);B.midLabel(Vv,S,'u',{col:COL.vec,size:18,vec:true},-16);
  const [x,y]=B.P(S);el('circle',{cx:x,cy:y,r:12,fill:'rgba(22,147,90,.18)',stroke:COL.eq,'stroke-width':3},B.dl);
  B.text(x+4,y-24,'אותה נקודה!',{col:COL.eq,size:15});B.dot(O);B.text(B.X(0)-10,B.Y(0)+16,'O',{size:16});f.appendChild(svg)})();

// opposite vector figure: AB there, BA back
(()=>{const f=document.getElementById('l2neg');if(!f)return;const svg=el('svg',{viewBox:'0 0 420 180',style:'max-width:440px;width:100%;display:block;margin:auto'});
  const B=new Board(svg,{x0:-1,x1:10,y0:-1.6,y1:3.2,grid:false});const A=[0,1],Bq=[8,2],A2=[0,0],B2=[8,1];
  B.arrow(A,Bq,COL.vec,4.5);B.midLabel(A,Bq,'u = AB',{col:COL.vec,size:17},-18);
  B.arrow(B2,A2,COL.len,4.5);B.midLabel(B2,A2,'−u = BA',{col:COL.len,size:17},-20);
  [[A,'A',[-16,-4]],[Bq,'B',[16,-4]]].forEach(([p,n,o])=>{B.dot(p);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19})});
  [[A2,'A',[-16,4]],[B2,'B',[16,4]]].forEach(([p,n,o])=>{B.dot(p,'#9aa7bd');B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:17,col:'#7D8BA6'})});
  f.appendChild(svg)})();
