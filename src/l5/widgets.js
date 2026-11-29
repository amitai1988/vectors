/* ================= lesson 5 widgets ================= */
const av=`<span class="v c-vec">a</span>`,bv=`<span class="v c-vec2">b</span>`;
const SS=(...p)=>M(p.join(' '));
const ML=t=>`<div class="mline">${M(t)}</div>`;
const RT=t=>`<div class="mline"><span class="ratio">${t}</span></div>`;
const vv=(t,c)=>`<span class="v ${c||''}">${t}</span>`;
// figure helpers (also used by the practice)
const vecsOn=list=>B=>list.forEach(([p,q,lb,c,off])=>{B.arrow(p,q,c,4.2);B.midLabel(p,q,lb,{col:c,size:18,vec:true},off||18)});
const askV=(p,q,off=16,lb='?')=>B=>{B.arrow(p,q,COL.eq,4,{dash:'9 6'});if(lb)B.midLabel(p,q,lb,{col:COL.eq,size:19},off)};
const pathOn=(steps,res)=>B=>{steps.forEach(([p,q,c,lb,off])=>{B.arrow(p,q,c,4.5);if(lb)B.midLabel(p,q,lb,{col:c,size:15,vec:lb.length===1},off||16)});
  if(res){B.arrow(res[0],res[1],COL.eq,5);if(res[2])B.midLabel(res[0],res[1],res[2],{col:COL.eq,size:15,vec:res[2].length<=3},res[3]||-16)}};
const polyBg=(B,pts)=>el('polygon',{points:pts.map(p=>B.P(p).join(',')).join(' '),fill:'rgba(108,99,255,.05)',stroke:'#9aa7bd','stroke-width':2},B.dl);
const labsAt=(B,list)=>list.forEach(([n,p,o,c])=>{B.dot(p,c||COL.navy,c?6:4.5);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19,col:c||COL.navy})});


