/* ================= lesson 13 widgets: angles in space ================= */
const W2=(()=>{const s=sld('w2s'),st=document.querySelector('#w2 .status'),AL=40*Math.PI/180;let SP=null,was=false;
  const text=()=>{const f=+s.value,g=Math.acos(Math.cos(AL)*Math.cos(f*Math.PI/180))*180/Math.PI,z=f===0;sld('w2sv').textContent='';st.innerHTML=TX(`<div class="mline">הזווית: $${Math.round(g)}°$</div>`)+(z?'<b class="c-eq">זו הזווית הקטנה ביותר! הישר הוורוד הוא בדיוק ה"צל" (ההיטל) של הישר הירוק.</b>':'אפשר למצוא זווית קטנה יותר.');if(z&&!was&&typeof confetti==='function')confetti(document.getElementById('w2'),26);was=z};
  SP=Space3('w2',K=>{K.floor(3.3);const A=K.V3(-1.5,0,0),L=4,P=K.V3(-1.5+L*Math.cos(AL),L*Math.sin(AL),0),H=K.V3(P.x,0,0);K.rod(COL.eq,.075).aim(A,P);K.dot(A,0x172230,.12);K.label('A').position.set(-1.85,.2,.25);K.rod(0x9aa7bd,.025).aim(P,H);K.corner(0x55627a,.32).set(H,K.V3(-1,0,0),K.V3(0,1,0));K.dot(P,0x172230,.1);
    const r=K.rod(COL.vec2,.06);return ()=>{const f=+s.value*Math.PI/180;r.aim(A,A.clone().add(K.V3(Math.cos(f)*3.2,0,Math.sin(f)*3.2)))}},{text,home:{th:.45,ph:1.1},look:[0,.9,0],dist:12});
  s.addEventListener('input',()=>SP.update());return SP})();

const W4=(()=>{const s=sld('w4s'),st=document.querySelector('#w4 .status');let SP=null;
  const text=()=>{const f=+s.value;sld('w4sv').textContent='';st.innerHTML=TX(`<div class="mline">הפתיחה: $${f}°$</div>`)+TX(f<90?`הזווית בין המישורים: $${f}°$`:f===90?'<b class="c-eq">המישורים ניצבים.</b>':`הזווית בין המישורים היא הקטנה: $180° − ${f}° = ${180-f}°$`)};
  SP=Space3('w4',K=>{const V=K.V3,O=V(0,0,0),ax=V(0,0,1),mk=c=>{const g=new THREE.PlaneGeometry(2.7,4.4);g.translate(1.35,0,0);const m=K.mesh(g,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.24,side:2,depthWrite:false}));return m};
    const a=mk(COL.vec),b=mk(COL.vec2);const put3=(m,f)=>m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(Math.cos(f),Math.sin(f),0),ax,V(Math.sin(f),-Math.cos(f),0)));put3(a,0);
    K.rod(0x3a2a50,.05).aim(V(0,0,-2.3),V(0,0,2.3));K.rod(COL.vec,.07).aim(O,V(2.1,0,0));const r=K.rod(COL.vec2,.07),c1=K.corner(COL.vec,.36),c2=K.corner(COL.vec2,.36);K.dot(O,0x172230,.12);c1.set(O,V(1,0,0),ax);
    return ()=>{const f=+s.value*Math.PI/180,d=V(Math.cos(f),Math.sin(f),0);put3(b,f);r.aim(O,d.clone().multiplyScalar(2.1));c2.set(O,d,ax)}},{text,home:{th:-.55,ph:1.08},look:[.3,.9,0],dist:11.5});
  s.addEventListener('input',()=>SP.update());return SP})();

