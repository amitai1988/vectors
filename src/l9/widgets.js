/* ================= lesson 9 widgets: axes in space ================= */
const seen9=(id,fn)=>{const w=sld(id);if(!('IntersectionObserver' in window))return fn();const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)&&w.querySelector('canvas')){io.disconnect();fn()}},{threshold:[.5,.6,.7]});const go=()=>w.querySelector('canvas')?io.observe(w.querySelector('canvas')):setTimeout(go,200);go()};
const still9=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* the point walks by itself from the origin, one unit at a time: first along x, then y, then z */
const W1=(()=>{const S3=['x','y','z'].map(n=>sld('w1'+n)),st=document.querySelector('#w1 .status'),go=sld('w1go'),NM=['x','y','z'],CL=['c-vec','c-vec2','c-dir'];
  let SP=null,k=1e9,raf=0,last='',busy=false;
  const goal=()=>S3.map(s=>+s.value),total=()=>goal().reduce((t,v)=>t+Math.abs(v),0);
  // where the point is after k steps, and along which axis it is moving
  const at=k=>{let r=k;const p=[0,0,0];let ax=-1;goal().forEach((v,i)=>{const n=Math.min(Math.abs(v),Math.max(0,r));if(n>0)ax=i;p[i]=Math.sign(v)*n;r-=Math.abs(v)});return {p,ax}};
  const text=()=>{const G=goal(),[x,y,z]=G,done=k>=total();S3.forEach(s=>sld(s.id+'v').textContent=nfmt(+s.value));let h;
    if(done){const n0=G.filter(v=>v===0).length,pl=z===0?'xy':y===0?'xz':'yz',axn=x!==0?'x':y!==0?'y':'z';
      h=TX(`$$P(${G.map(nfmt).join(', ')})$$`)+TX(n0===3?'<b class="c-eq">זו הראשית, $O$.</b>':n0===2?`<b class="c-eq">הגענו! $P$ על ציר $${axn}$.</b>`:n0===1?`<b class="c-eq">הגענו! $P$ במישור $${pl}$.</b>`:'<b class="c-eq">הגענו!</b>')}
    else{const a=at(Math.ceil(k+1e-6)),i=a.ax,n=Math.abs(a.p[i]);h=TX(`$$(${at(Math.floor(k)).p.map(v=>nfmt(v||0)).join(', ')})$$`)+TX(`<b class="${CL[i]}">צעד ${n} מתוך ${Math.abs(G[i])} בכיוון ציר $${NM[i]}$${G[i]<0?' (אחורה)':''}</b>`)}
    if(h!==last){last=h;st.innerHTML=h}};
  SP=Space3('w1',K=>{K.axes(4.4,2.2);K.sheet(K.C(1,1,0),K.C(1,0,0),K.C(0,1,0),3.2,0x2f5bea,.1);
    const rods=[COL.vec,COL.vec2,COL.dir].map(c=>K.rod(c,.07)),op=K.arrow(COL.eq,.06),p=K.dot(K.C(0,0,0),0xc92a2a,.2),l=K.label('P','#c92a2a',.75),prints=[...Array(12)].map(()=>K.dot(K.C(0,0,0),0x172230,.1));
    const ghost=K.mesh(new K.T.SphereGeometry(.2,16,12),K.mat(0xc92a2a,.28));K.dot(K.C(0,0,0));K.label('O').position.copy(K.C(-.1,-.35,-.32));
    return ()=>{const G=goal(),T=total(),done=k>=T,c=at(k).p,P=K.C(...c),q=[K.C(0,0,0),K.C(c[0],0,0),K.C(c[0],c[1],0),P];
      rods.forEach((r,i)=>{r.visible=q[i].distanceTo(q[i+1])>.01;if(r.visible)r.aim(q[i],q[i+1])});
      prints.forEach((d,i)=>{d.visible=i+1<=k+1e-6&&i+1<T;if(d.visible)d.position.copy(K.C(...at(i+1).p))});
      ghost.visible=!done;ghost.position.copy(K.C(...G));op.visible=done&&P.length()>.4;if(op.visible)op.aim(q[0],P);p.position.copy(P);l.position.copy(P).add(K.V3(.3,.4,0))}},{text,home:{th:.72,ph:1.12},look:[1.1,1.15,.9],dist:14.6});
  const stop=()=>{cancelAnimationFrame(raf);busy=false};
  const walk=()=>{stop();const T=total();if(still9||!T){k=1e9;SP.update();return}busy=true;const t0=performance.now()+500,U=620;k=0;SP.update();
    const f=t=>{const s=Math.max(0,(t-t0)/U),n=Math.floor(s),e=Math.min(1,(s-n)/.72);k=Math.min(T,n+e*e*(3-2*e));SP.update();if(k<T)raf=requestAnimationFrame(f);else busy=false};raf=requestAnimationFrame(f)};
  S3.forEach(s=>{s.addEventListener('input',()=>{stop();k=0;SP.update()});s.addEventListener('change',walk)});go.onclick=walk;seen9('w1',walk);return SP})();

