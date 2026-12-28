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
    `<b>הווקטורים הידועים:</b>${ML(vv('AB')+' = '+av)}${ML(vv('AD')+' = '+bv)}`,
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

/* ---------- W3: P = αA + βB + γC in space, a real 3D scene that can be turned ---------- */
const W3=(()=>{
  const w=document.getElementById('w3'),st=w.querySelector('.status');
  const sl=['a','b','g'].map(n=>document.getElementById('w3'+n)),out=['a','b','g'].map(n=>document.getElementById('w3'+n+'v'));
  const vb=[...w.querySelectorAll('[data-v]')];
  let G=null,loading=false;                                  // the 3D scene, once it is ready
  function text(){
    const [a,b,g]=sl.map(s=>+s.value),s10=a+b+g,on=s10===10;out.forEach((o,i)=>o.textContent=nfmt([a,b,g][i]/10));
    st.innerHTML=`<div class="mline">${M('α + β + γ = '+nfmt(s10/10))}</div>`+(on?`<b class="c-eq">סכום המקדמים 1: הנקודה P במישור ABC.</b>`
      :s10<10?`הסכום קטן מ־1: הנקודה ${M('P')} <b>לא</b> במישור. היא באותו צד של המישור כמו ${M('O')}.`
      :`הסכום גדול מ־1: הנקודה ${M('P')} <b>לא</b> במישור. היא מעבר למישור, בצד השני מ־ ${M('O')}.`);
  }
  function scene3(slot){
    const T=THREE,V3=(x,y,z)=>new T.Vector3(x,y,z),UP=V3(0,1,0);
    const cv=document.createElement('canvas');cv.style.cssText='display:block;width:100%;cursor:grab;touch-action:pan-y';cv.setAttribute('aria-label','שרטוט תלת־ממדי: הנקודה O, המישור ABC והנקודה P');
    const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});slot.innerHTML='';slot.appendChild(cv);r.setPixelRatio(Math.min(devicePixelRatio||1,2));
    const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,200);
    sc.add(new T.HemisphereLight(0xffffff,0xb9c4dd,2.2));const sun=new T.DirectionalLight(0xffffff,1.7);sun.position.set(5,12,8);sc.add(sun);
    const O=V3(0,0,0),E=[V3(3.1,1.7,1.0),V3(-1.0,1.9,3.0),V3(-1.5,2.9,-1.9)],C3=[COL.vec,COL.vec2,COL.dir];
    const n=E[1].clone().sub(E[0]).cross(E[2].clone().sub(E[0])).normalize();if(n.y<0)n.negate();
    const cen=E[0].clone().add(E[1]).add(E[2]).divideScalar(3),u=E[0].clone().sub(cen).normalize(),vv3=n.clone().cross(u);
    const mat=(c,o=1)=>new T.MeshLambertMaterial({color:c,transparent:o<1,opacity:o});
    const mesh=(g,m,p)=>{const x=new T.Mesh(g,m);if(p)x.position.copy(p);sc.add(x);return x};
    /* the plane: a large sheet with a grid, and the triangle ABC on it */
    const R=4.3,basis=new T.Matrix4().makeBasis(u,vv3,n);
    const sheetM=new T.MeshBasicMaterial({color:0x2f5bea,transparent:true,opacity:.13,side:T.DoubleSide,depthWrite:false});
    const sheet=mesh(new T.PlaneGeometry(2*R,2*R),sheetM,cen);sheet.quaternion.setFromRotationMatrix(basis);
    const gp=[];for(let i=-4;i<=4;i++){const k=i/4*R;gp.push(V3(k,-R,0),V3(k,R,0),V3(-R,k,0),V3(R,k,0))}
    const gridM=new T.LineBasicMaterial({color:0x8fa3e8,transparent:true,opacity:.55});const grid=new T.LineSegments(new T.BufferGeometry().setFromPoints(gp),gridM);grid.position.copy(cen);grid.quaternion.copy(sheet.quaternion);sc.add(grid);
    const tg=new T.BufferGeometry().setFromPoints(E);tg.setIndex([0,1,2]);const triM=new T.MeshBasicMaterial({color:0x2f5bea,transparent:true,opacity:.24,side:T.DoubleSide,depthWrite:false});mesh(tg,triM);
    const edgeM=mat(0x4d6fd6);E.forEach((p,i)=>{const q=E[(i+1)%3],d=q.clone().sub(p),c=mesh(new T.CylinderGeometry(.03,.03,d.length(),8),edgeM,p.clone().lerp(q,.5));c.quaternion.setFromUnitVectors(UP,d.normalize())});
    const arrow=(c,rad,o=1)=>{const g=new T.Group(),m=mat(c,o),s=new T.Mesh(new T.CylinderGeometry(rad,rad,1,14),m),h=new T.Mesh(new T.ConeGeometry(rad*2.9,rad*7,18),m);g.add(s,h);sc.add(g);
      g.aim=(p,q)=>{const d=q.clone().sub(p),L=d.length();g.visible=L>.06;if(!g.visible)return;const hl=Math.min(rad*7,L*.6);h.scale.setScalar(hl/(rad*7));h.position.y=L-hl/2;s.scale.y=L-hl*.9;s.position.y=(L-hl*.9)/2;g.position.copy(p);g.quaternion.setFromUnitVectors(UP,d.normalize())};return g};
    const label=(t,c,sz=.62)=>{const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d');x.font='100px LxMath, Rubik, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=16;x.lineJoin='round';x.strokeStyle='#fff';x.strokeText(t,64,68);x.fillStyle=c;x.fillText(t,64,68);
      const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:false}));s.scale.setScalar(sz);s.renderOrder=9;sc.add(s);return s};
    E.forEach((p,i)=>{arrow(C3[i],.05).aim(O,p);mesh(new T.SphereGeometry(.09,16,12),mat(0x172230),p);const o=p.clone().sub(cen).normalize().multiplyScalar(.42);label('ABC'[i],'#172230').position.copy(p).add(o).add(V3(0,.16,0))});
    mesh(new T.SphereGeometry(.1,16,12),mat(0x172230),O);label('O','#172230').position.set(0,-.38,0);
    const path=C3.map(c=>arrow(c,.032,.5)),op=arrow(COL.eq,.075),ball=mesh(new T.SphereGeometry(.17,22,16),mat(0xc92a2a)),lpOn=label('P',COL.eq,.75),lpOff=label('P','#c92a2a',.75);
    const hit=mesh(new T.SphereGeometry(.1,16,12),mat(0xffffff)),ringM=new T.MeshBasicMaterial({color:0x172230,side:T.DoubleSide}),ring=mesh(new T.RingGeometry(.12,.16,26),ringM);ring.quaternion.copy(sheet.quaternion);
    const rest=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0x55627a}));sc.add(rest);
    /* camera: angles around the middle of the picture; "from the side" looks along the plane, so the plane is seen as a line */
    const HOME={th:.62,ph:1.12},side=(()=>{ // of all the directions inside the plane, the one that keeps A, B, C and the middle apart
      let best=0,d=null;for(let k=0;k<60;k++){const a=k/60*Math.PI,q=u.clone().multiplyScalar(Math.cos(a)).addScaledVector(vv3,Math.sin(a)),x=q.clone().cross(n),t=[...E,cen].map(p=>p.dot(x)).sort((p,q)=>p-q);const g=Math.min(t[1]-t[0],t[2]-t[1],t[3]-t[2]);if(g>best){best=g;d=q}}if(d.z<0)d.negate();const s=new T.Spherical().setFromVector3(d);return{th:s.theta,ph:s.phi}})();
    let th=HOME.th,ph=HOME.ph,goal=null,flat=false,P=V3(0,0,0),dist=13,look=V3(0,1.6,0),raf=0;
    const ask=()=>{if(!raf)raf=requestAnimationFrame(tick)};
    function tick(){raf=0;let more=false;if(goal){let d=goal.th-th;d=Math.atan2(Math.sin(d),Math.cos(d));th+=d*.16;ph+=(goal.ph-ph)*.16;more=Math.abs(d)+Math.abs(goal.ph-ph)>.002;if(!more){th=goal.th;ph=goal.ph;goal=null}}
      const far=Math.max(0,P.distanceTo(cen)-3.2),want=13.4+far*2.1,wl=flat?cen:V3(0,1.75,0).lerp(P,Math.min(.4,far*.07));dist+=(want-dist)*.2;look.lerp(wl,.2);if(Math.abs(want-dist)>.01||look.distanceTo(wl)>.005)more=true;
      cam.position.setFromSpherical(new T.Spherical(dist*(cam.aspect<1.15?1.15/cam.aspect*1.02:1),ph,th)).add(look);cam.lookAt(look);r.render(sc,cam);if(more)ask()}
    function draw(){const c=sl.map(s=>+s.value),s10=c[0]+c[1]+c[2],on=s10===10;P=V3(0,0,0);
      c.forEach((k,i)=>{const q=P.clone().addScaledVector(E[i],k/10);path[i].aim(P,q);P=q});op.aim(O,P);ball.position.copy(P);ball.material.color.set(on?COL.eq:0xc92a2a);
      const o=P.clone().normalize().multiplyScalar(.2).add(V3(.32,.36,0));lpOn.visible=on;lpOff.visible=!on;lpOn.position.copy(P).add(o);lpOff.position.copy(P).add(o);
      for(const m of[sheetM,triM])m.color.set(on?0x16935a:0x2f5bea);gridM.color.set(on?0x5cb98a:0x8fa3e8);edgeM.color.set(on?0x16935a:0x4d6fd6);
      const show=!on&&s10>0;hit.visible=ring.visible=rest.visible=show;if(show){const X=P.clone().multiplyScalar(10/s10);hit.position.copy(X);ring.position.copy(X);const from=s10<10?P:X,to=s10<10?X:P,pp=[];if(s10<10){for(let i=0;i<14;i+=2)pp.push(from.clone().lerp(to,i/14),from.clone().lerp(to,(i+1)/14))}rest.geometry.dispose();rest.geometry=new T.BufferGeometry().setFromPoints(pp.length?pp:[X,X])}
      ask()}
    const mark=v=>{flat=v==='side';vb.forEach(b=>b.classList.toggle('on',b.dataset.v===v))};
    vb.forEach(b=>b.onclick=()=>{goal=b.dataset.v==='side'?{...side}:{...HOME};mark(b.dataset.v);ask()});mark('home');
    let dr=null;cv.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);goal=null;cv.style.cursor='grabbing'});
    cv.addEventListener('pointermove',e=>{if(!dr)return;th-=(e.clientX-dr[0])*.011;ph=Math.max(.15,Math.min(2.2,ph-(e.clientY-dr[1])*.008));dr=[e.clientX,e.clientY];mark('');ask()});
    for(const ev of['pointerup','pointercancel'])cv.addEventListener(ev,()=>{dr=null;cv.style.cursor='grab'});
    const size=()=>{const W=slot.clientWidth;if(!W)return;const h=Math.round(Math.min(430,Math.max(300,W*.86)));cv.style.height=h+'px';r.setSize(W,h,false);cam.aspect=W/h;cam.updateProjectionMatrix();ask()};
    size();draw();return{draw,size}}
  sl.forEach(s=>s.addEventListener('input',()=>{text();if(G)G.draw()}));
  function build(slot){text();if(G){G.size();return}if(loading)return;loading=true;
    slot.innerHTML='<div style="line-height:1.6;padding:40px 16px;text-align:center">השרטוט התלת־ממדי נטען…</div>';
    const fail=()=>{loading=false;slot.innerHTML='<div style="line-height:1.6;padding:26px 16px;text-align:center">התלת־ממד לא נטען במכשיר הזה. אפשר להזיז את הסליידרים ולעקוב אחרי סכום המקדמים.</div>'};
    const go=()=>{try{G=scene3(slot)}catch(e){fail()}};
    if(window.THREE)return go();const s=document.createElement('script');s.src='three.min.js';s.onload=go;s.onerror=fail;document.head.appendChild(s)}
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
    `<b>הווקטורים הידועים:</b><div class="mline">${EQS(vv('AB')+' = '+av,vv('AD')+' = '+bv,vv("AA'")+' = '+cv)}</div>`,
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
    const B=new Board(svg,{x0:extend?-1.4:-.8,x1:extend?18.4:10,y0:-1.2,y1:5.2,grid:false});const P=lerp(A,Bq,t),d=vdif(Bq,A);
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
