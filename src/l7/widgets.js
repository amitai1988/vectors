/* ================= lesson 7 widgets: scalar product ================= */
const cosd=d=>Math.cos(d*Math.PI/180),sind=d=>Math.sin(d*Math.PI/180);

/* ---------- W1: slide AB until it starts at B ---------- */
const W1=(()=>{
  const w=document.getElementById('w1'),st=w.querySelector('.status'),sl=document.getElementById('w1s');let B;
  // the angle at B is exactly 50°
  const Bq=[5.4,1.2],A=[.6,1.2+4.8*Math.tan(20*Math.PI/180)*-1+0],dA=Math.atan2(A[1]-Bq[1],A[0]-Bq[0]),C=[Bq[0]+4.2*Math.cos(dA-50*Math.PI/180),Bq[1]+4.2*Math.sin(dA-50*Math.PI/180)];
  function draw(){const t=+sl.value/100,d=vdif(Bq,A),P=vsum(A,vmul(t,d)),Q=vsum(Bq,vmul(t,d));B.clear();
    B.seg(A,C,'#9aa7bd',2);B.seg(A,Bq,'#9aa7bd',2);
    arcAt(Bq,A,C,'50°',{r:26,c:'#7d8ba6',lr:18,size:15})(B);
    if(t>=1)arcAt(Bq,Q,C,'130°',{r:40,lr:24})(B);
    B.arrow(Bq,C,COL.vec2,4.5);B.midLabel(Bq,C,'BC',{col:COL.vec2,size:18,vec:true},18);
    B.arrow(P,Q,COL.vec,4.5);B.midLabel(P,Q,'AB',{col:COL.vec,size:18,vec:true},20);
    ptLab(B,A,'A',[Bq,C]);ptLab(B,C,'C',[A,Bq]);B.text(B.X(Bq[0])-2,B.Y(Bq[1])+20,'B',{size:19});[A,Bq,C].forEach(p=>B.dot(p));
    st.innerHTML=TX(t>=1?'עכשיו שניהם יוצאים מ־ $B$. <b>הזווית בין [AB:1] ל־ [BC:2] היא $130°$</b>, ולא $50°$:$$180° − 50° = 130°$$':t>0?'ממשיכים להזיז, עד שהזנב של [AB:1] מגיע ל־ $B$.':'הזיזו את הסליידר עד הסוף.')}
  sl.addEventListener('input',()=>{if(B)draw()});
  return {build(slot){const W=slot.clientWidth,svg=mkSvg(slot,Math.min(W*.62,330));B=new Board(svg,{x0:-.4,x1:11,y0:-1.6,y1:5.6,grid:false});draw()}};
})();

/* ---------- W3: the sign of u·v ---------- */
const W3=(()=>{
  const w=document.getElementById('w3'),st=w.querySelector('.status');let B,h,deg=40,len=3.5,was=false;const LU=4,O=[0,0];
  function draw(){const v=[len*cosd(deg),len*sind(deg)],val=LU*len*cosd(deg),z=deg===90;B.clear();
    if(z)rightAt(O,[1,0],[0,1],16,COL.eq)(B);else if(deg>0&&deg<180)arcAt(O,[1,0],v,deg+'°',{r:34,lr:26,c:val>0?COL.len:COL.bad})(B);
    B.arrow(O,[LU,0],COL.vec,4.5);B.midLabel(O,[LU,0],'u',{col:COL.vec,size:19,vec:true},18);
    B.arrow(O,v,z?COL.eq:COL.vec2,4.5);B.midLabel(O,v,'v',{col:z?COL.eq:COL.vec2,size:19,vec:true},-20);B.dot(O);if(h)h.place();
    const c=z?'c-eq':val>0?'c-len':'c-bad';
    st.innerHTML=TX(`$$[u:1] · [v:2] = ${LU} · ${nfmt(len)} · cos ${deg}°$$$$[u:1] · [v:2] ${Math.abs(val*100-Math.round(val*100))<1e-6?'=':'≈'} ${nfmt(z?0:val)}$$`)+(z?'<b class="c-eq">הווקטורים ניצבים, והמכפלה היא 0!</b>':val>0?'הזווית <b>חדה</b>, והמכפלה <b>חיובית</b>.':'הזווית <b>קהה</b>, והמכפלה <b>שלילית</b>.').replace(/^הזווית <b>חדה/,deg===0?'<b>אותו כיוון':'הזווית <b>חדה').replace(/^הזווית <b>קהה/,deg===180?'<b>כיוונים מנוגדים':'הזווית <b>קהה');
    if(z&&!was&&typeof confetti==='function')confetti(w,26);was=z}
  function set(p){let d=Math.round(Math.atan2(Math.max(0,p[1]),p[0])*180/Math.PI/5)*5;deg=Math.max(0,Math.min(180,d));len=Math.max(1.5,Math.min(4,Math.round(Math.hypot(p[0],Math.max(0,p[1]))*2)/2));draw()}
  return {build(slot){const W=slot.clientWidth,svg=mkSvg(slot,Math.min(W*.62,330));h=null;B=new Board(svg,{x0:-5,x1:5,y0:-1.1,y1:4.9,grid:false});h=B.handle(()=>[len*cosd(deg),len*sind(deg)],set);draw()}};
})();

