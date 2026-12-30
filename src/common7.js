/* ================= shared by lessons 7+ ================= */
/* the short math syntax of src/mathtext.py, for text written in JS. TX(x) also walks arrays and objects (functions stay). */
const TXC={1:'c-vec',2:'c-vec2',3:'c-dir',e:'c-eq'};
const tx1=s=>s.replace(/\$\$([\s\S]+?)\$\$/g,(m,b)=>b.includes(';;')?'<div class="mline"><span class="eqs">'+b.split(';;').map((x,i)=>`<span>${i+1}) <span class="m">${x.trim()}</span></span>`).join('')+'</span></div>'
  :b.split('//').map(x=>`<div class="mline"><span class="m">${x.trim()}</span></div>`).join(''))
  .replace(/\$([^$]+)\$/g,'<span class="m">$1</span>')
  .replace(/\{([^{}\/]+)\/([^{}]+)\}/g,'<span class="fr"><span>$1</span><span>$2</span></span>')
  .replace(/\[([A-Za-z0'′₁₂]{1,5})(?::([123e]))?\]/g,(m,v,c)=>`<span class="v ${TXC[c]||''}">${v}</span>`);
// √(…) that holds a vector or inner brackets: one root over all of it (as _roots in mathtext.py)
const roots=s=>{let i=s.indexOf('√(');while(i>=0){let d=0,j=i+1;for(;j<s.length;j++){if(s[j]==='(')d++;else if(s[j]===')'&&--d===0)break}if(j>=s.length)break;const x=s.slice(i+2,j);
  if(x){s=s.slice(0,i)+'<span class="rt">√(<span class="ri">'+x+'</span>)</span>'+s.slice(j+1);i=s.indexOf('√(',i+20)}else i=s.indexOf('√(',j)}return s};
const TX=x=>typeof x==='string'?roots(tx1(x)):Array.isArray(x)?x.map(TX):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,TX(v)])):x;
const nfmt=x=>{const r=Math.round(x*100)/100;let s=Math.abs(r).toFixed(2).replace(/0+$/,'').replace(/\.$/,'');return (r<0?'−':'')+s};

/* ---- flat figures ---- */
const vecsOn=list=>B=>list.forEach(([p,q,lb,c,off])=>{B.arrow(p,q,c,4.2);if(lb)B.midLabel(p,q,lb,{col:c,size:18,vec:true},off||18)});
const segOn=(p,q,c,dash)=>B=>B.seg(p,q,c||COL.navy,2.2,dash?'6 5':'');
const labsAt=(B,list)=>list.forEach(([n,p,o,c])=>{B.dot(p,c||COL.navy,c?6:4.5);B.text(B.X(p[0])+o[0],B.Y(p[1])+o[1],n,{size:19,col:c||COL.navy})});
const pt=(p,n,o,c)=>B=>labsAt(B,[[n,p,o,c]]);
const dirPx=(B,o,p)=>{const [x,y]=B.P(o),[a,b]=B.P(p),L=Math.hypot(a-x,b-y)||1;return [(a-x)/L,(b-y)/L]};
// a right-angle mark at o, between the directions to p and to q
const rightAt=(o,p,q,s=13,c=COL.navy)=>B=>{const [x,y]=B.P(o),u=dirPx(B,o,p),v=dirPx(B,o,q);el('polyline',{points:`${x+u[0]*s},${y+u[1]*s} ${x+(u[0]+v[0])*s},${y+(u[1]+v[1])*s} ${x+v[0]*s},${y+v[1]*s}`,fill:'none',stroke:c,'stroke-width':2},B.dl)};
// an angle arc at o from the direction of p to the direction of q, with a label
const arcAt=(o,p,q,lb,{r=30,c=COL.len,lr=20,size=17}={})=>B=>{const [x,y]=B.P(o),u=dirPx(B,o,p),v=dirPx(B,o,q);let a=Math.atan2(u[1],u[0]),d=Math.atan2(v[1],v[0])-a;d=Math.atan2(Math.sin(d),Math.cos(d));
  const e=a+d,m=a+d/2;el('path',{d:`M${x} ${y}L${x+r*Math.cos(a)} ${y+r*Math.sin(a)}A${r} ${r} 0 0 ${d>0?1:0} ${x+r*Math.cos(e)} ${y+r*Math.sin(e)}Z`,fill:c,'fill-opacity':.16,stroke:c,'stroke-width':2},B.dl);
  if(lb)B.text(x+(r+lr)*Math.cos(m),y+(r+lr)*Math.sin(m),lb,{size,col:c})};
// two vectors from one point, with the angle between them; o.arc=false hides the arc
const angFig=(deg,lu,lv,{u='u',v='v',arc=null,h=190,right=false,extra=[],tilt=0}={})=>{const t=tilt*Math.PI/180,a=deg*Math.PI/180+t,U=[lu*Math.cos(t),lu*Math.sin(t)],W=[lv*Math.cos(a),lv*Math.sin(a)];
  const xs=[0,U[0],W[0]],ys=[0,U[1],W[1]];const X0=Math.min(...xs),X1=Math.max(...xs),Y0=Math.min(...ys),Y1=Math.max(...ys),k=Math.min(290/(X1-X0),(h-60)/Math.max(Y1-Y0,1)),mx=34/k,my=30/k;
  const svg=el('svg',{viewBox:`0 0 ${(X1-X0)*k+68} ${(Y1-Y0)*k+60}`,style:`max-width:${((X1-X0)*k+68)*1.15}px;width:100%;display:block;margin:auto`});
  const B=new Board(svg,{x0:X0-mx,x1:X1+mx,y0:Y0-my,y1:Y1+my,grid:false});
  if(right)rightAt([0,0],U,W)(B);else if(arc!==false)arcAt([0,0],U,W,arc===null?deg+'°':arc)(B);
  vecsOn([[[0,0],U,u,COL.vec,18],[[0,0],W,v,COL.vec2,-18]])(B);extra.forEach(f=>f(B,U,W));B.dot([0,0]);return svg};

/* ---- solids: points in space, drawn flat ---- */
function sol3({P,E=[],H=[],off={},plane,planes,ar=[],seg=[],right=[],dots=[],hide=[],max=460,dx=24,dy=15}){
  const pr3=([x,y,z])=>[x*46+y*dx,-z*44-y*dy],Q={};for(const n in P)Q[n]=pr3(P[n]);const xs=Object.values(Q).map(p=>p[0]),ys=Object.values(Q).map(p=>p[1]);
  const x0=Math.min(...xs)-36,y0=Math.min(...ys)-34,w=Math.max(...xs)-x0+36,h=Math.max(...ys)-y0+36;
  const svg=el('svg',{viewBox:`${x0} ${y0} ${w} ${h}`,style:`max-width:${Math.min(max,w*1.5)}px;width:100%;display:block;margin:auto`});
  (planes||(plane?[plane]:[])).forEach(pl=>el('polygon',{points:pl.map(n=>Q[n].join(',')).join(' '),fill:'rgba(22,147,90,.22)',stroke:'#16935a','stroke-width':1.5},svg));
  const ln=(p,q,c,wd,da)=>el('line',{x1:Q[p][0],y1:Q[p][1],x2:Q[q][0],y2:Q[q][1],stroke:c,'stroke-width':wd,'stroke-dasharray':da||'','stroke-linecap':'round'},svg);
  H.forEach(e=>ln(...e,'#9aa7bd',1.6,'6 5'));E.forEach(e=>ln(...e,'#172230',2));seg.forEach(([p,q,c,da])=>ln(p,q,c||COL.navy,2.6,da?'7 5':''));
  right.forEach(([p,o,q,s=.42])=>{const V=(a,b)=>a.map((x,i)=>b[i]-x),nm=v=>{const L=Math.hypot(...v)||1;return v.map(x=>x/L*s)},u=nm(V(P[o],P[p])),v=nm(V(P[o],P[q])),A=(...k)=>pr3(P[o].map((x,i)=>x+k.reduce((t,r)=>t+r[i],0))).join(',');
    el('polyline',{points:[A(u),A(u,v),A(v)].join(' '),fill:'none',stroke:COL.len,'stroke-width':2.2},svg)});
  const text=(x,y,t,c)=>{const e=el('text',{x,y,'font-size':19,'font-weight':700,'text-anchor':'middle','dominant-baseline':'middle','font-family':'Rubik, Arial, sans-serif',fill:c,direction:'ltr',stroke:'#fff','stroke-width':4,'paint-order':'stroke'},svg);e.textContent=t};
  ar.forEach(([p,q,c,lb,lo=[0,18],da])=>{const [x1,y1]=Q[p],[x2,y2]=Q[q],L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;
    el('line',{x1,y1,x2:x2-ux*11,y2:y2-uy*11,stroke:c,'stroke-width':4.3,'stroke-linecap':'round','stroke-dasharray':da?'9 6':''},svg);
    el('polygon',{points:`${x2},${y2} ${x2-ux*15-uy*7},${y2-uy*15+ux*7} ${x2-ux*15+uy*7},${y2-uy*15-ux*7}`,fill:c},svg);if(lb)text((x1+x2)/2+lo[0],(y1+y2)/2+lo[1],lb,c)});
  const cx=xs.reduce((a,b)=>a+b)/xs.length,cy=ys.reduce((a,b)=>a+b)/ys.length;
  for(const n in P){if(hide.includes(n))continue;if(dots.includes(n))el('circle',{cx:Q[n][0],cy:Q[n][1],r:4.5,fill:'#172230'},svg);const [x,y]=Q[n],L=Math.hypot(x-cx,y-cy)||1,o=off[n]||[(x-cx)/L*17,(y-cy)/L*17];text(x+o[0],y+o[1],n,'#172230')}
  return svg}
const BOX3=(w,d,h)=>({P:{A:[0,0,0],B:[w,0,0],C:[w,d,0],D:[0,d,0],"A'":[0,0,h],"B'":[w,0,h],"C'":[w,d,h],"D'":[0,d,h]},
  E:[['A','B'],['B','C'],["A'","B'"],["B'","C'"],["C'","D'"],["D'","A'"],['A',"A'"],['B',"B'"],['C',"C'"]],H:[['C','D'],['D','A'],['D',"D'"]],
  off:{A:[-14,12],B:[10,15],C:[17,6],D:[-15,-9],"A'":[-17,-6],"B'":[17,11],"C'":[17,-8],"D'":[-6,-15]}});
const with3=(S0,o={})=>sol3({...S0,...o,P:{...S0.P,...(o.P||{})},off:{...S0.off,...(o.off||{})},E:o.E||S0.E,H:o.H||S0.H});
const ABC3=[['A','B',COL.vec,'a',[0,20]],['A','D',COL.vec2,'b',[17,6]],['A',"A'",COL.dir,'c',[-15,0]]];

/* ---- a long solution: the steps stay open one under the other ---- */
function PileSteps(id,steps,fig){
  steps=TX(steps);const w=document.getElementById(id),st=w.querySelector('.status'),list=w.querySelector('.steplist'),slot=w.querySelector('.slot');let k=0,all=false;
  const nb=w.querySelector('[data-a=next]'),pb=w.querySelector('[data-a=prev]'),rb=w.querySelector('[data-a=reset]');
  const ab=document.createElement('button');ab.className='b';ab.dataset.a='all';rb.after(ab);
  function render(){slot.innerHTML='';slot.appendChild(fig(all?steps.length-1:k));
    const one=(s,i)=>`<div class="stp ${i===k&&!all?'cur':''}"><b>${i+1}</b><div>${s}</div></div>`;
    list.innerHTML=(all?steps:steps.slice(0,k+1)).map(one).join('');
    nb.disabled=all||k>=steps.length-1;pb.disabled=all||k<=0;st.textContent=all?'':`שלב ${k+1} מתוך ${steps.length}`;
    ab.textContent=all?'שלב אחרי שלב':'📜 כל השלבים'}
  nb.onclick=()=>{if(k<steps.length-1){k++;render()}};pb.onclick=()=>{if(k>0){k--;render()}};rb.onclick=()=>{k=0;all=false;render()};ab.onclick=()=>{all=!all;render()};
  render();return {build(){render()}}}

/* ---- a real 3D scene that turns when dragged. make(K) builds it and returns draw(); K has the tools below ---- */
function Space3(id,make,{home={th:.6,ph:1.12},look=[0,1.2,0],dist=12,text=()=>{}}={}){
  const w=document.getElementById(id);let G=null,loading=false;
  function scene(slot){const T=THREE,V3=(x,y,z)=>new T.Vector3(x,y,z),UP=V3(0,1,0);
    const cv=document.createElement('canvas');cv.style.cssText='display:block;width:100%;cursor:grab;touch-action:none';cv.setAttribute('aria-label','שרטוט תלת־ממדי');
    const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});slot.innerHTML='';slot.appendChild(cv);r.setPixelRatio(Math.min(devicePixelRatio||1,2));
    const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,200);sc.add(new T.HemisphereLight(0xffffff,0xb9c4dd,2.2));const sun=new T.DirectionalLight(0xffffff,1.7);sun.position.set(5,12,8);sc.add(sun);
    const mat=(c,o=1)=>new T.MeshLambertMaterial({color:c,transparent:o<1,opacity:o}),mesh=(g,m,p)=>{const x=new T.Mesh(g,m);if(p)x.position.copy(p);sc.add(x);return x};
    const rod=(c,rad,o=1)=>{const m=mat(c,o),s=mesh(new T.CylinderGeometry(rad,rad,1,14),m);s.aim=(p,q)=>{const d=q.clone().sub(p),L=d.length();s.scale.y=L||.001;s.position.copy(p).lerp(q,.5);s.quaternion.setFromUnitVectors(UP,d.normalize())};return s};
    const arrow=(c,rad)=>{const g=new T.Group(),m=mat(c),s=new T.Mesh(new T.CylinderGeometry(rad,rad,1,14),m),h=new T.Mesh(new T.ConeGeometry(rad*2.9,rad*7,18),m);g.add(s,h);g.mat=m;sc.add(g);
      g.aim=(p,q)=>{const d=q.clone().sub(p),L=d.length(),hl=rad*7;h.position.y=L-hl/2;s.scale.y=L-hl*.9;s.position.y=(L-hl*.9)/2;g.position.copy(p);g.quaternion.setFromUnitVectors(UP,d.normalize())};return g};
    const label=(t,c='#172230',sz=.62)=>{const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d');x.font='100px LxMath, Rubik, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=16;x.lineJoin='round';x.strokeStyle='#fff';x.strokeText(t,64,68);x.fillStyle=c;x.fillText(t,64,68);
      const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:false}));s.scale.setScalar(sz);s.renderOrder=9;sc.add(s);return s};
    const dot=(p,c=0x172230,rad=.09)=>mesh(new T.SphereGeometry(rad,16,12),mat(c),p);
    const floor=(R=3.4)=>{const m=mesh(new T.PlaneGeometry(2*R,2*R),new T.MeshBasicMaterial({color:0x2f5bea,transparent:true,opacity:.14,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;const gp=[];for(let i=-4;i<=4;i++){const k=i/4*R;gp.push(V3(k,0,-R),V3(k,0,R),V3(-R,0,k),V3(R,0,k))}sc.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(gp),new T.LineBasicMaterial({color:0x8fa3e8,transparent:true,opacity:.55})));return m};
    // a right-angle mark at o between the directions u and v
    const corner=(c,s=.42)=>{const m=new T.LineBasicMaterial({color:c}),l=new T.Line(new T.BufferGeometry(),m),b=[.985,1,1.015].map(()=>{const x=new T.Line(new T.BufferGeometry(),m);sc.add(x);return x});
      return {set(o,u,v,on=true){b.forEach((x,i)=>{x.visible=on;const k=s*[.95,1,1.05][i],U=u.clone().normalize().multiplyScalar(k),W=v.clone().normalize().multiplyScalar(k);x.geometry.dispose();x.geometry=new T.BufferGeometry().setFromPoints([o.clone().add(U),o.clone().add(U).add(W),o.clone().add(W)])})}}};
    let th=home.th,ph=home.ph,raf=0;const LK=V3(...look);
    const tick=()=>{raf=0;cam.position.setFromSpherical(new T.Spherical(dist*(cam.aspect<1.15?1.15/cam.aspect*1.02:1),ph,th)).add(LK);cam.lookAt(LK);r.render(sc,cam)},ask=()=>{if(!raf)raf=requestAnimationFrame(tick)};
    let dr=null;cv.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
    cv.addEventListener('pointermove',e=>{if(!dr)return;th-=(e.clientX-dr[0])*.011;ph=Math.max(.15,Math.min(1.75,ph-(e.clientY-dr[1])*.008));dr=[e.clientX,e.clientY];ask()});
    for(const ev of['pointerup','pointercancel'])cv.addEventListener(ev,()=>{dr=null;cv.style.cursor='grab'});
    // the axes of the lessons inside the 3D scene: C(x,y,z) turns a point of the lesson into a point of the scene
    const C=(x,y,z)=>V3(y,z,x),axes=(n=4,neg=0)=>{[[1,0,0,'x'],[0,1,0,'y'],[0,0,1,'z']].forEach(([a,b,c,t])=>{arrow(0x7d8ba6,.022).aim(C(-a*neg,-b*neg,-c*neg),C(a*n,b*n,c*n));label(t,'#55627a',.5).position.copy(C(a*(n+.32),b*(n+.32),c*(n+.32)))})};
    // a flat sheet through the point o, spanned by the directions u and v
    const sheet=(o,u,v,R=3,c=0x16935a,op=.2)=>{const a=u.clone().normalize(),n=u.clone().cross(v).normalize(),b=n.clone().cross(a),m=mesh(new T.PlaneGeometry(2*R,2*R),new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,side:T.DoubleSide,depthWrite:false}),o);m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,b,n));return m};
    const draw=make({T,V3,C,axes,sheet,sc,mat,mesh,rod,arrow,label,dot,floor,corner});
    const size=()=>{const W=slot.clientWidth;if(!W)return;const h=Math.round(Math.min(420,Math.max(280,W*.82)));cv.style.height=h+'px';r.setSize(W,h,false);cam.aspect=W/h;cam.updateProjectionMatrix();ask()};
    size();draw();return {draw(){draw();ask()},size}}
  function build(slot){text();if(G){G.size();return}if(loading)return;loading=true;slot.innerHTML='<div style="line-height:1.6;padding:40px 16px;text-align:center">השרטוט התלת־ממדי נטען…</div>';
    const fail=()=>{loading=false;slot.innerHTML='<div style="line-height:1.6;padding:26px 16px;text-align:center">התלת־ממד לא נטען במכשיר הזה. אפשר להזיז את הסליידר ולעקוב אחרי הזוויות שכתובות למטה.</div>'};
    const go=()=>{try{G=scene(slot)}catch(e){fail()}};if(window.THREE)return go();const s=document.createElement('script');s.src='three.min.js';s.onload=go;s.onerror=fail;document.head.appendChild(s)}
  return {build,update(){text();if(G)G.draw()}}}

