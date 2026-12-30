/* ================= the self-check page ================= */
const META=CHECK_META,NQ=QS.length,app=document.getElementById('app'),$=(s,r=document)=>r.querySelector(s);
if(META.qs.length!==NQ)throw new Error('check-meta.js and questions.js do not match');
let KEY='',ST0=null,OPEN=false,poll=0;
const VER=2;                                         // a change in the questions: raise it, and answers that were not handed in start over
const blank=()=>({ver:VER,tm:Array(NQ).fill(0),ans:Array(NQ).fill(null),mix:QS.map(q=>{const a=(q.o||[]).map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}),cur:0,max:0,started:false,done:false,acked:false,t:0});
const save=()=>{ST0.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(ST0))}catch(e){}};
const real=()=>CourseAPI.live;                       // the class version, with codes
/* ---------- typed values: '−2/5', '√37', '1.5' ---------- */
const val1=s=>{const m=String(s).match(/^(\d*\.?\d*)(?:√(\d+\.?\d*))?$/);if(!m||(!m[1]&&!m[2])||m[1]==='.')return NaN;return (m[1]===''?1:+m[1])*(m[2]?Math.sqrt(+m[2]):1)};
const valOf=s=>{if(typeof s!=='string'||!s)return NaN;const neg=s[0]==='−',p=s.replace('−','').split('/'),v=val1(p[0])/(p.length>1?val1(p[1]):1);return neg?-v:v};
const sameVal=(a,b)=>Math.abs(valOf(a)-valOf(b))<.005;
const showVal=s=>{const neg=s[0]==='−',p=s.replace('−','').split('/');return `<span class="m">${neg?'−':''}${p.length>1?`<span class="fr"><span>${p[0]}</span><span>${p[1]}</span></span>`:p[0]}</span>`};
const isAns=i=>ST0.ans[i]===-1||(QS[i].num?Number.isFinite(valOf(ST0.ans[i])):ST0.ans[i]!=null);
const okQ=i=>QS[i].num?ST0.ans[i]!==-1&&sameVal(ST0.ans[i],QS[i].num):ST0.ans[i]===0;
const wrongQ=i=>isAns(i)&&ST0.ans[i]!==-1&&!okQ(i);
const whyQ=i=>{const q=QS[i],a=ST0.ans[i];if(!q.num)return q.w[a];const n=(q.near||[]).find(([v])=>sameVal(v,a));return n?n[1]:'פתחו את השאלה, והשוו את הדרך שלכם להסבר.'};

/* ---------- time: only while the question is on the screen ---------- */
let tq=-1,t0=0;
const lap=()=>{if(tq>=0&&t0){ST0.tm[tq]+=(performance.now()-t0)/1000;t0=document.hidden?0:performance.now()}};
const timeOn=i=>{lap();tq=i;t0=i>=0&&!document.hidden?performance.now():0};
document.addEventListener('visibilitychange',()=>{if(tq<0||!ST0)return;if(document.hidden){lap();t0=0;save()}else t0=performance.now()});
setInterval(()=>{if(tq>=0&&t0){lap();save()}},5000);
const mins=s=>s<60?'פחות מדקה':Math.round(s/60)===1?'דקה אחת':`${Math.round(s/60)} דקות`;
const topicOf=k=>META.qs.map((q,i)=>i).filter(i=>META.qs[i][0]===k);
const fmtTitle=(h,s)=>`<h2>${h}</h2>${s?`<p>${s}</p>`:''}`;
function screen(html){app.innerHTML=`<div class="screen on">${html}</div>`;window.scrollTo(0,0);return $('.screen')}
const bar=t=>{$('#where').textContent=t};

/* ---------- opening ---------- */
const RULES=`<ul class="rules">
  <li><b>זה לא ציון.</b> המטרה היא לדעת מה אתם כבר יודעים, ומה כדאי לחזק לפני שממשיכים לשיעור 9.</li>
  <li><b>${NQ} שאלות,</b> שתיים מכל נושא. כדאי להכין דף ועט.</li>
  <li><b>אין הגבלת זמן.</b> הזמן בכל שאלה נרשם, כדי שהמורה יידע איפה הייתם צריכים יותר זמן.</li>
  <li><b>ניסיון אחד, בלי רמזים.</b> עד ההגשה אפשר לחזור לכל שאלה ולשנות.</li>
  <li><b>לא יודעים? לא לנחש.</b> בחרו "עוד לא יודע/ת". כך המשוב יהיה מדויק.</li></ul>`;