/* ---------- W6: the length of a median ---------- */
const TA=[1.6,4.2],TB=[0,0],TC=(()=>{const L=Math.hypot(1.6,4.2),k=6/4*L,a=Math.atan2(-4.2,-1.6)+Math.PI/3;return [TA[0]+k*Math.cos(a),TA[1]+k*Math.sin(a)]})(),TM=lerp(TB,TC,.5);
const triM=(extra=[],ask=true)=>figPoly([['A',TA],['B',TB],['C',TC]],{h:215,extra:[...extra,B=>{if(ask){B.arrow(TA,TM,COL.eq,4.2)}},pt(TM,'M',[2,20])]});
const base7=(lb='')=>[arcAt(TA,TB,TC,lb,{r:24,lr:20,size:15}),vecsOn([[TA,TB,'a',COL.vec,18],[TA,TC,'b',COL.vec2,-18]])];
const W6=PileSteps('w6',[
  '<b>הווקטורים הידועים:</b>$$[AB:1] = [a:1] // [AC:2] = [b:2]$$המספרים שנצטרך:$$[a:1]² = 4² = 16 ;; [b:2]² = 6² = 36 ;; [a:1] · [b:2] = 4 · 6 · cos 60° = 12$$',
  '<b>מביעים את [AM:e]:</b>$$[AM:e] = ½[a:1] + ½[b:2]$$',
  '<b>כותבים את האורך כשורש של המכפלה הסקלרית:</b>$$|[AM:e]| = √([AM:e]²) // = √((½[a:1] + ½[b:2])²)$$פותחים סוגריים בתוך השורש:$$= √(¼[a:1]² + ½[a:1] · [b:2] + ¼[b:2]²)$$',
  '<b>מציבים את המספרים:</b>$$= √(¼ · 16 + ½ · 12 + ¼ · 36) // = √(4 + 6 + 9)$$ולכן:$$AM = √19 ≈ 4.36$$',
],k=>k===0?triM(base7('60°'),false):triM(k===1?[vecsOn([[TA,lerp(TA,TB,.5),'½a',COL.vec,20],[lerp(TA,TB,.5),TM,'½b',COL.vec2,18]])]:base7()));

/* ---------- W7: the angle between two face diagonals of a cube ---------- */
const CU=BOX3(4,4,4),AC7=['A','C',COL.vec,'AC',[14,-12]],AB7=['A',"B'",COL.vec2,"AB'",[-18,-12]];
const W7=PileSteps('w7',[
  "<b>הווקטורים הידועים:</b> נסמן את אורך המקצוע ב־ $1$.$$[AB] = [a:1] ;; [AD] = [b:2] ;; [AA'] = [c:3]$$כל האורכים שווים 1, וכל המכפלות ביניהם 0:$$[a:1]² = [b:2]² = [c:3]² = 1 // [a:1] · [b:2] = [a:1] · [c:3] = [b:2] · [c:3] = 0$$",
  "<b>מביעים את שני האלכסונים:</b>$$[AC] = [a:1] + [b:2] ;; [AB'] = [a:1] + [c:3]$$",
  "<b>המכפלה:</b>$$[AC] · [AB'] = ([a:1] + [b:2]) · ([a:1] + [c:3])$$פותחים סוגריים:$$= [a:1]² + [a:1] · [c:3] + [b:2] · [a:1] + [b:2] · [c:3]$$$$= 1 + 0 + 0 + 0 = 1$$",
  "<b>האורכים,</b> כל אחד כשורש של המכפלה הסקלרית:$$|[AC]| = √(([a:1] + [b:2])²) // = √([a:1]² + 2[a:1] · [b:2] + [b:2]²) // = √(1 + 0 + 1) = √2$$באותו אופן:$$|[AB']| = √2$$",
  "<b>הזווית:</b>$$cos α = {1/√2 · √2} = ½ // α = 60°$$בדיקה: גם $B'C$ הוא אלכסון של פאה, ולכן המשולש $AB'C$ <b>שווה צלעות</b>.",
],k=>k===0?with3(CU,{ar:ABC3}):k===1?with3(CU,{ar:[...ABC3,['A','C',COL.eq,'',0],['A',"B'",COL.eq,'',0]]}):with3(CU,{ar:[AC7,AB7],...(k===4?{plane:['A',"B'",'C']}:{})}));
const WIDGETS={w1:W1,w3:W3,w6:W6,w7:W7};