/* ---- the axes of space, drawn flat: x comes towards us, y to the right, z up ---- */
let PX=[.52,.4];const pA=([x,y,z],k=36)=>[y*k-x*k*PX[0],-z*k+x*k*PX[1]];
// o: ax lengths of the axes · box a point with its dashed path box · pts {A:[x,y,z]} · ar/seg between names or points · poly lists of points
function ax3({ax=[4,5,4],box,pts={},off={},ar=[],seg=[],poly=[],right=[],hide=[],k=36,neg=0,noax=false,px,txt=[]}){
  PX=px||[.52,.4];
  const g=p=>typeof p==='string'?pts[p]:p,all=[...Object.values(pts),...poly.flat().map(g),...(noax?[]:[[0,0,0],[ax[0],0,0],[0,ax[1],0],[0,0,ax[2]]])].map(p=>pA(p,k)),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);
  const x0=Math.min(...xs)-34,y0=Math.min(...ys)-32,w=Math.max(...xs)-x0+38,h=Math.max(...ys)-y0+34;
  const svg=el('svg',{viewBox:`${x0} ${y0} ${w} ${h}`,style:`max-width:${Math.min(460,w*1.45)}px;width:100%;display:block;margin:auto`});
  const ln=(p,q,c,wd,da)=>{const [a,b]=pA(g(p),k),[d,e]=pA(g(q),k);return el('line',{x1:a,y1:b,x2:d,y2:e,stroke:c,'stroke-width':wd,'stroke-dasharray':da||'','stroke-linecap':'round'},svg)};
  const text=(x,y,t,c,s=18)=>{const e=el('text',{x,y,'font-size':19,'font-weight':700,'text-anchor':'middle','dominant-baseline':'middle','font-family':'Rubik, Arial, sans-serif',fill:c,direction:'ltr',stroke:'#fff','stroke-width':4,'paint-order':'stroke'},svg);e.textContent=t;return e};
  const arrow=(p,q,c,wd,da)=>{const [x1,y1]=pA(g(p),k),[x2,y2]=pA(g(q),k),L=Math.hypot(x2-x1,y2-y1)||1,ux=(x2-x1)/L,uy=(y2-y1)/L,s=wd>3?15:10;el('line',{x1,y1,x2:x2-ux*s*.7,y2:y2-uy*s*.7,stroke:c,'stroke-width':wd,'stroke-linecap':'round','stroke-dasharray':da||''},svg);
    el('polygon',{points:`${x2},${y2} ${x2-ux*s-uy*s*.46},${y2-uy*s+ux*s*.46} ${x2-ux*s+uy*s*.46},${y2-uy*s-ux*s*.46}`,fill:c},svg);return [(x1+x2)/2,(y1+y2)/2]};
  poly.forEach(pl=>el('polygon',{points:pl.map(p=>pA(g(p),k).join(',')).join(' '),fill:'rgba(22,147,90,.22)',stroke:'#16935a','stroke-width':1.5},svg));
  if(!noax)[[1,0,0,'x'],[0,1,0,'y'],[0,0,1,'z']].forEach(([a,b,c,n],i)=>{const e=[a*ax[0],b*ax[1],c*ax[2]];if(neg)ln([0,0,0],e.map(v=>v?-neg:0),'#b9c2d3',1.4,'4 4');arrow([0,0,0],e,'#7d8ba6',1.7);const [x,y]=pA(e,k);text(x+(i===0?-10:i===1?13:0),y+(i===0?11:i===1?2:-13),n,'#55627a')});
  if(box){const [x,y,z]=box,c='#9aa7bd';[[[x,0,0],[x,y,0]],[[0,y,0],[x,y,0]],[[x,y,0],[x,y,z]],[[0,0,z],[x,0,z]],[[0,0,z],[0,y,z]],[[x,0,z],[x,y,z]],[[0,y,z],[x,y,z]],[[x,0,0],[x,0,z]],[[0,y,0],[0,y,z]]].forEach(([p,q])=>ln(p,q,c,1.3,'4 4'))}
  seg.forEach(([p,q,c,da,wd])=>ln(p,q,c||COL.navy,wd||2.4,da?'7 5':''));
  right.forEach(([p,o,q,s=.4])=>{const O=g(o),nm=(a)=>{const v=g(a).map((x,i)=>x-O[i]),L=Math.hypot(...v)||1;return v.map(x=>x/L*s)},u=nm(p),v=nm(q),A=(...r)=>pA(O.map((x,i)=>x+r.reduce((t,m)=>t+m[i],0)),k).join(',');el('polyline',{points:[A(u),A(u,v),A(v)].join(' '),fill:'none',stroke:COL.len,'stroke-width':2.2},svg)});
  ar.forEach(([p,q,c,lb,lo=[0,-16],da])=>{const [mx,my]=arrow(p,q,c,4.2,da?'9 6':'');if(lb)text(mx+lo[0],my+lo[1],lb,c)});
  txt.forEach(([p,t,o=[0,0],c='#172230'])=>{const [x,y]=pA(g(p),k);text(x+o[0],y+o[1],t,c)});
  for(const n in pts){if(hide.includes(n))continue;const [x,y]=pA(pts[n],k);el('circle',{cx:x,cy:y,r:4.5,fill:'#172230'},svg);const o=off[n]||[14,-13];text(x+o[0],y+o[1],n,'#172230')}
  return svg}