function intro(){
  bar('לפני שמתחילים');
  const can=!real()||OPEN;
  const s=screen(`${fmtTitle('מה כבר יושב טוב, ומה כדאי לחזק?')}${RULES}
    <div class="start">${can?`<button class="b pri" id="go">מתחילים</button>`:'<div class="waitbox"><b>המבדק עוד לא פתוח</b><br>עושים אותו בכיתה. כשהמורה יפתח לכם, הכפתור יופיע כאן לבד.</div>'}</div>`);
  const g=$('#go',s);if(g)g.onclick=()=>{ST0.started=true;save();clearInterval(poll);question(ST0.cur)};
}

/* ---------- a question ---------- */
const circles=()=>`<div class="pgr" aria-label="השאלות">${QS.map((_,i)=>`<button data-q="${i}" class="${isAns(i)?'ans':''} ${i===ST0.cur?'on':''}" aria-label="שאלה ${i+1}${isAns(i)?', נענתה':''}">${i+1}</button>`).join('')}</div>`;
const bindCircles=s=>s.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>question(+b.dataset.q));
function question(i){
  timeOn(i);ST0.cur=i;ST0.max=Math.max(ST0.max,i);save();const q=QS[i];bar(`שאלה ${i+1} מתוך ${NQ}`);
  const s=screen(`${circles()}<div class="cq${q.fig?' wf':''}"><div class="qn">שאלה ${i+1}</div>${q.fig?'<figure></figure>':''}<div class="body">${q.given?`<div class="given">${q.given}</div>`:''}<div class="ask">${q.ask}</div>
    ${q.num?PAD:`<div class="opts">${ST0.mix[i].map(k=>`<button data-k="${k}" aria-pressed="false">${q.o[k]}</button>`).join('')}</div>`}<button class="idk" data-k="-1" aria-pressed="false">עוד לא יודע/ת</button></div></div>
    <div class="navbtns"><button class="b" id="pv" ${i?'':'disabled'}>→ הקודמת</button><button class="b pri" id="nx">${i<NQ-1?'הבאה ←':'לסיום ←'}</button></div>`);
  if(q.fig)$('figure',s).append(q.fig());
  const mark=()=>s.querySelectorAll('[data-k]').forEach(b=>{const on=ST0.ans[i]===+b.dataset.k;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});
  const ping=()=>{save();mark();$(`[data-q="${i}"]`,s).classList.toggle('ans',isAns(i))};
  if(q.num)pad(s,typeof ST0.ans[i]==='string'?ST0.ans[i]:'',v=>{ST0.ans[i]=v||null;ping()});
  s.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;ST0.ans[i]=k;if(q.num)s.padSet('');ping()});mark();bindCircles(s);
  $('#pv',s).onclick=()=>i&&question(i-1);$('#nx',s).onclick=()=>i<NQ-1?question(i+1):review();
}

/* ---------- the keypad: numerator, denominator, minus, root ---------- */
const PAD=`<div class="nb"><div class="disp" dir="ltr" tabindex="0" role="textbox" aria-label="התשובה שלכם"></div><div class="keys" dir="ltr">${[['7'],['8'],['9'],['del','⌫','מחיקה'],['4'],['5'],['6'],['neg','−','מינוס'],['1'],['2'],['3'],['frac','<span class="fic"><i></i><i></i></span>','שבר'],['0'],['.','.','נקודה עשרונית'],['√','√','שורש'],['clr','נקה','ניקוי']].map(([k,t,l])=>`<button data-p="${k}" class="${/^\d$/.test(k)?'':'op'}" aria-label="${l||k}">${t||k}</button>`).join('')}</div></div>`;
function pad(s,start,out){
  const D=$('.disp',s);let neg,n,d,at;
  const load=v=>{neg=v[0]==='−';const p=v.replace('−','').split('/');n=p[0];d=p.length>1?p[1]:null;at=d?'d':'n'};
  const str=()=>n===''&&d===null?(neg?'−':''):(neg?'−':'')+n+(d===null?'':'/'+d);
  const part=(t,k)=>{const [a,b]=t.split('√');return `<span class="sl ${at===k?'at':''}" data-at="${k}">${t===''?'<span class="hole"></span>':a+(b===undefined?'':`<span class="rad">√<span>${b||'&nbsp;'}</span></span>`)}</span>`};
  const draw=()=>{D.innerHTML=(neg?'<span class="mn">−</span>':'')+(d===null?part(n,'n'):`<span class="frc">${part(n,'n')}${part(d,'d')}</span>`);D.querySelectorAll('[data-at]').forEach(x=>x.onclick=()=>{at=x.dataset.at;draw()})};
  const key=k=>{let v=at==='n'?n:d;
    if(k==='neg')neg=!neg;else if(k==='clr'){neg=false;n='';d=null;at='n'}
    else if(k==='frac'){if(d===null){d='';at=n===''?'n':'d'}else at=at==='n'?'d':'n'}
    else if(k==='del'){if(v!=='')v=v.slice(0,-1);else if(at==='d'){d=null;at='n';v=n}else if(d!==null&&d===''){d=null}else if(d===null)neg=false;if(at==='n')n=v;else d=v}
    else{const last=v.split('√').pop();if(v.length<7&&!(k==='√'&&v.includes('√'))&&!(k==='.'&&last.includes('.'))){v+=k==='.'&&last===''?'0.':k;if(at==='n')n=v;else d=v}}
    draw();const x=str();out(Number.isFinite(valOf(x))?x:x?x:'')};
  s.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>key(b.dataset.p));
  s.padSet=v=>{load(v);draw()};s.padKey=key;s.padSet(start);
}
document.addEventListener('keydown',e=>{const s=$('.screen');if(!s||!s.padKey||e.ctrlKey||e.metaKey||e.altKey)return;const k=/^\d$/.test(e.key)?e.key:{'-':'neg','/':'frac','.':'.',',':'.',Backspace:'del',Delete:'clr'}[e.key];if(k){e.preventDefault();s.padKey(k)}});