/* ---------- W2: parallelogram, AE ∩ BD ---------- */
const PA=[0,0],PB=[6,0],PC=[8,4],PD=[2,4];
const W2=(()=>{
  const E=[7,2],K=lerp(PA,E,2/3);
  const steps=[
    `<b>בסיס:</b>${ML(vv('AB')+' = '+av)}${ML(vv('AD')+' = '+bv)}${av} ו־ ${bv} לא באותו כיוון וגם לא בכיוונים מנוגדים — הם אינם תלויים.`,
    `<b>דרך ראשונה — לאורך ${M('AE')}:</b> ${M('K')} על ${M('AE')}, ולכן:${ML(vv('AK','c-eq')+' = λ'+vv('AE'))}בונים את ${vv('AE')} חץ אחרי חץ:${ML(vv('AE')+' = '+vv('AB','c-vec')+' + '+vv('BE','c-vec2')+' = '+av+' + ½'+bv)}${ML(vv('AK','c-eq')+' = λ'+av+' + ½λ'+bv)}`,
    `<b>דרך שנייה — דרך ${M('B')}, לאורך ${M('BD')}:</b> ${M('K')} על ${M('BD')}, ולכן:${ML(vv('BK','c-dir')+' = μ'+vv('BD'))}${ML(vv('AK','c-eq')+' = '+vv('AB','c-vec')+' + '+vv('BK','c-dir'))}${ML(vv('AK','c-eq')+' = '+av+' + μ('+bv+' − '+av+')')}${ML(vv('AK','c-eq')+' = (1 − μ)'+av+' + μ'+bv)}`,
    `<b>משווים מקדמים</b> של ${av} ושל ${bv}:${'<div class="mline">'+EQS('λ = 1 − μ','½λ = μ')+'</div>'}`,
    `<b>פותרים:</b> מציבים את משוואה 2 במשוואה 1:${ML('λ = 1 − ½λ')}${ML('λ = ⅔')}${ML('μ = ⅓')}`,
    `<b>מתרגמים ליחסים:</b>${ML(vv('AK')+' = ⅔'+vv('AE'))}${RT('AK : KE = 2 : 1')}${ML(vv('BK')+' = ⅓'+vv('BD'))}${RT('BK : KD = 1 : 2')}`,
  ];
  function draw(B,k){
    polyBg(B,[PA,PB,PC,PD]);
    if(k<=0||k>=3){B.arrow(PA,PB,COL.vec,4);B.arrow(PA,PD,COL.vec2,4);B.midLabel(PA,PB,'a',{col:COL.vec,size:18,vec:true},18);B.midLabel(PA,PD,'b',{col:COL.vec2,size:18,vec:true},-18)}
    if(k>=1)B.seg(PA,E,'#9aa7bd',2,'7 5');
    if(k>=2)B.seg(PB,PD,'#9aa7bd',2,'7 5');
    if(k===1){pathOn([[PA,PB,COL.vec,'a',18],[PB,E,COL.vec2,'½b',16]])(B);B.arrow(PA,K,COL.eq,5);B.midLabel(PA,K,'λAE',{col:COL.eq,size:15},-16)}
    if(k===2){B.arrow(PA,PB,COL.vec,4.5);B.midLabel(PA,PB,'a',{col:COL.vec,size:18,vec:true},18);B.arrow(PB,K,COL.dir,4.5);B.midLabel(PB,K,'μBD',{col:COL.dir,size:15},16);B.arrow(PA,K,COL.eq,3,{dash:'7 5'})}
    if(k>=5){B.seg(PA,K,COL.eq,5);B.seg(K,E,'#7fd1a8',5);B.seg(PB,K,COL.dir,5);B.seg(K,PD,'#c3a6f5',5);
      B.midLabel(PA,K,'2',{col:COL.eq,size:16},-14);B.midLabel(K,E,'1',{col:COL.eq,size:16},-14);B.midLabel(PB,K,'1',{col:COL.dir,size:16},-14);B.midLabel(K,PD,'2',{col:COL.dir,size:16},-14)}
    const cen=[4,2];[['A',PA],['B',PB],['C',PC],['D',PD]].forEach(([n,p])=>{B.dot(p);lab(B,p,n,cen,18,20)});
    B.dot(E,COL.navy,5);B.text(B.X(E[0])+18,B.Y(E[1]),'E',{size:19});
    if(k>=1){B.dot(K,'#FF6B6B',6);B.text(B.X(K[0]),B.Y(K[1])+22,'K',{size:19,col:'#c92a2a'})}
  }
  return Stepper('w2',{box:{x0:-.8,x1:9.2,y0:-1,y1:5},steps,draw,h:300});
})();

