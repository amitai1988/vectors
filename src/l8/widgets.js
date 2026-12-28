/* ================= lesson 8 widgets: proofs with the scalar product ================= */
/* ---------- W1: parallelogram with AB = 2AD, M the middle of DC ---------- */
const G1=(()=>{const A=[0,0],Bq=[6,0],D=[3*Math.cos(1.17),3*Math.sin(1.17)],C=[6+D[0],D[1]];return {A,B:Bq,C,D,M:[(C[0]+D[0])/2,D[1]]}})();
const par1=(extra=[])=>figPoly([['A',G1.A],['B',G1.B],['C',G1.C],['D',G1.D]],{h:200,extra:[...extra,pt(G1.M,'M',[0,-18])]});
const base1=vecsOn([[G1.A,G1.B,'2a',COL.vec,18],[G1.A,G1.D,'b',COL.vec2,-18]]);
const W1=PileSteps('w1',[
  '<b>בוחרים וקטורים ידועים:</b> $M$ אמצע $DC$, ולכן נוח לבחור את חצי הצלע:$$[DM] = [MC] = [a:1] // [AD] = [b:2]$$הצלע $AB$ ארוכה פי 2 מ־ $AD$, ולכן האורכים <b>שווים</b>:$$|[a:1]| = |[b:2]|$$',
  '<b>מביעים את שני הווקטורים:</b>$$[AM] = [AD] + [DM] = [b:2] + [a:1]$$$$[BM] = [BC] + [CM] = [b:2] − [a:1]$$',
  '<b>מחשבים את המכפלה:</b>$$[AM] · [BM] = ([b:2] + [a:1]) · ([b:2] − [a:1])$$$$[AM] · [BM] = |[b:2]|² − |[a:1]|²$$האורכים שווים, ולכן:$$[AM] · [BM] = 0$$',
  '<b>מסקנה:</b> המכפלה היא 0, ולכן $AM$ ניצב ל־ $BM$. מ.ש.ל.',
],k=>k===0?par1([vecsOn([[G1.D,G1.M,'a',COL.vec,18],[G1.M,G1.C,'a',COL.vec,18],[G1.A,G1.D,'b',COL.vec2,-18]])])
  :k===1?par1([vecsOn([[G1.A,G1.D,'b',COL.vec2,-18],[G1.D,G1.M,'a',COL.vec,18],[G1.B,G1.C,'b',COL.vec2,18],[G1.C,G1.M,'−a',COL.vec,-18],[G1.A,G1.M,'',COL.eq],[G1.B,G1.M,'',COL.dir]])])
  :par1([vecsOn([[G1.A,G1.M,'AM',COL.eq,-20],[G1.B,G1.M,'BM',COL.dir,20]]),...(k===3?[rightAt(G1.M,G1.A,G1.B,14,COL.len)]:[])]));

/* ---------- W2: a pole on the floor, a line of the floor that turns ---------- */
const W2=(()=>{
  const w=document.getElementById('w2'),st=w.querySelector('.status'),sl=document.getElementById('w2s'),vb=[...w.querySelectorAll('[data-v]')];let mode='up',SP=null;const TL=28*Math.PI/180;
  const ang=()=>{const f=+sl.value*Math.PI/180;return mode==='up'?90:Math.acos(Math.sin(TL)*Math.cos(f))*180/Math.PI};
  const text=()=>{const a=ang(),r=Math.abs(a-90)<.01;vb.forEach(b=>b.classList.toggle('on',b.dataset.v===mode));
    st.innerHTML=`<div class="mline">הזווית: <span class="m">${r?'90':nfmt(Math.round(a))}°</span></div>`+(mode==='up'?'<b class="c-eq">העמוד ניצב לישר, בכל כיוון שמסובבים אותו.</b>':r?'<b class="c-eq">כאן הזווית ישרה, אבל העמוד נטוי!</b> ישר אחד לא מספיק.':'העמוד הנטוי לא ניצב לישר הזה. חפשו ישר שכן ניצב לו.')};
  SP=Space3('w2',K=>{K.floor();const O=K.V3(0,0,0),pole=K.rod(COL.vec,.13),line=K.rod(COL.vec2,.05),c=K.corner(COL.eq,.55),cap=K.dot(O,COL.vec,.17);K.dot(O);
    return ()=>{const f=+sl.value*Math.PI/180,d=K.V3(Math.cos(f),0,Math.sin(f)),p=mode==='up'?K.V3(0,1,0):K.V3(Math.sin(TL),Math.cos(TL),0),top=p.clone().multiplyScalar(3.6);
      pole.aim(O,top);cap.position.copy(top);line.aim(d.clone().multiplyScalar(-3.1),d.clone().multiplyScalar(3.1));c.set(O,p,d,Math.abs(ang()-90)<.01)}},{text,home:{th:.55,ph:1.08},look:[0,1.2,0],dist:12.5});
  sl.addEventListener('input',()=>SP.update());vb.forEach(b=>b.onclick=()=>{mode=b.dataset.v;SP.update()});
  return SP})();

