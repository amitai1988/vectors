/* ================= lesson 14 widgets: cylinder, cone, sphere ================= */
const W1=(()=>{const w=document.getElementById('w1'),s=sld('w1s'),st=w.querySelector('.status'),vb=[...w.querySelectorAll('[data-v]')];let i=0,SP=null,was=false;const NM=['גליל','חרוט','כדור'];
  const prof=()=>{const p=[];if(i===0)p.push([0,0],[1.5,0],[1.5,2.8],[0,2.8]);if(i===1)p.push([0,0],[1.7,0],[0,2.9]);if(i===2)for(let k=0;k<=28;k++){const a=-Math.PI/2+k/28*Math.PI;p.push([1.5*Math.cos(a),1.5+1.5*Math.sin(a)])}return p};
  const text=()=>{const f=+s.value,z=f===360;sld('w1sv').textContent='';vb.forEach((b,k)=>b.classList.toggle('on',k===i));st.innerHTML=TX(`<div class="mline">$${f}°$</div>`)+(z?`<b class="c-eq">סיבוב שלם: נוצר ${NM[i]}!</b>`:'המשיכו עד לסיבוב שלם.');if(z&&!was&&typeof confetti==='function')confetti(w,26);was=z};
  SP=Space3('w1',K=>{const T=THREE;K.rod(0x172230,.045).aim(K.V3(0,-.5,0),K.V3(0,3.6,0));const m=new T.MeshLambertMaterial({color:0x3d8bfd,transparent:true,opacity:.62,side:T.DoubleSide}),lathe=K.mesh(new T.BufferGeometry(),m),fm=new T.MeshBasicMaterial({color:0xe8590c,side:T.DoubleSide}),a=K.mesh(new T.BufferGeometry(),fm),b=K.mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:0xe8590c,transparent:true,opacity:.4,side:T.DoubleSide}));
    return ()=>{const p=prof(),f=Math.max(1,+s.value)*Math.PI/180;lathe.geometry.dispose();lathe.geometry=new T.LatheGeometry(p.map(([x,y])=>new T.Vector2(x,y)),64,Math.PI/2,f);const sh=new T.Shape();p.forEach(([x,y],k)=>k?sh.lineTo(x,y):sh.moveTo(x,y));for(const g of[a,b]){g.geometry.dispose();g.geometry=new T.ShapeGeometry(sh)}a.rotation.y=f;b.visible=+s.value<360;a.visible=+s.value<360}},{text,home:{th:.5,ph:1.12},look:[0,1.4,0],dist:10.5});
  s.addEventListener('input',()=>SP.update());vb.forEach((b,k)=>b.onclick=()=>{i=k;was=false;SP.update()});return SP})();