/* ---------- W3: medians ---------- */
const TA=[2,5],TB=[0,0],TC=[8,1];
const W3=(()=>{
  const Mm=lerp(TB,TC,.5),N=lerp(TA,TC,.5),G=lerp(TA,Mm,2/3),L=lerp(TA,TB,.5);
  const steps=[
    `<b>בסיס:</b>${ML(vv('AB')+' = '+av)}${ML(vv('AC')+' = '+bv)}`,
    `<b>דרך ראשונה — לאורך התיכון ${M('AM')}:</b><br>לפי נוסחת התיכון (שיעור 3):${ML(vv('AM')+' = ½'+av+' + ½'+bv)}${M('G')} על ${M('AM')}, ולכן:${ML(vv('AG','c-eq')+' = λ'+vv('AM')+' = ½λ'+av+' + ½λ'+bv)}`,
    `<b>דרך שנייה — דרך ${M('B')}, לאורך התיכון ${M('BN')}:</b>${ML(vv('BN')+' = '+vv('BA')+' + '+vv('AN')+' = −'+av+' + ½'+bv)}${ML(vv('AG','c-eq')+' = '+vv('AB','c-vec')+' + μ'+vv('BN','c-dir'))}${ML(vv('AG','c-eq')+' = (1 − μ)'+av+' + ½μ'+bv)}`,
    `<b>משווים מקדמים</b> של ${av} ושל ${bv}:<div class="mline">${EQS('½λ = 1 − μ','½λ = ½μ')}</div>ממשוואה 2: ${M('λ = μ')}.`,
    `<b>פותרים:</b> מציבים ${M('μ = λ')} במשוואה 1:${ML('½λ = 1 − λ')}${ML('λ = μ = ⅔')}`,
    `<b>מסקנה:</b>${RT('AG : GM = 2 : 1')}${RT('BG : GN = 2 : 1')}∎ אותו חישוב עם כל זוג תיכונים נותן <b>אותה נקודה</b> — לכן גם התיכון השלישי עובר דרך ${M('G')}.`,
  ];
  function draw(B,k){
    polyBg(B,[TA,TB,TC]);
    if(k===0||k>=3){B.arrow(TA,TB,COL.vec,4);B.arrow(TA,TC,COL.vec2,4);B.midLabel(TA,TB,'a',{col:COL.vec,size:18,vec:true},18);B.midLabel(TA,TC,'b',{col:COL.vec2,size:18,vec:true},-18)}
    if(k>=1)B.seg(TA,Mm,'#9aa7bd',2,'7 5');
    if(k>=2)B.seg(TB,N,'#9aa7bd',2,'7 5');
    if(k===1){B.arrow(TA,G,COL.eq,5);B.midLabel(TA,G,'λAM',{col:COL.eq,size:15},16)}
    if(k===2){B.arrow(TA,TB,COL.vec,4.5);B.midLabel(TA,TB,'a',{col:COL.vec,size:18,vec:true},18);B.arrow(TB,G,COL.dir,4.5);B.midLabel(TB,G,'μBN',{col:COL.dir,size:15},16);B.arrow(TA,G,COL.eq,3,{dash:'7 5'})}
    if(k>=5){B.seg(TA,Mm,COL.eq,3);B.seg(TB,N,COL.dir,3);B.seg(TC,L,'#9aa7bd',2,'4 5')}
    const cen=[(TA[0]+TB[0]+TC[0])/3,(TA[1]+TB[1]+TC[1])/3];[['A',TA],['B',TB],['C',TC]].forEach(([n,p])=>{B.dot(p);lab(B,p,n,cen,18,20)});
    B.dot(Mm,COL.navy,5);B.text(B.X(Mm[0]),B.Y(Mm[1])+20,'M',{size:18});B.dot(N,COL.navy,5);B.text(B.X(N[0])+16,B.Y(N[1])-8,'N',{size:18});
    if(k>=1){B.dot(G,'#FF6B6B',6);B.text(B.X(G[0])-18,B.Y(G[1])-6,'G',{size:19,col:'#c92a2a'})}
  }
  return Stepper('w3',{box:{x0:-.8,x1:9,y0:-.9,y1:5.8},steps,draw,h:300});
})();

