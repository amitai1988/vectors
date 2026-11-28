/* ================= lesson 5 widgets ================= */
const av=`<span class="v c-vec">a</span>`,bv=`<span class="v c-vec2">b</span>`;
const SS=(...p)=>M(p.join(' '));

/* ---------- W1: dividing a segment ---------- */
const W1=(()=>{
  const w=document.getElementById('w1'),st=w.querySelector('.status'),rb=document.getElementById('w1r');
  const R=[[1,1],[1,2],[2,1],[1,3],[3,2],[2,3]];let ri=1,B;const O=[1,0],A=[0,4],Bq=[9,3];
  rb.innerHTML=R.map((r,i)=>`<button class="b ${i===ri?'on':''}" data-i="${i}"><span class="ratio">${r[0]} : ${r[1]}</span></button>`).join('');
  rb.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;ri=+b.dataset.i;rb.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));draw()});
  function draw(){
    B.clear();const [m,n]=R[ri],P=lerp(A,Bq,m/(m+n));
    B.seg(A,Bq,'#9aa7bd',2.5);
    for(let i=1;i<m+n;i++){const p=lerp(A,Bq,i/(m+n));const [x,y]=B.P(p);el('circle',{cx:x,cy:y,r:3,fill:'#9aa7bd'},B.dl)}
    B.arrow(O,A,COL.vec,3.2,{op:.8});B.arrow(O,Bq,COL.vec2,3.2,{op:.8});B.arrow(A,P,COL.dir,4.5);B.arrow(O,P,COL.eq,4.5);
    [['O',O,[0,18]],['A',A,[-14,-12]],['B',Bq,[14,-12]],['P',P,[0,-20]]].forEach(([nm,p,o])=>{B.dot(p);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],nm,{size:19})});
    st.innerHTML=`<span class="ratio">AP : PB = ${m} : ${n}</span>: הקטע מחולק ל־ ${m+n} חלקים שווים, ו־ <span class="m">P</span> אחרי ${m} מהם.<br>`+
      `${SS(`<span class="v c-dir">AP</span>`,'=',Q(m,m+n)+V('AB'))}<br>${SS(`<span class="v c-eq">OP</span>`,'=',Q(n,m+n)+`<span class="v c-vec">OA</span>`,'+',Q(m,m+n)+`<span class="v c-vec2">OB</span>`)}`;
  }
  function build(slot){const W=slot.clientWidth;const svg=mkSvg(slot,Math.min(260,W*.62));B=new Board(svg,{x0:-.8,x1:9.8,y0:-1,y1:5,grid:false});draw()}
  return {build};
})();

