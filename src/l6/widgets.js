/* ================= lesson 6 widgets: sum of coefficients 1 ================= */
const av=`<span class="v c-vec">a</span>`,bv=`<span class="v c-vec2">b</span>`,cv=`<span class="v c-dir">c</span>`;
const SS=(...p)=>M(p.join(' '));
const ML=t=>`<div class="mline">${M(t)}</div>`;
const RT=t=>`<div class="mline">${RSTR(t)}</div>`;
const vv=(t,c)=>`<span class="v ${c||''}">${t}</span>`;
// figure helpers (also used by the practice)
const vecsOn=list=>B=>list.forEach(([p,q,lb,c,off])=>{B.arrow(p,q,c,4.2);B.midLabel(p,q,lb,{col:c,size:18,vec:true},off||18)});
const askV=(p,q,off=16,lb='?')=>B=>{B.arrow(p,q,COL.eq,4,{dash:'9 6'});if(lb)B.midLabel(p,q,lb,{col:COL.eq,size:19},off)};
const labsAt=(B,list)=>list.forEach(([n,p,o,c])=>{B.dot(p,c||COL.navy,c?6:4.5);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19,col:c||COL.navy})});
// a number with at most two decimals: 0.5, −1.25, 1
const nfmt=x=>{const r=Math.round(x*100)/100;let s=Math.abs(r).toFixed(2).replace(/0+$/,'').replace(/\.$/,'');return (r<0?'−':'')+s};

/* Steps that pile up one under the other (teacher's note: a long solution stays open),
   and the "next" button sits under the last step, so there is no scrolling back up. */
function PileSteps(id,steps,fig){
  const w=document.getElementById(id),st=w.querySelector('.status'),list=w.querySelector('.steplist'),slot=w.querySelector('.slot');let k=0,all=false;
  const nb=w.querySelector('[data-a=next]'),pb=w.querySelector('[data-a=prev]'),rb=w.querySelector('[data-a=reset]');
  const ab=document.createElement('button');ab.className='b';ab.dataset.a='all';rb.after(ab);
  function render(){slot.innerHTML='';slot.appendChild(fig(all?steps.length-1:k));
    const one=(s,i)=>`<div class="stp ${i===k&&!all?'cur':''}"><b>${i+1}</b><div>${s}</div></div>`;
    list.innerHTML=(all?steps:steps.slice(0,k+1)).map(one).join('');
    nb.disabled=all||k>=steps.length-1;pb.disabled=all||k<=0;st.textContent=all?'':`שלב ${k+1} מתוך ${steps.length}`;
    ab.textContent=all?'שלב אחרי שלב':'📜 כל השלבים'}
  nb.onclick=()=>{if(k<steps.length-1){k++;render()}};pb.onclick=()=>{if(k>0){k--;render()}};rb.onclick=()=>{k=0;all=false;render()};ab.onclick=()=>{all=!all;render()};
  render();
  return {build(){render()}};
}

