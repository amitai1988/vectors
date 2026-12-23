/* שביל הווקטורים · המסע התלת־ממדי בעמוד האישי
   פותח על ידי אמתי צוברי · © כל הזכויות שמורות
   Journey.start(opts) → controller, או null אם אין תמיכה בתלת־ממד
   סדר הקובץ: העולם (הר, שביל, מים, צמחים) · עזרי ציור · סצנות התחנות · התחנות והאוצר · הדמות · מצב, מצלמה ולולאה */
window.Journey={start(opts){
if(!window.THREE)return null;
const $=id=>document.getElementById(id),cv=$('cv');
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){return null}
if(!renderer.getContext())return null;
const phone=Math.min(innerWidth,innerHeight)<600,LD=phone?1:2; // simpler trees on phones
renderer.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.75:2));
const T=THREE,TAU=Math.PI*2,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const hash=(x,y,z)=>{const n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n)};
function noise(x,y,z=0){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-X),v=f(y-Y),w=f(z-Z);
  const h=(i,j,k)=>hash(X+i,Y+j,Z+k),l=k=>mix(mix(h(0,0,k),h(1,0,k),u),mix(h(0,1,k),h(1,1,k),u),v);return mix(l(0),l(1),w)*2-1}

const N=14,SPECIAL=[...Array(N).keys()];

/* ---- the trail is a spiral: s counts turns, f is the share of the way walked ---- */
const R0=27,R1=4,S=2.3,H=24,A0=.4,C=(R0-R1)/S;
const Rs=s=>Math.max(0,R0-C*s),Ys=s=>H*clamp(s/S),angS=s=>A0+TAU*s;
const sOf=f=>(R0-Math.sqrt(R0*R0-f*(R0*R0-R1*R1)))/C;
const stF=i=>i>=N?1:.035+i*(.9/N)+(i>9?.004*(i-9):0);
const trailP=f=>{const s=sOf(clamp(f)),a=angS(s);return V(Math.cos(a)*Rs(s),Ys(s)+.1,Math.sin(a)*Rs(s))};
const frameAt=f=>{const s=sOf(clamp(f)),a=angS(s);return{a,s,p:trailP(f),out:V(Math.cos(a),0,Math.sin(a)),fwd:V(-Math.sin(a),0,Math.cos(a))}};
const FALLF=mix(stF(7),stF(8),.7),FALL=sOf(FALLF),FA=angS(FALL);         // waterfall crosses the trail here
/* wide ledges for the designed stations (centre a little ahead of the stop) */
const AHEAD=3.8,WIDE=SPECIAL.map(i=>{const s=sOf(stF(i));return{i,s:s+AHEAD/(TAU*Rs(s))}});
const wIn=s=>{let w=2.5;for(const q of WIDE){const d=Math.abs(s-q.s)*TAU*Rs(q.s);w=Math.max(w,mix(6.4,2.5,sst(4,6.4,d)))}return Math.min(w,s>S-1.05?Math.max(2.5,Math.min(w,Rs(s)-Math.max(Rs(s+1),1.8)-3)):99,Math.max(1,Rs(s)))};
const shore=a=>47+3.5*noise(Math.cos(a)*1.6+5,Math.sin(a)*1.6)+2*noise(Math.cos(a)*4,Math.sin(a)*4+9);
const angD=(a,b)=>{let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
/* ledges are level behind the trail, where a scene stands */
const flat=(s,d)=>{let y=Ys(s);for(const q of WIDE)y=mix(y,Ys(q.s),sst(.9,1.7,d)*(1-sst(4.2,6,Math.abs(s-q.s)*TAU*Rs(q.s))));return y};
let info={};
function height(x,z){
  const r=Math.hypot(x,z),a=Math.atan2(z,x);let s=((a-A0)/TAU)%1;if(s<0)s+=1;s-=3;
  while(Rs(s+1)>=r&&s<S+2)s+=1;                          // the trail pass just outside this point
  const R=Rs(s),y0=flat(s,R-r),y1=flat(s+1,Rs(s+1)-r),e0=R-wIn(s),e1=Math.min(Math.max(Rs(s+1),s+1>S?1.8:0)+1.7,Math.max(e0-1.2,.1));
  info={t:0,c:0,near:Math.min(R-r,r-Rs(s+1)),s};
  let y;
  if(r>=e0)y=y0;else if(r<=e1)y=y1;else{
    const t=(e0-r)/(e0-e1),calm=sst(.05,.13,Math.abs(angD(a,FA))),b=4*t*(1-t);
    const n=noise(x*.42,y0*.3,z*.42)*.2+noise(x*1.1,3,z*1.1)*.09;
    y=mix(y0,y1,clamp(t+Math.sin(t*TAU*2)*.055*calm+n*b*calm,0,1.02));if(y1-y0>.8){info.t=t;info.c=1}}
  if(r>31){const c=sst(.1,.24,Math.abs(angD(a,FA)));y+=sst(31,40,r)*c*(1.1+1.5*noise(x*.09,z*.09))}
  const e=shore(a);if(r>e-5)y=mix(y,-3,sst(e-5,e+4,r));
  return y}
const groundAt=(x,z)=>height(x,z);

/* ---- renderer, light, sky ---- */
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(46,1,.2,600);
scene.fog=new T.Fog(0xf6dcc4,75,290);
scene.add(new T.HemisphereLight(0xdff1ff,0xc99a86,1.75));
const sun=new T.DirectionalLight(0xffe2b0,2.7);sun.castShadow=true;sun.shadow.mapSize.setScalar(phone?1536:2048);
Object.assign(sun.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:170});sun.shadow.bias=-.0008;sun.shadow.normalBias=.16;scene.add(sun,sun.target);
const ramp=new T.DataTexture(new Uint8Array([120,175,228,255]),4,1,T.RedFormat);ramp.minFilter=ramp.magFilter=T.NearestFilter;ramp.needsUpdate=true;
const mats={};
const toon=(c,o)=>{if(o)return new T.MeshToonMaterial({color:c,gradientMap:ramp,...o});return mats[c]||(mats[c]=new T.MeshToonMaterial({color:c,gradientMap:ramp}))};
const vtoon=toon(0xffffff,{vertexColors:true});
const col=c=>new T.Color(c);
const sky=new T.Mesh(new T.SphereGeometry(480,32,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{sd:{value:V(0,.3,1)}},
  vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;uniform vec3 sd;void main(){vec3 n=normalize(d);float h=n.y;
   vec3 c=mix(vec3(1.,.80,.60),vec3(1.,.90,.76),smoothstep(-.05,.10,h));c=mix(c,vec3(.62,.87,.94),smoothstep(.07,.30,h));c=mix(c,vec3(.24,.64,.88),smoothstep(.25,.85,h));
   float s=dot(n,normalize(sd));c=mix(c,vec3(1.,.93,.72),.45*smoothstep(.93,.935,s));c=mix(c,vec3(1.,.96,.8),.6*smoothstep(.965,.968,s));c=mix(c,vec3(1.,.99,.9),smoothstep(.985,.987,s));
   gl_FragColor=vec4(c,1.);}`}));scene.add(sky);

/* ---- merge coloured shapes into one geometry ---- */
function merge(parts){let n=0;const gs=parts.map(([g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx])=>{g=g.index?g.toNonIndexed():g.clone();
    g.applyMatrix4(x.isMatrix4?x:new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(sx,sy,sz)));n+=g.attributes.position.count;return[g,col(c)]});
  const P=new Float32Array(n*3),Q=new Float32Array(n*3),K=new Float32Array(n*3);let o=0;
  for(const[g,c]of gs){P.set(g.attributes.position.array,o);Q.set(g.attributes.normal.array,o);for(let i=0;i<g.attributes.position.count;i++)c.toArray(K,o+i*3);o+=g.attributes.position.count*3}
  const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(P,3));b.setAttribute('normal',new T.BufferAttribute(Q,3));b.setAttribute('color',new T.BufferAttribute(K,3));return b}
function lumpy(r,d,k){const g=new T.IcosahedronGeometry(r,d),p=g.attributes.position;for(let i=0;i<p.count;i++){const m=1+k*noise(p.getX(i)*2/r+9,p.getY(i)*2/r,p.getZ(i)*2/r);p.setXYZ(i,p.getX(i)*m,p.getY(i)*m,p.getZ(i)*m)}g.computeVertexNormals();return g}

/* ---- terrain ---- */
let land;
{const A=320,rs=[];for(let r=0;r<34;r+=.3)rs.push(r);for(let r=34;r<62;r+=1.1)rs.push(r);
 const P=[],I=[],meta=[];
 rs.forEach((r,j)=>{for(let i=0;i<A;i++){const a=i/A*TAU,x=Math.cos(a)*r,z=Math.sin(a)*r;P.push(x,height(x,z),z);meta.push(info.c,info.t)}
   if(j)for(let i=0;i<A;i++){const k=(i+1)%A,a=(j-1)*A+i,b=(j-1)*A+k,c=j*A+i,d=j*A+k;I.push(a,b,c,b,d,c)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
 g.setAttribute('cliff',new T.Float32BufferAttribute(meta,2));
 /* colours are painted per pixel, so edges stay crisp like cut paper */
 const mt=toon(0xffffff,{});mt.onBeforeCompile=q=>{
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 cliff;varying vec2 vC;varying vec3 vP;varying float vU;').replace('#include <begin_vertex>','#include <begin_vertex>\nvC=cliff;vP=position;vU=normal.y;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec2 vC;varying vec3 vP;varying float vU;
float hs(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y)*2.-1.;}
vec3 px(float a,float b,float c){return pow(vec3(a,b,c),vec3(2.2));}`).replace('#include <color_fragment>',`
float an=atan(vP.z,vP.x),R=length(vP.xz);float n1=ns(vP.xz*.2+7.),n2=ns(vP.xz*.75+31.),ed=ns(vec2(an*R*1.3,vP.y*1.1)+50.);
float cold=vP.y+n1*1.6+ed*.7;vec3 k;
if(vC.x>.5&&vU<.80+ed*.05){
 float b=mod(vP.y*.55+.45*ns(vec2(an*9.,vP.y*.25))+.12*ed,4.);
 k=b<1.?px(.86,.58,.47):b<1.7?px(.95,.72,.55):b<2.6?px(.80,.50,.47):b<3.2?px(.98,.80,.61):px(.90,.64,.50);
 float cr=ns(vec2(an*R*.9,vP.y*.13)+80.);if(cr>.52)k*=.86;
 k*=mix(.72,1.,smoothstep(.0,.35,vC.y));
 if(vC.y>.90+ed*.06)k=cold>17.?vec3(1.):px(.44,.78,.36);
 if(cold>17.5&&ns(vec2(an*R*1.1,vP.y*.35)+12.)>.12)k=vec3(1.);
}else{k=n1>.28?px(.68,.87,.40):n1<-.38?px(.42,.75,.37):px(.55,.82,.38);if(n2>.62)k*=1.07;
 if(cold>17.)k=n2>.3?px(.86,.91,.99):vec3(1.);
 if(R>38.&&vP.y<.32+n2*.12)k=px(.98,.88,.64);}
diffuseColor.rgb=k;`)};
 land=new T.Mesh(g,mt);land.receiveShadow=land.castShadow=true;scene.add(land)}

/* ---- ribbons laid on the ground: the trail and the stream ---- */
function ribbon(pts,w,mat,lift=0,cross=2){const P=[],U=[],I=[];let L=0;pts.forEach((p,i)=>{const q=pts[Math.min(i+1,pts.length-1)],o=pts[Math.max(i-1,0)],d=q.clone().sub(o);d.y=0;d.normalize();if(i)L+=p.distanceTo(o);
    const ww=typeof w==='function'?w(i/(pts.length-1),i):w;
    for(let j=0;j<=cross;j++){const k=j/cross*2-1;P.push(p.x-d.z*ww*k,p.y+lift,p.z+d.x*ww*k);U.push(j/cross,L/4);if(i&&j){const b=i*(cross+1)+j,a=b-cross-1;I.push(a-1,b-1,a,a,b-1,b)}}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
  const m=new T.Mesh(g,mat);m.receiveShadow=true;scene.add(m);return m}
{const e=[],m=[];for(let i=0;i<=700;i++){const p=trailP(i/700);m.push(p)}
 const st=m[0],d=frameAt(0).fwd;for(let i=1;i<=16;i++){const p=st.clone().addScaledVector(d,-i*.6).addScaledVector(frameAt(0).out,i*i*.045);p.y=height(p.x,p.z)+.1;m.unshift(p)}
 const wob=(t,i)=>.07*Math.sin(i*.9)+.06*Math.sin(i*.37);
 ribbon(m,(t,i)=>.98+wob(t,i),toon(0xd59a62,{side:T.DoubleSide}),-.03);ribbon(m,(t,i)=>.78+wob(t,i),toon(0xffe3a3,{side:T.DoubleSide}),.02)}
/* water texture with cartoon foam streaks */
const wtex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');x.fillStyle='#5fd0e6';x.fillRect(0,0,128,256);
  for(let i=0;i<34;i++){x.fillStyle=['#ffffff','#a9ecf5','#37b4d6'][i%3];const X=rnd()*118,Y=rnd()*256,w=4+rnd()*7,h=30+rnd()*70;for(const o of[0,-256]){x.beginPath();x.roundRect(X,Y+o,w,h,5);x.fill()}}
  x.fillStyle='#fff';x.fillRect(0,0,9,256);x.fillRect(119,0,9,256);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t})();
{const p=[],R=Rs(FALL)-wIn(FALL)-.3;const o=V(Math.cos(FA),0,Math.sin(FA)),side=V(-o.z,0,o.x);
 for(let r=R;r<shore(FA)+1;r+=.22){const q=o.clone().multiplyScalar(r).addScaledVector(side,r>27?Math.sin((r-27)*.28)*1.3:0);q.y=Math.max(height(q.x,q.z),-.75)+.16;p.push(q)}
 // smooth so the fall drops in a clean curve
 for(let k=0;k<3;k++)for(let i=1;i<p.length-1;i++)p[i].y=Math.max(p[i].y,(p[i-1].y+p[i+1].y)/2);
 ribbon(p,(t,i)=>1.05+.12*Math.sin(i*.5)+t*.7,new T.MeshBasicMaterial({map:wtex,side:T.DoubleSide}),0,4)}