/* ---------- before handing in ---------- */
function review(){
  timeOn(-1);bar('לפני ההגשה');const miss=QS.map((_,i)=>i).filter(i=>!isAns(i));
  const s=screen(`${fmtTitle('סיימתם? בואו נגיש')}${circles()}
    ${miss.length?`<div class="note">עוד לא עניתם על ${miss.length===1?`שאלה ${miss[0]+1}`:`${miss.length} שאלות: ${miss.map(i=>i+1).join(', ')}`}. אפשר לחזור ולענות, או להגיש כך.</div>`:'<div class="note">עניתם על כל השאלות.</div>'}
    <p>אחרי ההגשה אי אפשר לשנות תשובות. מיד אחריה תקבלו את המשוב.</p>
    <div class="navbtns"><button class="b" id="pv">→ חזרה לשאלות</button><button class="b pri" id="send">מגישים</button></div>`);
  bindCircles(s);$('#pv',s).onclick=()=>question(ST0.cur);
  $('#send',s).onclick=e=>{const b=e.currentTarget;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='בטוחים? לחצו שוב להגשה';return}
    ST0.done=true;ST0.max=NQ-1;save();deliver();feedback(true)};
}

/* ---------- handing in: kept on the device, and sent until the server confirms ---------- */
const take=d=>{ST0.ans=d.ans;if(Array.isArray(d.tm))ST0.tm=d.tm};
async function deliver(){
  if(!real()||ST0.acked)return;
  const topics=META.topics.map((t,k)=>topicOf(k).filter(okQ).length);
  const j=await CourseAPI.sendCheck({ver:VER,ans:ST0.ans,ok:QS.map((_,i)=>+okQ(i)),tm:ST0.tm.map(Math.round),topics,summary:`זמן: ${mins(ST0.tm.reduce((a,b)=>a+b,0))} · `+META.topics.map((t,k)=>`${t.t}: ${topics[k]} מתוך ${topicOf(k).length}`).join(' · ')});
  if(j&&j.ok){ST0.acked=true;if(j.data&&j.already)take(j.data);save();const w=$('#pend');if(w)w.remove()}
  else setTimeout(deliver,6000);
}