/* ---------- W1: drag P, see OP = αOA + βOB and α + β ---------- */
const W1=(()=>{
  const w=document.getElementById('w1'),st=w.querySelector('.status');let B,h;
  const O=[0,0],A=[1.2,4.4],Bq=[8.4,2.2],BX={x0:-1.2,x1:10.2,y0:-1,y1:6.6};
  const det=A[0]*Bq[1]-A[1]*Bq[0];
  const coefs=p=>[(p[0]*Bq[1]-p[1]*Bq[0])/det,(A[0]*p[1]-A[1]*p[0])/det];
  let P=[5.6,5.4];
  // near the line → onto the line, with β a multiple of 0.05 (so the sum is exactly 1)
  const place=p=>{p=[Math.max(BX.x0+.3,Math.min(BX.x1-.3,p[0])),Math.max(BX.y0+.3,Math.min(BX.y1-.3,p[1]))];const [al,be]=coefs(p);
    if(Math.abs(al+be-1)<.07)return lerp(A,Bq,Math.round(be*20)/20);return p};
  const term=(c,vec,first)=>{const s=nfmt(c);const neg=s.startsWith('−');const a=neg?s.slice(1):s;return (first?(neg?'−':''):(neg?' − ':' + '))+(a==='1'?'':a)+vec};
  function draw(){B.clear();
    const [al,be]=coefs(P);const sum=Math.round((al+be)*100)/100;const on=Math.abs(sum-1)<1e-9;
    const d=vdif(Bq,A);B.seg(vsum(A,vmul(-.45,d)),vsum(A,vmul(1.4,d)),on?COL.eq:'#9aa7bd',on?3:2);
    B.arrow(O,A,COL.vec,3.8);B.arrow(O,Bq,COL.vec2,3.8);
    const Q=vmul(al,A);   // the path: αOA, then βOB
    if(Math.abs(al)>.04)B.arrow(O,Q,COL.vec,2.6,{dash:'7 5'});
    if(Math.abs(be)>.04)B.arrow(Q,P,COL.vec2,2.6,{dash:'7 5'});
    B.arrow(O,P,COL.eq,4.8);
    B.midLabel(O,A,'OA',{col:COL.vec,size:16,vec:true},16);B.midLabel(O,Bq,'OB',{col:COL.vec2,size:16,vec:true},-16);B.midLabel(O,P,'OP',{col:COL.eq,size:16,vec:true},-16);
    [['O',O,[-12,12]],['A',A,[-14,-12]],['B',Bq,[14,-14]]].forEach(([n,p,o])=>{B.dot(p);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19})});
    B.text(B.X(P[0])+16,B.Y(P[1])-18,'P',{size:19,col:on?COL.eq:COL.navy});
    h.place();
    st.innerHTML=`<div class="mline">${M(V('OP','c-eq')+' = '+term(al,V('OA','c-vec'),true)+term(be,V('OB','c-vec2')))}</div>`+
      `<div class="mline">${M('α + β = '+nfmt(sum))}</div>`+
      (on?`<b class="c-eq">P על הישר AB, וסכום המקדמים הוא 1.</b>`:`P לא על הישר ${M('AB')}, וסכום המקדמים אינו 1.`);
  }
  function build(slot){const W=slot.clientWidth;const svg=mkSvg(slot,Math.min(W*.72,380));B=new Board(svg,{...BX,grid:false});
    h=B.handle(()=>P,p=>{P=place(p);draw()});draw()}
  return {build};
})();

/* ---------- W2: parallelogram, AE ∩ BD, with the sum of coefficients ---------- */
const PA=[0,0],PB=[6,0],PC=[8,4],PD=[2,4];
const W2=(()=>{
  const E=[7,2],K=lerp(PA,E,2/3);
  const steps=[
    `<b>בסיס:</b>${ML(vv('AB')+' = '+av)}${ML(vv('AD')+' = '+bv)}`,
    `<b>${M('K')} על ${M('AE')}</b>, ולכן:${ML(vv('AK','c-eq')+' = λ'+vv('AE'))}נבנה את ${vv('AE')}:${ML(vv('AE')+' = '+vv('AB','c-vec')+' + '+vv('BE','c-vec2'))}${ML(vv('AE')+' = '+av+' + ½'+bv)}נציב:${ML(vv('AK','c-eq')+' = λ'+av+' + ½λ'+bv)}`,
    `<b>${M('K')} על הישר ${M('BD')}.</b> מסתכלים מ־ ${M('A')}: הווקטורים אל הנקודות ${M('B')} ו־ ${M('D')} הם:${ML(vv('AB')+' = '+av)}${ML(vv('AD')+' = '+bv)}ולכן:${ML(vv('AK','c-eq')+' = λ'+vv('AB','c-vec')+' + ½λ'+vv('AD','c-vec2'))}${M('K')} על הישר ${M('BD')}, ולכן סכום המקדמים הוא 1:${ML('λ + ½λ = 1')}`,
    `<b>פותרים:</b>${ML('1½λ = 1')}${ML('λ = ⅔')}`,
    `<b>היחס על ${M('AE')}:</b>${ML(vv('AK')+' = ⅔'+vv('AE'))}ולכן:${'<div class="mline">'+RFR('AK','KE',2)+'</div>'}<b>היחס על ${M('BD')}:</b>${ML(vv('AK','c-eq')+' = ⅔'+vv('AB','c-vec')+' + ⅓'+vv('AD','c-vec2'))}המקדם של ${vv('AD')} אומר כמה הלכנו מ־ ${M('B')} אל ${M('D')}:${ML(vv('BK')+' = ⅓'+vv('BD'))}ולכן:${'<div class="mline">'+RFR('BK','KD',1,2)+'</div>'}`,
  ];
  const fig=k=>figPoly([['A',PA],['B',PB],['C',PC],['D',PD]],{h:220,extra:[B=>{
    B.seg(PA,E,'#9aa7bd',2,'7 5');B.seg(PB,PD,k>=2?COL.dir:'#9aa7bd',k>=2?3:2,k>=2?'':'7 5');
    if(k===0||k>=2){B.arrow(PA,PB,COL.vec,4);B.arrow(PA,PD,COL.vec2,4);B.midLabel(PA,PB,'a',{col:COL.vec,size:18,vec:true},18);B.midLabel(PA,PD,'b',{col:COL.vec2,size:18,vec:true},-18)}
    if(k===1){B.arrow(PA,PB,COL.vec,4.5);B.midLabel(PA,PB,'a',{col:COL.vec,size:18,vec:true},18);B.arrow(PB,E,COL.vec2,4.5);B.midLabel(PB,E,'½b',{col:COL.vec2,size:15},16)}
    if(k>=1&&k<4){B.arrow(PA,K,COL.eq,5);B.midLabel(PA,K,'λAE',{col:COL.eq,size:15},-16)}
    if(k>=4){B.seg(PA,K,COL.eq,5);B.seg(K,E,'#7fd1a8',5);B.midLabel(PA,K,'2',{col:COL.eq,size:16},-14);B.midLabel(K,E,'1',{col:COL.eq,size:16},-14);
      B.midLabel(PB,K,'1',{col:COL.dir,size:16},14);B.midLabel(K,PD,'2',{col:COL.dir,size:16},14)}
    labsAt(B,[['E',E,[18,0]],['K',K,[2,22],'#c92a2a']])}]});
  return PileSteps('w2',steps,fig);
})();