/* flat pictures of round solids, in units; e = how open the ellipses look */
const R2=(B,cx,cy,rx,{e=.28,c=COL.navy,w=2.2,back=true,fill='none'}={})=>{const x=B.X(cx),y=B.Y(cy),a=rx*B.s,b=a*e;if(fill!=='none')el('ellipse',{cx:x,cy:y,rx:a,ry:b,fill},B.dl);el('path',{d:`M${x-a} ${y}A${a} ${b} 0 0 0 ${x+a} ${y}`,fill:'none',stroke:c,'stroke-width':w},B.dl);el('path',{d:`M${x-a} ${y}A${a} ${b} 0 0 1 ${x+a} ${y}`,fill:'none',stroke:back?'#9aa7bd':c,'stroke-width':back?1.6:w,'stroke-dasharray':back?'6 5':''},B.dl)};
const lb=(p,t,o,c=COL.navy)=>B=>B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],t,{size:19,col:c}).setAttribute('class','sc');   // lengths, not vectors: no arrow above
const cyl2=(r=2,h=3.6,ex=[],L=true)=>flat([-r-1,r+1,-1.1,h+1],[B=>{R2(B,0,0,r,{fill:'rgba(47,91,234,.10)'});R2(B,0,h,r,{back:false});B.seg([-r,0],[-r,h],COL.navy,2.2);B.seg([r,0],[r,h],COL.navy,2.2);if(L){B.seg([0,0],[0,h],COL.dir,2.4,'6 5');B.seg([0,0],[r,0],COL.vec2,2.6);lb([0,h/2],'h',[-14,0],COL.dir)(B);lb([r/2,0],'r',[0,-13],COL.vec2)(B)}},...ex]);
const cone2=(r=2.2,h=3.6,ex=[],L=true)=>flat([-r-1,r+1,-1.1,h+.8],[B=>{R2(B,0,0,r,{fill:'rgba(47,91,234,.10)'});B.seg([-r,0],[0,h],COL.navy,2.2);B.seg([r,0],[0,h],L?COL.eq:COL.navy,L?3:2.2);if(L){B.seg([0,0],[0,h],COL.dir,2.4,'6 5');B.seg([0,0],[r,0],COL.vec2,2.6);rightAt([0,0],[1,0],[0,1],11,'#7d8ba6')(B);lb([0,h*.42],'h',[-14,0],COL.dir)(B);lb([r/2,0],'r',[0,15],COL.vec2)(B);lb([r/2,h/2],'ℓ',[16,-6],COL.eq)(B)}},...ex]);
const ball2=(R=2,ex=[],L=true)=>flat([-R-.8,R+.8,-R-.6,R+.6],[B=>{el('circle',{cx:B.X(0),cy:B.Y(0),r:R*B.s,fill:'rgba(47,91,234,.08)',stroke:COL.navy,'stroke-width':2.2},B.dl);R2(B,0,0,R);if(L){B.seg([0,0],[R,0],COL.vec2,2.6);B.dot([0,0]);lb([R/2,0],'R',[0,-14],COL.vec2)(B);lb([0,0],'M',[-13,-10])(B)}},...ex],40);
const cut2=(names=true)=>ball2(2.3,[B=>{const d=1.3,r=Math.sqrt(2.3*2.3-d*d);R2(B,0,d,r,{c:'#16935a',fill:'rgba(22,147,90,.2)'});B.seg([0,0],[0,d],COL.dir,2.8);B.seg([0,d],[r,d],COL.eq,2.8);B.seg([0,0],[r,d],COL.vec2,2.8);rightAt([0,d],[1,d],[0,0],11,'#7d8ba6')(B);B.dot([0,0]);B.dot([0,d]);B.dot([r,d]);lb([0,0],'M',[-4,17])(B);lb([0,d],'H',[-14,-8])(B);lb([r,d],'A',[16,-4])(B);lb([0,d/2],'D',[-13,2],COL.dir)(B);lb([r*.45,d],'r',[0,-13],COL.eq)(B);lb([r/2,d/2],'R',[12,12],COL.vec2)(B)}],false);

// the axial section: triangle 6-5-5 with its inscribed circle
const sec=(k=0)=>flat([-4,4.4,-.9,4.8],[B=>{const A=[-3,0],Bq=[3,0],S=[0,4],O=[0,1.5],T=[1.2,2.4];el('polygon',{points:[A,Bq,S].map(p=>B.P(p).join(',')).join(' '),fill:'rgba(47,91,234,.05)',stroke:COL.navy,'stroke-width':2.4},B.dl);el('circle',{cx:B.X(0),cy:B.Y(1.5),r:1.5*B.s,fill:'rgba(22,147,90,.14)',stroke:COL.eq,'stroke-width':2.4},B.dl);
  B.seg(S,[0,0],COL.dir,2,'6 5');lb([1.5,0],'3',[0,15],COL.vec2)(B);if(k>=1)lb([.75,3],'5',[17,-10])(B);if(k>=2){B.seg(O,T,COL.eq,2.8);rightAt(T,O,S,11,COL.len)(B);lb([.6,1.95],'R',[-2,13],COL.eq)(B);B.dot(T);lb(T,'T',[14,2])(B)}rightAt([0,0],Bq,S,11,'#7d8ba6')(B);[[S,'S',[0,-14]],[O,'O',[-15,0]],[Bq,'B',[14,8]],[[0,0],'K',[-4,17]]].forEach(([p,n,o])=>{B.dot(p);lb(p,n,o)(B)})}],44);
const W5=PileSteps('w5',[
  '<b>החתך:</b> משולש שווה שוקיים, ובתוכו עיגול שרדיוסו $R$, רדיוס הכדור. $S$ הוא קודקוד החרוט, $K$ מרכז הבסיס ו־ $O$ מרכז הכדור.$$KB = 3 // SK = 4$$',
  '<b>הקו היוצר,</b> לפי משפט פיתגורס במשולש $SKB$:$$SB = √(9 + 16) = 5$$',
  '<b>משולשים דומים:</b> $T$ היא נקודת ההשקה, ולכן $OT$ ניצב ל־ $SB$. למשולשים $SOT$ ו־ $SBK$ יש זווית משותפת ב־ $S$ וזווית ישרה, ולכן הם דומים:$${OT/BK} = {SO/SB}$$',
  '<b>מציבים:</b> $OT = R$, ו־ $SO = 4 − R$.$${R/3} = {4 − R/5} // 5R = 12 − 3R // R = 1.5$$',
],k=>sec(k));

