/* ================= lesson 12 widgets: distances ================= */
const W1=(()=>{const X=sld('w1x'),Y=sld('w1y'),st=document.querySelector('#w1 .status'),H=2.6;let SP=null,was=false;
  const text=()=>{const x=+X.value,y=+Y.value,d=Math.hypot(x,y,H),z=x===0&&y===0;sld('w1xv').textContent='';sld('w1yv').textContent='';st.innerHTML=TX(`$$PQ ${z?'=':'≈'} ${nfmt(d)}$$`)+TX(z?'<b class="c-eq">זה הקצר ביותר! $PQ$ ניצב למישור.</b>':'אפשר למצוא קטע קצר יותר.');if(z&&!was&&typeof confetti==='function')confetti(document.getElementById('w1'),26);was=z};
  SP=Space3('w1',K=>{K.floor(3.5);const P=K.V3(0,H,0),O=K.V3(0,0,0);K.dot(P,0x172230,.14);K.label('P').position.set(0,H+.42,0);const g=K.rod(0x9aa7bd,.02);g.aim(O,P);const r=K.rod(COL.len,.07),q=K.dot(O,COL.len,.14),l=K.label('Q'),c=K.corner(COL.eq,.45),b=K.rod(0x9aa7bd,.02);
    return ()=>{const Q=K.V3(+X.value,0,-Y.value),z=Q.length()<.01;r.aim(P,Q);r.material.color.set(z?COL.eq:COL.len);q.position.copy(Q);l.position.copy(Q).add(K.V3(.3,.1,.4));b.visible=!z;if(!z)b.aim(O,Q);c.set(O,K.V3(1,0,0),K.V3(0,1,0),z)}},{text,home:{th:.5,ph:1.1},look:[0,1,0],dist:12.5});
  for(const s of[X,Y])s.addEventListener('input',()=>SP.update());return SP})();

