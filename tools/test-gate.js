// The class version (with codes) against a pretend server: lessons open one after the other, and practice answers are kept.
// usage: node tools/test-gate.js      (nothing is sent to the real server)
const path = require('path'), http = require('http'), fs = require('fs');
const REPO = path.resolve(__dirname, '..');
const { chromium } = require(path.join(REPO, 'node_modules', 'playwright'));
const srv = http.createServer((q, r) => { const f = path.join(REPO, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end() } r.writeHead(200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg' }[path.extname(f)] || 'application/octet-stream' }); r.end(d) }) });
(async () => {
  await new Promise(r => srv.listen(8791, r)); const b = await chromium.launch(); let bad = 0;
  const say = (ok, t) => { if (!ok) bad++; console.log(ok ? 'OK  ' : 'BAD ', t) };
  const DB = {}; let down = false;           // lesson -> row
  const mock = async ctx => ctx.route('**script.google.com**', async rt => {
    if (down) return rt.abort();
    const u = new URL(rt.request().url()), a = u.searchParams.get('action');
    if (rt.request().method() === 'POST') { const d = JSON.parse(rt.request().postData()); (d.events || []).forEach(e => { const r = DB[e.l || d.lesson] = DB[e.l || d.lesson] || { lesson: Number(e.l || d.lesson), max: 0, passed: 0 };
      if (e.ev === 'screen') r.max = Math.max(r.max, e.screen); if (e.ev === 'q') { r[e.sec === 'adv' ? 'adv' : 'basic'] = e.score; r[e.sec + 'Done'] = e.done + ' מתוך ' + e.tot } if (e.ev === 'done') r.done = true }); return rt.fulfill({ json: { ok: true } }) }
    if (a === 'locks') return rt.fulfill({ json: { ok: true, v: 3, locks: { lessons: {}, stops: {} } } });
    const L = u.searchParams.get('lesson'); rt.fulfill({ json: { ok: true, v: 3, name: 'בדיקה', code: 'TEST', all: Object.values(DB), prog: DB[L] ? { max: DB[L].max, passed: [] } : null } }) });
  const fresh = async () => { const c = await b.newContext({ viewport: { width: 390, height: 800 } }); await mock(c); await c.addInitScript(() => { if (!localStorage.getItem('vec-student')) localStorage.setItem('vec-student', '{"code":"TEST","name":"בדיקה"}') }); const p = await c.newPage(); p.on('pageerror', e => say(false, 'error ' + e.message)); return p };
  const go = async (p, f, t = 1800) => { await p.goto('http://localhost:8791/' + f); await p.waitForTimeout(t) };
  const solve = (p, id, from, n) => p.evaluate(async ([id, from, n]) => { const L = id === 'basicQ' ? BASIC : ADV, qs = [...document.getElementById(id).querySelectorAll(':scope > .q')], it = [];
    L.forEach((q, k) => q.parts ? q.parts.forEach((x, j) => it.push([x, qs[k].querySelectorAll(':scope > .part')[j]])) : it.push([q, qs[k]]));
    for (const [q, d] of it.slice(from, from + n)) { if (q.t === 'mc' || q.t === 'tf') d.querySelector(`.opts button[data-j="${q.t === 'tf' ? (q.a ? 0 : 1) : q.a}"]`).click(); else if (q.t === 'num') { d.querySelector('input').value = q.a; d.querySelector('.row button').click() } else if (q.t === 'match') { q.rows.forEach((r, i) => d.querySelector(`.mrow[data-i="${i}"] button[data-j="${r[1]}"]`).click()); d.querySelector(':scope > .row button').click() } else d.querySelector('.row button').click() } return it.length }, [id, from, n]);
  const gate = p => p.locator('#cl-gate').count(), txt = (p, s) => p.locator(s).innerText();
  let p = await fresh();
  await go(p, 'lesson-2.html'); say(await gate(p) && /שיעור 1/.test(await txt(p, '#cl-gate')), 'lesson 2 is closed for a new student, also by a direct link');
  await p.screenshot({ path: '/tmp/gate.png' });
  for (const N of [1, 2, 7]) {
    if (N === 7) for (const k of [3, 4, 5, 6]) DB[k] = { lesson: k, max: 9, passed: 4, done: true };
    await go(p, `lesson-${N}.html`); say(!await gate(p), `lesson ${N} is open`);
    const nB = await solve(p, 'basicQ', 0, 3); await p.waitForTimeout(900);
    const before = await txt(p, '#scB').catch(() => '') || await p.evaluate(() => document.getElementById('scB').textContent);
    await go(p, `lesson-${N}.html`);
    say(await p.evaluate(() => document.getElementById('scB').textContent) === before && /3/.test(await p.evaluate(() => document.getElementById('doneB').textContent)), `lesson ${N}: three answers are still there after leaving (${before})`);
    say(await p.evaluate(() => document.querySelectorAll('.pgr')[0].querySelectorAll('.ok').length > 0), `lesson ${N}: the question circles are coloured again`);
    const nA = await solve(p, 'advQ', 0, 99); await p.waitForTimeout(900);
    say(!(DB[N] || {}).done && /הבסיסי/.test(await p.evaluate(() => document.querySelector('#advQ ~ .endbox').textContent)), `lesson ${N}: advanced alone is not enough`);
    if (N === 2) { await go(p, 'lesson-3.html'); say(await gate(p), 'lesson 3 still closed'); await go(p, 'lesson-2.html') }
    await solve(p, 'basicQ', 3, 99); await p.waitForTimeout(1500);
    say((DB[N] || {}).done && /כבשתם/.test(await p.evaluate(() => document.querySelector('#basicQ ~ .endbox').textContent)), `lesson ${N}: done after both practices (${nB}+${nA})`);
  }
  await go(p, 'lesson-8.html'); say(!await gate(p), 'lesson 8 opens after 7'); await go(p, 'lesson-9.html'); say(await gate(p), 'lesson 9 closed');
  DB[8] = { lesson: 8, max: 10, passed: 6, done: true }; await go(p, 'lesson-9.html'); say(/המבדק העצמי/.test(await txt(p, '#cl-gate').catch(() => '')), 'after lesson 8: the self-check comes before lesson 9');
  delete DB[8];
  // another device: nothing is stored locally
  p = await fresh(); await go(p, 'lesson-8.html'); say(!await gate(p), 'another device: open by what the server knows');
  p = await fresh(); down = true; await go(p, 'lesson-8.html'); say(/אין חיבור/.test(await txt(p, '#cl-gate')), 'no connection: not let in, with a retry'); down = false; await p.click('#cl-again'); await p.waitForTimeout(800); say(!await gate(p), 'retry works');
  await go(p, 'index.html', 4500); await p.evaluate(() => openSheet()); const s = await txt(p, '#lessons'); say(/ייפתח אחרי שתסיימו את שיעור 8/.test(s), 'the lessons list explains what is closed'); await p.waitForTimeout(500); await p.evaluate(() => { document.querySelector('#sheet .sh').scrollTop = 500 }); await p.screenshot({ path: '/tmp/gate2.png' });
  // open version for other teachers
  p = await fresh(); await go(p, 'lesson-9.html?open'); say(!await gate(p), '?open has no closed lessons');
  await b.close(); srv.close(); process.exit(bad ? 1 : 0);
})();
