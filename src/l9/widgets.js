/* ================= lesson 9 widgets: axes in space ================= */
const W1=(()=>{const S3=['x','y','z'].map(n=>sld('w1'+n)),st=document.querySelector('#w1 .status');let SP=null;
  const text=()=>{const [x,y,z]=S3.map(s=>+s.value);S3.forEach(s=>sld(s.id+'v').textContent=nfmt(+s.value));const n0=[x,y,z].filter(v=>v===0).length;
    const pl=z===0?'xy':y===0?'xz':'yz',axn=x!==0?'x':y!==0?'y':'z';
    st.innerHTML=TX(`$$P(${[x,y,z].map(nfmt).join(', ')})$$`)+TX(n0===3?'<b class="c-eq">זו הראשית, $O$.</b>':n0===2?`<b class="c-eq">$P$ על ציר $${axn}$.</b>`:n0===1?`<b class="c-eq">$P$ במישור $${pl}$.</b>`:'')};
  SP=Space3('w1',K=>{K.axes(4.4,2.2);const f=K.sheet(K.C(1,1,0),K.C(1,0,0),K.C(0,1,0),3.2,0x2f5bea,.1),a=K.rod(COL.vec,.07),b=K.rod(COL.vec2,.07),c=K.rod(COL.dir,.07),op=K.arrow(COL.eq,.06),p=K.dot(K.C(0,0,0),0xc92a2a,.17),l=K.label('P','#c92a2a',.75);K.dot(K.C(0,0,0));K.label('O').position.copy(K.C(-.1,-.35,-.32));
    return ()=>{const [x,y,z]=S3.map(s=>+s.value),P=K.C(x,y,z),q=[K.C(0,0,0),K.C(x,0,0),K.C(x,y,0),P];[a,b,c].forEach((r,i)=>{r.visible=q[i].distanceTo(q[i+1])>.01;if(r.visible)r.aim(q[i],q[i+1])});op.visible=P.length()>.4;if(op.visible)op.aim(q[0],P);p.position.copy(P);l.position.copy(P).add(K.V3(.3,.4,0))}},{text,home:{th:.72,ph:1.12},look:[1.1,.9,.9],dist:14});
  S3.forEach(s=>s.addEventListener('input',()=>SP.update()));return SP})();

const CB=o=>boxA(2,2,2,{k:62,ax:[2.9,2.9,2.7],...o,pts:{M:[2,2,1],...(o.pts||{})},off:{M:[15,0],...(o.off||{})}});
const W6=PileSteps('w6',[
  "<b>ממקמים:</b> שמים את $A$ בראשית, את $AB$ על ציר $x$, את $AD$ על ציר $y$ ואת $AA'$ על ציר $z$.$$A(0, 0, 0) ;; A'(0, 0, 2) ;; C(2, 2, 0) ;; C'(2, 2, 2)$$$M$ אמצע $CC'$, ולכן:$$M(2, 2, 1)$$",
  "<b>הווקטורים</b> יוצאים מקודקוד הזווית, $M$:$$[MA:1] = A − M = (−2, −2, −1)$$$$[MA':2] = A' − M = (−2, −2, 1)$$",
  "<b>המכפלה הסקלרית, והאורכים</b> (כל אחד כשורש של המכפלה הסקלרית):$$[MA:1] · [MA':2] = 4 + 4 − 1 = 7 ;; |[MA:1]| = √(4 + 4 + 1) = 3 ;; |[MA':2]| = √(4 + 4 + 1) = 3$$",
  "<b>הזווית,</b> לפי הנוסחה לזווית בין וקטורים:$$cos α = {7/3 · 3} = {7/9} // α ≈ 38.94°$$",
],k=>CB({ar:k>=1?[['M','A',COL.vec,'',0],['M',"A'",COL.vec2,'',0]]:[]}));
const WIDGETS={w1:W1,w6:W6};

put('f0',ax3({ax:[3.2,3.4,3.2],ar:[[[0,0,0],[1,0,0],COL.vec,'1',[-12,-6]],[[0,0,0],[0,1,0],COL.vec2,'1',[0,17]],[[0,0,0],[0,0,1],COL.dir,'1',[14,0]]],k:46}));
const path9=(p,o={})=>ax3({ax:[4,5,3.6],box:p,pts:{P:p,O:[0,0,0]},off:{O:[-14,-8]},ar:[[[0,0,0],[p[0],0,0],COL.vec,String(p[0]),[-14,-4]],[[p[0],0,0],[p[0],p[1],0],COL.vec2,String(p[1]),[0,17]],[[p[0],p[1],0],p,COL.dir,String(p[2]),[14,0]]],...o});
put('f1',path9([2,3,2]));
const AB9=ask=>ax3({ax:[4.2,5,4],pts:{A:[3,1,1],B:[1,4,3]},off:{A:[-14,4]},seg:[[[3,1,0],'A','#9aa7bd',1,1.4],[[1,4,0],'B','#9aa7bd',1,1.4]],ar:[['A','B',COL.eq,'AB',[0,-20]]]});
put('f2',AB9());
put('f3',ax3({ax:[4,4.6,4],ar:[[[0,0,0],[2,3,0],COL.vec,'u',[4,18]],[[0,0,0],[1,-1,3],COL.vec2,'v',[-16,2]],[[0,0,0],[3,2,3],COL.eq,'u + v',[-2,-44]]],seg:[[[2,3,0],[3,2,3],COL.vec2,1,2],[[1,-1,3],[3,2,3],COL.vec,1,2]]}));
put('f4',ax3({ax:[3.4,3.4,3],neg:1,ar:[[[0,0,0],[1,2,-1],COL.vec,'u',[10,16]],[[0,0,0],[3,0,2],COL.vec2,'v',[-16,-4]]],k:42}));
put('f5',figPoly([['A',[0,0]],['B',[7.5,2.4]],['O',[2,-3.4]]],{h:210,close:false,extra:[segOn([0,0],[7.5,2.4],'#9aa7bd'),vecsOn([[[2,-3.4],[0,0],'OA',COL.vec,-20],[[2,-3.4],[7.5,2.4],'OB',COL.vec2,20],[[2,-3.4],[2.5,.8],'OP',COL.eq,22]]),pt([2.5,.8],'P',[-4,-18],'#c92a2a')]}));
put('f6',CB({seg:[['M','A',COL.navy,0,2.4],['M',"A'",COL.navy,0,2.4]]}));