const PH=(o={},k=9)=>PLN({P:{P:[3.4,1.8,2.7],H:[3.4,1.8,0],n1:[1.2,1.2,0],n2:[1.2,1.2,1.3],q:[4.7,1.8,0]},hide:['n1','n2','q',...(k<2?['H']:[])],dots:['P',...(k>=2?['H']:[])],off:{P:[0,-17],H:[-15,10]},ar:[['n1','n2',COL.dir,'N',[15,-8]]],...(k>=2?{right:[['P','H','q',.4]]}:{}),...o});
const W2=PileSteps('w2',[
  '<b>ישר דרך $P$ בכיוון הנורמל:</b>$$[N:3] = (2, −1, 2) // [x] = (4, 1, 3) + t(2, −1, 2)$$',
  '<b>מוצאים איפה הוא חותך את המישור.</b> מציבים נקודה כללית במשוואה:$$2(4 + 2t) − (1 − t) + 2(3 + 2t) − 4 = 0 // 9 + 9t = 0 // t = −1$$',
  '<b>הנקודה $H$:</b>$$H = (4, 1, 3) − (2, −1, 2) = (2, 2, 1)$$',
  '<b>המרחק</b> הוא האורך של $PH$:$$[PH] = H − P = (−2, 1, −2) // PH = √(4 + 1 + 4) = 3$$',
],k=>PH({seg:[['P','H',k>=3?COL.eq:COL.dir,k<2]]},k));
const LQ=k=>{const a=[0,0],b=[9,1.8],P=[3.2,3.9];const d=vdif(b,a),L=d[0]*d[0]+d[1]*d[1],t=((P[0])*d[0]+(P[1])*d[1])/L,H=vmul(t,d);return flat([-.6,9.8,-1.1,5],[segOn(a,b,'#7d8ba6'),...(k===0?[B=>B.arrow(P,vsum(H,vmul(.16,d)),COL.eq,4)]:[]),...(k>=1?[B=>B.arrow(P,H,COL.eq,4.2),rightAt(H,P,b,13,COL.len)]:[]),pt(P,'P',[0,-18]),...(k>=0?[pt(k>=1?H:vsum(H,vmul(.16,d)),'Q',[4,20])]:[]),B=>B.text(B.X(9)+4,B.Y(1.8)-16,'ℓ',{col:'#55627a'})])};
const W3=PileSteps('w3',[
  '<b>נקודה כללית על הישר:</b>$$Q(1 + t, t, 1)$$$$[PQ:e] = Q − P = (t − 4, t, 1)$$',
  '<b>[PQ:e] מאונך לווקטור הכיוון</b> $(1, 1, 0)$, ולכן המכפלה הסקלרית שלהם היא 0:$$(t − 4) · 1 + t · 1 + 1 · 0 = 0 // 2t = 4 // t = 2$$',
  '<b>המרחק</b> הוא האורך של $PQ$. מציבים $t = 2$:$$[PQ:e] = (−2, 2, 1) // PQ = √(4 + 4 + 1) = 3$$',
],k=>LQ(k));
const SK=(k=0)=>PLN({P:{a:[.8,1,2.3],b:[5.3,2.8,2.3],c:[1,2.9,0],d:[5,.9,0],A:[2.3,1.6,2.3],h:[2.3,1.6,0],e:[3.3,2,0]},hide:['a','b','c','d','h','e',...(k?[]:['A'])],dots:k?['A']:[],off:{A:[0,-16]},seg:[['a','b',COL.vec],['c','d',COL.vec2],...(k>=2?[['A','h',COL.eq]]:[])],right:k>=2?[['A','h','e',.35]]:[]});
const W5=PileSteps('w5',[
  '<b>מחפשים נורמל</b> $[N:3] = (a, b, c)$. הוא מאונך לשני וקטורי הכיוון, ולכן שתי המכפלות הסקלריות הן 0:$$a + 2b = 0 ;; 2b + c = 0$$נבחר $b = −1$:$$[N:3] = (2, −1, 2)$$',
  '<b>המישור</b> שמכיל את $ℓ₂$ ומקביל ל־ $ℓ₁$. מציבים את הנקודה $(4, 1, 4)$ שעל $ℓ₂$:$$2x − y + 2z + d = 0 // 8 − 1 + 8 + d = 0 // d = −15$$$$2x − y + 2z − 15 = 0$$',
  '<b>המרחק</b> של הנקודה $A(1, 0, 2)$, מהישר $ℓ₁$, מהמישור:$$D = {|2 − 0 + 4 − 15|/√(4 + 1 + 4)} = {9/3} = 3$$',
],k=>SK(k));
const WIDGETS={w1:W1,w2:W2,w3:W3,w5:W5};

put('f0',PLN({P:{P:[3,2,2.6],a:[1,1.2,0],b:[3,2,0],c:[4.8,3,0]},hide:['a','b','c'],dots:['P'],off:{P:[0,-17]},seg:[['P','a',COL.len,1],['P','b',COL.len,1],['P','c',COL.len,1]]}));
put('f2',PH({},0));
put('f3',LQ(-1));
const twoP=()=>PLN({P:{a:[0,0,2.2],b:[6,0,2.2],c:[6,4,2.2],d:[0,4,2.2],A:[2.8,1.8,2.2],h:[2.8,1.8,0],q:[4,1.8,0]},hide:['a','b','c','d','h','q','A'],planes:[['a','b','c','d']],seg:[['A','h',COL.eq]],right:[['A','h','q',.35]]});
put('f4',cards([[twoP(),'שני מישורים'],[PLN({P:{a:[.8,1.2,2],b:[5.2,2.8,2],A:[2.8,1.93,2],h:[2.8,1.93,0],q:[4,1.93,0]},hide:['a','b','A','h','q'],seg:[['a','b',COL.vec],['A','h',COL.eq]],right:[['A','h','q',.35]]}),'ישר ומישור']]));
put('f5',SK());