/* ---------- W3: P = αA + βB + γC in space, the plane ABC ---------- */
const W3=(()=>{
  const w=document.getElementById('w3'),st=w.querySelector('.status');let svg;
  const pr=([x,y,z])=>[170+y*55-x*32,205-z*52+x*21];
  const O=[0,0,0],A=[3,0,0],Bq=[0,3.6,0],C=[0,0,3];
  const sl=['a','b','g'].map(n=>document.getElementById('w3'+n)),out=['a','b','g'].map(n=>document.getElementById('w3'+n+'v'));
  const T=(p,q,col,wd=4,dash='')=>{const [x1,y1]=pr(p),[x2,y2]=pr(q);const L=Math.hypot(x2-x1,y2-y1);if(L<2)return;const ux=(x2-x1)/L,uy=(y2-y1)/L,hh=Math.min(14,L*.45),hw=hh*.5;
    el('line',{x1,y1,x2:x2-ux*hh*.8,y2:y2-uy*hh*.8,stroke:col,'stroke-width':wd,'stroke-linecap':'round','stroke-dasharray':dash},svg);
    el('polygon',{points:`${x2},${y2} ${x2-ux*hh-uy*hw},${y2-uy*hh+ux*hw} ${x2-ux*hh+uy*hw},${y2-uy*hh-ux*hw}`,fill:col},svg)};
  const txt=(p,o,t,col=COL.navy,size=18)=>{const [x,y]=pr(p);const e=el('text',{x:x+o[0],y:y+o[1],'font-size':size,'font-weight':700,'text-anchor':'middle','dominant-baseline':'middle','font-family':'Rubik, Arial, sans-serif',fill:col,direction:'ltr',stroke:'#fff','stroke-width':4,'paint-order':'stroke'},svg);e.textContent=t};
  const add=(...v)=>v.reduce((s,p)=>[s[0]+p[0],s[1]+p[1],s[2]+p[2]],[0,0,0]),mul=(k,p)=>p.map(c=>k*c);
  function draw(){
    const [a,b,g]=sl.map(s=>+s.value);out.forEach((o,i)=>o.textContent=nfmt([a,b,g][i]/10));
    const s10=a+b+g,on=s10===10,P=add(mul(a/10,A),mul(b/10,Bq),mul(g/10,C));
    svg.innerHTML='';
    // the plane: the triangle ABC, a bit enlarged around its centre
    const G=[1,1.2,1],big=[A,Bq,C].map(p=>add(G,mul(1.9,add(p,mul(-1,G)))));
    el('polygon',{points:big.map(p=>pr(p).join(',')).join(' '),fill:on?'rgba(22,147,90,.12)':'rgba(47,91,234,.07)',stroke:'none'},svg);
    el('polygon',{points:[A,Bq,C].map(p=>pr(p).join(',')).join(' '),fill:on?'rgba(22,147,90,.22)':'rgba(47,91,234,.14)',stroke:on?COL.eq:'#8fa3e8','stroke-width':2},svg);
    T(O,A,COL.vec,3.6);T(O,Bq,COL.vec2,3.6);T(O,C,COL.dir,3.6);
    // where the line OP meets the plane
    if(!on&&s10>0){const P0=mul(10/s10,P);const [x,y]=pr(P0);el('line',{x1:pr(O)[0],y1:pr(O)[1],x2:x,y2:y,stroke:'#9aa7bd','stroke-width':1.6,'stroke-dasharray':'4 5'},svg);
      el('circle',{cx:x,cy:y,r:5,fill:'#fff',stroke:COL.navy,'stroke-width':2},svg)}
    // the path αOA, βOB, γOC (dashed), then OP
    const p1=mul(a/10,A),p2=add(p1,mul(b/10,Bq));
    T(O,p1,COL.vec,2.4,'6 5');T(p1,p2,COL.vec2,2.4,'6 5');T(p2,P,COL.dir,2.4,'6 5');
    T(O,P,COL.eq,4.6);
    txt(O,[-14,12],'O');txt(A,[-10,16],'A');txt(Bq,[14,-12],'B');txt(C,[-14,-6],'C');
    const [px,py]=pr(P);el('circle',{cx:px,cy:py,r:5.5,fill:on?COL.eq:'#c92a2a'},svg);txt(P,[16,-14],'P',on?COL.eq:'#c92a2a');
    const sum=nfmt(s10/10);
    st.innerHTML=`<div class="mline">${M('α + β + γ = '+sum)}</div>`+(on?`<b class="c-eq">סכום המקדמים 1: הנקודה P במישור ABC.</b>`
      :s10<10?`הסכום קטן מ־1: הנקודה ${M('P')} <b>לא</b> במישור. היא בצד של ${M('O')} (העיגול הלבן: איפה הישר ${M('OP')} פוגש את המישור).`
      :`הסכום גדול מ־1: הנקודה ${M('P')} <b>לא</b> במישור. היא מעבר למישור (העיגול הלבן: איפה הישר ${M('OP')} פוגש את המישור).`);
  }
  sl.forEach(s=>s.addEventListener('input',()=>{if(svg)draw()}));
  function build(slot){slot.innerHTML='';svg=el('svg',{viewBox:'0 0 460 330',style:'width:100%;max-width:520px;display:block;margin:auto;background:#fff'},slot);draw()}
  return {build};
})();

