/* ================= lesson 11 widgets: planes ================= */
const W1=(()=>{const T1=sld('w1t'),S1=sld('w1s'),st=document.querySelector('#w1 .status');let SP=null;const at=(t,s)=>[1+s,1+t,1+t/2];
  const text=()=>{const t=+T1.value,s=+S1.value;sld('w1tv').textContent=nfmt(t);sld('w1sv').textContent=nfmt(s);st.innerHTML=TX(`$$P(${at(t,s).map(nfmt).join(', ')})$$הנקודה $P$ תמיד במישור, לכל $t$ ו־ $s$ שבוחרים.`)};
  SP=Space3('w1',K=>{K.axes(3.8,1.3);const u=K.C(0,1,.5),v=K.C(1,0,0),A=K.C(1,1,1);K.sheet(A,u,v,2.7);K.arrow(COL.vec,.05).aim(A,K.C(...at(1,0)));K.arrow(COL.vec2,.05).aim(A,K.C(...at(0,1)));K.dot(A,0x172230,.12);K.label('A').position.copy(A).add(K.V3(-.1,.42,0));
    const a=K.rod(COL.vec,.028),b=K.rod(COL.vec2,.028),p=K.dot(A,0xc92a2a,.17),l=K.label('P','#c92a2a',.75);
    return ()=>{const t=+T1.value,s=+S1.value,Q=K.C(...at(t,0)),P=K.C(...at(t,s));a.visible=t!==0;b.visible=s!==0;if(t)a.aim(A,Q);if(s)b.aim(Q,P);p.position.copy(P);l.position.copy(P).add(K.V3(.15,.42,0))}},{text,home:{th:.6,ph:.98},look:[1,1,.8],dist:13});
  for(const s of[T1,S1])s.addEventListener('input',()=>SP.update());return SP})();

// the usual plane with A, two vectors and a normal
const BP={A:[1.6,1.5,0],u:[3.9,1.2,0],v:[2.3,3.1,0],n:[1.6,1.5,2.6]};
const plA=(o={})=>PLN({...o,P:{...BP,...(o.P||{})},hide:['u','v','n',...(o.hide||[])],dots:['A',...(o.dots||[])],off:{A:[-14,8],...(o.off||{})}});
const UV=[['A','u',COL.vec,'u',[4,18]],['A','v',COL.vec2,'v',[-14,-4]]],NN=['A','n',COL.dir,'N',[-15,0]];
const tri3=(k)=>PLN({P:{A:[1.3,1.1,0],B:[4.4,1.3,0],C:[2.6,3.2,0],n:[1.3,1.1,2.5]},hide:['n'],dots:['A','B','C'],off:{A:[-14,8],B:[14,10],C:[6,-16]},ar:[['A','B',COL.vec,'AB',[2,20]],['A','C',COL.vec2,'AC',[-22,-6]],...(k>=1?[['A','n',COL.dir,'N',[-15,0]]]:[])],right:k>=1?[['n','A','B',.4],['n','A','C',.4]]:[]});
const W3=PileSteps('w3',[
  '<b>שני וקטורים במישור:</b>$$[AB:1] = (1, 1, 0) ;; [AC:2] = (0, 2, 1)$$',
  '<b>מחפשים נורמל</b> $[N:3] = (a, b, c)$. הוא מאונך ל־ [AB:1] וגם ל־ [AC:2], ולכן שתי המכפלות הסקלריות הן 0:$$a + b = 0 ;; 2b + c = 0$$נבחר $b = −1$, ונקבל:$$a = 1 // c = 2$$לכן:$$[N:3] = (1, −1, 2)$$',
  '<b>כותבים את המשוואה</b> עם שיעורי הנורמל:$$x − y + 2z + d = 0$$מציבים את $A(1, 0, 2)$:$$1 − 0 + 4 + d = 0 // d = −5$$',
  '<b>המישור הוא:</b>$$x − y + 2z − 5 = 0$$בדיקה עם $B$ ועם $C$:$$2 − 1 + 4 − 5 = 0 ;; 1 − 2 + 6 − 5 = 0$$',
],k=>tri3(k));

