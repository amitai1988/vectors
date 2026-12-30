// Extract the text of lesson-N.html (all screens, checks, steppers, practice) as JSON blocks for make_docx.py.
// usage: node word/extract.js N > out.json   (needs playwright)
const {chromium}=require('playwright');
const path=require('path');
(async()=>{
const CK=process.argv[2]==='check',N=+process.argv[2];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:1000}});
p.on('pageerror',e=>console.error('page error:',e.message));
await p.addInitScript(()=>{window.PLAIN=true});   // the text without the LaTeX layer
await p.goto('file://'+path.resolve(__dirname,'..',CK?'check.html':`lesson-${N}.html`)+'?preview=1');await p.waitForTimeout(500);
const k=await p.evaluate(()=>document.querySelectorAll('.screen').length);
if(!CK)for(let i=0;i<k;i++){await p.evaluate(i=>{show(i);if(window.revealAll)revealAll(document.querySelectorAll('.screen')[i])},i);await p.waitForTimeout(150);
  // steppers: show all steps
  await p.evaluate(i=>{document.querySelectorAll('.screen')[i].querySelectorAll('.widget button').forEach(bt=>{if(bt.textContent.includes('כל השלבים'))bt.click()})},i);await p.waitForTimeout(80)}
const out=await p.evaluate(()=>{
  const HEB=/[֐-׿]/;
  const FR={'½':['1','2'],'⅓':['1','3'],'⅔':['2','3'],'¼':['1','4'],'¾':['3','4'],'⅕':['1','5']};
  const isMathEl=e=>e.matches('.m,.v,.ratio,.fr,.eqs');
  // math subtree -> items
  function mathItems(node,items=[]){
    if(node.nodeType===3){let t=node.textContent;let buf='';
      for(const ch of t){if(FR[ch]){if(buf)items.push({k:'t',t:buf});buf='';items.push({k:'f',num:[{k:'t',t:FR[ch][0]}],den:[{k:'t',t:FR[ch][1]}]})}else buf+=ch}
      if(buf)items.push({k:'t',t:buf});return items}
    if(node.nodeType!==1)return items;
    const e=node;if(e.matches('svg,button,input'))return items;
    if(e.matches('.v')){items.push({k:'v',t:e.textContent.trim()});return items}
    if(e.matches('.fr')){const [a,b]=e.children;items.push({k:'f',num:mathItems(a,[]),den:mathItems(b,[])});return items}
    e.childNodes.forEach(c=>mathItems(c,items));return items}
  // inline content -> segments [{s:'t',t,b}|{s:'m',items}]
  function inl(node,segs,bold){
    if(node.nodeType===3){const t=node.textContent.replace(/\s+/g,' ');if(t)segs.push({s:'t',t,b:bold});return}
    if(node.nodeType!==1)return;const e=node;
    if(e.matches('svg,button,input,figure,.slot,.ctl,.status'))return;
    if(isMathEl(e)&&!HEB.test(e.textContent)){segs.push({s:'m',items:mathItems(e,[])});return}
    const bb=bold||e.matches('b,strong');e.childNodes.forEach(c=>inl(c,segs,bb))}
  const blocks=[];
  const BOX={def:'💡',recall:'🔁',disc:'🤔',note:'📌',method:'🛠️'};
  function flow(el,ctx){ // ctx: {box, align}
    let cur=[];
    const flush=(kind='p',extra={})=>{let segs=cur.filter(s=>s.s==='m'||s.t);while(segs.length&&segs[0].s==='t'&&!segs[0].t.trim())segs.shift();while(segs.length&&segs[segs.length-1].s==='t'&&!segs[segs.length-1].t.trim())segs.pop();if(segs.length){segs[0].s==='t'&&(segs[0].t=segs[0].t.replace(/^\s+/,''));const l=segs[segs.length-1];l.s==='t'&&(l.t=l.t.replace(/\s+$/,''));blocks.push({kind,box:ctx.box||null,align:ctx.align||null,segs,...extra})}cur=[]};
    el.childNodes.forEach(n=>{
      if(n.nodeType===3){inl(n,cur,false);return}
      if(n.nodeType!==1)return;const e=n;
      if(e.matches('svg,figure,button,input,.slot,.ctl,.status,.badge,.scorebar,.navbtns,.stepmore,.legend,.plan,#basicQ,#advQ,.check,script,style'))return;
      if(e.matches('br')){flush();return}
      if(e.matches('.eqs')){flush();[...e.children].forEach(l=>{cur=[];inl(l,cur,false);if(cur.length){cur=[{s:'m',items:mathItems(l,[])}];flush('p',{alignC:true})}});return}
      if(e.matches('.t')&&e.parentElement.matches('.def,.recall,.disc,.note,.method')){flush();blocks.push({kind:'label',box:ctx.box,segs:[{s:'t',t:(BOX[ctx.box]||'')+' '+e.textContent.trim(),b:true}]});return}
      const d=getComputedStyle(e).display;
      const block=!/^inline/.test(d)||e.matches('.mline,div,p,li,ul,h2,h3,h4,details,summary');
      if(!block){inl(e,cur,false);return}
      flush();
      if(e.matches('h2'))return blocks.push({kind:'h2',segs:[]}),inl(e,blocks[blocks.length-1].segs,false);
      if(e.matches('h3,h4,summary')){const bl={kind:'h3',segs:[]};inl(e,bl.segs,false);blocks.push(bl);return}
      if(e.matches('.def,.recall,.disc,.note,.method')){const bx=[...e.classList].find(c=>BOX[c]);
        if(!e.querySelector(':scope>.t'))blocks.push({kind:'label',box:bx,segs:[{s:'t',t:BOX[bx],b:true}]});flow(e,{...ctx,box:bx});return}
      if(e.matches('.say'))return flow(e,{...ctx,box:'say'});
      if(e.matches('.more')){blocks.push({kind:'label',box:'more',segs:[{s:'t',t:'עוד הסבר (נפתח בלחיצה)',b:true}]});flow(e,{...ctx,box:'more'});return}
      if(e.matches('.widget')){const wt=e.querySelector('.wt');blocks.push({kind:'label',box:'widget',segs:[{s:'t',t:'🖐 יישומון',b:true}]});
        if(wt){const bl={kind:'p',box:'widget',segs:[]};inl(wt,bl.segs,false);blocks.push(bl)}
        e.querySelectorAll('.steplist .stp').forEach(st=>{const n=st.querySelector('b').textContent;const body=st.querySelector('div');blocks.push({kind:'label',box:'widget',segs:[{s:'t',t:'שלב '+n,b:true}]});flow(body,{...ctx,box:'widget'})});return}
      if(e.matches('.mline'))return flow(e,{...ctx,align:'center'});
      if(e.matches('ul.sumcards')){[...e.children].forEach(li=>{blocks.push({kind:'label',box:'sum',segs:[{s:'t',t:'▪',b:true}]});flow(li,{...ctx,box:'sum'})});return}
      flow(e,ctx);
    });
    flush();
  }
  const html=h=>{const d=document.createElement('div');d.innerHTML=h;document.body.appendChild(d);return d};
  const LET='אבגדהוזחטי';
  function question(q,i,sec){
    const tag=q.parts?'שאלה בסעיפים':{mc:'בחירה',tf:'נכון / לא נכון',num:'תשובה פתוחה',match:'התאמה',proof:'הוכחה'}[q.t];
    blocks.push({kind:'h3',segs:[{s:'t',t:`שאלה ${i+1} (${tag})`}]});
    if(q.fig)blocks.push({kind:'p',segs:[{s:'t',t:'[שרטוט]'}],note:true});
    if(q.given){const d=html(q.given);flow(d,{});d.remove()}
    if(q.parts)q.parts.forEach((p,j)=>{if(p.pre){const g=html(p.pre);flow(g,{});g.remove()}blocks.push({kind:'p',segs:[{s:'t',t:`סעיף ${LET[j]}`,b:true}]});body(p)});
    else body(q);
  }
  function body(q){
    if(q.ask||q.t==='tf'){const d=html((q.t==='tf'?'האם הטענה נכונה? ':'')+(q.ask||''));flow(d,{});d.remove()}
    if(q.t==='mc'){q.opts.forEach((o,j)=>{const d=html(o);const bl={kind:'p',box:'opt',segs:[{s:'t',t:LET[j]+'. ',b:true}]};inl(d,bl.segs,false);if(j===q.a)bl.segs.push({s:'t',t:'  ✓ (נכונה)',b:true});blocks.push(bl);d.remove()})}
    if(q.t==='tf')blocks.push({kind:'p',box:'opt',segs:[{s:'t',t:'תשובה: '+(q.a?'נכון':'לא נכון'),b:true}]});
    if(q.t==='match')q.rows.forEach((r,j)=>{const d=html(r[0]);const bl={kind:'p',box:'opt',segs:[{s:'t',t:LET[j]+'. ',b:true}]};inl(d,bl.segs,false);bl.segs.push({s:'t',t:'   ← '+q.labels[r[1]],b:true});blocks.push(bl);d.remove()});
    if(q.t==='num')blocks.push({kind:'p',box:'opt',segs:[{s:'t',t:'תשובה: ',b:true},{s:'m',items:[{k:'t',t:(q.aTxt||String(q.a)).replace('-','−')}]}]});
    const part=(lab,h,box)=>{if(!h)return;blocks.push({kind:'label',box,segs:[{s:'t',t:lab,b:true}]});const d=html(h);flow(d,{box});d.remove()};
    part('רמז','string'===typeof q.hint?q.hint:'', 'hint');
    if(q.exp)part('הסבר אחרי תשובה',q.exp,'exp');
    if(q.sol){blocks.push({kind:'label',box:'exp',segs:[{s:'t',t:'פתרון מלא',b:true}]});q.sol.forEach(s=>{const d=html(s);flow(d,{box:'exp'});d.remove()})}
    if(q.key)part('לזכור',q.key,'exp');
  }
  if(typeof QS!=='undefined'){   // the self-check
    const add=(h,box,lead)=>{const d=html(h);if(lead)blocks.push({kind:'label',box,segs:[{s:'t',t:lead,b:true}]});flow(d,{box});d.remove()};
    blocks.push({kind:'h1',segs:[{s:'t',t:'מסך הפתיחה'}]});flow(document.querySelector('.screen'),{});
    QS.forEach((q,i)=>{const [t,nm]=CHECK_META.qs[i];
      if(!i||CHECK_META.qs[i-1][0]!==t)blocks.push({kind:'h1',segs:[{s:'t',t:`נושא ${t+1}: ${CHECK_META.topics[t].t}`}]});
      blocks.push({kind:'h3',segs:[{s:'t',t:`שאלה ${i+1} (${nm})`}]});if(q.fig)blocks.push({kind:'p',segs:[{s:'t',t:'[שרטוט]'}],note:true});
      if(q.given)add(q.given);add(q.ask);
      if(q.num){blocks.push({kind:'label',box:'exp',segs:[{s:'t',t:'תשובה פתוחה, מקלידים ערך. התשובה הנכונה:',b:true}]});add(showVal(q.num),'exp');(q.near||[]).forEach(([v,w])=>{add(showVal(v),'hint','טעות צפויה:');add(w,'hint','המשוב למי שכתב אותה:')})}
      else q.o.forEach((o,j)=>{add(o,j?'hint':'exp',LET[j]+'.'+(j?'':'  ✓ (נכונה)'));if(j)add(q.w[j],'hint','המשוב למי שבחר בה:')});
      add(q.exp,'exp','הסבר לתשובה הנכונה')});
    return {title:'מבדק עצמי אחרי שיעור 8',blocks}}
  const screens=[...document.querySelectorAll('.screen')];
  const title=document.title.split(' · ').slice(0,2).join(' · ');
  screens.forEach((sc,i)=>{
    blocks.push({kind:'h1',segs:[{s:'t',t:`מסך ${i+1}: ${sc.dataset.t}`}]});
    flow(sc,{});
    const c=CHECKS[i];
    if(c){blocks.push({kind:'label',box:'check',segs:[{s:'t',t:'✅ בדיקת הבנה',b:true}]});
      if(c.fig)blocks.push({kind:'p',box:'check',segs:[{s:'t',t:'[שרטוט]'}]});
      let d=html(c.q);flow(d,{box:'check'});d.remove();
      c.o.forEach((o,j)=>{const d=html(o);const bl={kind:'p',box:'check',segs:[{s:'t',t:LET[j]+'. ',b:true}]};inl(d,bl.segs,false);if(j===c.a)bl.segs.push({s:'t',t:'  ✓ (נכונה)',b:true});blocks.push(bl);d.remove()});
      blocks.push({kind:'label',box:'check',segs:[{s:'t',t:'משוב לתשובה נכונה',b:true}]});d=html(c.ok);flow(d,{box:'check'});d.remove()}
    if(sc.querySelector('#basicQ'))BASIC.forEach((q,j)=>question(q,j,'basic'));
    if(sc.querySelector('#advQ'))ADV.forEach((q,j)=>question(q,j,'adv'));
  });
  return {title,blocks};
});
process.stdout.write(JSON.stringify(out));
await b.close()})();