/* ---------- W4: box, AC' ∩ plane B'D'C ---------- */
// a line inside boxFig's box (unit coordinates), drawn under the points and labels
const bpr=(x,y,z)=>[48+x*6.2*46+y*3*24,240-z*3.6*44-y*3*15];
const diag=(svg,p,q,st)=>{const [x1,y1]=bpr(...p),[x2,y2]=bpr(...q);const l=el('line',{x1,y1,x2,y2,...st},svg);svg.insertBefore(l,svg.children[1]||null);return l};
const Gp={G:[[2/3,2/3,2/3],[-6,18]]};
const PL4=["B'","D'",'C'];
const W4=(()=>{
  const steps=[
    `<b>בסיס:</b><div class="mline">${EQS(vv('AB')+' = '+av,vv('AD')+' = '+bv,vv("AA'")+' = '+cv)}</div>`,
    `<b>${M('G')} על ${M("AC'")}</b>, ולכן:${ML(vv('AG','c-eq')+' = t'+vv("AC'"))}נבנה את ${vv("AC'")} חץ אחרי חץ:${ML(vv("AC'")+' = '+av+' + '+bv+' + '+cv)}נציב:${ML(vv('AG','c-eq')+' = t'+av+' + t'+bv+' + t'+cv)}`,
    `<b>${M('G')} במישור ${M("B'D'C")}.</b> מסתכלים מ־ ${M('A')}. הווקטורים אל הנקודות ${M("B'")}, ${M("D'")}, ${M('C')} הם:<div class="mline">${EQS(vv("AB'")+' = '+av+' + '+cv,vv("AD'")+' = '+bv+' + '+cv,vv('AC')+' = '+av+' + '+bv)}</div>מחפשים מקדמים ${M('x, y, z')} כך ש:${ML(vv('AG','c-eq')+' = x'+vv("AB'",'c-vec')+' + y'+vv("AD'",'c-vec2')+' + z'+vv('AC','c-dir'))}`,
    `<b>מסדרים לפי ${av}, ${bv}, ${cv}:</b>${ML(vv('AG','c-eq')+' = (x + z)'+av+' + (y + z)'+bv+' + (x + y)'+cv)}לפי יחידות ההצגה נשווה מקדמים מול שלב 2:<div class="mline">${EQS('x + z = t','y + z = t','x + y = t')}</div>שלוש המשוואות סימטריות, ולכן:${ML('x = y = z = ½t')}${ML(vv('AG','c-eq')+' = ½t'+vv("AB'",'c-vec')+' + ½t'+vv("AD'",'c-vec2')+' + ½t'+vv('AC','c-dir'))}`,
    `<b>${M('G')} במישור ${M("B'D'C")}, ולכן סכום המקדמים הוא 1:</b>${ML('½t + ½t + ½t = 1')}${ML('1½t = 1')}${ML('t = ⅔')}`,
    `<b>מתרגמים ליחס:</b>${ML(vv('AG')+' = ⅔'+vv("AC'"))}ולכן:<div class="mline">${RFR('AG',"GC'",2)}</div>`,
  ];
  const fig=k=>{
    const o={pts:{...Gp},plane:PL4};
    if(k===0)o.vecs=true;
    if(k===1)o.path=[['A','B',COL.vec,'a',[0,22]],['B','C',COL.vec2,'b',[18,8]],['C',"C'",COL.dir,'c',[16,0]],['A','G',COL.eq,'',null]];
    if(k===2||k===3)o.path=[['A',"B'",COL.vec,"AB'",[10,16]],['A',"D'",COL.vec2,"AD'",[-24,-4]],['A','C',COL.dir,'AC',[10,14]],['A','G',COL.eq,'',null]];
    if(k===4)o.path=[['A','G',COL.eq,'',null]];
    if(k>=5)o.path=[['A','G',COL.eq,'2',[-10,-14]]];
    const svg=boxFig(o);
    if(k>=5){diag(svg,[2/3,2/3,2/3],[1,1,1],{stroke:'#7fd1a8','stroke-width':4.5,'stroke-linecap':'round'});
      const [x1,y1]=bpr(2/3,2/3,2/3),[x2,y2]=bpr(1,1,1);
      const t=el('text',{x:(x1+x2)/2-8,y:(y1+y2)/2-14,'font-size':18,'font-weight':700,'text-anchor':'middle',fill:COL.eq,stroke:'#fff','stroke-width':4,'paint-order':'stroke','font-family':'Rubik, Arial, sans-serif'},svg);t.textContent='1'}
    else diag(svg,[0,0,0],[1,1,1],{stroke:'#9aa7bd','stroke-width':1.6,'stroke-dasharray':'6 5'});
    return svg};
  return PileSteps('w4',steps,fig);
})();
const WIDGETS={w1:W1,w2:W2,w3:W3,w4:W4};

