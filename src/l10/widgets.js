/* ================= lesson 10 widgets: lines in space ================= */
const W1=(()=>{const s=sld('w1t'),st=document.querySelector('#w1 .status');let SP=null;const at=t=>[1+t,2*t,1+t];
  const text=()=>{const t=+s.value;sld('w1tv').textContent=nfmt(t);const p=at(t);st.innerHTML=TX(`$$P = (1, 0, 1) ${t<0?'−':'+'} ${nfmt(Math.abs(t))}(1, 2, 1)$$$$P(${p.map(nfmt).join(', ')})$$`)+(t===0?TX('זו הנקודה $A$ שממנה יצאנו.'):t<0?'הולכים בכיוון ההפוך לווקטור הכיוון.':'')};
  SP=Space3('w1',K=>{K.axes(4,1);const A=K.C(1,0,1);K.rod(0x9aa7bd,.03).aim(K.C(...at(-1.5)),K.C(...at(2.5)));K.arrow(COL.vec,.075).aim(A,K.C(2,2,2));K.dot(A,0x172230,.13);K.label('A').position.copy(A).add(K.V3(0,-.38,.2));K.dot(K.C(0,0,0));
    const op=K.arrow(COL.eq,.045),p=K.dot(A,0xc92a2a,.18),l=K.label('P','#c92a2a',.75);return ()=>{const P=K.C(...at(+s.value));op.aim(K.C(0,0,0),P);p.position.copy(P);l.position.copy(P).add(K.V3(0,.45,0))}},{text,home:{th:.55,ph:1.15},look:[1.4,1.4,.6],dist:12.5});
  s.addEventListener('input',()=>SP.update());return SP})();

const W4=(()=>{const w=document.getElementById('w4'),tb=w.querySelector('.targets'),st=w.querySelector('.status');let i=0,SP=null;
  const L=[["D'","C'",'מקבילים','יש להם אותו כיוון, והם לא נפגשים.'],['B','C','נחתכים','הם נפגשים בנקודה $B$.'],['C',"C'",'מצטלבים','הם לא נפגשים, וגם לא באותו כיוון.'],['A',"C'",'נחתכים','הם נפגשים בנקודה $A$.'],["A'","D'",'מצטלבים','הם לא נפגשים, וגם לא באותו כיוון.']];
  const text=()=>{tb.innerHTML=L.map((l,j)=>TX(`<button class="b ${j===i?'on':''}" data-t="${j}">$${l[0]}${l[1]}$</button>`)).join('');st.innerHTML=TX(`<b class="c-eq">${L[i][2]}.</b> ${L[i][3]}`)};
  SP=Space3('w4',K=>{const P={},s=2.6;for(const [n,p] of Object.entries(BXA(s,s,s)))P[n]=K.C(p[0]-s/2,p[1]-s/2,p[2]);
    [['A','B'],['B','C'],['C','D'],['D','A'],["A'","B'"],["B'","C'"],["C'","D'"],["D'","A'"],['A',"A'"],['B',"B'"],['C',"C'"],['D',"D'"]].forEach(([p,q])=>K.rod(0x55627a,.025).aim(P[p],P[q]));
    const c=K.V3(0,s/2,0);for(const n in P){K.dot(P[n],0x172230,.08);if(n.length===1)K.label(n).position.copy(P[n]).add(P[n].clone().sub(c).normalize().multiplyScalar(.42));else{const l=K.label(n,'#172230',.62);l.position.copy(P[n]).add(P[n].clone().sub(c).normalize().multiplyScalar(.45))}}
    const ext=(r,p,q)=>{const d=q.clone().sub(p);r.aim(p.clone().addScaledVector(d,-.55),q.clone().addScaledVector(d,.55))};ext(K.rod(COL.vec,.07),P.A,P.B);const r=K.rod(COL.vec2,.07);return ()=>ext(r,P[L[i][0]],P[L[i][1]])},{text,home:{th:.62,ph:1.15},look:[0,1.3,0],dist:12.5});
  tb.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){i=+b.dataset.t;SP.update()}});return SP})();