/* ---------- W5: diagonals of a parallelogram ---------- */
const W5=(()=>{
  const K=[4,2];
  const steps=[
    `<b>בסיס:</b>${ML(vv('AB')+' = '+av)}${ML(vv('AD')+' = '+bv)}`,
    `<b>דרך ראשונה — לאורך ${M('AC')}:</b>${ML(vv('AC')+' = '+vv('AB','c-vec')+' + '+vv('BC','c-vec2')+' = '+av+' + '+bv)}${M('K')} על ${M('AC')}, ולכן:${ML(vv('AK','c-eq')+' = λ'+vv('AC')+' = λ'+av+' + λ'+bv)}`,
    `<b>דרך שנייה — דרך ${M('B')}, לאורך ${M('BD')}:</b>${ML(vv('AK','c-eq')+' = '+vv('AB','c-vec')+' + μ'+vv('BD','c-dir'))}${ML(vv('AK','c-eq')+' = '+av+' + μ('+bv+' − '+av+')')}${ML(vv('AK','c-eq')+' = (1 − μ)'+av+' + μ'+bv)}`,
    `<b>משווים מקדמים</b> של ${av} ושל ${bv}:<div class="mline">${EQS('λ = 1 − μ','λ = μ')}</div>`,
    `<b>פותרים:</b>${ML('λ = 1 − λ')}${ML('λ = μ = ½')}${M('K')} היא אמצע שני האלכסונים — הם חוצים זה את זה. ∎`];
  function draw(B,k){
    polyBg(B,[PA,PB,PC,PD]);
    if(k===0||k>=3){B.arrow(PA,PB,COL.vec,4);B.arrow(PA,PD,COL.vec2,4);B.midLabel(PA,PB,'a',{col:COL.vec,size:18,vec:true},18);B.midLabel(PA,PD,'b',{col:COL.vec2,size:18,vec:true},-18)}
    B.seg(PA,PC,'#9aa7bd',2,'7 5');B.seg(PB,PD,'#9aa7bd',2,'7 5');
    if(k===1){pathOn([[PA,PB,COL.vec,'a',18],[PB,PC,COL.vec2,'b',16]])(B);B.arrow(PA,K,COL.eq,5);B.midLabel(PA,K,'λAC',{col:COL.eq,size:15},-16)}
    if(k===2){B.arrow(PA,PB,COL.vec,4.5);B.midLabel(PA,PB,'a',{col:COL.vec,size:18,vec:true},18);B.arrow(PB,K,COL.dir,4.5);B.midLabel(PB,K,'μBD',{col:COL.dir,size:15},16);B.arrow(PA,K,COL.eq,3,{dash:'7 5'})}
    if(k>=4){B.seg(PA,K,COL.eq,5);B.seg(K,PC,COL.eq,5);B.seg(PB,K,COL.dir,5);B.seg(K,PD,COL.dir,5);
      [[PA,K],[K,PC],[PB,K],[K,PD]].forEach(([p,q])=>{const [x,y]=B.P(lerp(p,q,.5));el('circle',{cx:x,cy:y,r:4,fill:'#fff',stroke:COL.navy,'stroke-width':2},B.dl)})}
    const cen=[4,2];[['A',PA],['B',PB],['C',PC],['D',PD]].forEach(([n,p])=>{B.dot(p);lab(B,p,n,cen,18,20)});
    B.dot(K,'#FF6B6B',6);B.text(B.X(K[0]),B.Y(K[1])+22,'K',{size:19,col:'#c92a2a'});
  }
  return Stepper('w5',{box:{x0:-.8,x1:9.2,y0:-1,y1:5},steps,draw,h:300});
})();