/* spray at the foot of the fall and the little bridge */
const spray=[];{const o=V(Math.cos(FA),0,Math.sin(FA)),R=Rs(FALL-1+1)+2.2;let r=Rs(FALL)+1.7;while(height(o.x*r,o.z*r)>.6&&r<40)r+=.2;
 for(let i=0;i<9;i++){const m=new T.Mesh(new T.IcosahedronGeometry(.5,1),toon(0xffffff,{transparent:true,opacity:.85}));m.position.set(o.x*(r+.3)-o.z*(i-4)*.36,.35,o.z*(r+.3)+o.x*(i-4)*.36);m.userData.k=i*1.7;scene.add(m);spray.push(m)}
 const f=frameAt(FALLF),b=new T.Group(),W=toon(0xb8713f);
 for(let i=-6;i<=6;i++){const y=.42*Math.cos(i/6*1.45)+.05,q=new T.Mesh(new T.BoxGeometry(.36,.12,2),i%2?W:toon(0xcf8a50));q.position.set(i*.4,y,0);q.rotation.z=-Math.sin(i/6*1.45)*.24;b.add(q);
   if(i%3===0)for(const s of[-1,1]){const e=new T.Mesh(new T.CylinderGeometry(.07,.08,.8,6),W);e.position.set(i*.4,y+.4,s*.95);b.add(e)}}
 for(const s of[-1,1]){const c=new T.CatmullRomCurve3([-6,-3,0,3,6].map(i=>V(i*.4,.42*Math.cos(i/6*1.45)+.78,s*.95)));b.add(new T.Mesh(new T.TubeGeometry(c,16,.06,6),toon(0xf7e3b8)))}
 b.position.copy(f.p);b.rotation.y=Math.atan2(f.out.x,f.out.z);b.traverse(m=>{m.castShadow=m.receiveShadow=true});scene.add(b)}
const bridgeLift=f=>{const d=(f-FALLF)*TAU*(R0*R0-R1*R1)/2/C;return Math.abs(d)<2.5?.42*Math.cos(d/2.4*1.45)+.08:0};

/* ---- lake ---- */
{const A=160,P=[],K=[],I=[],ds=[-7,.2,.9,1,2.6,2.7,8,20,60,165],cs=['#e9fbf4','#e9fbf4','#e9fbf4','#7fe0da','#7fe0da','#4cc8d4','#37b2d0','#3aa9d2','#7cc4d8','#f6dcc4'];
 ds.forEach((d,j)=>{const c=col(cs[j]);for(let i=0;i<A;i++){const a=i/A*TAU,r=shore(a)+d-1.3+(d<8?.35*Math.sin(a*37):0);P.push(Math.cos(a)*r,-.7,Math.sin(a)*r);K.push(c.r,c.g,c.b);
   if(j){const k=(i+1)%A,q=(j-1)*A;I.push(q+i,q+k,j*A+i,q+k,j*A+k,j*A+i)}}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);
 scene.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false})))}
const O4=new T.Matrix4(),OQ=new T.Quaternion();
function scatter(geo,list,cast=true){const m=new T.InstancedMesh(geo,vtoon,list.length);list.forEach(([x,y,z,s,ry=0,sy=s],i)=>m.setMatrixAt(i,O4.compose(V(x,y,z),OQ.setFromAxisAngle(V(0,1,0),ry),V(s,sy,s))));m.castShadow=cast;m.receiveShadow=true;m.frustumCulled=false;scene.add(m);return m}
const waves=(()=>{const l=[];for(let i=0;i<130;i++){const a=rnd()*TAU,r=shore(a)+6+rnd()*70;l.push([Math.cos(a)*r,-.62,Math.sin(a)*r,1,rnd()*.5,1])}
 const g=new T.CapsuleGeometry(.07,1.7,2,6);g.rotateZ(Math.PI/2);const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xd9f7f7}),l.length);l.forEach(([x,y,z,s,ry],i)=>m.setMatrixAt(i,O4.compose(V(x,y,z),OQ.setFromAxisAngle(V(0,1,0),ry),V(s,.4,s))));m.frustumCulled=false;scene.add(m);return m})();

/* ---- far mountains, in paper layers ---- */
[[120,20,'#8f86c4','#e9c3c4',3,1],[165,36,'#b3a0d2','#f3d0c2',9,0],[215,56,'#d3b7d6','#f8dcc6',21,0]].forEach(([r,h,c1,c2,sd,cap])=>{const A=240,P=[],K=[],I=[],a1=col(c1),a2=col(c2),w=col('#fff6f2');
  for(let i=0;i<=A;i++){const a=i/A*TAU,n=k=>noise(Math.cos(a)*k+sd,Math.sin(a)*k+sd);const y=Math.max(2,h*(.42+.75*n(3.2)+.3*n(9)+.1*n(26)));const x=Math.cos(a)*r,z=Math.sin(a)*r,sn=y>h*.62?Math.max(y*.8,h*.55)+n(40)*1.2:y;
   P.push(x,-1,z,x,Math.min(sn,y),z,x,Math.min(sn,y),z,x,y,z);const m=a2.clone().lerp(a1,clamp(y/h+.2)),t=cap||h>40?w:m;K.push(a2.r,a2.g,a2.b,m.r,m.g,m.b,t.r,t.g,t.b,t.r,t.g,t.b);
   if(i){const q=i*4,b=q-4;for(const j of[0,2])I.push(b+j,q+j,b+j+1,q+j,q+j+1,b+j+1)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);scene.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false})))});

/* ---- plants and rocks ---- */
{const cone=(r,h)=>{const g=new T.ConeGeometry(r,h,9,1);return g};
 const pine=(a,b,c)=>merge([[new T.CylinderGeometry(.13,.2,.8,6),0x9a5f3f,0,.35],[cone(1.05,1.35),a,0,1.25],[cone(.82,1.2),b,0,2],[cone(.55,1.05),c,0,2.7]]);
 const round=(a,b)=>merge([[new T.CylinderGeometry(.13,.2,1.3,6),0x8a5240,0,.6],[lumpy(.95,LD,.2),a,0,1.9],[lumpy(.62,LD,.2),b,.55,1.55,.3],[lumpy(.6,LD,.2),b,-.5,2.35,.25]]);
 const kinds=[pine(0x2f9c74,0x3fb27d,0x5cc78a),pine(0x238a7a,0x2fa088,0x4bb995),round(0xf58ea6,0xffb3bf),round(0xffb545,0xffd06a),round(0x5cbf5a,0x86d65f)],L=kinds.map(()=>[]);
 const nearStation=(x,z,d)=>SPECIAL.some(i=>{const w=WIDE.find(q=>q.i===i),a=angS(w.s),r=Rs(w.s)-2.6;return Math.hypot(x-Math.cos(a)*r,z-Math.sin(a)*r)<d});
 const slope=(x,z)=>Math.abs(height(x+.5,z)-height(x-.5,z))+Math.abs(height(x,z+.5)-height(x,z-.5));
 const ok=(x,z,gap)=>{const y=height(x,z),a=Math.atan2(z,x),r=Math.hypot(x,z);if(y<.05||info.near<gap&&r<30||r<6||slope(x,z)>.7||Math.abs(angD(a,FA))*r<2.4||nearStation(x,z,5))return null;return y};
 const put=(n,rmin,rmax,gap,f)=>{for(let i=0,k=0;k<n&&i<n*30;i++){const a=rnd()*TAU,r=mix(rmin,rmax,Math.sqrt(rnd())),x=Math.cos(a)*r,z=Math.sin(a)*r,y=ok(x,z,gap);if(y===null)continue;if(f(x,y,z,r,a)!==false)k++}};
 put(230,30,46,2,(x,y,z,r,a)=>{let s=((a-A0)/TAU)%1;if(s<0)s+=1;if(s<.62&&r<42||s>.93&&r<38)return false;const g=noise(x*.07,z*.07,2);const k=g>.12?(rnd()<.7?2:3):(rnd()<.8?(rnd()*2|0):4);L[k].push([x,y-.1,z,.8+rnd()*.75,rnd()*6])});
 put(70,6,26,1.75,(x,y,z)=>{if(info.t>0)return false;L[y>15?1:rnd()<.5?0:rnd()<.6?4:2].push([x,y-.1,z,.42+rnd()*.3,rnd()*6])});
 kinds.forEach((g,i)=>L[i].length&&scatter(g,L[i]));
 const bush=merge([[lumpy(.42,1,.2),0x4fae5b,0,.2],[lumpy(.32,1,.2),0x79cc5f,.36,.15,.1],[new T.IcosahedronGeometry(.07,0),0xff6f61,.1,.55,.2],[new T.IcosahedronGeometry(.07,0),0xff6f61,-.2,.42,.28],[new T.IcosahedronGeometry(.07,0),0xff6f61,.42,.4,.25]]),bl=[];
 put(120,7,45,1.35,(x,y,z)=>{if(y>16)return false;bl.push([x,y-.05,z,.6+rnd()*.7,rnd()*6])});scatter(bush,bl);
 const pet=[];for(let i=0;i<5;i++)pet.push([new T.SphereGeometry(.09,6,4),0xffffff,Math.cos(i/5*TAU)*.12,.42,Math.sin(i/5*TAU)*.12]);
 const flower=c=>merge([[new T.CylinderGeometry(.02,.02,.4,4),0x3f9c55,0,.2],...pet.map(p=>[p[0],c,...p.slice(2)]),[new T.SphereGeometry(.07,6,4),0xffd23f,0,.45]]);
 for(const c of[0xffffff,0xff7eb0,0xa77bff]){const l=[];put(130,7,44,1.1,(x,y,z)=>{if(y>15||noise(x*.25,z*.25,c%7)<0)return false;l.push([x,y,z,.8+rnd()*.6,rnd()*6])});scatter(flower(c),l,false)}
 const rl=[];put(75,8,46,1.3,(x,y,z)=>{rl.push([x,y,z,.25+rnd()*.6,rnd()*6,.2+rnd()*.4])});scatter(merge([[lumpy(1,1,.35),0xcdb4c4]]),rl);
 const st=[];for(let i=0;i<210;i++){const f=i/210,F=frameAt(f);if(Math.abs(F.s-FALL)*TAU*Rs(F.s)<2.8)continue;const p=F.p.addScaledVector(F.out,(i%2?1:-1)*(1.08+rnd()*.12));st.push([p.x,p.y-.04,p.z,.13+rnd()*.1,rnd()*6])}scatter(merge([[lumpy(1,1,.25),0xfff0e0]]),st)}

/* ---- clouds, balloon, boat, birds ---- */
const clouds=[];for(let i=0;i<13;i++){const p=[],n=4+(rnd()*3|0);for(let j=0;j<n;j++){const s=1-Math.abs(j/(n-1)-.5)*1.1;p.push([new T.IcosahedronGeometry(2.1,LD+1),0xffffff,(j-n/2)*2,s*1.1,rnd()*1.2,0,0,0,.55+s*.75,.5+s*.6,.55+s*.55])}
  const m=new T.Mesh(merge(p),toon(0xffffff,{vertexColors:true,emissive:0xffd9cc,emissiveIntensity:.28,fog:false}));const low=i<6;m.userData={a:i/13*TAU*3+rnd(),r:low?mix(44,70,rnd()):mix(80,115,rnd()),y:low?mix(17,25,rnd()):mix(26,48,rnd()),v:.004+rnd()*.006};m.scale.setScalar(low?.8:1.5);scene.add(m);clouds.push(m)}
const balloon=new T.Group();{const g=new T.SphereGeometry(3,24,16),p=g.attributes.position,k=[];const cs=[col(0xff6b57),col(0xffd257),col(0xffffff)];for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<0)p.setXYZ(i,p.getX(i)*(1+y*.1),y*1.25,p.getZ(i)*(1+y*.1));cs[Math.round(g.attributes.uv.getX(i)*24)%12>>1&1?1:Math.round(g.attributes.uv.getX(i)*24)%4<2?0:2].toArray(k,i*3)}g.setAttribute('color',new T.Float32BufferAttribute(k,3));g.computeVertexNormals();balloon.add(new T.Mesh(g,vtoon));
 const b=new T.Mesh(new T.CylinderGeometry(.6,.5,.8,10),toon(0xb8713f));b.position.y=-5.4;balloon.add(b);for(const[x,z]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const r=new T.Mesh(new T.CylinderGeometry(.03,.03,1.7,4),toon(0x6b4a55));r.position.set(x*.5,-4.3,z*.5);balloon.add(r)}scene.add(balloon)}
