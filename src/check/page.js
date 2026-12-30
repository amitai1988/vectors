/* ================= the self-check page ================= */
const META=CHECK_META,NQ=QS.length,app=document.getElementById('app'),$=(s,r=document)=>r.querySelector(s);
if(META.qs.length!==NQ)throw new Error('check-meta.js and questions.js do not match');
let KEY='',ST0=null,OPEN=false,poll=0;
const blank=()=>({ans:Array(NQ).fill(null),mix:QS.map(q=>{const a=q.o.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}),cur:0,max:0,started:false,done:false,acked:false,t:0});
const save=()=>{ST0.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(ST0))}catch(e){}};
const real=()=>CourseAPI.live;                       // the class version, with codes
const okQ=i=>ST0.ans[i]===0;
const topicOf=k=>META.qs.map((q,i)=>i).filter(i=>META.qs[i][0]===k);
const fmtTitle=(h,s)=>`<h2>${h}</h2>${s?`<p>${s}</p>`:''}`;
function screen(html){app.innerHTML=`<div class="screen on">${html}</div>`;window.scrollTo(0,0);return $('.screen')}
const bar=t=>{$('#where').textContent=t};

/* ---------- opening ---------- */
const RULES=`<ul class="rules">
  <li><b>זה לא ציון.</b> המטרה היא לדעת מה אתם כבר יודעים, ומה כדאי לחזק לפני שממשיכים לשיעור 9.</li>
  <li><b>${NQ} שאלות,</b> שתיים מכל נושא. כדאי להכין דף ועט.</li>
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
const circles=()=>`<div class="pgr" aria-label="השאלות">${QS.map((_,i)=>`<button data-q="${i}" class="${ST0.ans[i]!=null?'ans':''} ${i===ST0.cur?'on':''}" aria-label="שאלה ${i+1}${ST0.ans[i]!=null?', נענתה':''}">${i+1}</button>`).join('')}</div>`;
const bindCircles=s=>s.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>question(+b.dataset.q));
function question(i){
  ST0.cur=i;ST0.max=Math.max(ST0.max,i);save();const q=QS[i];bar(`שאלה ${i+1} מתוך ${NQ}`);
  const s=screen(`${circles()}<div class="cq${q.fig?' wf':''}"><div class="qn">שאלה ${i+1}</div>${q.fig?'<figure></figure>':''}<div class="body">${q.given?`<div class="given">${q.given}</div>`:''}<div class="ask">${q.ask}</div>
    <div class="opts${q.o.some(x=>/[א-ת]/.test(x)&&x.length>16)?' col':''}">${ST0.mix[i].map(k=>`<button data-k="${k}" aria-pressed="false">${q.o[k]}</button>`).join('')}</div><button class="idk" data-k="-1" aria-pressed="false">עוד לא יודע/ת</button></div></div>
    <div class="navbtns"><button class="b" id="pv" ${i?'':'disabled'}>→ הקודמת</button><button class="b pri" id="nx">${i<NQ-1?'הבאה ←':'לסיום ←'}</button></div>`);
  if(q.fig)$('figure',s).append(q.fig());
  const mark=()=>s.querySelectorAll('[data-k]').forEach(b=>{const on=ST0.ans[i]===+b.dataset.k;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});
  s.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{ST0.ans[i]=+b.dataset.k;save();mark();$(`[data-q="${i}"]`,s).classList.add('ans')});mark();bindCircles(s);
  $('#pv',s).onclick=()=>i&&question(i-1);$('#nx',s).onclick=()=>i<NQ-1?question(i+1):review();
}

/* ---------- before handing in ---------- */
function review(){
  bar('לפני ההגשה');const miss=QS.map((_,i)=>i).filter(i=>ST0.ans[i]==null);
  const s=screen(`${fmtTitle('סיימתם? בואו נגיש')}${circles()}
    ${miss.length?`<div class="note">עוד לא עניתם על ${miss.length===1?`שאלה ${miss[0]+1}`:`${miss.length} שאלות: ${miss.map(i=>i+1).join(', ')}`}. אפשר לחזור ולענות, או להגיש כך.</div>`:'<div class="note">עניתם על כל השאלות.</div>'}
    <p>אחרי ההגשה אי אפשר לשנות תשובות. מיד אחריה תקבלו את המשוב.</p>
    <div class="navbtns"><button class="b" id="pv">→ חזרה לשאלות</button><button class="b pri" id="send">מגישים</button></div>`);
  bindCircles(s);$('#pv',s).onclick=()=>question(ST0.cur);
  $('#send',s).onclick=e=>{const b=e.currentTarget;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='בטוחים? לחצו שוב להגשה';return}
    ST0.done=true;ST0.max=NQ-1;save();deliver();feedback(true)};
}

/* ---------- handing in: kept on the device, and sent until the server confirms ---------- */
async function deliver(){
  if(!real()||ST0.acked)return;
  const topics=META.topics.map((t,k)=>topicOf(k).filter(okQ).length);
  const j=await CourseAPI.sendCheck({ans:ST0.ans,topics,summary:META.topics.map((t,k)=>`${t.t}: ${topics[k]} מתוך ${topicOf(k).length}`).join(' · ')});
  if(j&&j.ok){ST0.acked=true;if(j.data&&j.already)ST0.ans=j.data.ans;save();const w=$('#pend');if(w)w.remove()}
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
    ${t.lv<2?t.qs.filter(i=>!okQ(i)).map(i=>`<div class="tw"><button class="ql" data-j="${i}">שאלה ${i+1}</button><div>${ST0.ans[i]>0?QS[i].w[ST0.ans[i]]:ST0.ans[i]===-1?'סימנתם שאתם עוד לא יודעים. טוב לדעת את זה!':'לא עניתם על השאלה.'}</div></div>`).join('')+`<div class="gos"><span>לחזור אל</span>${t.go.map(link).join('')}</div>`:''}</div>`;
  const s=screen(`${fmtTitle('המשוב שלכם')}
    ${real()&&!ST0.acked?'<div class="waitbox" id="pend">התשובות נשמרו במכשיר, ונשלחות עכשיו. השאירו את הדף פתוח עוד רגע.</div>':''}
    <div class="def"><span class="t">בקצרה</span>${lead}</div>
    ${[0,1,2].map(l=>{const L=T.filter(t=>t.lv===l);return L.length?`<h3>${LV[l][2]} ${LV[l][1]}</h3>${L.map(row).join('')}`:''}).join('')}
    <h3>כל השאלות, עם הסבר</h3><div class="all">${QS.map((q,i)=>`<details class="enrich" id="r${i}"><summary>שאלה ${i+1} · ${okQ(i)?'✅ נכון':ST0.ans[i]>0?'✘ לא נכון':'🤔 עוד לא'}</summary></details>`).join('')}</div>
    <div class="navbtns"><a class="b" href="index.html">להר שלי</a><a class="b pri" href="lesson-${META.after+1}.html">לשיעור ${META.after+1} ←</a></div>`);
  s.querySelectorAll('.all details').forEach((d,i)=>d.addEventListener('toggle',()=>{if(!d.open||d.dataset.on)return;d.dataset.on=1;const q=QS[i],a=ST0.ans[i],x=document.createElement('div');
    x.innerHTML=`${q.fig?'<figure></figure>':''}${q.given?`<div class="given">${q.given}</div>`:''}<div class="ask">${q.ask}</div>
      ${a>0?`<div class="your no"><b>בחרתם</b><div>${q.o[a]}</div><div class="wy">${q.w[a]}</div></div>`:''}<div class="your ok"><b>התשובה הנכונה</b><div>${q.o[0]}</div><div class="wy">${q.exp}</div></div>`;
    if(q.fig)$('figure',x).append(q.fig());d.append(x)}));
  s.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const d=$('#r'+b.dataset.j);d.open=true;setTimeout(()=>d.scrollIntoView({behavior:'smooth',block:'start'}),60)});
  if(first&&good>=T.length/2)confetti($('.def',s));
}

/* ---------- start ---------- */
CourseAPI.start(META.id,async()=>{
  KEY='vec-l'+META.id+'-progress-'+(CourseAPI.preview?'preview':((CourseAPI.student&&CourseAPI.student.code)||'guest'));
  try{ST0=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  if(!ST0||!Array.isArray(ST0.ans)||ST0.ans.length!==NQ||!ST0.mix)ST0=blank();
  const look=async()=>{const j=await CourseAPI.checkState();if(!j||!j.ok)return null;OPEN=!!j.open;return j};
  if(real()){
    const j=await look();
    if(j&&j.sent&&j.data&&Array.isArray(j.data.ans)&&j.data.ans.length===NQ){ST0.ans=j.data.ans;ST0.done=ST0.acked=true;save()}   // handed in, maybe on another device
    else if(j&&!j.sent&&ST0.acked)ST0=blank();                                                                                   // the teacher deleted the row: a new attempt
  }
  if(ST0.done){feedback();deliver();return}
  if(ST0.started){question(ST0.cur);return}
  intro();
  if(real())poll=setInterval(async()=>{if(document.hidden||ST0.started)return;const was=OPEN;await look();if(was!==OPEN&&!ST0.started)intro()},8000);
});