/* ---------- W7: diagonals of a trapezoid ---------- */
const ZA=[0,0],ZB=[8,0],ZC=[6,3.5],ZD=[2,3.5];
const W7=(()=>{
  const K=lerp(ZA,ZC,2/3);
  const steps=[
    `<b>בסיס:</b>${ML(vv('AB')+' = '+av)}${ML(vv('AD')+' = '+bv)}ונתון:${ML(vv('DC')+' = ½'+av)}`,
    `<b>דרך ראשונה — לאורך ${M('AC')}:</b>${ML(vv('AC')+' = '+vv('AD','c-vec2')+' + '+vv('DC','c-vec')+' = '+bv+' + ½'+av)}${M('K')} על ${M('AC')}, ולכן:${ML(vv('AK','c-eq')+' = λ'+vv('AC')+' = ½λ'+av+' + λ'+bv)}`,
    `<b>דרך שנייה — דרך ${M('B')}, לאורך ${M('BD')}:</b>${ML(vv('AK','c-eq')+' = '+vv('AB','c-vec')+' + μ'+vv('BD','c-dir'))}${ML(vv('AK','c-eq')+' = '+av+' + μ('+bv+' − '+av+')')}${ML(vv('AK','c-eq')+' = (1 − μ)'+av+' + μ'+bv)}`,
    `<b>משווים מקדמים</b> של ${av} ושל ${bv}:<div class="mline">${EQS('½λ = 1 − μ','λ = μ')}</div>`,
    `<b>פותרים:</b> מציבים ${M('μ = λ')} במשוואה 1:${ML('½λ = 1 − λ')}${ML('λ = ⅔')}לכן:${RT('AK : KC = 2 : 1')}בדיוק כמו היחס בין הבסיסים!`];
  function draw(B,k){
    polyBg(B,[ZA,ZB,ZC,ZD]);
    if(k===0||k>=3){B.arrow(ZA,ZB,COL.vec,4);B.arrow(ZA,ZD,COL.vec2,4);B.midLabel(ZA,ZB,'a',{col:COL.vec,size:18,vec:true},18);B.midLabel(ZA,ZD,'b',{col:COL.vec2,size:18,vec:true},-18)}
    if(k===0){B.arrow(ZD,ZC,COL.vec,3,{dash:'7 5'});B.midLabel(ZD,ZC,'½a',{col:COL.vec,size:15},-16)}
    B.seg(ZA,ZC,'#9aa7bd',2,'7 5');B.seg(ZB,ZD,'#9aa7bd',2,'7 5');
    if(k===1){pathOn([[ZA,ZD,COL.vec2,'b',-16],[ZD,ZC,COL.vec,'½a',16]])(B);B.arrow(ZA,K,COL.eq,5);B.midLabel(ZA,K,'λAC',{col:COL.eq,size:15},16)}
    if(k===2){B.arrow(ZA,ZB,COL.vec,4.5);B.midLabel(ZA,ZB,'a',{col:COL.vec,size:18,vec:true},18);B.arrow(ZB,K,COL.dir,4.5);B.midLabel(ZB,K,'μBD',{col:COL.dir,size:15},16);B.arrow(ZA,K,COL.eq,3,{dash:'7 5'})}
    if(k>=4){B.seg(ZA,K,COL.eq,5);B.seg(K,ZC,'#7fd1a8',5);B.midLabel(ZA,K,'2',{col:COL.eq,size:16},16);B.midLabel(K,ZC,'1',{col:COL.eq,size:16},16)}
    const cen=[4,1.75];[['A',ZA],['B',ZB],['C',ZC],['D',ZD]].forEach(([n,p])=>{B.dot(p);lab(B,p,n,cen,18,20)});
    B.dot(K,'#FF6B6B',6);B.text(B.X(K[0]),B.Y(K[1])-18,'K',{size:19,col:'#c92a2a'});
  }
  return Stepper('w7',{box:{x0:-.8,x1:8.8,y0:-1,y1:4.9},steps,draw,h:280});
})();
const WIDGETS={w2:W2,w3:W3,w5:W5,w7:W7};