// static figures
(()=>{
  const O=[0,0],A=[1,4],Bq=[9,2.4];
  const lineFig=(t,extend)=>{const svg=el('svg',{viewBox:'0 0 420 210',style:'max-width:460px;width:100%;display:block;margin:auto'});
    const B=new Board(svg,{x0:-.8,x1:extend?17.5:10,y0:-1.2,y1:5.2,grid:false});const P=lerp(A,Bq,t),d=vdif(Bq,A);
    B.seg(vsum(A,vmul(-.25,d)),vsum(A,vmul(extend?2.2:1.25,d)),'#9aa7bd',2);
    B.arrow(O,A,COL.vec,3.5);B.arrow(O,Bq,COL.vec2,3.5);B.arrow(O,P,COL.eq,4.5);
    B.midLabel(O,A,'OA',{col:COL.vec,size:16,vec:true},16);B.midLabel(O,Bq,'OB',{col:COL.vec2,size:16,vec:true},16);B.midLabel(O,P,'OP',{col:COL.eq,size:16,vec:true},-16);
    [['O',O,[-12,12]],['A',A,[-6,-18]],['B',Bq,[4,-20]],['P',P,[6,-20]]].forEach(([n,p,o])=>{B.dot(p);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19})});
    return svg};
  document.getElementById('l6where').appendChild(lineFig(2/3,false));
  document.getElementById('l6out').appendChild(lineFig(2,true));
  // the problems, before the solutions (no answers in the figure)
  document.getElementById('l6q2').appendChild(figPoly([['A',PA],['B',PB],['C',PC],['D',PD]],{h:200,extra:[B=>{const E=[7,2],K=lerp(PA,E,2/3);B.seg(PA,E,COL.navy,2.5);B.seg(PB,PD,COL.navy,2.5);labsAt(B,[['E',E,[18,0]],['K',K,[2,22],'#c92a2a']])}]}));
  {const svg=boxFig({pts:{...Gp},plane:PL4});diag(svg,[0,0,0],[1,1,1],{stroke:COL.navy,'stroke-width':2.2});document.getElementById('l6q4').appendChild(svg)}
})();