const SL=k=>PLN({P:{a:[2,.2,2.3],P:[3.2,2,0],b:[4.1,3.35,-1.72],m:[3.75,2.83,-1.05]},hide:['a','b','m'],dots:['P'],off:{P:[-15,-6]},seg:[['a','P',COL.vec],['P','b',COL.vec,1]]});
const W4=PileSteps('w4',[
  '<b>נקודה כללית על הישר:</b>$$x = 1 + 2t ;; y = 2 − t ;; z = t$$',
  '<b>מציבים במשוואת המישור:</b>$$(1 + 2t) + 2(2 − t) + 3t − 11 = 0 // 3t − 6 = 0 // t = 2$$יש פתרון אחד, ולכן הישר <b>חותך</b> את המישור.',
  '<b>נקודת החיתוך:</b> מציבים $t = 2$ בישר:$$(1, 2, 0) + 2(2, −1, 1) = (5, 0, 2)$$',
],()=>SL());
// two planes that meet: two sheets through a common line
const X2=(o={})=>sol3({P:{a:[0,0,0],b:[5,0,0],c:[5,4,0],d:[0,4,0],e:[1.6,0,-1.5],f:[1.6,4,-1.5],g:[3.6,4,2],h:[3.6,0,2],p:[2.457,0,0],q:[2.457,4,0]},hide:['a','b','c','d','e','f','g','h','p','q'],planes:[['a','b','c','d'],['e','f','g','h']],seg:[['p','q',COL.vec2]],...o});
const W5=PileSteps('w5',[
  '<b>מחברים את שתי המשוואות</b>, וכך $y$ נעלם:$$2x + 2z − 4 = 0 // x = 2 − z$$',
  '<b>מוצאים את $y$</b> מהמשוואה הראשונה:$$y = 3 + z − x // y = 3 + z − (2 − z) = 1 + 2z$$',
  '<b>בוחרים את $z$ להיות הפרמטר:</b>$$z = t$$$$x = 2 − t ;; y = 1 + 2t ;; z = t$$',
  '<b>ישר החיתוך:</b>$$[x] = (2, 1, 0) + t(−1, 2, 1)$$בדיקה: ישר החיתוך נמצא בשני המישורים, ולכן וקטור הכיוון שלו מאונך לשני הנורמלים.$$(−1, 2, 1) · (1, 1, −1) = 0 ;; (−1, 2, 1) · (1, −1, 3) = 0$$',
],()=>X2());
const WIDGETS={w1:W1,w3:W3,w4:W4,w5:W5};

put('f0',cards([[plA({ar:UV}),'שני וקטורים במישור'],[plA({ar:[NN],right:[['n','A','u',.4]]}),'וקטור אחד שניצב לו']]));
put('f1',plA({P:{P:[4.9,2.9,0]},dots:['P'],off:{P:[14,-10]},ar:[...UV]}));
put('f2',plA({P:{P:[4.6,2.4,0]},dots:['P'],off:{P:[15,2]},ar:[NN,['A','P',COL.eq,'AP',[4,20]]],right:[['n','A','P',.42]]}));
put('f3',PLN({P:{A:[1.3,1.1,0],B:[4.4,1.3,0],C:[2.6,3.2,0]},dots:['A','B','C'],off:{A:[-14,8],B:[14,10],C:[6,-16]}}));
const three=()=>cards([[SL(),'חותך','נקודה אחת'],[PLN({P:{a:[.6,1,1.8],b:[5.2,3,1.8]},hide:['a','b'],seg:[['a','b',COL.vec]]}),'מקביל','אין נקודה משותפת'],[PLN({P:{a:[.8,.9,0],b:[5.1,3.1,0]},hide:['a','b'],seg:[['a','b',COL.vec]]}),'מוכל','כל הנקודות']]);
put('f4',three());
put('f5',cards([[X2(),'נחתכים','בישר (ורוד)'],[PLN({P:{a:[0,0,2.2],b:[6,0,2.2],c:[6,4,2.2],d:[0,4,2.2]},hide:['a','b','c','d'],planes:[['a','b','c','d']]}),'מקבילים','אין נקודה משותפת']]));