/* the vector AB slides, without turning, until it starts at the origin */
const W2=(()=>{const s=sld('w2t'),st=document.querySelector('#w2 .status'),go=sld('w2go'),A=[3,1,3],D=[-2,3,1];let raf=0,last='';
  const text=()=>{const v=+s.value;sld('w2tv').textContent='';const h=v>=100?TX('<b class="c-eq">הווקטור יוצא מהראשית, ומגיע לנקודה:</b>$$(−2, 3, 1)$$אלה השיעורים שלו.'):v<=0?TX('הווקטור יוצא מ־ $A$ ומגיע ל־ $B$.'):'מזיזים, בלי לסובב ובלי לשנות את האורך.';if(h!==last){last=h;st.innerHTML=h}};
  const SP=Space3('w2',K=>{K.axes(4.4,2.6);K.sheet(K.C(1,1,0),K.C(1,0,0),K.C(0,1,0),3.2,0x2f5bea,.1);const c=p=>K.C(...p),B=A.map((v,i)=>v+D[i]),old=K.rod(0x9aa7bd,.035);old.aim(c(A),c(B));K.dot(c(A));K.dot(c(B));K.dot(c([0,0,0]));
    K.label('A').position.copy(c(A)).add(K.V3(-.1,-.4,0));K.label('B').position.copy(c(B)).add(K.V3(.3,.3,0));K.label('O').position.copy(K.C(-.1,-.35,-.32));const ar=K.arrow(COL.eq,.075),end=K.dot(c(D),0xc92a2a,.15),rods=[COL.vec,COL.vec2,COL.dir].map(x=>K.rod(x,.05));
    const q=[[0,0,0],[D[0],0,0],[D[0],D[1],0],D].map(c);rods.forEach((r,i)=>r.aim(q[i],q[i+1]));
    return ()=>{const t=+s.value/100,p=A.map(v=>v*(1-t)),on=t>=1;ar.aim(c(p),c(p.map((v,i)=>v+D[i])));end.visible=on;rods.forEach(r=>r.visible=on)}},{text,home:{th:.72,ph:1.12},look:[1,1.5,.4],dist:16});
  const play=()=>{cancelAnimationFrame(raf);if(still9){s.value=100;SP.update();return}s.value=0;SP.update();const t0=performance.now()+400,f=t=>{const e=Math.max(0,Math.min(1,(t-t0)/2400));s.value=100*e*e*(3-2*e);SP.update();if(e<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  s.addEventListener('input',()=>{cancelAnimationFrame(raf);SP.update()});go.onclick=play;sld('w2').closest('details').addEventListener('toggle',e=>{if(e.target.open)SP.build(document.querySelector('#w2 .slot'))});return SP})();

const CB=o=>boxA(2,2,2,{k:62,ax:[2.9,2.9,2.7],...o,pts:{M:[2,2,1],...(o.pts||{})},off:{M:[15,0],...(o.off||{})}});
const W6=PileSteps('w6',[
  "<b>ממקמים:</b> שמים את $A$ בראשית, את $AB$ על ציר $x$, את $AD$ על ציר $y$ ואת $AA'$ על ציר $z$.$$A(0, 0, 0) ;; A'(0, 0, 2) ;; C(2, 2, 0) ;; C'(2, 2, 2)$$$M$ אמצע $CC'$, ולכן:$$M(2, 2, 1)$$",
  "<b>הווקטורים</b> יוצאים מקודקוד הזווית, $M$:$$[MA:1] = A − M = (−2, −2, −1)$$$$[MA':2] = A' − M = (−2, −2, 1)$$",
  "<b>המכפלה הסקלרית, והאורכים</b> (כל אחד כשורש של המכפלה הסקלרית):$$[MA:1] · [MA':2] = 4 + 4 − 1 = 7 ;; |[MA:1]| = √(4 + 4 + 1) = 3 ;; |[MA':2]| = √(4 + 4 + 1) = 3$$",
  "<b>הזווית,</b> לפי הנוסחה לזווית בין וקטורים:$$cos α = {7/3 · 3} = {7/9} // α ≈ 38.94°$$",
],k=>CB({ar:k>=1?[['M','A',COL.vec,'',0],['M',"A'",COL.vec2,'',0]]:[]}));
const WIDGETS={w1:W1,w2:W2,w6:W6};

put('f0',ax3({ax:[3.2,3.4,3.2],ar:[[[0,0,0],[1,0,0],COL.vec,'1',[-12,-6]],[[0,0,0],[0,1,0],COL.vec2,'1',[0,17]],[[0,0,0],[0,0,1],COL.dir,'1',[14,0]]],k:46}));
const path9=(p,o={})=>ax3({ax:[4,5,3.6],box:p,pts:{P:p,O:[0,0,0]},off:{O:[-14,-8]},ar:[[[0,0,0],[p[0],0,0],COL.vec,String(p[0]),[-14,-4]],[[p[0],0,0],[p[0],p[1],0],COL.vec2,String(p[1]),[0,17]],[[p[0],p[1],0],p,COL.dir,String(p[2]),[14,0]]],...o});
put('f1',path9([2,3,2]));
const pl9=(pl,o)=>ax3({ax:[3,3,3],poly:[pl],k:34,...o});
put('f1p',cards([[pl9([[0,0,0],[2.5,0,0],[2.5,2.5,0],[0,2.5,0]]),'מישור $xy$','הרצפה'],[pl9([[0,0,0],[2.5,0,0],[2.5,0,2.5],[0,0,2.5]]),'מישור $xz$','קיר'],[pl9([[0,0,0],[0,2.5,0],[0,2.5,2.5],[0,0,2.5]]),'מישור $yz$','קיר']]));
put('f3a',ax3({ax:[4,4.6,4],pts:{O:[0,0,0]},off:{O:[-14,-8]},ar:[[[0,0,0],[2,3,0],COL.vec,'u',[2,20]],[[2,3,0],[3,2,3],COL.vec2,'v',[18,0]],[[0,0,0],[3,2,3],COL.eq,'u + v',[-30,-14]]]}));
put('f3k',(()=>{const st=[[0,2,0],[0,0,3],[-4,0,0]],cl=[COL.vec,COL.vec2,COL.dir],nm=['2','3','4'],of=[[0,16],[-12,0],[0,-16]];let p=[0,0,0];const ar=[],P=[p];for(let i=0;i<6;i++){const q=p.map((v,j)=>v+st[i%3][j]);ar.push([p,q,cl[i%3],nm[i%3],of[i%3]]);p=q;P.push(q)}
  return ax3({noax:true,px:[.95,.32],k:26,pts:{A:P[0],B:P[3],C:P[6]},off:{A:[-14,6],B:[2,-20],C:[14,-8]},ar:[...ar,[P[0],P[3],COL.eq,'u',[26,8]],[P[3],P[6],COL.eq,'u',[26,8]]]})})());
put('f4a',ax3({ax:[3.2,3.4,3.2],ar:[[[0,0,0],[1,0,0],COL.vec,'a',[-13,-8]],[[0,0,0],[0,1,0],COL.vec2,'b',[0,19]],[[0,0,0],[0,0,1],COL.dir,'c',[16,0]]],k:50}));
put('f4d',ax3({ax:[4,5,3.8],box:[2.4,3.4,2.6],k:44,poly:[[[0,0,0],[2.4,3.4,0],[2.4,3.4,2.6]]],ar:[[[0,0,0],[2.4,3.4,2.6],COL.vec,'u',[-8,-18]]],seg:[[[0,0,0],[2.4,0,0],COL.navy,0,2.4],[[2.4,0,0],[2.4,3.4,0],COL.navy,0,2.4],[[0,0,0],[2.4,3.4,0],COL.vec2,0,3],[[2.4,3.4,0],[2.4,3.4,2.6],COL.dir,0,3]],right:[[[0,0,0],[2.4,3.4,0],[2.4,3.4,2.6]],[[0,0,0],[2.4,0,0],[2.4,3.4,0]]],txt:[[[1.2,0,0],'x',[-12,-6]],[[2.4,1.7,0],'y',[0,17]],[[1.2,1.7,0],'d',[14,-11]],[[2.4,3.4,1.3],'z',[15,0],COL.dir]]}));
put('f2v',ax3({ax:[4,5,3.6],box:[2,3,2],pts:{P:[2,3,2],O:[0,0,0]},off:{O:[-14,-8]},ar:[['O','P',COL.vec,'u',[-6,-20]]]}));
const AB9=ask=>ax3({ax:[4.2,5,4.4],pts:{A:[3,1,3],B:[1,4,4]},off:{A:[-14,4]},seg:[[[3,1,0],'A','#9aa7bd',1,1.4],[[1,4,0],'B','#9aa7bd',1,1.4]],ar:[['A','B',COL.eq,'AB',[0,-20]]]});
put('f2',AB9());
put('f3',ax3({ax:[4,4.6,4],ar:[[[0,0,0],[2,3,0],COL.vec,'u',[4,18]],[[0,0,0],[1,-1,3],COL.vec2,'v',[-16,2]],[[0,0,0],[3,2,3],COL.eq,'u + v',[-2,-44]]],seg:[[[2,3,0],[3,2,3],COL.vec2,1,2],[[1,-1,3],[3,2,3],COL.vec,1,2]]}));
put('f4',ax3({ax:[3.4,3.4,3],neg:1,ar:[[[0,0,0],[1,2,-1],COL.vec,'u',[10,16]],[[0,0,0],[3,0,2],COL.vec2,'v',[-16,-4]]],k:42}));
put('f5',figPoly([['A',[0,0]],['B',[7.5,2.4]],['O',[2,-3.4]]],{h:210,close:false,extra:[segOn([0,0],[7.5,2.4],'#9aa7bd'),vecsOn([[[2,-3.4],[0,0],'OA',COL.vec,-20],[[2,-3.4],[7.5,2.4],'OB',COL.vec2,20],[[2,-3.4],[2.5,.8],'OP',COL.eq,22]]),pt([2.5,.8],'P',[-4,-18],'#c92a2a')]}));
put('f6',CB({seg:[['M','A',COL.navy,0,2.4],['M',"A'",COL.navy,0,2.4]]}));