/* ---------- W4: the diagonal of a cube and the plane A'BD ---------- */
const CU={...BOX3(4,4,4),dx:18,dy:7},PL=["A'",'B','D'],DG=['A',"C'",COL.eq];
const W4=PileSteps('w4',[
  "<b>הווקטורים הידועים:</b>$$[AB] = [a:1] ;; [AD] = [b:2] ;; [AA'] = [c:3]$$בקובייה כל המכפלות ביניהם הן 0, וכל האורכים שווים:$$[a:1]² = [b:2]² = [c:3]²$$",
  "<b>בוחרים שני וקטורים במישור.</b> נוכיח שהאלכסון $AC'$ מאונך לשניהם. מביעים:$$[BD] = [b:2] − [a:1] ;; [BA'] = [c:3] − [a:1]$$ואת האלכסון:$$[AC':e] = [a:1] + [b:2] + [c:3]$$",
  "<b>האלכסון $AC'$ מאונך ל־ $BD$:</b>$$[AC':e] · [BD] = ([a:1] + [b:2] + [c:3]) · ([b:2] − [a:1])$$המכפלות של וקטורים שונים הן 0, ונשאר:$$[AC':e] · [BD] = [b:2]² − [a:1]² = 0$$",
  "<b>האלכסון $AC'$ מאונך ל־ $BA'$:</b>$$[AC':e] · [BA'] = ([a:1] + [b:2] + [c:3]) · ([c:3] − [a:1])$$$$[AC':e] · [BA'] = [c:3]² − [a:1]² = 0$$",
  "<b>מסקנה:</b> $AC'$ ניצב לשני ישרים במישור $A'BD$, שאינם באותו כיוון. לכן הוא ניצב למישור כולו. מ.ש.ל.",
],k=>k===0?with3(CU,{ar:ABC3}):with3(CU,{plane:PL,seg:k===1?[DG]:[],ar:[...(k>1?[['A',"C'",COL.eq,'',0]]:[]),...(k===1||k===2||k===4?[['B','D',COL.len,'',0]]:[]),...(k===1||k===3||k===4?[['B',"A'",COL.dir,'',0]]:[])]}));

/* ---------- W5: the three perpendiculars ---------- */
const W5=(()=>{
  const w=document.getElementById('w5'),st=w.querySelector('.status'),sl=document.getElementById('w5s'),HA=2.5,HP=2.7;let SP=null,was=false;
  const text=()=>{const f=+sl.value,c=Math.cos(f*Math.PI/180)*HA/Math.hypot(HA,HP),g=Math.round(Math.acos(c)*180/Math.PI),z=f===90;
    st.innerHTML=TX(`<div class="mline">עם ההיטל $HA$: $${f}°$</div><div class="mline">עם המשופע $PA$: $${z?90:g}°$</div>`)+(z?'<b class="c-eq">שתי הזוויות ישרות באותו רגע!</b>':'הישר לא ניצב להיטל, והוא גם לא ניצב למשופע.');
    if(z&&!was&&typeof confetti==='function')confetti(w,26);was=z};
  SP=Space3('w5',K=>{const V=K.V3;K.floor();const H=V(-1.4,0,0),A=V(-1.4+HA,0,0),P=V(-1.4,HP,0);
    K.rod(COL.dir,.07).aim(H,P);K.rod(COL.vec,.07).aim(H,A);K.rod(COL.eq,.07).aim(A,P);for(const p of[H,A,P])K.dot(p,0x172230,.11);
    K.label('H').position.set(-1.8,.15,0);K.label('A').position.set(A.x+.3,.32,.25);K.label('P').position.set(-1.4,HP+.42,0);
    K.corner(0x55627a,.36).set(H,V(1,0,0),V(0,1,0));const line=K.rod(COL.vec2,.055),c1=K.corner(COL.vec,.42),c2=K.corner(COL.eq,.42);
    return ()=>{const f=+sl.value*Math.PI/180,d=V(-Math.cos(f),0,Math.sin(f)),on=+sl.value===90;line.aim(A.clone().addScaledVector(d,-2.6),A.clone().addScaledVector(d,2.6));c1.set(A,H.clone().sub(A),d,on);c2.set(A,P.clone().sub(A),d,on)}},{text,home:{th:.75,ph:1.08},look:[0,.9,0],dist:11.5});
  sl.addEventListener('input',()=>SP.update());return SP})();