/* ---------- figures ---------- */
put('f0',triM([arcAt(TA,TB,TC,'',{r:24,lr:20,size:15}),B=>{B.midLabel(TA,TB,'4',{size:17},16);B.midLabel(TA,TC,'6',{size:17},-16)}]));
put('f1',angFig(55,4.4,3.4,{arc:'α',tilt:12}));
put('f2',angFig(48,4.6,3.4,{arc:'α',tilt:6}));
put('f2b',angFig(60,3,4,{tilt:-8,extra:[(B,U,W)=>{B.midLabel([0,0],U,'3',{size:16,col:COL.vec},-14);B.midLabel([0,0],W,'4',{size:16,col:COL.vec2},14)}]}));
{ // three cases of the sign
  const d=document.createElement('div');d.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px';
  [[50,'זווית חדה','$[u:1] · [v:2] > 0$'],[90,'זווית ישרה','$[u:1] · [v:2] = 0$'],[130,'זווית קהה','$[u:1] · [v:2] < 0$'.replace('<','&lt;')]].forEach(([g,t,m])=>{const c=document.createElement('div');c.style.cssText='text-align:center;background:#f6f0fa;border-radius:16px;padding:8px';
    c.appendChild(angFig(g,3,2.6,{arc:g===90?false:'',right:g===90,h:150}));c.insertAdjacentHTML('beforeend',`<b>${t}</b><br>${TX(m)}`);d.appendChild(c)});put('f3',d)}
put('f4',(()=>{const svg=el('svg',{viewBox:'0 0 400 110',style:'max-width:420px;width:100%;display:block;margin:auto'}),B=new Board(svg,{x0:0,x1:9,y0:-1,y1:1.5,grid:false});B.arrow([1.4,-.2],[7.6,.6],COL.vec,4.5);B.midLabel([1.4,-.2],[7.6,.6],'u',{col:COL.vec,size:20,vec:true},-20);return svg})());
const parS=(la,lb,g,extra=[],names=true)=>{const D=[lb*cosd(g),lb*sind(g)],Bq=[la,0],C=[la+D[0],D[1]];return figPoly(names?[['A',[0,0]],['B',Bq],['C',C],['D',D]]:[['',[0,0]],['',Bq],['',C],['',D]],{h:200,pad:.9,extra:extra.map(f=>B=>f(B,{A:[0,0],B:Bq,C,D}))})};
put('f5',parS(3,2,60,[(B,P)=>{vecsOn([[P.A,P.B,'b',COL.vec2,18],[P.A,P.D,'a',COL.vec,-18]])(B);B.arrow(P.A,P.C,COL.eq,4.5);B.midLabel(P.A,P.C,'a + b',{col:COL.eq,size:16,vec:true},-18)}],false));
const sameDot=()=>{const O=[0,0],V2=[3.4,3.4],W2=[3.4,1.2];return figPoly([['',O],['',[7,0]],['',V2]],{h:215,close:false,pad:.8,extra:[B=>{B.seg([3.4,3.9],[3.4,0],'#9aa7bd',2,'6 5');rightAt([3.4,0],[7,0],[3.4,3],13,COL.len)(B);
  vecsOn([[O,[7,0],'u',COL.vec,18],[O,V2,'v',COL.vec2,-18],[O,W2,'w',COL.dir,-16]])(B);B.arrow(W2,V2,COL.eq,4.6);B.text(B.X(3.4)+38,B.Y(2.4),'v − w',{size:18,col:COL.eq})}]})};
put('f5b',sameDot());
put('f5c',(()=>{const A=[0,0],Bq=[6,0],C=[2.4,3.6];return figPoly([['',A],['',Bq],['',C]],{h:190,extra:[arcAt(A,Bq,C,'α',{r:28}),vecsOn([[A,Bq,'a',COL.vec,18],[A,C,'b',COL.vec2,-18]]),B=>{B.arrow(C,Bq,COL.eq,4);B.midLabel(C,Bq,'a − b',{col:COL.eq,size:16,vec:true},-22)}]})})());
put('f6',triM([arcAt(TA,TB,TC,'',{r:24,lr:20,size:15}),B=>{B.midLabel(TA,TB,'4',{size:17},16);B.midLabel(TA,TC,'6',{size:17},-16);B.midLabel(TA,TM,'?',{size:19,col:COL.eq},14)}]));
put('f7',with3(CU,{ar:[AC7,AB7]}));
