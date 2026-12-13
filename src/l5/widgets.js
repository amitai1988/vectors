/* ================= lesson 5 widgets ================= */
const gBox=slot=>{const W=slot.clientWidth,ph=W<520;return {ph,box:ph?{x0:0,x1:10,y0:0,y1:10}:{x0:0,x1:16,y0:0,y1:9},H:ph?W*1.0:360}};
// a long line through p in direction d, clipped by the svg itself
const longLine=(B,p,d,col='#9aa7bd')=>B.seg(vsum(p,vmul(-40,d)),vsum(p,vmul(40,d)),col,1.6,'6 6');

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

/* ---------- W2: two vectors span a plane ---------- */
const W2=(()=>{
  const pr=(u,v)=>[u+.62*v,.42*v];              // oblique view of a horizontal plane
  const O=pr(0,0),A=pr(3,0),Bv=pr(0,2.6),C=pr(4.5,2.6),D=[1.4,3.6];
  const vA='<span class="v c-vec">a</span>',vB='<span class="v c-vec2">b</span>',vC='<span class="v c-eq">c</span>',vD='<span class="v c-len">d</span>';
  return Stepper('w2',{box:{x0:-1.4,x1:8.6,y0:-.9,y1:4.3},h:290,
    steps:[
      `${vA} ו־ ${vB} אינם תלויים. הם <b>פורשים מישור</b> (המשטח הכחול): כל וקטור שנמצא במישור הזה נבנה מהם.`,
      `${vC} נמצא <b>באותו מישור</b>. בונים אותו מ־ ${vA} ומ־ ${vB}, חץ אחרי חץ:<div class="mline"><span class="m">${vC} = 1.5${vA} + ${vB}</span></div>לכן ${vA}, ${vB}, ${vC} <b>תלויים לינארית</b>.`,
      `${vD} <b>יוצא מהמישור</b>. שום צירוף של ${vA} ו־ ${vB} לא יגיע אליו, כי הם תמיד נשארים במישור.<br>לכן ${vA}, ${vB}, ${vD} <b>אינם תלויים</b>.`],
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
/* ---------- box steppers: the box redrawn for each step; the written steps pile up one under the other (teacher's note) ---------- */
function BoxSteps(id,steps){
  const w=document.getElementById(id),st=w.querySelector('.status'),list=w.querySelector('.steplist'),slot=w.querySelector('.slot');let k=0,all=false;
  const nb=w.querySelector('[data-a=next]'),pb=w.querySelector('[data-a=prev]'),rb=w.querySelector('[data-a=reset]');
  const ab=document.createElement('button');ab.className='b';rb.after(ab);
  function render(){slot.innerHTML='';slot.appendChild(boxFig(steps[k].fig));
    const one=(s,i)=>`<div class="stp ${i===k?'cur':''}"><b>${i+1}</b><div>${s.t}</div></div>`;
    list.innerHTML=(all?steps:steps.slice(0,k+1)).map(one).join('');
    nb.disabled=k>=steps.length-1;pb.disabled=k<=0;st.textContent=`שלב ${k+1} מתוך ${steps.length}`;ab.textContent=all?'רק השלב הנוכחי':'📜 כל השלבים'}
  nb.onclick=()=>{if(k<steps.length-1){k++;render()}};pb.onclick=()=>{if(k>0){k--;render()}};rb.onclick=()=>{k=0;render()};ab.onclick=()=>{all=!all;render()};
  render();
  return {build(){render()}};
}
const vA='<span class="v c-vec">a</span>',vB='<span class="v c-vec2">b</span>',vC='<span class="v c-dir">c</span>';
const ML4=t=>`<div class="mline"><span class="m">${t}</span></div>`;
const EQ4=(...l)=>`<div class="mline">${EQS(...l)}</div>`;
const W8=BoxSteps('w8',(()=>{const P=[['A','C',COL.vec,'AC',[12,14]],['A',"B'",COL.vec2,"AB'",[-4,-16]],['A',"D'",COL.dir,"AD'",[-24,0]]];return [
  {t:`בתיבה נסמן:${EQ4(V('AB')+' = '+vA,V('AD')+' = '+vB,V("AA'")+' = '+vC)}`,fig:{vecs:true}},
  {t:`מביעים את הווקטורים היוצאים מ־${M('A')}:${EQ4(V('AC')+' = '+vA+' + '+vB,V("AB'")+' = '+vA+' + '+vC,V("AD'")+' = '+vB+' + '+vC)}`,fig:{path:P}},
  {t:`מנסים לבנות את אחד מהווקטורים על ידי השניים האחרים. לדוגמה, נבנה את ${V("AD'")} מ־${V('AC')} ומ־${V("AB'")}:${ML4(V("AD'")+' = k'+V('AC')+' + t'+V("AB'"))}`,fig:{path:P}},
  {t:`מסדרים את אגף ימין לפי ${vA}, ${vB}, ${vC}:${ML4('k('+vA+' + '+vB+') + t('+vA+' + '+vC+')')}נסדר את האגף לפי רכיבים:${ML4('= (k + t)'+vA+' + k'+vB+' + t'+vC)}`,fig:{path:P}},
  {t:`נביע את הווקטור ${V("AD'")}:${ML4(V("AD'")+' = 0'+vA+' + 1'+vB+' + 1'+vC)}ועכשיו, לפי יחידות ההצגה, נשווה מקדמים:${EQ4('k + t = 0','k = 1','t = 1')}`,fig:{path:P}},
  {t:`ממשוואות 2 ו־3 מקבלים:${ML4('k = 1')}${ML4('t = 1')}אבל תוצאה זו סותרת את משוואה 1, ולכן ${M("A, C, B', D'")} <b>לא</b> במישור אחד.`,fig:{path:P,plane:['A','C',"B'"],planeCol:'rgba(255,107,107,.14)'}},
]})());
const W9=BoxSteps('w9',(()=>{const pts={M:[[1,0,.5],[16,4]],N:[[0,1,.5],[-16,0]]};const P=[['A','M',COL.vec,'AM',[10,14]],['A','N',COL.vec2,'AN',[-22,4]],['A',"C'",COL.dir,"AC'",[-4,-16]]];return [
  {t:`מביעים את הווקטורים היוצאים מ־${M('A')}:${EQ4(V('AM')+' = '+vA+' + ½'+vC,V('AN')+' = '+vB+' + ½'+vC,V("AC'")+' = '+vA+' + '+vB+' + '+vC)}`,fig:{pts,path:P}},
  {t:`מנסים לבנות את אחד מהווקטורים על ידי השניים האחרים. לדוגמה, נבנה את ${V("AC'")} מ־${V('AM')} ומ־${V('AN')}:${ML4(V("AC'")+' = k'+V('AM')+' + t'+V('AN'))}`,fig:{pts,path:P}},
  {t:`מסדרים את אגף ימין לפי ${vA}, ${vB}, ${vC}:${ML4('k('+vA+' + ½'+vC+') + t('+vB+' + ½'+vC+')')}נסדר את האגף לפי רכיבים:${ML4('= k'+vA+' + t'+vB+' + (½k + ½t)'+vC)}`,fig:{pts,path:P}},
  {t:`נביע את הווקטור ${V("AC'")}:${ML4(V("AC'")+' = 1'+vA+' + 1'+vB+' + 1'+vC)}ועכשיו, לפי יחידות ההצגה, נשווה מקדמים:${EQ4('k = 1','t = 1','½k + ½t = 1')}`,fig:{pts,path:P}},
  {t:`ממשוואות 1 ו־2 מקבלים:${ML4('k = 1')}${ML4('t = 1')}תוצאה זו מקיימת גם את משוואה 3:${ML4('½ + ½ = 1 ✓')}ולכן ${M("A, M, C', N")} <b>במישור אחד</b>: מעוין שחותך את התיבה באלכסון.`,fig:{pts,plane:['A','M',"C'",'N'],path:P}},
]})());
const WIDGETS={w2:W2,w3:W3,w8:W8,w9:W9};

// static figures
(()=>{
  document.getElementById('l5e1').appendChild(boxFig({pts:{},path:[['A','B',COL.vec,'',null],['A','D',COL.vec2,'',null],['A',"A'",COL.len,'',null]]}));
  document.getElementById('l5e2').appendChild(boxFig({plane:['A','B',"C'","D'"]}));
})();