// static figures
(()=>{
  const fig=(id,pts,extra,h=210)=>{document.getElementById(id).appendChild(figPoly(pts,{h,extra}))};
  // two ways to K (the recipe)
  fig('l5recipe',[['A',PA],['B',PB],['C',PC],['D',PD]],[B=>{const E=[7,2],K=lerp(PA,E,2/3);B.seg(PA,E,'#9aa7bd',2,'7 5');B.seg(PB,PD,'#9aa7bd',2,'7 5');
    B.arrow(PA,K,COL.eq,5);B.midLabel(PA,K,'λAE',{col:COL.eq,size:15},-16);B.arrow(PA,PB,COL.vec,4.5);B.midLabel(PA,PB,'a',{col:COL.vec,size:18,vec:true},18);
    B.arrow(PB,K,COL.dir,4.5);B.midLabel(PB,K,'μBD',{col:COL.dir,size:15},16);labsAt(B,[['E',E,[18,0]],['K',K,[0,22],'#c92a2a']])}]);
  // P on the line AB, seen from O
  {const f=document.getElementById('l4line');const svg=el('svg',{viewBox:'0 0 420 220',style:'max-width:460px;width:100%;display:block;margin:auto'});
   const B=new Board(svg,{x0:-.8,x1:10,y0:-1.4,y1:5,grid:false});const O=[0,0],A=[2,4],Bq=[9,2],P=lerp(A,Bq,2/3);
   B.seg(vsum(A,vmul(-.3,vdif(Bq,A))),vsum(A,vmul(1.25,vdif(Bq,A))),'#9aa7bd',2);
   B.arrow(O,A,COL.vec,3.5);B.arrow(O,Bq,COL.vec2,3.5);B.arrow(O,P,COL.eq,4.5);B.midLabel(O,A,'OA',{col:COL.vec,size:16,vec:true},16);B.midLabel(O,Bq,'OB',{col:COL.vec2,size:16,vec:true},16);B.midLabel(O,P,'OP',{col:COL.eq,size:16,vec:true},-16);
   [['O',O,[-12,12]],['A',A,[-6,-18]],['B',Bq,[12,-16]],['P',P,[4,-20]]].forEach(([n,p,o])=>{B.dot(p);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19})});
   f.appendChild(svg)}
  // the problems, before the solutions (no answers in the figure)
  fig('l5q1',[['A',PA],['B',PB],['C',PC],['D',PD]],[B=>{const E=[7,2],K=lerp(PA,E,2/3);B.seg(PA,E,COL.navy,2.5);B.seg(PB,PD,COL.navy,2.5);labsAt(B,[['E',E,[18,0]],['K',K,[0,22],'#c92a2a']])}]);
  fig('l5q2',[['A',TA],['B',TB],['C',TC]],[B=>{const Mm=lerp(TB,TC,.5),N=lerp(TA,TC,.5),G=lerp(TA,Mm,2/3);B.seg(TA,Mm,COL.navy,2.5);B.seg(TB,N,COL.navy,2.5);
    [lerp(TB,Mm,.5),lerp(Mm,TC,.5)].forEach(p=>{const [x,y]=B.P(p);el('line',{x1:x-2,y1:y-7,x2:x+2,y2:y+7,stroke:COL.navy,'stroke-width':2},B.dl)});
    [lerp(TA,N,.5),lerp(N,TC,.5)].forEach(p=>{const [x,y]=B.P(p);el('circle',{cx:x,cy:y,r:3.5,fill:'none',stroke:COL.navy,'stroke-width':2},B.dl)});
    labsAt(B,[['M',Mm,[0,20]],['N',N,[16,-8]],['G',G,[-18,-6],'#c92a2a']])}]);
  fig('l5q4',[['A',PA],['B',PB],['C',PC],['D',PD]],[B=>{B.seg(PA,PC,COL.navy,2.5);B.seg(PB,PD,COL.navy,2.5);labsAt(B,[['K',[4,2],[0,22],'#c92a2a']])}]);
  fig('l5q5',[['A',TA],['B',TB],['C',TC]],[B=>{const m=lerp(TA,TB,.5),n=lerp(TA,TC,.5);B.seg(m,n,COL.navy,2.5);labsAt(B,[['M',m,[-18,0]],['N',n,[16,-8]]])}]);
  fig('l5q6',[['A',ZA],['B',ZB],['C',ZC],['D',ZD]],[B=>{const K=lerp(ZA,ZC,2/3);B.seg(ZA,ZC,COL.navy,2.5);B.seg(ZB,ZD,COL.navy,2.5);labsAt(B,[['K',K,[0,-18],'#c92a2a']])}],190);
  // midsegment
  fig('l5mid',[['A',TA],['B',TB],['C',TC]],[B=>{const m=lerp(TA,TB,.5),n=lerp(TA,TC,.5);
    B.arrow(TA,TB,COL.vec,3.5);B.arrow(TA,TC,COL.vec2,3.5);B.midLabel(TA,m,'½AB',{col:COL.vec,size:14},-20);B.midLabel(TA,n,'½AC',{col:COL.vec2,size:14},16);
    B.arrow(TB,TC,'#9aa7bd',2.5);B.arrow(m,n,COL.eq,4.5);B.midLabel(m,n,'MN',{col:COL.eq,size:16,vec:true},-14);
    labsAt(B,[['M',m,[-18,0]],['N',n,[16,-8]]])}]);
})();