/* ---------- W6: pyramid SABC ---------- */
const PY6={P:{A:[0,2.4,0],B:[5.6,3,0],C:[2,0,0],S:[0,2.4,3.6]},E:[['S','A'],['S','C'],['S','B'],['A','C'],['C','B']],H:[['A','B']],off:{A:[-17,4],B:[17,2],C:[2,19],S:[0,-16]}};
const RC=['A','C','B',.4],R2=['S','C','B',.62];
const W6=PileSteps('w6',[
  '<b>האנך:</b> $SA$ ניצב למישור הבסיס $ABC$.',
  '<b>המשופע וההיטל:</b> $SC$ הוא משופע, וההיטל שלו על הבסיס הוא $AC$.',
  '<b>הישר במישור:</b> נתון שהזווית $ACB$ ישרה, ולכן $BC$ ניצב להיטל $AC$.',
  '<b>לפי משפט שלושת האנכים</b>, $BC$ ניצב גם למשופע $SC$. לכן הזווית $SCB$ ישרה.',
  '<b>האורך של $SC$:</b> המשולש $SAC$ ישר זווית, כי $SA$ ניצב לבסיס. לפי משפט פיתגורס:$$SC² = SA² + AC² = 16 + 9 = 25 // SC = 5$$',
  '<b>השטח:</b> במשולש $SBC$ הזווית $C$ ישרה:$$S = {SC · BC/2} = {5 · 6/2} = 15$$',
],k=>with3(PY6,{seg:[['S','A',COL.dir],...(k>=1?[['S','C',COL.eq],['A','C',COL.vec]]:[]),...(k>=2?[['B','C',COL.vec2]]:[])],right:[['S','A','C',.42],...(k>=2?[RC]:[]),...(k>=3?[R2]:[])],...(k===5?{plane:['S','C','B']}:{})}));
const WIDGETS={w1:W1,w2:W2,w4:W4,w5:W5,w6:W6};

/* ---------- figures ---------- */
put('f1',par1([segOn(G1.A,G1.M),segOn(G1.B,G1.M)]));
const FL={P:{a:[0,0,0],b:[5.4,0,0],c:[5.4,4.4,0],d:[0,4.4,0],O:[2.4,1.9,0],h:[2.4,1.9,3],u:[4.8,1.5,0],v:[2.9,4,0]},hide:['a','b','c','d','O','h','u','v'],planes:[['a','b','c','d']],dots:[]};
put('f2',sol3({P:{a:[0,0,0],b:[6,0,0],c:[6,4.2,0],d:[0,4.2,0],O:[3,2.1,0],T:[3,2.1,3.2],p1:[.8,1.2,0],q1:[5.2,3,0],p2:[1.6,3.7,0],q2:[4.4,.5,0],p3:[.7,2.6,0],q3:[5.3,1.6,0]},hide:['a','b','c','d','O','T','p1','q1','p2','q2','p3','q3'],planes:[['a','b','c','d']],dots:['O'],seg:[['p1','q1',COL.vec2],['p2','q2',COL.vec2],['p3','q3',COL.vec2],['O','T',COL.vec]]}));
put('f3',sol3({...FL,ar:[['O','u',COL.vec,'u',[8,18]],['O','v',COL.vec2,'v',[-16,-2]],['O','h',COL.dir,'h',[-16,0]]],right:[['h','O','u',.4],['h','O','v',.4]]}));
put('f4',with3(CU,{plane:PL,seg:[DG]}));
put('f5',sol3({P:{a:[0,0,0],b:[6,0,0],c:[6,4,0],d:[0,4,0],H:[1.4,2,0],A:[4.4,2,0],P:[1.4,2,3.2]},hide:['a','b','c','d'],planes:[['a','b','c','d']],dots:['H','A','P'],off:{H:[-15,8],A:[16,8],P:[0,-17]},seg:[['P','H',COL.dir],['H','A',COL.vec],['P','A',COL.eq]],right:[['P','H','A',.4]]}));
put('f6',with3(PY6,{seg:[['S','A',COL.dir]],right:[['S','A','C',.42],RC]}));