// a flat picture with no points of its own: box [x0,x1,y0,y1], and functions that draw on it
const flat=([x0,x1,y0,y1],extra,k=36)=>{const w=(x1-x0)*k,h=(y1-y0)*k,svg=el('svg',{viewBox:`0 0 ${w} ${h}`,style:`max-width:${Math.min(460,w*1.4)}px;width:100%;display:block;margin:auto`}),B=new Board(svg,{x0,x1,y0,y1,grid:false});extra.forEach(f=>f(B));return svg};
/* a piece of a plane (6 by 4), with whatever stands on it: the usual picture for lines and planes */
const PLN=(o={},w=6,d=4)=>sol3({...o,P:{p1:[0,0,0],p2:[w,0,0],p3:[w,d,0],p4:[0,d,0],...(o.P||{})},hide:['p1','p2','p3','p4',...(o.hide||[])],planes:[['p1','p2','p3','p4'],...(o.planes||[])]});
// a row of small pictures with a title and a line under each
const cards=list=>{const d=document.createElement('div');d.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px';list.forEach(([f,t,m])=>{const c=document.createElement('div');c.style.cssText='text-align:center;background:#f6f0fa;border-radius:16px;padding:8px 6px';c.appendChild(f);c.insertAdjacentHTML('beforeend',TX(`<b>${t}</b>${m?'<br>'+m:''}`));d.appendChild(c)});return d};
const put=(id,f)=>document.getElementById(id).appendChild(f);
const sld=id=>document.getElementById(id);
// a cube or a box standing on the axes: A at the origin, AB on x, AD on y, AA' on z
const BXA=(x,y,z)=>({A:[0,0,0],B:[x,0,0],C:[x,y,0],D:[0,y,0],"A'":[0,0,z],"B'":[x,0,z],"C'":[x,y,z],"D'":[0,y,z]});
const boxA=(x,y,z,o={})=>{const P=BXA(x,y,z);return ax3({ax:[x+1.3,y+1.3,z+1],k:o.k||36,...o,pts:{...P,...(o.pts||{})},off:{A:[-13,-10],B:[-15,6],C:[8,17],D:[10,15],"A'":[-15,-7],"B'":[-16,-4],"C'":[17,8],"D'":[13,-13],...(o.off||{})},
  seg:[...[['B','C'],['C','D'],["A'","B'"],["B'","C'"],["C'","D'"],["D'","A'"],['B',"B'"],['C',"C'"],['D',"D'"]].map(([p,q])=>[p,q,'#172230',0,2]),...[['A','B'],['A','D'],['A',"A'"]].map(([p,q])=>[p,q,'#9aa7bd',1,1.5]),...(o.seg||[])]})};

/* ---- names used by the practice files ---- */
const S=(...p)=>M(p.join(' '));
const a_=V('a'),b_=V('b'),c_=V('c');
// a line that crosses a plane at P
const SL12=()=>PLN({P:{a:[2,.2,2.3],P:[3.2,2,0],b:[4.1,3.35,-1.72]},hide:['a','b','P'],seg:[['a','P',COL.vec],['P','b',COL.vec,1]]});