const PY13={P:{A:[-3,-3,0],B:[3,-3,0],C:[3,3,0],D:[-3,3,0],O:[0,0,0],M:[3,0,0],S:[0,0,4]}};
// the pyramid drawn with the base edges parallel to the page's axes, BC on the right
const pyr=(o={})=>{const z=.72,P={};for(const n in PY13.P)P[n]=PY13.P[n].map(v=>v*z);return sol3({P,E:[['A','B'],['B','C'],['S','A'],['S','B'],['S','C']],H:[['A','D'],['D','C'],['S','D']],off:{A:[-14,12],B:[10,15],C:[17,4],D:[-15,-9],O:[-14,8],M:[16,8],S:[0,-16]},dots:['O',...(o.M?['M']:[])],hide:o.M?[]:['M'],seg:[['S','O',COL.dir,1],...(o.seg||[])],right:o.right||[],...(o.plane?{plane:o.plane}:{})})};
const W6=PileSteps('w6',[
  '<b>בטריגונומטריה, קודם מוצאים את הזווית:</b> $M$ אמצע $BC$.<br>$OM$ ניצב ל־ $BC$, ולכן לפי משפט שלושת האנכים גם $SM$ ניצב ל־ $BC$.<br>לכן $∠SMO$ היא הזווית בין הפאה לבסיס.',
  '<b>ועכשיו מחשבים</b> במשולש ישר הזווית $SOM$:$$OM = 3 ;; SO = 4$$$$tan α = {4/3} // α ≈ 53.13°$$',
  '<b>עם צירים:</b> שמים את $O$ בראשית.$$B(3, −3, 0) ;; C(3, 3, 0) ;; S(0, 0, 4)$$$$[BC] = (0, 6, 0) // [BS] = (−3, 3, 4)$$',
  '<b>מחפשים נורמל לפאה</b> $SBC$, $[N₁:3] = (a, b, c)$. הוא מאונך ל־ [BC] וגם ל־ [BS]:$$6b = 0 ;; −3a + 3b + 4c = 0$$נבחר $a = 4$:$$[N₁:3] = (4, 0, 3)$$הנורמל לבסיס:$$[N₂:1] = (0, 0, 1)$$',
  '<b>הזווית:</b>$$cos α = {3/5 · 1} = 0.6 // α ≈ 53.13°$$אותה תשובה!',
],k=>pyr({M:k<2,plane:['S','B','C'],...(k<2?{seg:[['O','M',COL.vec],['S','M',COL.eq]],right:[['S','O','M',.4],['S','M','C',.4]]}:{})}));
const WIDGETS={w2:W2,w4:W4,w6:W6};

const lin13=(o={})=>PLN({P:{A:[1.6,1.6,0],P:[4.6,2.2,2.4],H:[4.6,2.2,0],n:[1.6,1.6,2.5]},hide:['n','P',...(o.H?[]:['H']),'x'],dots:['A'],off:{A:[-15,8],H:[14,8]},...o});
const F13={lines:()=>flat([0,7,0,4],[B=>{B.seg([.4,.6],[6.6,3.2],COL.vec,3);B.seg([.6,3.3],[6.4,.8],COL.vec2,3)},B=>{const X=[3.47,1.89];arcAt(X,[6.6,3.2],[6.4,.8],'α',{r:30,lr:16})(B)}])};
const planeAng=()=>lin13({seg:[['A','P',COL.eq],['A','H',COL.vec2],['P','H','#9aa7bd',1]],right:[['P','H','A',.35]]});
const hinge=()=>sol3({P:{a:[0,0,0],b:[4.4,0,0],c:[4.4,4,0],d:[0,4,0],e:[2.6,0,2.9],f:[2.6,4,2.9],O:[0,2,0],u:[3,2,0],v:[1.95,2,2.17]},hide:['a','b','c','d','e','f','O','u','v'],planes:[['a','b','c','d'],['a','e','f','d']],seg:[['a','d','#3a2a50'],['O','u',COL.vec],['O','v',COL.vec2]],right:[['u','O','d',.35],['v','O','d',.35]]});
put('f0',cards([[F13.lines(),'שני ישרים'],[planeAng(),'ישר ומישור'],[hinge(),'שני מישורים']]));
put('f1',F13.lines());
put('f3',flat([0,8,-.4,4.4],[B=>{B.seg([.4,.4],[7.6,.4],'#16935a',3);const O=[2.4,.4],U=[6.4,2.9],Nn=[2.4,4];arcAt(O,[7,.4],U,'α',{r:44,lr:16})(B);arcAt(O,U,Nn,'β',{r:32,lr:16,c:COL.dir})(B);B.arrow(O,U,COL.vec,4.4);B.midLabel(O,U,'u',{col:COL.vec,size:19},22);B.arrow(O,Nn,COL.dir,4.4);B.text(B.X(2.4)-17,B.Y(2.8),'N',{col:COL.dir,size:19});B.dot(O);B.text(B.X(6.6),B.Y(.4)+17,'המישור',{size:14,col:'#16935a'})}]));
put('f5',flat([0,8.6,-.6,4.8],[B=>{const O=[1.2,.6],a=40*Math.PI/180,E=[1.2+6*Math.cos(a),.6+6*Math.sin(a)];B.seg([.4,.6],[8,.6],COL.dir,3);B.seg(O,E,COL.vec,3);arcAt(O,[8,.6],E,'α',{r:42,lr:16})(B);const p=[5.6,.6],q=vsum(O,[3*Math.cos(a),3*Math.sin(a)]);B.arrow(p,[5.6,2.5],COL.dir,4.2);B.text(B.X(5.6)+20,B.Y(2.1),'N₁',{col:COL.dir,size:18});B.arrow(q,[q[0]-1.9*Math.sin(a),q[1]+1.9*Math.cos(a)],COL.vec,4.2);B.text(B.X(q[0]-1.2*Math.sin(a))-24,B.Y(q[1]+1.2*Math.cos(a)),'N₂',{col:COL.vec,size:18});rightAt(p,[8,.6],[5.6,3],11)(B);rightAt(q,E,[q[0]-Math.sin(a),q[1]+Math.cos(a)],11)(B)}]));
put('f6',pyr({plane:['S','B','C']}));