/* ---------- W2: parallelogram, AE ∩ BD ---------- */
const W2=(()=>{
  const A=[0,0],Bp=[6,0],C=[8,4],D=[2,4],E=[7,2],K=lerp(A,E,2/3);
  const steps=[
    `<b>בסיס:</b> ${SS(V('AB'),'=',av)}, ${SS(V('AD'),'=',bv)}. הם לא באותו כיוון וגם לא בכיוונים מנוגדים — אינם תלויים.`,
    `<b>דרך ראשונה — לאורך ${M('AE')}:</b> ${M('K')} על ${M('AE')}, ולכן ${SS(V('AK'),'=','λ'+V('AE'))}.<br>${SS(V('AE'),'=',V('AB'),'+',V('BE'),'=',av,'+','½'+bv)}<br>${SS(V('AK'),'=','λ'+av,'+','½λ'+bv)}`,
    `<b>דרך שנייה — לאורך ${M('BD')}:</b> ${M('K')} על ${M('BD')}, ולכן ${SS(V('BK'),'=','μ'+V('BD'))}.<br>${SS(V('AK'),'=',V('AB'),'+','μ'+V('BD'),'=',av,'+','μ('+bv,'−',av+')')}<br>${SS(V('AK'),'=','(1 − μ)'+av,'+','μ'+bv)}`,
    `<b>משווים מקדמים</b> (מותר — ${av} ו־ ${bv} בלתי תלויים):<br>המקדמים של ${av}: ${M('λ = 1 − μ')}<br>המקדמים של ${bv}: ${M('½λ = μ')}`,
    `<b>פותרים:</b> מציבים ${M('μ = ½λ')} במשוואה הראשונה:<br>${M('λ = 1 − ½λ')}<br>${M('λ = ⅔')}, ${M('μ = ⅓')}`,
    `<b>מתרגמים ליחסים:</b><br>${SS(V('AK'),'=','⅔'+V('AE'))}, ולכן <span class="ratio">AK : KE = 2 : 1</span><br>${SS(V('BK'),'=','⅓'+V('BD'))}, ולכן <span class="ratio">BK : KD = 1 : 2</span>`,
  ];
  function draw(B,k){
    el('polygon',{points:[A,Bp,C,D].map(p=>B.P(p).join(',')).join(' '),fill:'rgba(108,99,255,.05)',stroke:'#9aa7bd','stroke-width':2},B.dl);
    B.arrow(A,Bp,COL.vec,4);B.arrow(A,D,COL.vec2,4);
    B.midLabel(A,Bp,'a',{col:COL.vec,size:18,vec:true},18);B.midLabel(A,D,'b',{col:COL.vec2,size:18,vec:true},-18);
    if(k>=1)B.seg(A,E,k>=5?'#9aa7bd':COL.eq,3,k>=5?'':'8 6');
    if(k>=2)B.seg(Bp,D,k>=5?'#9aa7bd':COL.dir,3,k>=5?'':'8 6');
    if(k>=5){B.seg(A,K,COL.eq,5);B.seg(K,E,'#7fd1a8',5);B.seg(Bp,K,COL.dir,5);B.seg(K,D,'#c3a6f5',5);
      B.midLabel(A,K,'2',{col:COL.eq,size:16},-14);B.midLabel(K,E,'1',{col:COL.eq,size:16},-14);B.midLabel(Bp,K,'1',{col:COL.dir,size:16},-14);B.midLabel(K,D,'2',{col:COL.dir,size:16},-14)}
    const cen=[4,2];[['A',A],['B',Bp],['C',C],['D',D]].forEach(([n,p])=>{B.dot(p);lab(B,p,n,cen,18,20)});
    B.dot(E,COL.navy,5);B.text(B.X(E[0])+18,B.Y(E[1]),'E',{size:19});
    if(k>=1){B.dot(K,'#FF6B6B',6);B.text(B.X(K[0]),B.Y(K[1])+22,'K',{size:19,col:'#c92a2a'})}
  }
  return Stepper('w2',{box:{x0:-.8,x1:9.2,y0:-1,y1:5},steps,draw,h:300});
})();