/* ---------- feedback ---------- */
const LV=[['weak','כדאי לחזור','🔁'],['mid','כמעט שם','🌤️'],['good','יושב טוב','✅']];
function feedback(first){
  bar('המשוב שלכם');clearInterval(poll);
  const T=META.topics.map((t,k)=>{const qs=topicOf(k),n=qs.filter(okQ).length;return {...t,k,qs,n,lv:n===qs.length?2:n?1:0}});
  const cnt=l=>T.filter(t=>t.lv===l).length,good=cnt(2),todo=T.filter(t=>t.lv<2);
  const lead=good===T.length?'כל הנושאים יושבים טוב. אפשר להמשיך בביטחון לשיעור 9.':good?`ב־${good} מתוך ${T.length} הנושאים אתם כבר בטוחים. ${todo.length===1?'נושא אחד כדאי':'את האחרים כדאי'} לחזק לפני שממשיכים.`:'עכשיו ברור מאיפה להתחיל. חזרו על הנושאים לפי הסדר, כי כל אחד עוזר לבא אחריו.';
  const link=([l,s,t])=>`<a class="back" href="lesson-${l}.html?s=${s}">שיעור ${l} · ${t}</a>`;
  const row=t=>`<div class="tp ${LV[t.lv][0]}"><div class="th"><b>${t.t}</b><span>${t.n} מתוך ${t.qs.length}</span></div>
    ${t.lv<2?t.qs.filter(i=>!okQ(i)).map(i=>`<div class="tw"><button class="ql" data-j="${i}">שאלה ${i+1}</button><div>${wrongQ(i)?whyQ(i):ST0.ans[i]===-1?'סימנתם שאתם עוד לא יודעים. טוב לדעת את זה!':'לא עניתם על השאלה.'}</div></div>`).join('')+`<div class="gos"><span>לחזור אל</span>${t.go.map(link).join('')}</div>`:''}</div>`;
  const s=screen(`${fmtTitle('המשוב שלכם')}
    ${real()&&!ST0.acked?'<div class="waitbox" id="pend">התשובות נשמרו במכשיר, ונשלחות עכשיו. השאירו את הדף פתוח עוד רגע.</div>':''}
    <div class="def"><span class="t">בקצרה</span>${lead}<div class="ex">זמן הפתרון שלכם: ${mins(ST0.tm.reduce((a,b)=>a+b,0))}.</div></div>
    ${[0,1,2].map(l=>{const L=T.filter(t=>t.lv===l);return L.length?`<h3>${LV[l][2]} ${LV[l][1]}</h3>${L.map(row).join('')}`:''}).join('')}
    <h3>כל השאלות, עם הסבר</h3><div class="all">${QS.map((q,i)=>`<details class="enrich" id="r${i}"><summary>שאלה ${i+1} · ${okQ(i)?'✅ נכון':wrongQ(i)?'✘ לא נכון':'🤔 עוד לא'}</summary></details>`).join('')}</div>
    <div class="navbtns"><a class="b" href="index.html">להר שלי</a><a class="b pri" href="lesson-${META.after+1}.html">לשיעור ${META.after+1} ←</a></div>`);
  s.querySelectorAll('.all details').forEach((d,i)=>d.addEventListener('toggle',()=>{if(!d.open||d.dataset.on)return;d.dataset.on=1;const q=QS[i],a=ST0.ans[i],sh=v=>q.num?showVal(v):q.o[v],x=document.createElement('div');
    x.innerHTML=`${q.fig?'<figure></figure>':''}${q.given?`<div class="given">${q.given}</div>`:''}<div class="ask">${q.ask}</div>
      ${wrongQ(i)?`<div class="your no"><b>${q.num?'כתבתם':'בחרתם'}</b><div>${sh(a)}</div><div class="wy">${whyQ(i)}</div></div>`:''}<div class="your ok"><b>התשובה הנכונה</b><div>${sh(q.num||0)}</div><div class="wy">${q.exp}</div></div>`;
    if(q.fig)$('figure',x).append(q.fig());d.append(x)}));
  s.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const d=$('#r'+b.dataset.j);d.open=true;setTimeout(()=>d.scrollIntoView({behavior:'smooth',block:'start'}),60)});
  if(first&&good>=T.length/2)confetti($('.def',s));
}

/* ---------- start ---------- */
CourseAPI.start(META.id,async()=>{
  KEY='vec-l'+META.id+'-progress-'+(CourseAPI.preview?'preview':((CourseAPI.student&&CourseAPI.student.code)||'guest'));
  try{ST0=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  if(!ST0||!Array.isArray(ST0.ans)||ST0.ans.length!==NQ||!ST0.mix||ST0.ver!==VER)ST0=blank();
  const look=async()=>{const j=await CourseAPI.checkState();if(!j||!j.ok)return null;OPEN=!!j.open;return j};
  if(real()){
    const j=await look();
    if(j&&j.sent&&j.data&&Array.isArray(j.data.ans)&&j.data.ans.length===NQ){take(j.data);ST0.done=ST0.acked=true;save()}   // handed in, maybe on another device
    else if(j&&!j.sent&&ST0.acked)ST0=blank();                                                                                   // the teacher deleted the row: a new attempt
  }
  if(ST0.done){feedback();deliver();return}
  if(ST0.started){question(ST0.cur);return}
  intro();
  if(real())poll=setInterval(async()=>{if(document.hidden||ST0.started)return;const was=OPEN;await look();if(was!==OPEN&&!ST0.started)intro()},8000);
});