/* ---------- W6: an oblique prism, all edges equal, 60° everywhere at A ---------- */
const OB=(()=>{const L=4.4,k=L*Math.sqrt(3)/2,A=[0,0,0],Bq=[L,0,0],C=[L/2,k,0],H=[L/2,k/3,0],up=[L/2,k/3,L*Math.sqrt(2/3)],add=(u,v)=>u.map((t,i)=>t+v[i]);return {dx:8,dy:15,P:{A,B:Bq,C,"A'":up,"B'":add(up,Bq),"C'":add(up,C),H},
  E:[['A','B'],["A'","B'"],["B'","C'"],["C'","A'"],['A',"A'"],['B',"B'"]],H:[['A','C'],['B','C'],['C',"C'"]],off:{A:[-15,8],B:[10,16],C:[15,-8],"A'":[-15,-9],"B'":[16,6],"C'":[2,-16],H:[14,11]}}})();
const pr6=k=>sol3({...OB,hide:k>=1?[]:['H'],dots:k>=1?['H']:[],ar:[['A','B',COL.vec,'a',[-8,16]],['A','C',COL.vec2,'b',[2,-14]],['A',"A'",COL.dir,'c',[-16,-2]]],seg:k>=1?[['A','H',COL.len],["A'",'H',COL.eq]]:[],right:k>=1?[["A'",'H','B',.4]]:[]});
const W6=PileSteps('w6',[
  "<b>הווקטורים הידועים:</b>$$[AB] = [a:1] ;; [AC] = [b:2] ;; [AA'] = [c:3]$$כל האורכים 6, וכל הזוויות ביניהם $60°$:$$[a:1]² = [b:2]² = [c:3]² = 36 // [a:1] · [b:2] = [a:1] · [c:3] = [b:2] · [c:3] = 18$$",
  "<b>מביעים את [HA':e].</b> $H$ היא נקודה במישור הבסיס, ולכן יש $x$ ו־ $y$ כך שמתקיים:$$[AH] = x[a:1] + y[b:2] // [HA':e] = [c:3] − x[a:1] − y[b:2]$$",
  "<b>[HA':e] מאונך ל־ [a:1] וגם ל־ [b:2]</b>, ולכן שתי המכפלות הסקלריות הן 0:$$[HA':e] · [a:1] = 0 // [HA':e] · [b:2] = 0$$פותחים סוגריים ומציבים:$$18 − 36x − 18y = 0 ;; 18 − 18x − 36y = 0$$המשוואות סימטריות, ולכן $x = y$:$$54x = 18 // x = y = {1/3}$$",
  "<b>הגובה,</b> כשורש של המכפלה הסקלרית:$$|[HA':e]| = √([HA':e] · [HA':e])$$$[HA':e]$ ניצב ל־ [a:1] ול־ [b:2], ולכן בתוך השורש נשארת רק המכפלה שלו ב־ [c:3]:$$= √([HA':e] · [c:3]) // = √(36 − 6 − 6)$$ולכן:$$HA' = √24 ≈ 4.9$$הגובה קטן מ־ 6, כי המנסרה נטויה.",
  "<b>הנפח:</b> שטח הבסיס, משולש שווה צלעות:$$S = ½ · 6 · 6 · sin 60° ≈ 15.59$$$$V = S · HA' ≈ 76.37$$",
],k=>pr6(k));
const WIDGETS={w1:W1,w5:W5,w6:W6};

put('f0',cards([[cyl2(1.7,3,[],false),'גליל'],[cone2(1.8,3,[],false),'חרוט'],[ball2(1.8,[],false),'כדור']]));
put('f2',cyl2());
put('f2b',cyl2(1.8,3.6,[B=>{el('polygon',{points:[[-1.8,0],[1.8,0],[1.8,3.6],[-1.8,3.6]].map(p=>B.P(p).join(',')).join(' '),fill:'rgba(22,147,90,.18)',stroke:COL.eq,'stroke-width':2.4},B.dl);lb([0,0],'6',[0,-14],COL.eq)(B);lb([1.8,1.8],'6',[-15,0],COL.eq)(B)}],false));
put('f3',cone2());
put('f4',ball2());
put('f4b',cut2());
put('f5',cone2(3,4,[B=>{el('circle',{cx:B.X(0),cy:B.Y(1.5),r:1.5*B.s,fill:'rgba(22,147,90,.18)',stroke:COL.eq,'stroke-width':2.2},B.dl);R2(B,0,1.5,1.5,{c:COL.eq,w:1.6});B.dot([0,1.5])}],false));
put('f6',pr6(0));