/* ---------- W3: medians ---------- */
const W3=(()=>{
  const A=[2,5],Bp=[0,0],C=[8,1],Mm=lerp(Bp,C,.5),N=lerp(A,C,.5),G=lerp(A,Mm,2/3),L=lerp(A,Bp,.5);
  const steps=[
    `<b>בסיס:</b> ${SS(V('AB'),'=',av)}, ${SS(V('AC'),'=',bv)}.`,
    `<b>דרך ראשונה — לאורך התיכון ${M('AM')}:</b><br>${SS(V('AM'),'=','½'+av,'+','½'+bv)} (נוסחת האמצע)<br>${SS(V('AG'),'=','λ'+V('AM'),'=','½λ'+av,'+','½λ'+bv)}`,
    `<b>דרך שנייה — לאורך התיכון ${M('BN')}:</b><br>${SS(V('BN'),'=',V('AN'),'−',V('AB'),'=','½'+bv,'−',av)}<br>${SS(V('AG'),'=',av,'+','μ'+V('BN'),'=','(1 − μ)'+av,'+','½μ'+bv)}`,
    `<b>משווים מקדמים:</b><br>המקדמים של ${av}: ${M('½λ = 1 − μ')}<br>המקדמים של ${bv}: ${M('½λ = ½μ')}, כלומר ${M('λ = μ')}`,
    `<b>פותרים:</b><br>${M('½λ = 1 − λ')}<br>${M('λ = μ = ⅔')}`,
    `<b>מסקנה:</b> <span class="ratio">AG : GM = 2 : 1</span> וגם <span class="ratio">BG : GN = 2 : 1</span>. ∎<br>אותו חישוב עם כל זוג תיכונים נותן <b>אותה נקודה</b> — לכן גם התיכון השלישי עובר דרך ${M('G')}.`,
  ];
  function draw(B,k){
    el('polygon',{points:[A,Bp,C].map(p=>B.P(p).join(',')).join(' '),fill:'rgba(108,99,255,.05)',stroke:'#9aa7bd','stroke-width':2},B.dl);
    B.arrow(A,Bp,COL.vec,4);B.arrow(A,C,COL.vec2,4);
    B.midLabel(A,Bp,'a',{col:COL.vec,size:18,vec:true},18);{const q=B.P(lerp(A,C,.28));B.text(q[0]+4,q[1]-18,'b',{col:COL.vec2,size:18,vec:true})}
    if(k>=1)B.seg(A,Mm,COL.eq,3,k>=5?'':'8 6');
    if(k>=2)B.seg(Bp,N,COL.dir,3,k>=5?'':'8 6');
    if(k>=5)B.seg(C,L,'#9aa7bd',2,'4 5');
    const cen=[(A[0]+Bp[0]+C[0])/3,(A[1]+Bp[1]+C[1])/3];[['A',A],['B',Bp],['C',C]].forEach(([n,p])=>{B.dot(p);lab(B,p,n,cen,18,20)});
    B.dot(Mm,COL.navy,5);B.text(B.X(Mm[0]),B.Y(Mm[1])+20,'M',{size:18});B.dot(N,COL.navy,5);B.text(B.X(N[0])+16,B.Y(N[1])-8,'N',{size:18});
    if(k>=1){B.dot(G,'#FF6B6B',6);B.text(B.X(G[0])-18,B.Y(G[1])-6,'G',{size:19,col:'#c92a2a'})}
  }
  return Stepper('w3',{box:{x0:-.8,x1:9,y0:-.9,y1:5.8},steps,draw,h:300});
})();
const WIDGETS={w1:W1,w2:W2,w3:W3};

// static figures
(()=>{
  const fig=(id,pts,extra)=>{document.getElementById(id).appendChild(figPoly(pts,{h:200,extra:[extra]}))};
  fig('l5par',[['A',[0,0]],['B',[6,0]],['C',[8,4]],['D',[2,4]]],B=>{B.seg([0,0],[8,4],'#9aa7bd',2,'6 5');B.seg([6,0],[2,4],'#9aa7bd',2,'6 5');B.dot([4,2],'#c92a2a',5);B.text(B.X(4),B.Y(2)+20,'K',{size:18,col:'#c92a2a'})});
  fig('l5mid',[['A',[2,5]],['B',[0,0]],['C',[8,1]]],B=>{const m=[1,2.5],n=[5,3];B.arrow(m,n,COL.eq,4);B.arrow([0,0],[8,1],COL.vec,3,{op:.6});
    B.dot(m);B.text(B.X(1)-16,B.Y(2.5),'M',{size:18});B.dot(n);B.text(B.X(5)+16,B.Y(3)-6,'N',{size:18})});
  fig('l5trap',[['A',[0,0]],['B',[8,0]],['C',[6,3.5]],['D',[2,3.5]]],B=>{B.seg([0,0],[6,3.5],'#9aa7bd',2,'6 5');B.seg([8,0],[2,3.5],'#9aa7bd',2,'6 5');const K=[4,7/3];B.dot(K,'#c92a2a',5);B.text(B.X(4),B.Y(7/3)+20,'K',{size:18,col:'#c92a2a'})});
})();