const boat=new T.Group();boat.add(new T.Mesh(merge([[new T.CapsuleGeometry(.7,2.2,4,10),0xd9573f,0,0,0,0,0,Math.PI/2,1,1,.9],[new T.CylinderGeometry(.06,.06,4,6),0x7a4a3a,0,2.3],[new T.ConeGeometry(1.5,3.2,3),0xfff6e0,.1,2.6,0,0,.5,0,1,1,.16]]),vtoon));scene.add(boat);
const birds=[];for(let i=0;i<7;i++){const g=new T.Group();for(const s of[-1,1]){const w=new T.Mesh(new T.BufferGeometry().setFromPoints([V(0,0,.12),V(0,0,-.16),V(s*.95,.1,-.12)]),new T.MeshBasicMaterial({color:0x5a4a78,side:T.DoubleSide}));g.add(w)}g.userData.k=i;scene.add(g);birds.push(g)}

/* Hiker, dog, stations and treasure. */
const INK=0x3a2a52;
const inkMat=t=>{const m=new T.MeshBasicMaterial({color:INK,side:T.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\ntransformed+=normalize(normal)*${t.toFixed(3)};`)};m.customProgramCacheKey=()=>'ink'+t;return m};
const INKS={s:inkMat(.022),m:inkMat(.035)};
/* add a shape with a drawn outline */
function part(to,geo,c,x=0,y=0,z=0,ink='s'){const m=new T.Mesh(geo,c.isMaterial?c:toon(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;if(ink){const o=new T.Mesh(geo,INKS[ink]);m.add(o)}to.add(m);return m}
function rbox(w,h,d,r){const g=new T.BoxGeometry(w,h,d,6,6,6),p=g.attributes.position,n=g.attributes.normal,q=V(),e=V();for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);e.set(clamp(q.x,-w/2+r,w/2-r),clamp(q.y,-h/2+r,h/2-r),clamp(q.z,-d/2+r,d/2-r));q.sub(e);if(q.lengthSq()<1e-9)q.fromBufferAttribute(n,i);q.normalize();n.setXYZ(i,q.x,q.y,q.z);e.addScaledVector(q,r);p.setXYZ(i,e.x,e.y,e.z)}return g}
const sph=(r,a=20,b=14)=>new T.SphereGeometry(r,a,b),cap=(r,l)=>new T.CapsuleGeometry(r,l,6,14),cyl=(a,b,h,n=14)=>new T.CylinderGeometry(a,b,h,n);

/* ---- helpers for the vector scenes ---- */
function badge(txt,bg,fg='#fff',vec=false){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#3a2a52';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.fillStyle=bg;x.beginPath();x.arc(64,64,54,0,7);x.fill();x.fillStyle=fg;x.textAlign='center';
  if(vec){x.font='italic bold 76px "Times New Roman",serif';x.fillText(txt,63,98);x.fillRect(36,34,44,6);x.beginPath();x.moveTo(76,25);x.lineTo(95,37);x.lineTo(76,49);x.fill()}else{x.font='600 64px Fredoka,sans-serif';x.textBaseline='middle';x.fillText(txt,64,68)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,fog:false}));s.scale.setScalar(.8);return s}
const vecLabel=(l,c)=>badge(l,c,'#fff',true);
/* arrow whose tail sits at the origin and points along +y; setArrow aims it */
function arrow(c,r=.09){const g=new T.Group();g.userData={sh:part(g,cyl(r,r,1,12),c,0,.5,0),hd:part(g,new T.ConeGeometry(r*2.7,r*6,16),c)};g.userData.r=r;return g}
const UP=V(0,1,0);
function setArrow(g,from,to){const d=to.clone().sub(from),L=Math.max(.05,d.length()),h=Math.min(L*.6,g.userData.r*6);g.position.copy(from);g.quaternion.setFromUnitVectors(UP,d.normalize());g.userData.sh.scale.y=L-h*.8;g.userData.sh.position.y=(L-h*.8)/2;g.userData.hd.position.y=L-h/2;return g}
const VA=0x2f6bea,VB=0xe0407c,VC=0x8a4df0,VR=0x1fa565; // the course colours: a, b, c, result
const CORAL=0xf2553d,BLUE=0x2f7fe0,GOLD=0xffbd2e,GREEN=0x35ad68,hex=c=>'#'+c.toString(16).padStart(6,'0');

/* lesson 3: a bridge over a pond, built from two directions */
function sceneCombo(g,tick){
  const pond=new T.Mesh(new T.CircleGeometry(1,48),toon(0xf8dfa0));pond.rotation.x=-Math.PI/2;pond.scale.set(3.75,2.75,1);pond.position.y=.03;pond.receiveShadow=true;const w=new T.Mesh(new T.CircleGeometry(1,48),toon(0x4cc8d4));w.rotation.x=-Math.PI/2;w.scale.set(3.5,2.5,1);w.position.y=.06;w.receiveShadow=true;g.add(pond,w);
  const u=V(1.75,0,-.25),v=V(.55,0,-2.05),o=V(-2.15,.42,1.25),a=o.clone().add(u),b=a.clone().add(u),e=b.clone().add(v);
  const deck=(p,q,c)=>{const d=q.clone().sub(p),L=d.length(),n=Math.round(L/.3);for(let i=0;i<=n;i++){const m=part(g,rbox(.24,.1,.95,.04),c,0,0,0);m.position.copy(p).addScaledVector(d,i/n);m.position.y=.24;m.rotation.y=-Math.atan2(d.z,d.x)}};
  deck(o,a,0xd98f54);deck(a.clone().addScaledVector(u,.16),b,0xe6a467);deck(b.clone().addScaledVector(v,.2),e,0xc97e49);
  for(const p of[o,a,b,e]){const m=part(g,cyl(.16,.2,.62,10),0x8a5240,p.x,.18,p.z);m.castShadow=true;part(g,sph(.17),0xfff1d8,p.x,.52,p.z)}
  const A=[setArrow(arrow(VA),o.clone().setY(.72),a.clone().setY(.72)),setArrow(arrow(VA),a.clone().setY(.72),b.clone().setY(.72)),setArrow(arrow(VB),b.clone().setY(.72),e.clone().setY(.72)),setArrow(arrow(VR,.13),o.clone().setY(.78),e.clone().setY(.78))];g.add(...A);
  const L=(t,c,p)=>{const s=vecLabel(t,hex(c));s.position.copy(p);s.scale.setScalar(.72);g.add(s)};
  L('a',VA,o.clone().lerp(a,.5).add(V(0,.75,.45)));L('a',VA,a.clone().lerp(b,.5).add(V(0,.75,.45)));L('b',VB,b.clone().lerp(e,.5).add(V(.65,.7,0)));L('u',VR,o.clone().lerp(e,.5).add(V(-.35,.95,-.3)));
  const ball=live(part(g,sph(.17),0xffffff));const lily=(x,z,s)=>{const m=part(g,cyl(.3*s,.3*s,.05,14),0x5cbf5a,x,.1,z,0);const f=part(g,sph(.1*s),0xff9cc0,x,.18,z,0);f.scale.y=.7};lily(-1.6,-.9,1);lily(-2.3,-.3,.8);lily(-.6,-1.6,.9);
  const P=[o,a,b,e,o].map(p=>p.clone().setY(1.0));tick.push(t=>{const k=(t*.55)%5,i=Math.min(3,k|0);ball.position.lerpVectors(P[i],P[i+1],k>=4?1:sst(0,1,k-i));ball.position.y+=Math.abs(Math.sin(k*Math.PI*2))*.18})}

/* lesson 7: sunlight straight down on b; the shadow of a is its projection */
function sceneDot(g,tick){
  part(g,rbox(6.4,.34,1.9,.12),0xe9c39a,0,.17,0,'m');part(g,rbox(6.0,.06,1.5,.03),0xfff3d6,0,.36,0,0);
  const o=V(-.7,.55,0),ab=setArrow(arrow(VB,.085),o,V(2.75,.55,0));g.add(ab);const line=part(g,cyl(.03,.03,5.6,6),0x9db8dc,0,.55,0,0);line.rotation.z=Math.PI/2;
  const aa=live(arrow(VA,.12));g.add(aa);
  const sh=live(part(g,rbox(1,.05,.85,.02),new T.MeshBasicMaterial({color:0x7a5cc0}),0,.41,0,0));
  const beam=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false}));g.add(beam);
  const drop=live(part(g,cyl(.025,.025,1,6),INK,0,0,0,0));
  const sg=live(new T.Group());part(sg,sph(.42),new T.MeshBasicMaterial({color:0xffcf3d}),0,0,0,'m');const rays=new T.Group();for(let i=0;i<9;i++){const r=part(rays,new T.ConeGeometry(.11,.3,8),new T.MeshBasicMaterial({color:0xffa826})),a=i/9*TAU;r.position.set(Math.cos(a)*.65,Math.sin(a)*.65,0);r.rotation.z=a-Math.PI/2}sg.add(rays);
  for(const s of[-1,1])part(sg,sph(.05),new T.MeshBasicMaterial({color:INK}),s*.14,.06,.4,0).scale.y=1.4;const m=part(sg,new T.TorusGeometry(.11,.022,6,12,Math.PI),new T.MeshBasicMaterial({color:INK}),0,-.05,.4,0);m.rotation.z=Math.PI;sg.traverse(q=>{q.castShadow=false});g.add(sg);
  const la=vecLabel('a',hex(VA)),lb=vecLabel('b',hex(VB));lb.position.set(2.95,1.05,.1);g.add(la,lb);
  tick.push(t=>{const th=(76+46*Math.sin(t*.5))*Math.PI/180,L=2.75,x=Math.cos(th)*L,y=Math.sin(th)*L,tip=V(o.x+x,o.y+y,0);setArrow(aa,o,tip);la.position.set(o.x+x*.55-.5*Math.sin(th),o.y+y*.55+.5*Math.cos(th),.35);
    const w=Math.max(.03,Math.abs(x));sh.scale.x=w;sh.position.x=o.x+x/2;sh.material.color.set(x<0?0xe8862a:0x7a5cc0);
    drop.position.set(tip.x,o.y+y/2,0);drop.scale.y=y;sg.position.set(o.x+x/2,4.75,0);rays.rotation.z=t*.4;beam.position.set(o.x+x/2,2.42,-.12);beam.scale.set(w,3.9,1)})}

/* lesson 11: a tilted slab spanned by two vectors, with a perpendicular one */
function scenePlane(g,tick){
  part(g,lumpy(1.05,2,.28),0xc3a0b4,0,.45,0,'m').scale.set(1.5,1,1.2);
  const p=live(new T.Group());p.position.y=1.45;g.add(p);part(p,rbox(4.9,.26,3.5,.12),0xb9a2f2,0,0,0,'m');
  const L=new T.MeshBasicMaterial({color:0xe9e0ff});for(let i=-3;i<=3;i++)part(p,new T.BoxGeometry(.035,.02,3.1),L,i*.7,.135,0,0);for(let i=-2;i<=2;i++)part(p,new T.BoxGeometry(4.5,.02,.035),L,0,.135,i*.7,0);
  const o=V(-.7,.24,.35),U=o.clone().add(V(2.35,0,.5)),W=o.clone().add(V(-1.3,0,-1.4)),n=o.clone().add(V(0,2.3,0));
  p.add(setArrow(arrow(VA),o,U),setArrow(arrow(VB),o,W),setArrow(arrow(GREEN,.11),o,n));part(p,sph(.17),0xffffff,o.x,o.y,o.z);
  const sq=(d)=>{const e=d.clone().sub(o).normalize().multiplyScalar(.36),m=new T.MeshBasicMaterial({color:INK});const a=part(p,new T.BoxGeometry(.04,.36,.04),m,0,0,0,0);a.position.copy(o).add(e).add(V(0,.18,0));const b=part(p,new T.BoxGeometry(.36,.04,.04),m,0,0,0,0);b.position.copy(o).addScaledVector(e,.5).add(V(0,.36,0));b.rotation.y=-Math.atan2(e.z,e.x)};sq(U);sq(W);
  const lb=(t,c,q)=>{const s=vecLabel(t,hex(c));s.position.copy(q);p.add(s)};lb('a',VA,U.clone().add(V(.35,.45,.1)));lb('b',VB,W.clone().add(V(-.5,.35,0)));lb('n',GREEN,n.clone().add(V(.55,-.1,0)));bake(p);
  tick.push(t=>{p.rotation.set(.27+.1*Math.sin(t*.6),0,.17*Math.sin(t*.43+1))})}

/* The scenes of the other lessons. Local axes: x right, y up, z toward the viewer. */
const live=o=>{o.userData.live=true;return o};
const flatMat=c=>new T.MeshBasicMaterial({color:c});
const glass=(g,geo,c,op,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,side:T.DoubleSide,depthWrite:false}));m.position.set(x,y,z);g.add(m);return m};
/* text pill; letters are written as vectors (italic, underlined) when vec is true */
function pill(txt,bg,vec=false,h=.72){const c=document.createElement('canvas'),x=c.getContext('2d'),L=[...txt],F=ch=>/[a-zA-Zℓα]/.test(ch)?'italic bold 72px "Times New Roman",serif':'600 62px "Times New Roman",serif';let w=0;const ws=L.map(ch=>{x.font=F(ch);const k=x.measureText(ch).width+3;w+=k;return k});
  c.width=Math.max(128,w+64);c.height=128;x.fillStyle='#3a2a52';x.beginPath();x.roundRect(2,2,c.width-4,124,62);x.fill();x.fillStyle=bg;x.beginPath();x.roundRect(10,10,c.width-20,108,54);x.fill();x.fillStyle=bg==='#fff6e0'?'#3a2a52':'#fff';let X=(c.width-w)/2;
  L.forEach((ch,i)=>{x.font=F(ch);x.fillText(ch,X,vec?93:87);if(vec&&/[a-z]/.test(ch)){x.fillRect(X-1,35,ws[i]-8,6);x.beginPath();x.moveTo(X+ws[i]-12,27);x.lineTo(X+ws[i]+3,38);x.lineTo(X+ws[i]-12,49);x.fill()}X+=ws[i]});
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,fog:false}));s.scale.set(h*c.width/128,h,1);return s}
function fracBadge(a,b,bg){const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');x.fillStyle='#3a2a52';x.beginPath();x.arc(80,80,78,0,7);x.fill();x.fillStyle=bg;x.beginPath();x.arc(80,80,69,0,7);x.fill();x.fillStyle='#fff';x.textAlign='center';
  if(b){x.font='bold 58px "Times New Roman",serif';x.fillText(a,80,68);x.fillRect(48,77,64,7);x.fillText(b,80,130)}else{x.font='bold 84px "Times New Roman",serif';x.fillText(a,80,108)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,fog:false}));s.scale.setScalar(.95);return s}
/* name of a segment vector, with one arrow above both letters */
function segLabel(txt,bg){const c=document.createElement('canvas');c.width=176;c.height=128;const x=c.getContext('2d');x.fillStyle='#3a2a52';x.beginPath();x.roundRect(2,2,172,124,62);x.fill();x.fillStyle=bg;x.beginPath();x.roundRect(10,10,156,108,54);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font='bold 60px "Times New Roman",serif';x.fillText(txt,88,99);x.fillRect(44,34,78,6);x.beginPath();x.moveTo(118,25);x.lineTo(137,37);x.lineTo(118,49);x.fill();
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,fog:false}));s.scale.set(.96,.7,1);return s}
const put=(g,s,x,y,z)=>{s.position.set(x,y,z);g.add(s);return s};
const CREAM='#fff6e0',pointTag=l=>pill(l,CREAM,false,.62);
function rod(g,a,b,c,r=.05,ink='s'){const d=b.clone().sub(a),m=part(g,cyl(r,r,1,10),c,0,0,0,ink);aimRod(m,a,b);return m}
function aimRod(m,a,b){const d=b.clone().sub(a),L=Math.max(.01,d.length());m.position.copy(a).addScaledVector(d,.5);m.scale.y=L;m.quaternion.setFromUnitVectors(UP,d.divideScalar(L))}
/* right-angle mark between two directions */
function square(g,o,d1,d2,c=INK,s=.36){const a=d1.clone().normalize().multiplyScalar(s),b=d2.clone().normalize().multiplyScalar(s),k=o.clone().add(a).add(b);rod(g,o.clone().add(a),k,flatMat(c),.028,0);rod(g,o.clone().add(b),k,flatMat(c),.028,0)}
const setWood=0xb8713f,stone=0xe9c39a;

/* 1: equal vectors, three wind vanes that always agree */
function sceneVector(g,tick){const vs=[];
  for(const[x,z,h]of[[-2.3,.7,1.5],[-.1,-1.1,2.7],[2.1,.6,1.5]]){part(g,lumpy(.5,1,.2),0xcdb4c4,x,.12,z);part(g,cyl(.08,.11,h,10),setWood,x,h/2,z);part(g,sph(.17),GOLD,x,h,z);
    const v=live(new T.Group());v.position.set(x,h+.28,z);v.add(setArrow(arrow(VA,.12),V(-1.05,0,0),V(1.05,0,0)));g.add(v);vs.push(v);put(g,vecLabel('a',hex(VA)),x,h+1.1,z+.1)}
  tick.push(t=>vs.forEach(v=>v.rotation.set(0,.1+.55*Math.sin(t*.7),.22+.2*Math.sin(t*.5))))}

/* 2: adding on a big board: u then v, or v then u */
function sceneSum(g,tick){part(g,rbox(5.8,4,.24,.1),setWood,0,2.45,-.5,'m');part(g,rbox(5.3,3.5,.2,.06),0x2f7f78,0,2.45,-.38,0);for(const s of[-1,1])part(g,cyl(.11,.13,1.2,8),0x8a5240,s*2.2,.4,-.55);
  const o=V(-2.1,1.15,-.1),u=V(2.5,.35,0),A=[arrow(VA,.1),arrow(VB,.1),arrow(VR,.13)].map(live);g.add(...A);const p1=live(rod(g,o,o.clone().add(u),0xf6b3cc,.045)),p2=live(rod(g,o,o.clone().add(u),0xb5ccfb,.045));
  const lu=put(g,vecLabel('a',hex(VA)),0,0,0),lv=put(g,vecLabel('b',hex(VB)),0,0,0),ls=put(g,pill('a+b',hex(VR),true),0,0,0),ball=live(part(g,sph(.15),0xffffff));setArrow(A[0],o,o.clone().add(u));lu.position.copy(o).addScaledVector(u,.55).add(V(0,-.45,.2));
  tick.push(t=>{const v=V(.75+.35*Math.sin(t*.45),1.55+.2*Math.cos(t*.45),0),a=o.clone().add(u),b=o.clone().add(v),e=a.clone().add(v);setArrow(A[1],a,e);const lift=V(0,0,.12);setArrow(A[2],o.clone().add(lift),e.clone().add(lift));aimRod(p1,o,b);aimRod(p2,b,e);
    lv.position.copy(a).addScaledVector(v,.45).add(V(.5,-.05,.2));ls.position.copy(o).lerp(e,.5).add(V(-.25,.45,.3));
    const k=(t*.5)%4,P=k<2?[o,a,e]:[o,b,e],q=k%2;ball.position.lerpVectors(P[q|0],P[(q|0)+1],q%1).add(V(0,0,.3))})}

/* 4: dependence in the plane, a cart that cannot leave the line AB */
function sceneRail(g,tick){for(let i=-9;i<=9;i++)part(g,rbox(.2,.12,1.15,.04),0x9a5f3f,i*.34,.08,-.2);for(const z of[-.58,.18])part(g,rbox(6.5,.12,.1,.03),0xaab4cc,0,.2,z);
  for(const[x,l]of[[-1,'A'],[1,'B']]){part(g,cyl(.1,.12,2.6,8),0xfff1d8,x,1.3,-1.05);put(g,pointTag(l),x,2.85,-1);part(g,cyl(.17,.17,.08,14),0xffffff,x,.3,.18)}
  g.add(setArrow(arrow(VA,.1),V(-1,.38,.75),V(1,.38,.75)));put(g,segLabel('AB',hex(VA)),-1.6,.62,.85);
  const w=live(arrow(VR,.1)),lw=segLabel('AP',hex(VR));g.add(w,lw);const c=live(new T.Group());g.add(c);part(c,rbox(1.05,.55,.85,.12),0x8a5cf0,0,.62,-.2,'m');for(const x of[-.3,.3])for(const z of[-.6,.2]){part(c,cyl(.17,.17,.08,14),0x4a3b62,x,.36,z).rotation.x=Math.PI/2}for(let i=0;i<7;i++)part(c,new T.OctahedronGeometry(.2),[0x4cc8d4,0xff7eb0,0xffd23f][i%3],-.36+i*.12,.98+.09*(i%2),-.2+.15*((i%3)-1));
  const lp=pointTag('P');c.add(lp);lp.position.set(0,1.62,-.1);
  tick.push(t=>{const k=.5+1.05*Math.sin(t*.5),x=-1+2*k;c.position.x=x;const a=V(-1,.2,1.45),q=V(x,.2,1.45);w.visible=Math.abs(k)>.06;lw.visible=Math.abs(k)>.3;lw.position.set(x+(k>0?.62:-.62),.42,1.5);if(w.visible)setArrow(w,a,q)})}

/* 5: dependence in space, a raft (the plane of u and v) and a mast w */
function sceneRaft(g,tick){const s=part(g,cyl(1,1,.05,48),0xf8dfa0,0,.03,0,0);s.scale.set(3.75,1,2.75);const w0=part(g,cyl(1,1,.05,48),0x4cc8d4,0,.06,0,0);w0.scale.set(3.5,1,2.5);
  for(let i=0;i<9;i++)part(g,cap(.17,4.3),i%2?0xd98f54:0xe6a467,0,.24,-1.35+i*.34).rotation.z=Math.PI/2;for(const x of[-1.7,1.7])part(g,rbox(.14,.1,3,.04),0x8a5240,x,.42,0);
  const o=V(-1.3,.56,.85),u=V(2.7,0,.05),v=V(.55,0,-1.95);g.add(setArrow(arrow(VA),o,o.clone().add(u)),setArrow(arrow(VB),o,o.clone().add(v)));part(g,sph(.17),0xffffff,o.x,o.y,o.z);
  put(g,vecLabel('a',hex(VA)),1.55,1.05,1.0);put(g,vecLabel('b',hex(VB)),-1.15,1.05,-1.2);
  const d0=u.clone().multiplyScalar(.62).addScaledVector(v,.7),a=o.clone().addScaledVector(u,.62),b=o.clone().addScaledVector(v,.7),e=o.clone().add(d0),r=[rod(g,a,e,0xffe39a,.035,0),rod(g,b,e,0xffe39a,.035,0)].map(live);
  const w=live(arrow(VC,.12));g.add(w);const lw=put(g,vecLabel('c',hex(VC)),0,0,0),dir=d0.clone().normalize(),L=d0.length();
  tick.push(t=>{const k=sst(-.25,.6,-Math.cos(t*.6)),q=k*1.25,tip=o.clone().addScaledVector(dir,L*Math.cos(q)).add(V(0,L*Math.sin(q),0));setArrow(w,o,tip);r.forEach(m=>m.visible=q<.04);lw.position.copy(tip).add(V(.3,.42,0))})}

/* 6: a point on a line, OP = αOA + βOB with α + β = 1; P rides the cable AB */
function sceneOnLine(g,tick){const O=V(-1.0,.35,1.0),A=V(-2.5,3.0,-.6),B=V(2.5,2.2,-.9),d=B.clone().sub(A),a0=A.clone().addScaledVector(d,-.1),b0=B.clone().addScaledVector(d,.1);
  part(g,cyl(.75,.85,.3,26),stone,O.x,.15,O.z,'m');part(g,sph(.17),0xffffff,O.x,O.y,O.z);put(g,pointTag('O'),O.x-.65,.62,O.z+.25);
  for(const p of[a0,b0]){part(g,cyl(.11,.16,p.y,8),setWood,p.x,p.y/2,p.z);part(g,sph(.2),GOLD,p.x,p.y+.05,p.z);part(g,lumpy(.38,1,.2),0xcdb4c4,p.x,.05,p.z)}rod(g,a0,b0,0x5a4a78,.05);
  g.add(setArrow(arrow(VA,.085),O,A),setArrow(arrow(VB,.085),O,B));for(const p of[A,B])part(g,sph(.15),0xffffff,p.x,p.y,p.z);put(g,pointTag('A'),A.x+.1,A.y+.55,A.z);put(g,pointTag('B'),B.x-.05,B.y+.58,B.z);
  put(g,vecLabel('a',hex(VA)),...O.clone().lerp(A,.5).add(V(-.5,-.05,.2)).toArray());put(g,vecLabel('b',hex(VB)),...O.clone().lerp(B,.55).add(V(.25,-.5,.2)).toArray());
  const w=live(arrow(VR,.11)),p=live(part(g,new T.OctahedronGeometry(.25),0xffd23f)),l=pointTag('P');g.add(w,l);
  tick.push(t=>{const P=A.clone().addScaledVector(d,.5+.36*Math.sin(t*.5));setArrow(w,O,P);p.position.copy(P);p.rotation.y=t*1.5;l.position.copy(P).add(V(0,.6,.1))})}

/* 8: three perpendiculars, a pole, the ground and a rope */
function scenePerp(g,tick){part(g,rbox(6.6,.2,4.6,.1),stone,0,.06,-.1,'m');const d=V(.82,0,-.57).normalize(),e=V(-d.z,0,d.x),H=V(-1.75,.2,-1.4),A=H.clone().addScaledVector(e,2.5),P=H.clone().add(V(0,3.6,0));
  rod(g,H,P,0xfff1d8,.09);part(g,sph(.17),GOLD,P.x,P.y+.05,P.z);rod(g,A.clone().addScaledVector(d,-1.7),A.clone().addScaledVector(d,3.2),GREEN,.075);rod(g,H,A,BLUE,.065);rod(g,P,A,CORAL,.065);for(const p of[H,A])part(g,sph(.15),0xffffff,p.x,p.y,p.z);
  const s=new T.BufferGeometry().setFromPoints([P,H,A]);const m=glass(g,s,0xb9a2f2,.38);
  square(g,H,UP,e);square(g,A,e.clone().negate(),d);square(g,A,P.clone().sub(A),d,CORAL,.5);
  put(g,pointTag('P'),P.x-.5,P.y+.2,P.z);put(g,pointTag('H'),H.x-.55,.6,H.z);put(g,pointTag('A'),A.x+.15,.72,A.z+.5);put(g,pill('ℓ',hex(GREEN),false,.66),A.x+2.75,.85,A.z-1.6);
  const b=live(part(g,new T.OctahedronGeometry(.2),0xffd23f));tick.push(t=>{const k=(t*.35)%1;b.position.lerpVectors(P,A,k);b.rotation.y=t*3})}

/* 9: axes in space, walking to the point (2,3,2) */
function sceneAxes(g,tick){const U=.93,O=V(-2.35,.2,-1.55),at=(x,y,z)=>V(O.x+y*U,O.y+z*U,O.z+x*U);part(g,rbox(5.5,.16,4.0,.07),0xfff3d6,.0,.08,.05,'m');
  for(let i=0;i<=3;i++)rod(g,at(i,0,0),at(i,5,0),flatMat(0xe3c99b),.018,0);for(let i=0;i<=5;i++)rod(g,at(0,i,0),at(3,i,0),flatMat(0xe3c99b),.018,0);
  g.add(setArrow(arrow(CORAL,.065),O,at(3.7,0,0)),setArrow(arrow(GREEN,.065),O,at(0,5.3,0)),setArrow(arrow(BLUE,.065),O,at(0,0,3.9)));
  put(g,pill('x',hex(CORAL),false,.62),...at(3.5,-.45,.45).toArray());put(g,pill('y',hex(GREEN),false,.62),...at(0,5.2,.6).toArray());put(g,pill('z',hex(BLUE),false,.62),...at(0,-.55,3.6).toArray());
  const c=(x,y,z)=>at(x*2,y*3,z*2);for(const[a,b]of[[[0,1,0],[1,1,0]],[[0,0,1],[1,0,1]],[[0,0,1],[0,1,1]],[[1,0,1],[1,1,1]],[[0,1,1],[1,1,1]],[[1,0,0],[1,0,1]],[[0,1,0],[0,1,1]]])rod(g,c(...a),c(...b),0xd9cdf5,.03,0);
  glass(g,new T.BoxGeometry(3*U,2*U,2*U),0xb9a2f2,.16,...at(1,1.5,1).toArray());rod(g,at(0,0,0),at(2,0,0),CORAL,.08);rod(g,at(2,0,0),at(2,3,0),GREEN,.07);rod(g,at(2,3,0),at(2,3,2),BLUE,.07);
  g.add(setArrow(arrow(GOLD,.1),O,at(2,3,2)));const Q=at(2,3,2);part(g,sph(.17),0xffffff,Q.x,Q.y,Q.z);put(g,pill('(2, 3, 2)',CREAM,false,.7),Q.x+.35,Q.y+.62,Q.z);
  const b=live(part(g,sph(.16),0xffffff)),W=[at(0,0,0),at(2,0,0),at(2,3,0),at(2,3,2),at(2,3,2)];tick.push(t=>{const k=(t*.6)%4;b.position.lerpVectors(W[k|0],W[(k|0)+1],sst(0,1,k%1))})}

/* 10: lines in space, two skew cables */
function sceneLines(g,tick){const mk=(a,b,c,l,sp,ph)=>{const d=b.clone().sub(a);rod(g,a.clone().addScaledVector(d,-.03),b.clone().addScaledVector(d,.03),0x5a4a78,.045);for(const p of[a,b]){part(g,cyl(.11,.17,p.y,8),0xb8713f,p.x,p.y/2,p.z);part(g,rbox(.42,.16,.42,.05),0xfff1d8,p.x,p.y+.02,p.z);part(g,lumpy(.38,1,.2),0xcdb4c4,p.x,.05,p.z)}
    g.add(setArrow(arrow(c,.095),a.clone().addScaledVector(d,.06),a.clone().addScaledVector(d,.32)));put(g,vecLabel(l,hex(c)),...a.clone().addScaledVector(d,.17).add(V(0,.55,.1)).toArray());
    const k=live(new T.Group());g.add(k);part(k,cyl(.03,.03,.5,6),INK,0,-.25,0,0);part(k,rbox(.85,.68,.62,.15),c,0,-.8,0,'m');part(k,rbox(.62,.26,.64,.06),0xdff6ff,0,-.72,0,0);part(k,rbox(.95,.1,.7,.04),0xfff1d8,0,-.45,0);
    tick.push(t=>{k.position.copy(a).addScaledVector(d,.62+.27*Math.sin(t*sp+ph));k.rotation.z=.05*Math.sin(t*2+ph)})};
  mk(V(-3,1.75,1.0),V(2.7,3.0,1.35),VA,'a',.45,0);mk(V(-2.7,4.7,-1.7),V(3,3.3,-1.5),VB,'b',.38,2)}

/* 12: distance from a point to a plane, the perpendicular is the shortest */
function sceneDist(g,tick){part(g,lumpy(1,2,.28),0xc3a0b4,0,.3,0,'m').scale.set(1.5,.8,1.2);const p=live(new T.Group());p.position.y=1.05;p.rotation.set(.2,0,-.1);g.add(p);part(p,rbox(5.4,.24,3.7,.1),0x6fd3cc,0,0,0,'m');for(let i=-3;i<=3;i++)part(p,new T.BoxGeometry(.03,.02,3.4),flatMat(0xc8f3ee),i*.76,.125,0,0);for(let i=-2;i<=2;i++)part(p,new T.BoxGeometry(5.1,.02,.03),flatMat(0xc8f3ee),0,.125,i*.72,0);
  const H=V(-.3,.15,.1),P=V(-.3,3.1,.1);rod(p,H,P,GREEN,.085);square(p,H,UP,V(1,0,0));square(p,H,UP,V(0,0,1));part(p,sph(.14),0xffffff,H.x,H.y,H.z);const st=live(part(p,sph(.3),flatMat(0xffd23f),P.x,P.y,P.z,'m'));bake(p);
  put(p,pointTag('P'),P.x+.6,P.y+.25,P.z);put(p,pointTag('H'),H.x-.4,H.y+.3,H.z+.5);const r=live(rod(p,P,V(1.5,.15,0),CORAL,.055)),q=live(part(p,sph(.16),CORAL)),lq=pointTag('Q');p.add(lq);
  tick.push(t=>{const Q=V(H.x+2.35*Math.sin(t*.6),H.y,H.z+1.1*Math.sin(t*.6)*Math.cos(t*.23)),n=Q.distanceTo(H)<.22;aimRod(r,P,Q);r.visible=!n;q.position.copy(Q);lq.position.copy(Q).add(V(.25,.42,.35));lq.visible=Q.distanceTo(H)>.7;st.scale.setScalar(1+.08*Math.sin(t*3))})}

/* 13: angle between a line and a plane, a telescope and its shadow line */
function sceneAngle(g,tick){part(g,cyl(2.95,3.1,.24,48),stone,0,.12,-.1,'m').scale.z=.82;part(g,cyl(2.7,2.7,.05,48),0xfff3d6,0,.25,-.1,0).scale.z=.8;for(let i=0;i<24;i++){const a=i/24*TAU;part(g,new T.BoxGeometry(.05,.02,i%6?.16:.34),flatMat(0xd59a62),Math.sin(a)*2.45,.285,-.1+Math.cos(a)*1.95,0).rotation.y=a}
  const o=V(-1.75,.34,.35),dir=V(1,0,-.12).normalize(),L=3.7;const pr=live(rod(g,o,o.clone().add(dir),0x7a5cc0,.075)),dr=live(rod(g,o,o.clone().add(UP),flatMat(INK),.022,0));
  const k=live(new T.Group());k.position.copy(o);g.add(k);part(k,cyl(.035,.035,L,8),CORAL,0,L/2,0);part(k,cyl(.2,.17,1.0,18),0x2f7fe0,0,1.35,0,'m');part(k,cyl(.27,.22,1.1,18),0x2f7fe0,0,2.3,0,'m');for(const y of[.86,1.82,2.84])part(k,cyl(y>2?.32:.25,y>2?.32:.25,.12,18),GOLD,0,y,0);
  part(g,sph(.17),0xffffff,o.x,o.y,o.z);const star=live(new T.Group());g.add(star);const sh=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.17:.4,a=i/10*TAU+Math.PI/2;sh[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}part(star,new T.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false}),0xffd23f,0,0,-.06);
  const dots=[];for(let i=0;i<11;i++)dots.push(live(part(g,sph(.055,8,6),flatMat(INK),0,0,0,0)));const la=put(g,pill('α','#7a5cc0',false,.72),0,0,0),sq=live(new T.Group());square(sq,V(),dir.clone().negate(),UP,INK,.28);g.add(sq);
  tick.push(t=>{const a=.72+.36*Math.sin(t*.5),at=(q,r)=>o.clone().addScaledVector(dir,Math.cos(q)*r).add(V(0,Math.sin(q)*r,0)),e=at(a,L),f=o.clone().addScaledVector(dir,Math.cos(a)*L);aimRod(pr,o,f);aimRod(dr,f,e);sq.position.copy(f);k.quaternion.setFromUnitVectors(UP,e.clone().sub(o).normalize());star.position.copy(at(a,L+.42));star.rotation.z=.2*Math.sin(t*2);dots.forEach((d,i)=>d.position.copy(at(a*i/10,1.0)).add(V(0,0,.12)));la.position.copy(at(a/2,1.5)).add(V(0,0,.35))})}

/* 14: solids, cone and ball inside equal cylinders */
function sceneSolids(g,tick){const r=.88,h=r*2;[[-2.15,CORAL,'1','3'],[0,0xe89a12,'2','3'],[2.15,BLUE,'1','']].forEach(([x,c,a,b],i)=>{part(g,cyl(1.02,1.1,.5,30),0xfff3d6,x,.25,0,'m');part(g,cyl(1.06,1.06,.08,30),0xe9c39a,x,.52,0);
    const y=.57+h/2;if(i===0)part(g,new T.ConeGeometry(r*.985,h,30),c,x,y,0);if(i===1)part(g,sph(r*.985,30,20),0xffbd2e,x,y,0);if(i===2)part(g,cyl(r*.985,r*.985,h,30),c,x,y,0);
    if(i<2){glass(g,new T.CylinderGeometry(r,r,h,30,1,true),0xbfe9ff,.36,x,y,0);for(const q of[-1,1]){const e=part(g,new T.TorusGeometry(r,.025,6,40),0xffffff,x,y+q*h/2,0,0);e.rotation.x=Math.PI/2}}
    const s=put(g,fracBadge(a,b,'#'+new T.Color(c).getHexString()),x,3.15,0);tick.push(t=>{s.position.y=3.05+.12*Math.sin(t*1.6-i)})})}

/* Merge everything that never moves in a scene into a few meshes, so phones draw less. */
function bake(root){const B={t:[],b:[],i:[]},rm=[],go=(o,m)=>{for(const c of o.children){if(c.userData.live||c.isSprite)continue;c.updateMatrix();const w=m.clone().multiply(c.matrix);
    if(c.isMesh&&!c.material.transparent&&!c.material.map){const ink=c.children.find(k=>Object.values(INKS).includes(k.material));B[c.material.isMeshBasicMaterial?'b':'t'].push([c.geometry,c.material.color,w]);if(ink)B.i.push([c.geometry,0,w]);rm.push(c)}
    else go(c,w)}};go(root,new T.Matrix4());rm.forEach(m=>m.parent.remove(m));
  for(const[k,mat]of[['t',vtoon],['b',new T.MeshBasicMaterial({vertexColors:true})],['i',INKS.s]])if(B[k].length){const m=new T.Mesh(merge(B[k]),mat);if(k!=='i')m.castShadow=m.receiveShadow=k==='t';root.add(m)}}

/* ---- the 14 stations ---- */
const stations=[],SCENES=[sceneVector,sceneSum,sceneCombo,sceneRail,sceneRaft,sceneOnLine,sceneDot,scenePerp,sceneAxes,sceneLines,scenePlane,sceneDist,sceneAngle,sceneSolids];
for(let i=0;i<N;i++){const f=stF(i),F=frameAt(f),g=new T.Group();g.position.copy(F.p);g.rotation.y=Math.atan2(F.out.x,F.out.z);g.userData.st=i;scene.add(g);
  const pad=part(g,cyl(1.0,1.1,.16,30),0xffffff,0,.06,0,'m');pad.rotation.z=-Math.atan(H/S/(TAU*Rs(F.s)));pad.material=toon(0xffffff,{});
  const post=new T.Group();post.position.set(1.35,0,-1.35);g.add(post);part(post,cyl(.07,.09,1.7,8),0x9a5f3f,0,.85,0);const num=badge(String(i+1),'#8f83a8');num.position.set(0,1.9,.1);num.scale.setScalar(1);post.add(num);
  const flag=new T.Group();flag.position.set(1.35,0,-1.35);const pole=part(flag,cyl(.06,.07,3.1,8),0xfff1d8,0,1.55,0);const fg=new T.PlaneGeometry(1.25,.72,8,1);fg.translate(-.64,0,0);const cloth=new T.Mesh(fg,toon(0x45b36b,{side:T.DoubleSide}));cloth.position.y=2.75;cloth.castShadow=true;flag.add(cloth);flag.visible=false;g.add(flag);
  const st={i,f,F,g,pad,num,post,flag,cloth,raise:0};stations.push(st);
  if(SPECIAL.includes(i)){const w=WIDE.find(q=>q.i===i),a=angS(w.s),out=V(Math.cos(a),0,Math.sin(a)),c=new T.Group();c.position.copy(out).multiplyScalar(Rs(w.s)-3.45);c.position.y=height(c.position.x,c.position.z)+.02;
    c.rotation.y=Math.atan2(out.x,out.z);scene.add(c);st.tick=[];SCENES[i](c,st.tick);st.tick.forEach(k=>k(0));bake(c);st.scene=c;c.userData.st=i;st.out=out;post.position.set(1.9,0,-1.2);flag.position.set(1.9,0,-1.2)}}

/* ---- treasure ---- */
const chest=new T.Group(),lid=new T.Group();{chest.position.set(0,H,0);{const a=angS(S)+.5;chest.rotation.y=Math.atan2(Math.cos(a),Math.sin(a))-.25}const W=0xb8713f;part(chest,cyl(2.0,2.3,.3,30),0xfff3d6,0,.1,0,'m');part(chest,rbox(1.9,.95,1.25,.1),W,0,.72,0,'m');for(const x of[-.72,.72])part(chest,rbox(.2,1,1.32,.04),GOLD,x,.72,0,0);
 for(let i=0;i<34;i++){const a=i*2.4,q=Math.sqrt(i/34);part(chest,cyl(.17,.17,.06,12),i%5?0xffd23f:0xffeb8a,Math.cos(a)*q*.72,1.2+(1-q)*.32,Math.sin(a)*q*.42,i%3?0:'s').rotation.set(rnd()*.9,rnd()*3,rnd()*.9)}
 lid.position.set(0,1.18,-.6);const l=part(lid,new T.CylinderGeometry(.62,.62,1.9,18,1,false,0,Math.PI),W,0,0,.6,'m');l.rotation.z=Math.PI/2;lid.rotation.x=-1.15;for(const x of[-.72,.72]){const b=part(lid,new T.CylinderGeometry(.65,.65,.2,18,1,false,0,Math.PI),GOLD,x,0,.6,0);b.rotation.z=Math.PI/2}chest.add(lid);part(chest,rbox(.34,.4,.12,.05),GOLD,0,.95,.66);
 part(chest,cyl(.09,.1,5,8),0xfff1d8,-1.45,2.6,-.5);scene.add(chest)}
const bigFlag=new T.Mesh(new T.PlaneGeometry(2.6,1.5,12,1).translate(1.3,0,0),toon(CORAL,{side:T.DoubleSide}));bigFlag.position.set(-1.4,4.3,-.5);bigFlag.castShadow=true;chest.add(bigFlag);
const wave=(m,t,k)=>{const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=Math.abs(p.getX(i));p.setZ(i,Math.sin(x*3-t*4)*.13*x*k)}p.needsUpdate=true};

/* ---------- the hiker, designed by the student ----------
   The saved avatar is a set of indexes into these lists: add new options only at the end of a list. */
const AV_OPTS={skin:['#FFE0C4','#F2C39B','#D9A077','#A8714A','#6E4A2E'],face:['חיוך','צחוק','קריצה','מופתע'],
  hair:['קצר','ארוך','קוקו','מתולתל','קוצים','בלי'],hairColor:['#2B2B2B','#6B4226','#C98B3F','#E8C46A','#B5452E','#7B61FF','#FF8CC6'],
  hat:['בלי','מצחייה','כובע צמר','כובע טיולים','כתר','אוזניות'],hatColor:['#FF6B6B','#3D8BFD','#4CB782','#FFB547','#26324A','#F5F5F5'],
  shirt:['#6C63FF','#FF6B6B','#3D8BFD','#4CB782','#FFB547','#FF8CC6','#26324A','#F5F5F5'],print:['חלקה','פסים','חץ וקטור','כוכב'],
  pants:['#3B4A66','#5C4A3A','#2E6B8A','#7A7F8C','#D9C7A3'],shoes:['#F5F5F5','#26324A','#FF6B6B','#3D8BFD','#FFB547'],
  pack:['#FFB547','#FF6B6B','#4CB782','#3D8BFD','#B38CFF'],glasses:['בלי','עגולות','משקפי שמש'],
  extra:['בלי','צעיף','מקל הליכה','משקפת','דגל'],buddy:['בלי','כלב','חתול','ארנב','תוכי','פינגווין']};
const AV_DEF={skin:1,face:0,hair:0,hairColor:1,hat:3,hatColor:3,shirt:1,print:0,pants:0,shoes:0,pack:0,glasses:0,extra:2,buddy:1};
let AV={...AV_DEF},hasAvatar=false,hiker=null,rig={};
function applyAvatar(sv){AV={...AV_DEF,...(sv||{})};for(const k in AV)if(!AV_OPTS[k]||!(AV[k]>=0)||AV[k]>=AV_OPTS[k].length)AV[k]=0}
if(opts.avatar){applyAvatar(opts.avatar);hasAvatar=true}
const DARK=flatMat(0x2d2038),WHITE=flatMat(0xffffff);
const eyes=(to,x,y,z,r)=>{for(const s of[-1,1]){part(to,sph(r,10,8),DARK,s*x,y,z,0).scale.set(1,1.35,.6);part(to,sph(r*.36,6,5),WHITE,s*x+r*.35,y+r*.5,z+r*.55,0)}};
const pivot=(to,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);to.add(g);return g};

/* the companion: returns {g, step(t, m)} where m is 0 (standing) to 1 (walking) */
function makeBuddy(kind){const d=new T.Group();
  if(kind==='כלב'||kind==='חתול'){const cat=kind==='חתול',c=cat?0x9aa0b4:0xd99245,c2=cat?0xf4efe6:0xfff1e0;
    part(d,cap(cat?.17:.2,.34),c,0,.42,0).rotation.x=Math.PI/2;part(d,sph(cat?.23:.24),c,0,.68,.36);part(d,sph(.11),c2,0,.62,.55).scale.set(1,.75,.9);part(d,sph(cat?.032:.045,8,6),cat?flatMat(0xff8fa8):DARK,0,.655,.655,0);eyes(d,.09,.75,.565,.032);
    for(const s of[-1,1]){if(cat){const e=part(d,new T.ConeGeometry(.09,.2,4),c,s*.13,.92,.34);e.rotation.z=-s*.18;for(const q of[0,1]){const w=part(d,cyl(.008,.008,.22,4),WHITE,s*.17,.63-q*.05,.6,0);w.rotation.z=Math.PI/2+s*(.12-q*.25)}}
      else{const e=part(d,cap(.065,.16),0x7b4b35,s*.22,.66,.32);e.rotation.z=s*.35}}
    part(d,cyl(.19,.19,.06),cat?0x3d8bfd:0xf2553d,0,.55,.24,0).rotation.x=1.1;
    const legs=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([x,z])=>{const h=pivot(d,x*.11,.34,z*.2);part(h,cap(.055,.18),c,0,-.16,0);return h}),tail=pivot(d,0,.5,-.34);
    part(tail,cap(.045,cat?.5:.26),c,0,cat?.28:.17,-.04).rotation.x=-.3;
    return{g:d,step(t,m){tail.rotation.z=Math.sin(t*(cat?2.5:9)+m*3)*(cat?.3:.6);d.position.y=Math.abs(Math.sin(t*11))*.12*m;legs.forEach((l,i)=>l.rotation.x=Math.sin(t*11+(i%3?0:Math.PI))*.8*m)}}}
  if(kind==='ארנב'){const c=0xfaf4ee;part(d,sph(.25),c,0,.27,0).scale.set(1,1,1.15);part(d,sph(.2),c,0,.58,.16);eyes(d,.08,.62,.33,.03);part(d,sph(.03,8,6),flatMat(0xff8fa8),0,.565,.36,0);part(d,sph(.1),0xffffff,0,.24,-.3);
    const ears=[-1,1].map(s=>{const e=pivot(d,s*.08,.74,.12);part(e,cap(.055,.26),c,0,.18,0);part(e,cap(.026,.2),0xffb3c7,0,.18,.035,0);e.rotation.z=-s*.14;return e});for(const s of[-1,1])part(d,cap(.07,.14),c,s*.13,.07,.14).rotation.x=Math.PI/2;
    return{g:d,step(t,m){d.position.y=Math.abs(Math.sin(t*7))*.38*m+Math.max(0,Math.sin(t*1.3)-.93)*1.6*(1-m);ears.forEach(e=>e.rotation.x=-.12-.25*Math.abs(Math.sin(t*7))*m+.05*Math.sin(t*2))}}}
  if(kind==='פינגווין'){part(d,sph(.27),0x3a4a78,0,.36,0).scale.set(1,1.3,.92);part(d,sph(.22),0xffffff,0,.33,.085,0).scale.set(.95,1.25,.86);part(d,sph(.2),0x3a4a78,0,.76,.02);for(const s of[-1,1])part(d,sph(.085,10,8),0xffffff,s*.075,.76,.15,0).scale.z=.6;eyes(d,.075,.78,.205,.028);
    const b=part(d,new T.ConeGeometry(.055,.15,8),0xffa52e,0,.7,.25);b.rotation.x=Math.PI/2;const w=[-1,1].map(s=>{const e=pivot(d,s*.25,.52,0);part(e,sph(.09,10,8),0x3a4a78,0,-.15,0).scale.set(.5,2,1);return e});for(const s of[-1,1])part(d,sph(.1,10,8),0xffa52e,s*.12,.04,.1).scale.set(1,.4,1.5);
    return{g:d,step(t,m){d.rotation.z=Math.sin(t*(3+7*m))*(.04+.14*m);d.position.y=Math.abs(Math.sin(t*10))*.05*m;w.forEach((e,i)=>e.rotation.z=(i?1:-1)*(.25+.3*Math.abs(Math.sin(t*(2+6*m)))))}}}
  if(kind==='תוכי'){part(d,sph(.15),0x35b56f,0,.17,0).scale.set(1,1.3,1);part(d,sph(.125),0x35b56f,0,.42,.03);part(d,sph(.06,8,6),0xf2553d,0,.54,0);eyes(d,.055,.45,.135,.022);part(d,new T.ConeGeometry(.045,.12,8),0xffb52e,0,.395,.17).rotation.x=2.1;part(d,cap(.045,.22),0xf2553d,0,-.02,-.13).rotation.x=.5;
    const w=[-1,1].map(s=>{const e=pivot(d,s*.12,.24,0);part(e,sph(.09,10,8),0x3d8bfd,s*.02,-.07,-.02).scale.set(.45,1.4,1);return e});
    return{g:d,perch:true,step(t,m){d.position.y=Math.abs(Math.sin(t*6))*.05*m;w.forEach((e,i)=>e.rotation.z=(i?1:-1)*(.12+m*(.5+.4*Math.sin(t*18))+.05*Math.sin(t*2)))}}}
  return null}

function buildHiker(){const o={};for(const k in AV_OPTS)o[k]=AV_OPTS[k][AV[k]];
  const keep=hiker&&{p:hiker.position.clone(),r:hiker.rotation.y};if(hiker){scene.remove(hiker);hiker.traverse(m=>m.geometry&&m.geometry.dispose())}
  const g=new T.Group(),b=pivot(g,0,0,0);rig={b};const light=['#F5F5F5','#FFB547','#FF8CC6'].includes(o.shirt),ink=light?0x3a2a52:0xffffff;
  const leg=s=>{const h=pivot(b,s*.17,.78,0);part(h,cap(.135,.34),o.pants,0,-.28,0);part(h,rbox(.29,.24,.44,.11),o.shoes,0,-.63,.06);part(h,rbox(.3,.07,.46,.03),o.shoes==='#F5F5F5'?0x8f83a8:0xffffff,0,-.72,.06,0);return h};rig.l=leg(1);rig.r=leg(-1);
  part(b,cap(.33,.3),o.shirt,0,1.08,0).scale.set(1,1,.86);part(b,cyl(.325,.32,.09,18),0x6b3f2a,0,.8,0).scale.z=.9;part(b,new T.SphereGeometry(.342,20,8,0,TAU,1.95,Math.PI-1.95),o.pants,0,.93,0,0).scale.z=.86;
  const arm=s=>{const h=pivot(b,s*.35,1.33,0);h.rotation.z=s*.28;part(h,cap(.1,.3),o.shirt,0,-.2,0);part(h,sph(.115),o.skin,0,-.47,0);return h};rig.al=arm(1);rig.ar=arm(-1);
  if(o.print==='פסים')for(const y of[.94,1.08,1.22])part(b,cyl(.337,.337,.055,24),ink,0,y,0,0).scale.z=.86;
  if(o.print==='חץ וקטור'){const a=setArrow(arrow(ink,.028),V(-.13,.96,.3),V(.14,1.2,.3));b.add(a)}
  if(o.print==='כוכב'){const s=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.065:.15,a=i/10*TAU+Math.PI/2;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}part(b,new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),ink,0,1.08,.28,0)}
  part(b,rbox(.6,.68,.34,.13),o.pack,0,1.16,-.42);part(b,rbox(.42,.28,.16,.07),o.pack,0,1.0,-.62);part(b,cap(.12,.5),0x5fb7a5,0,1.6,-.42).rotation.z=Math.PI/2;for(const s of[-1,1])part(b,rbox(.08,.5,.05,.02),o.pack,s*.21,1.2,.255,0);
  /* head and face */
  const h=rig.h=pivot(b,0,1.86,0),wow=o.face==='מופתע';part(h,sph(.45,28,20),o.skin).scale.set(1.03,.96,.96);
  for(const s of[-1,1]){part(h,sph(.09),o.skin,s*.45,-.03,0);
    if(o.face==='קריצה'&&s===1){const w=part(h,new T.TorusGeometry(.06,.017,6,12,Math.PI),DARK,s*.165,-.01,.425,0);w.rotation.x=-.1}
    else{part(h,sph(.062),DARK,s*.165,0,.405,0).scale.set(wow?1.25:1,wow?1.75:1.5,.5);part(h,sph(.022,8,6),WHITE,s*.165+.022,.045,.437,0)}
    part(h,sph(.075),new T.MeshBasicMaterial({color:0xff8f7d,transparent:true,opacity:.6}),s*.27,-.13,.345,0).scale.set(1.1,.7,.35);
    const w=part(h,cap(.018,.09),o.hair==='בלי'?0x6b4226:o.hairColor,s*.165,wow?.2:.15,.41,0);w.rotation.z=Math.PI/2-s*.12}
  part(h,sph(.045),o.skin,0,-.06,.44,0);const lip=flatMat(0x8a2f3a);
  if(o.face==='צחוק'){const m=part(h,new T.CircleGeometry(.12,18,Math.PI,Math.PI),flatMat(0x7a2638),0,-.13,.432,0);m.rotation.x=.12;const q=part(h,new T.CircleGeometry(.055,12),flatMat(0xff7a7a),0,-.195,.43,0);q.scale.y=.6;q.rotation.x=.12}
  else if(wow)part(h,sph(.05),flatMat(0x7a2638),0,-.19,.4,0).scale.set(1,1.35,.5);
  else part(h,new T.TorusGeometry(.085,.02,8,14,Math.PI),lip,0,-.13,.405,0).rotation.z=Math.PI;
  /* hair */
  const dome=(r,t)=>new T.SphereGeometry(r,26,14,0,TAU,0,Math.PI*t),two=c=>toon(c,{side:T.DoubleSide}),H=o.hairColor,open=['בלי','כתר','אוזניות'].includes(o.hat);
  if(o.hair!=='בלי'){part(h,dome(.49,.5),two(H),0,.03,-.04).rotation.x=-.42;
    if(o.hair==='ארוך')part(h,rbox(.8,.72,.26,.12),H,0,-.2,-.31);
    if(o.hair==='קוקו'){part(h,sph(.1),o.hatColor,0,.12,-.52);part(h,sph(.19),H,0,.02,-.66);part(h,new T.ConeGeometry(.15,.5,12),H,0,-.25,-.7).rotation.x=Math.PI+.12}
    if(o.hair==='מתולתל')for(let i=0;i<17;i++){const a=i*2.4,q=.12+i/17*.42,y=.45-q*.45+.03;if(!open&&y>.33)continue;part(h,sph(.17,12,8),H,Math.cos(a)*q*.9,y,Math.sin(a)*q*.75-.1)}
    else if(o.hair==='קוצים'){if(open)for(let i=0;i<13;i++){const a=i*2.4,q=Math.sqrt(i/13)*.36,n=V(Math.cos(a)*q,.42-q*.35,Math.sin(a)*q-.06),c=part(h,new T.ConeGeometry(.1,.32,8),H,n.x,n.y+.08,n.z);c.quaternion.setFromUnitVectors(UP,V(n.x*1.1,.42,n.z*1.1).normalize())}
      for(const x of[-.24,-.05,.15]){const c=part(h,new T.ConeGeometry(.08,.2,7),H,x,.27,.36);c.rotation.set(1.9,0,0)}}
    else for(const[x,r]of[[-.24,.13],[-.05,.15],[.17,.14]])part(h,sph(r,12,8),H,x,.27,.3,0).scale.set(1.2,.6,.6)}
  /* hats */
  const K=o.hatColor;
  if(o.hat==='כובע טיולים'){part(h,cyl(.68,.72,.06,28),K,0,.27,-.02);part(h,dome(.44,.5),two(K),0,.28,-.02).scale.y=.85;part(h,cyl(.45,.455,.1,28),0x7a3f3a,0,.33,-.02,0)}
  if(o.hat==='מצחייה'){part(h,dome(.52,.48),two(K),0,.1,-.02);const v=part(h,cyl(.34,.34,.05,22),K,0,.17,.44);v.scale.z=.85;v.rotation.x=.12;part(h,sph(.05,8,6),K,0,.62,-.02)}
  if(o.hat==='כובע צמר'){part(h,dome(.53,.48),two(K),0,.1,-.02);part(h,new T.TorusGeometry(.49,.075,10,28),0xffffff,0,.16,-.02).rotation.x=Math.PI/2;part(h,sph(.13),0xffffff,0,.67,-.02)}
  if(o.hat==='כתר'){part(h,new T.CylinderGeometry(.33,.3,.16,20,1,true),two(0xffc93c),0,.5,-.04);for(let i=0;i<7;i++){const a=i/7*TAU;part(h,new T.ConeGeometry(.075,.2,6),0xffc93c,Math.sin(a)*.32,.66,Math.cos(a)*.32-.04);part(h,sph(.035,8,6),i%2?0xf2553d:0x3d8bfd,Math.sin(a)*.325,.5,Math.cos(a)*.325-.04,0)}}
  if(o.hat==='אוזניות'){part(h,new T.TorusGeometry(.52,.045,8,26,Math.PI),0x3a2a52,0,.0,-.02);for(const s of[-1,1]){part(h,cyl(.17,.17,.13,18),K,s*.52,-.02,-.02).rotation.z=Math.PI/2}}
  if(o.glasses==='עגולות'){for(const s of[-1,1])part(h,new T.TorusGeometry(.115,.022,8,20),DARK,s*.165,0,.44,0);part(h,cap(.016,.07),DARK,0,.02,.46,0).rotation.z=Math.PI/2}
  if(o.glasses==='משקפי שמש'){for(const s of[-1,1])part(h,rbox(.26,.17,.06,.05),DARK,s*.165,0,.44,0),part(h,rbox(.07,.025,.02,.01),WHITE,s*.165-.04,.035,.475,0).rotation.z=.5;part(h,cap(.018,.1),DARK,0,.04,.46,0).rotation.z=Math.PI/2}
  /* extras */
  if(o.extra==='צעיף'){const c=['בלי','כתר'].includes(o.hat)?'#FF6B6B':K;part(b,new T.TorusGeometry(.24,.1,10,22),c,0,1.44,0).rotation.x=Math.PI/2;const q=part(b,rbox(.19,.46,.08,.04),c,-.16,1.17,.33);q.rotation.z=-.1}
  if(o.extra==='מקל הליכה')part(rig.ar,cyl(.028,.028,1.35,6),0x9a5f3f,-.1,-.6,.12).rotation.set(.1,0,.3);
  if(o.extra==='משקפת'){for(const s of[-1,1]){part(b,cyl(.075,.09,.2,14),0x3a2a52,s*.09,1.05,.38).rotation.x=Math.PI/2;part(b,cyl(.06,.06,.02,14),0x9fd8ff,s*.09,1.05,.485,0).rotation.x=Math.PI/2;const q=part(b,cyl(.014,.014,.42,5),DARK,s*.14,1.27,.31,0);q.rotation.z=-s*.25}}
  if(o.extra==='דגל'){part(b,cyl(.025,.025,1.7,6),0x9a5f3f,-.24,2.0,-.5);const c=new T.Mesh(new T.PlaneGeometry(.8,.48,8,1).translate(.4,0,0),two(VR));c.position.set(-.24,2.6,-.5);c.rotation.y=Math.PI/2+.5;c.castShadow=true;b.add(c);rig.cloth=c}
  const p=makeBuddy(o.buddy);if(p){rig.pet=p;if(p.perch){/* sits out on the raised arm, clear of the head, hair and hats */const q=pivot(b,.74,1.27,.1);q.scale.setScalar(1.35);q.rotation.y=.25;q.add(p.g);rig.al.rotation.z=1.3;rig.al.userData.still=true}else{const q=pivot(g,-1.0,0,-.45);q.add(p.g)}}
  g.scale.setScalar(.92);if(keep){g.position.copy(keep.p);g.rotation.y=keep.r}hiker=g;scene.add(g)}
buildHiker();

/* ---------- state ---------- */
let cur=clamp(opts.cur||0,0,N),f=stF(cur);       // station where the hiker stands (N = summit); f = place on the trail
let walking=null,queueWalk=null,view='intro',focus=null,conf=[];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function setDone(arr,animate){arr=arr||[];stations.forEach((s,i)=>{const d=!!arr[i];
  if(d&&!s.done){const later=animate||(opts.from!=null&&i>=opts.from);s.up=later?0:1;if(later&&i<cur)s.raise=performance.now()+400}s.done=d})}
function paintStations(){stations.forEach((s,i)=>{const open=!opts.open||opts.open[i],here=i===cur;s.flag.visible=s.done&&s.up>0;s.post.visible=!(s.done&&s.up>0)&&!(view==='creator'&&here);
  s.pad.material.color.set(s.done?0x7fd08f:here?0xffc94a:i===focus?0xd9ccff:open?0xffffff:0xc9c2d6);
  const c=here?'#f2553d':open?'#6c5ce0':'#9a90ae';if(s.c!==c){s.c=c;const p=s.num.position.clone();s.post.remove(s.num);s.num.material.map.dispose();s.num=badge(String(i+1),c);s.num.position.copy(p);s.num.scale.setScalar(1);s.post.add(s.num)}})}
setDone(opts.done,false);paintStations();
if(document.fonts)document.fonts.load('600 64px Fredoka','1').then(()=>{stations.forEach(s=>s.c=0);paintStations()}).catch(()=>{});
function toast(t,s,ms){const el=$('toast');if(!el)return;el.innerHTML=t+(s?`<small>${s}</small>`:'');el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),ms||2200)}
function confetti(){for(let i=0;i<120;i++){const m=new T.Mesh(new T.PlaneGeometry(.22,.14),new T.MeshBasicMaterial({color:[CORAL,BLUE,GOLD,GREEN,0xff7eb0][i%5],side:T.DoubleSide}));m.position.set(0,H+1.6,0);m.userData.v=V((Math.random()-.5)*7,5+Math.random()*7,(Math.random()-.5)*7);scene.add(m);conf.push(m)}}

/* ---------- avatar creator ---------- */
const ROWS=[['חבר לדרך','buddy','t'],['גוון עור','skin','c'],['פנים','face','t'],['תסרוקת','hair','t'],['צבע שיער','hairColor','c'],['כובע','hat','t'],['צבע','hatColor','c'],['חולצה','shirt','c'],['הדפס','print','t'],['מכנסיים','pants','c'],['נעליים','shoes','c'],['תרמיל','pack','c'],['משקפיים','glasses','t'],['אביזר','extra','t']];
function renderCreator(){
  $('rows').innerHTML=ROWS.filter(([,k])=>!(k==='hatColor'&&['בלי','כתר'].includes(AV_OPTS.hat[AV.hat]))&&!(k==='hairColor'&&AV_OPTS.hair[AV.hair]==='בלי')).map(([lab,k,type])=>
    `<div class="opt"><div class="l">${lab}</div><div class="sw">${AV_OPTS[k].map((v,i)=>type==='c'
      ?`<button class="c ${AV[k]===i?'on':''}" data-k="${k}" data-i="${i}" style="background:${v}" aria-label="${lab} ${i+1}"></button>`
      :`<button class="t ${AV[k]===i?'on':''}" data-k="${k}" data-i="${i}">${v}</button>`).join('')}</div></div>`).join('')}
$('rows').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;AV[b.dataset.k]=+b.dataset.i;buildHiker();renderCreator()});
function go(v){view=v;resetOrbit();paintStations();if(opts.onView&&v!=='creator')opts.onView(v)}
function openCreator(){if(walking)return;document.body.classList.add('creating');focus=null;go('creator');renderCreator();$('creator').classList.add('on')}
function closeCreator(){const first=!hasAvatar;hasAvatar=true;$('creator').classList.remove('on');document.body.classList.remove('creating');focus=null;go('follow');
  if(opts.onAvatar)opts.onAvatar({...AV});if(first)setTimeout(()=>toast('יוצאים לדרך!','בהצלחה במסע'),900);setTimeout(runQueued,1900)}
$('bStart').onclick=closeCreator;
$('bDice').onclick=()=>{for(const k in AV_OPTS){const n=AV_OPTS[k].length;AV[k]=(k==='glasses'||k==='extra')&&Math.random()<.5?0:Math.floor(Math.random()*n)}buildHiker();renderCreator()};

/* ---------- moving between stations ---------- */
function setView(v){focus=null;go(v)}
function lookAt(i){if(view==='creator')return;focus=i;go('station')}
function runQueued(){if(queueWalk!=null&&!walking&&view!=='creator'){const q=queueWalk;queueWalk=null;walkTo(q)}}
function walkTo(to){to=clamp(to,0,N);if(to<=cur){cur=to;f=stF(cur);paintStations();return}
  if(view==='creator'){queueWalk=to;return}if(view!=='follow'){focus=null;go('follow')}
  walking={a:f,b:stF(to),target:to,t0:performance.now()+1300,d:calm?600:3200+(to-cur)*1500}}

/* ---------- drag to orbit, wheel or pinch to zoom, tap a station ---------- */
let yaw=0,pitch=0,zoom=1;function resetOrbit(){yaw=pitch=0;zoom=1}
const pt=new Map();let pin=0,z0=1,down=null;
cv.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);down=pt.size===1?[e.clientX,e.clientY,performance.now()]:null;if(pt.size===2){const[a,b]=[...pt.values()];pin=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=zoom}});
cv.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===2){const[a,b]=[...pt.values()];zoom=clamp(z0*pin/Math.max(10,Math.hypot(a[0]-b[0],a[1]-b[1])),.5,1.8);return}yaw-=(e.clientX-o[0])*.007;pitch=clamp(pitch+(e.clientY-o[1])*.005,-.5,.9)});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>pt.delete(e.pointerId));
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(e.deltaY*.001),.5,1.8)},{passive:false});
const ray=new T.Raycaster();
cv.addEventListener('pointerup',e=>{const d=down;down=null;if(!d||view==='creator'||view==='intro'||Math.hypot(e.clientX-d[0],e.clientY-d[1])>8||performance.now()-d[2]>600)return;
  const r=cv.getBoundingClientRect(),m=new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(m,camera);
  const hit=ray.intersectObjects([land,chest,...stations.flatMap(s=>[s.g,s.scene])],true)[0];let best=-1;
  if(hit&&hit.object!==land)for(let o=hit.object;o;o=o.parent){if(o===chest)best=N;else if(o.userData.st!=null)best=o.userData.st}
  if(best<0){let bd=36;stations.forEach((s,i)=>{const p=s.g.position.clone().add(V(0,.9,0));if(s.F.out.dot(camera.position.clone().sub(p))<0)return;p.project(camera);const q=Math.hypot((p.x-m.x)*r.width/2,(p.y-m.y)*r.height/2);if(p.z<1&&q<bd){bd=q;best=i}})}
  if(best>=0&&opts.onStation)opts.onStation(best)});

/* ---------- where the camera wants to be ---------- */
/* per scene: height to look at, camera height above it, extra distance */
const CAM=[[1.7,2.6,0],[2.1,1.4,0],[1.1,6.6,0],[1,4.2,0],[1.2,5.2,0],[1.7,3,.2],[2,2.4,0],[1.6,4.2,.3],[1.5,4.4,0],[2.3,2.4,.6],[1.1,3.6,0],[1.8,3.6,.3],[1.6,2.8,0],[1.5,2.2,0]];
const wide=()=>innerWidth>=900;
function pose(t){const tall=camera.aspect<.8;let c,l;
  if(view==='overview'||view==='intro'){const a=frameAt(f).a+.35+(calm?0:t*.04),d=tall?92:66;l=V(0,9,0);c=V(Math.cos(a)*d,d*.5,Math.sin(a)*d)}
  else if(view==='creator'){const F=frameAt(f);l=hiker.position.clone().add(V(0,1.15,0));c=l.clone().addScaledVector(F.fwd,tall?5.6:4.9).addScaledVector(F.out,1.6);c.y+=.55}
  else{const i=view==='station'&&focus!=null?focus:cur,F=frameAt(view==='station'&&focus!=null?stF(focus):f);
    if(i>=N&&!walking){const a=frameAt(1).a+.5,d=tall?13:9.5;l=V(0,H+1.5,0);c=V(Math.cos(a)*d,H+5,Math.sin(a)*d)}
    else if(!walking){const s=stations[i],[ly,h,ex]=CAM[i],d=(tall?18.8:10.7)+ex*(tall?1.6:1);l=s.scene.position.clone().addScaledVector(s.out,1).addScaledVector(F.fwd,tall?-.95:-1.3);l.y+=ly;c=l.clone().addScaledVector(s.out,d).addScaledVector(F.fwd,-1.2);c.y+=h*(tall?1.4:1)}
    else{const k=tall?1.35:1;l=F.p.clone().addScaledVector(F.fwd,2);l.y+=1.5;c=F.p.clone().addScaledVector(F.out,7.6*k).addScaledVector(F.fwd,-6*k);c.y+=4.6*k}}
  const s=new T.Spherical().setFromVector3(c.sub(l));s.theta+=yaw;s.phi=clamp(s.phi-pitch,.15,1.62);s.radius*=zoom;c=V().setFromSpherical(s).add(l);
  /* the avatar must never be hidden behind the cliff while it is being designed */
  if(view==='creator')for(let k=0;k<8&&height(c.x,c.z)>c.y-.4;k++)c.lerp(l,.12);else c.y=Math.max(c.y,height(c.x,c.z)+1.1);
  return{c,l}}
let ox=0,oy=0,cardH=220,sized=0;
function resize(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<.8?52:44;camera.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

/* ---------- loop ---------- */
const cp=V(),cl=V();let last=0,slow=0,frames=0,sa=null,moveK=0;
function draw(now){const t=now/1000,dt=Math.min(.2,t-last||.016);
  /* weaker devices: first lower the resolution, then drop the shadows */
  if(!window.KEEP_QUALITY&&++frames>40){slow=mix(slow,dt,.05);if(slow>.042&&frames>120){frames=0;slow=0;const r=renderer.getPixelRatio();if(r>1){renderer.setPixelRatio(Math.max(1,r*.7));resize()}else if(sun.castShadow)sun.castShadow=false}}
  let mv=0;
  if(walking&&now>walking.t0-1100&&!walking.raised){walking.raised=1;stations.forEach((s,i)=>{if(s.done&&i<walking.target&&!s.up)s.raise=now+Math.max(0,i-cur)*350})}
  if(walking&&now>walking.t0){const k=clamp((now-walking.t0)/walking.d);f=mix(walking.a,walking.b,k<.5?2*k*k:1-2*(1-k)*(1-k));mv=k<1?1:0;
    if(k>=1){cur=walking.target;walking=null;paintStations();if(opts.onArrive)opts.onArrive(cur);if(cur>=N){toast('הגעת לפסגה!','מצאת את האוצר',3500);confetti()}}}
  moveK=mix(moveK,mv,1-Math.exp(-dt*8));
  const F=frameAt(f),q=t*9.5,sw=Math.sin(q)*.75*moveK;hiker.position.copy(F.p);hiker.position.y+=bridgeLift(f)+(stations.some(s=>Math.abs(s.f-f)<.0045)?.13:0);
  hiker.rotation.y=Math.atan2(F.fwd.x,F.fwd.z)+(1-moveK)*(view==='creator'?.3:.8);
  rig.l.rotation.x=sw;rig.r.rotation.x=-sw;rig.al.rotation.x=rig.al.userData.still?0:-sw*.8+Math.sin(t*1.7)*.04;rig.ar.rotation.x=sw*.5-.2;rig.b.position.y=Math.abs(Math.cos(q))*.09*moveK+Math.sin(t*2.2)*.012;rig.b.rotation.z=Math.sin(q)*.035*moveK;rig.b.rotation.x=.07*moveK;rig.h.rotation.set(Math.sin(t*.9)*.04,Math.sin(t*.6)*.16*(1-moveK),Math.sin(t*1.3)*.03);
  if(rig.pet)rig.pet.step(t,moveK);if(rig.cloth)wave(rig.cloth,t*1.3,.6);
  const near=focus!=null?focus:cur,all=view==='overview'||view==='intro';
  stations.forEach(s=>{if(all||Math.abs(s.i-near)<2)s.tick.forEach(k=>k(calm?1.2:t));
    if(s.raise&&now>=s.raise){if(!s.up){s.up=.01;paintStations()}const k=clamp((now-s.raise)/600);s.up=Math.max(.01,1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2));if(k>=1){s.raise=0;s.up=1}}
    if(s.flag.visible){s.flag.scale.y=s.up;if(all||Math.abs(s.i-near)<3)wave(s.cloth,t+s.i,1)}});wave(bigFlag,t,.8);
  wtex.offset.y=-t*.55;spray.forEach(m=>m.scale.setScalar(.75+.4*Math.sin(t*4+m.userData.k)));waves.position.y=Math.sin(t*.9)*.04;waves.position.x=Math.sin(t*.25)*1.2;
  clouds.forEach(c=>{const u=c.userData,a=u.a+t*u.v;c.position.set(Math.cos(a)*u.r,u.y,Math.sin(a)*u.r);c.rotation.y=-a+Math.PI/2;/* keep clouds out of the line of sight */const k=sst(.45,.9,Math.abs(angD(a,Math.atan2(cp.z,cp.x))));c.visible=k>.02;c.scale.setScalar(Math.max(.01,k)*(u.r<72?.8:1.5))});
  {const a=F.a+2.55+t*.006;balloon.position.set(Math.cos(a)*58,27+Math.sin(t*.4)*1.2,Math.sin(a)*58);const b=.9+t*.012;boat.position.set(Math.cos(b)*66,-.45+Math.sin(t*1.4)*.12,Math.sin(b)*66);boat.rotation.set(Math.sin(t)*.05,-b-Math.PI/2,Math.sin(t*1.2)*.05)}
  birds.forEach(b=>{const k=b.userData.k,a=t*.09+k*.07,r=30+k%3*2;b.position.set(Math.cos(a)*r,29+k*.45+Math.sin(t+k),Math.sin(a)*r);b.rotation.y=-a;b.children.forEach((w,i)=>w.rotation.z=(i?1:-1)*Math.sin(t*7+k)*.5)});
  conf=conf.filter(m=>{m.position.addScaledVector(m.userData.v,dt);m.userData.v.y-=8*dt;m.rotation.x+=.15;m.rotation.y+=.1;if(m.position.y<H-14){scene.remove(m);return false}return true});
  const P=pose(t),e=calm?1:1-Math.exp(-dt*2.6);if(!last){cp.copy(P.c);cl.copy(P.l)}last=t;
  /* go around the mountain, not through it */
  {const a0=Math.atan2(cp.z,cp.x),da=angD(Math.atan2(P.c.z,P.c.x),a0),a=a0+da*e,r=mix(Math.hypot(cp.x,cp.z),Math.hypot(P.c.x,P.c.z),e)+Math.abs(da)*e*4,x=Math.cos(a)*r,z=Math.sin(a)*r;cp.set(x,Math.max(mix(cp.y,P.c.y,e),height(x,z)+.5),z)}
  cl.lerp(P.l,e);
  /* keep the subject clear of the card or of the avatar panel */
  if(!sized||now-sized>400){sized=now||1;const c=$('card');cardH=c&&c.offsetHeight||cardH}
  const wx=view==='creator'?(wide()?205:0):wide()?innerWidth*.13:0,wy=view==='creator'?(wide()?0:innerHeight*.27):wide()?0:cardH*.42,e2=last&&ox+oy?e:1;ox=mix(ox,wx,e2);oy=mix(oy,wy,e2);camera.setViewOffset(innerWidth,innerHeight,Math.round(ox),Math.round(oy),innerWidth,innerHeight);
  camera.position.copy(cp);camera.lookAt(cl);
  /* the morning sun travels with the climber, so every station is well lit */
  const want=view==='creator'?Math.atan2(cp.z-hiker.position.z,cp.x-hiker.position.x)-.5:(all?Math.atan2(cp.z,cp.x):frameAt(focus!=null?stF(focus):f).a)-.85;sa=sa===null?want:sa+angD(want,sa)*e*.6;const sd=V(Math.cos(sa),.78,Math.sin(sa)).normalize();sun.position.copy(sd).multiplyScalar(85).add(V(0,8,0));sun.target.position.set(0,8,0);sky.material.uniforms.sd.value.set(Math.cos(sa),.42,Math.sin(sa));sky.position.copy(cp);
  renderer.render(scene,camera)}
const loop=now=>{requestAnimationFrame(loop);draw(now)};if(!window.STOP)requestAnimationFrame(loop);
setTimeout(()=>{if(hasAvatar||opts.noCreator){go('follow');setTimeout(runQueued,2700)}else openCreator()},1400);
if(cur>=N)setTimeout(confetti,3000);
return {walkTo,queue(to){queueWalk=to;if(!walking&&(view==='follow'||view==='station'||view==='overview'))runQueued()},openCreator,setView,lookAt,toast,draw,info:renderer.info,
  setDone(arr){setDone(arr,true);paintStations()},
  setOpen(arr){opts.open=arr;paintStations()},
  setAvatar(av){applyAvatar(av);hasAvatar=true;buildHiker()},
  get view(){return view},get cur(){return cur},get walking(){return !!walking||queueWalk!=null},get hasAvatar(){return hasAvatar}};
}};