// two lines drawn flat; k: how far the solution is
const cross=(kind,k=0)=>{const svg=el('svg',{viewBox:'0 0 360 190',style:'max-width:400px;width:100%;display:block;margin:auto'}),B=new Board(svg,{x0:0,x1:9,y0:0,y1:4.75,grid:false});
  const a=[.6,.8],b=[8.4,3.9-(kind==='par'?.9:0)],c=kind==='par'?[.6,2.3]:[.8,4],d=kind==='par'?[8.4,4.5]:[8.2,.7],X=(()=>{const D=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]),t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/D;return lerp(a,b,t)})();
  B.seg(a,b,COL.vec,3);if(kind==='skew'){B.seg(c,lerp(c,X,.88),COL.vec2,3);B.seg(lerp(d,X,.88),d,COL.vec2,3)}else B.seg(c,d,COL.vec2,3);
  if(k===1){B.arrow(a,lerp(a,b,.28),COL.vec,4.6);B.arrow(c,lerp(c,d,.28),COL.vec2,4.6)}
  if(k>=2)labsAt(B,[['P',X,[0,-20],'#c92a2a']]);B.text(B.X(b[0])-4,B.Y(b[1])+20,'ℓ₁',{col:COL.vec});B.text(B.X(d[0])-2,B.Y(d[1])-18,'ℓ₂',{col:COL.vec2});return svg};
const W6=PileSteps('w6',[
  '<b>וקטורי הכיוון:</b>$$[u:1] = (1, 2, −1) ;; [v:2] = (1, −1, 3)$$אף אחד אינו כפולה של השני, ולכן הישרים נחתכים או מצטלבים.',
  '<b>מחפשים נקודה משותפת:</b> $t$ ו־ $s$ שנותנים אותה נקודה בשני הישרים. משווים כל שיעור בנפרד:$$1 + t = 4 + s ;; 2t = 3 − s ;; 2 − t = 3 + 3s$$',
  '<b>פותרים את משוואות 1 ו־2:</b>$$t = 3 + s // 2(3 + s) = 3 − s // 3s = −3$$ולכן:$$s = −1 // t = 2$$',
  '<b>בודקים במשוואה 3:</b>$$2 − 2 = 0 // 3 + 3 · (−1) = 0$$אותם $t$ ו־ $s$ מתאימים לשלוש המשוואות, ולכן הישרים <b>נחתכים</b>.',
  '<b>נקודת החיתוך:</b> מציבים $t = 2$ בישר הראשון:$$(1, 0, 2) + 2(1, 2, −1) = (3, 4, 0)$$אפשר לבדוק: גם $s = −1$ בישר השני נותן $(3, 4, 0)$.',
],k=>cross('x',k===0?1:k>=3?2:0));
const WIDGETS={w1:W1,w4:W4,w6:W6};

const ln3=(o={})=>ax3({ax:[3.4,5,4],pts:{A:[1,0,1.4],...(o.pts||{})},off:{A:[-12,-15],...(o.off||{})},...(o.o||{}),seg:[[[1.5,-1,.9],[-.8,3.6,3.2],'#9aa7bd',0,2],...(o.seg||[])],ar:[['A',[.5,1,1.9],COL.vec,o.u||'u',[8,18]],...(o.ar||[])]});
put('f0',ln3({pts:{P:[-.4,2.8,2.8]},ar:[]}));
put('f1',ln3({pts:{P:[-.4,2.8,2.8]},ar:[[[0,0,0],'P',COL.eq,'x',[14,10]],[[0,0,0],'A','#7d8ba6','OA',[-24,14]]]}));
const line2=(list,ar)=>flat([-.6,9.6,-.7,3.4],[segOn([0,0],[9,2.7],'#9aa7bd'),...(ar?[vecsOn(ar)]:[]),...list.map(([n,t,c])=>pt([9*t,2.7*t],n,[-2,-19],c))]);
put('f2',line2([['A',.25],['B',.72]],[[[2.25,.675],[6.48,1.944],'AB',COL.vec,20]]));
put('f3',(()=>{const f=flat([-.6,9.6,-.7,3.4],[segOn([0,0],[9,2.7],'#9aa7bd'),vecsOn([[[1.8,.54],[3.8,1.14],'u',COL.vec,18]]),pt([1.8,.54],'A',[-2,-19]),pt([7,2.1],'P',[-2,-19],'#c92a2a'),pt([7.3,.7],'Q',[14,8],'#c92a2a')]);return f})());
put('f4',cross('skew'));
put('f5',cards([[cross('par'),'מקבילים'],[cross('x'),'נחתכים'],[cross('skew'),'מצטלבים']]));
put('f6',cross('x'));
