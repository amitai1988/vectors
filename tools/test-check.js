// The self-check in the class version, against the real apps-script/Code.gs running on a pretend spreadsheet.
// usage: node tools/test-check.js
const path = require('path'), http = require('http'), fs = require('fs'), vm = require('vm');
const REPO = path.resolve(__dirname, '..'), { chromium } = require(path.join(REPO, 'node_modules', 'playwright'));
class Sheet { constructor() { this.v = [] } appendRow(r) { this.v.push(r.slice()) } setRightToLeft() {} setFrozenRows() {} getDataRange() { const w = Math.max(1, ...this.v.map(r => r.length)); return { getValues: () => this.v.map(r => Array.from({ length: w }, (_, i) => r[i] ?? '')) } }
  getRange(r, c, h = 1, w = 1) { const me = this, o = { getValue: () => (me.v[r - 1] || [])[c - 1] ?? '', setValue: x => { (me.v[r - 1] = me.v[r - 1] || [])[c - 1] = x; return o }, setValues: m => { m.forEach((q, i) => q.forEach((x, j) => { (me.v[r - 1 + i] = me.v[r - 1 + i] || [])[c - 1 + j] = x })); return o }, setFontWeight: () => o, setBackground: () => o }; return o } }
const S = {}, ss = { getSheetByName: n => S[n] || null, insertSheet: n => S[n] = new Sheet() }, props = {};
const ctx = vm.createContext({ console, SpreadsheetApp: { getActive: () => ss, flush() {} }, LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) }, PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v } }) },
  ContentService: { MimeType: { JSON: 1 }, createTextOutput: t => ({ t, setMimeType() { return this } }) } });
vm.runInContext(fs.readFileSync(path.join(REPO, 'apps-script/Code.gs'), 'utf8') + ';this.KEY=TEACHER_KEY;this.doGet=doGet;this.doPost=doPost;this.setup=setup;', ctx);
ctx.setup(); const st = S['תלמידים']; st.appendRow(['יב5', 'דנה', 'AAAA', '{"skin":1}']); st.appendRow(['יב5', 'אורי', 'BBBB']); for (let k = 1; k <= 8; k++) S['התקדמות'].appendRow(['AAAA', 'דנה', k, '', 10, '', '', '', '', '', 'כן', new Date()]);
const srv = http.createServer((q, r) => fs.readFile(path.join(REPO, decodeURIComponent(q.url.split('?')[0])), (e, d) => { if (e) { r.writeHead(404); return r.end() } r.writeHead(200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }[path.extname(q.url.split('?')[0])] || 'application/octet-stream' }); r.end(d) }));
(async () => {
  await new Promise(r => srv.listen(8792, r)); const b = await chromium.launch(); let bad = 0, down = false; const say = (ok, t) => { if (!ok) bad++; console.log(ok ? 'OK  ' : 'BAD ', t) };
  const open = async (init, w = 390) => { const c = await b.newContext({ viewport: { width: w, height: 800 } }); await c.route('**script.google.com**', rt => { if (down) return rt.abort(); const q = rt.request(), u = new URL(q.url());
      const o = q.method() === 'POST' ? ctx.doPost({ postData: { contents: q.postData() } }) : ctx.doGet({ parameter: Object.fromEntries(u.searchParams) }); rt.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: o.t }) });
    await c.addInitScript(init); const p = await c.newPage(); p.on('pageerror', e => say(false, 'JS ' + e.message)); return p };
  const as = c => `if(!localStorage.getItem('vec-student'))localStorage.setItem('vec-student','{"code":"${c}","name":"x"}')`, go = async (p, f, t = 1500) => { await p.goto('http://localhost:8792/' + f); await p.waitForTimeout(t) }, has = (p, s) => p.locator(s).count();
  // answers the question on the screen: right, wrong, or "not yet"
  const put = async (p, how) => { const i = +(await p.locator('#where').innerText()).match(/\d+/)[0] - 1, q = await p.evaluate(i => ({ num: QS[i].num || '', near: (QS[i].near || [['9']])[0][0], n: (QS[i].o || []).length }), i);
    if (how === null) await p.click('.idk'); else if (q.num) for (const c of how ? q.num : q.near) await p.click(`[data-p="${{ '−': 'neg', '/': 'frac' }[c] || c}"]`); else { if (q.n !== 4) say(false, `question ${i + 1} has ${q.n} options`); await p.click(`[data-k="${how ? 0 : 1}"]`) }
    await p.waitForTimeout(60); const ok = await p.evaluate(i => okQ(i), i); if (ok !== (how === true)) say(false, `question ${i + 1}: ${how} was read as ${ok}`); await p.click('#nx') };
  let u = await open(as('BBBB')); await go(u, 'check.html'); say(/שיעור 8/.test(await u.locator('#cl-gate').innerText()), 'closed before lesson 8 is done');
  let p = await open(as('AAAA')); await go(p, 'lesson-9.html'); say(/המבדק העצמי/.test(await p.locator('#cl-gate').innerText()), 'lesson 9 sends to the self-check');
  await go(p, 'index.html', 4500); say(/מבדק עצמי/.test(await p.evaluate(() => (document.querySelector('#card').textContent + document.querySelector('#flat').textContent))), 'the personal page offers the self-check'); await p.screenshot({ path: '/tmp/ck-index.png' });
  await go(p, 'check.html'); say(!await has(p, '#go'), 'waits until the teacher opens it');
  const T = await open(`localStorage.setItem('vec-tkey',${JSON.stringify(ctx.KEY)})`, 1250); await go(T, 'teacher.html', 1800); await T.click('[data-ck="AAAA"]'); await T.waitForTimeout(800);
  say(S['מבדק עצמי'].v.length === 2 && S['מבדק עצמי'].v[1][2] === 'כן', 'the teacher opened it for one student');
  await p.waitForTimeout(9000); say(await has(p, '#go'), 'the start button shows up by itself');
  await p.click('#go'); for (let i = 0; i < 9; i++) await put(p, i % 3 !== 0)
  await go(p, 'check.html'); say(/שאלה 10/.test(await p.locator('#where').innerText()) && await has(p, '.pgr .ans') === 9, 'leaving and coming back keeps the answers and the place');
  for (let i = 9; i < 18; i++) await put(p, i % 4 ? true : null)
  down = true; await p.click('#send'); await p.click('#send'); await p.waitForTimeout(900); say(await has(p, '#pend') && await has(p, '.tp') === 9, 'no connection: the feedback is shown, the answers wait'); down = false; await p.waitForTimeout(6500);
  const row = S['מבדק עצמי'].v[1]; say(!await has(p, '#pend') && !!row[3] && JSON.parse(row[5]).ans.length === 18 && JSON.parse(row[5]).tm.length === 18 && JSON.parse(row[5]).ok.join('') === '011011011111011101'.replace(/./g, (c, i) => i < 9 ? +(i % 3 !== 0) : +(i % 4 !== 0)), 'then they are sent: ' + String(row[4]).slice(0, 60)); const keep = row[5];
  say(await p.evaluate(() => [['3/4', .75], ['−2/5', -.4], ['√37', Math.sqrt(37)], ['2√7', 2 * Math.sqrt(7)], ['0.4', .4], ['√3/2', Math.sqrt(3) / 2], ['3/', NaN], ['−', NaN], ['√', NaN], ['', NaN], ['1/0', NaN]].every(([a, b]) => Number.isFinite(b) ? Math.abs(valOf(a) - b) < 1e-9 : !Number.isFinite(valOf(a)))), 'typed values are read correctly');
  await go(p, 'lesson-9.html'); say(!await has(p, '#cl-gate'), 'lesson 9 is open now');
  const again = JSON.parse(ctx.doPost({ postData: { contents: JSON.stringify({ action: 'check', code: 'AAAA', data: { ans: Array(18).fill(0) } }) } }).t); say(again.already && row[5] === keep, 'a second submission changes nothing');
  p = await open(as('AAAA')); await go(p, 'check.html'); say(await has(p, '.tp') === 9 && !await has(p, '#go'), 'another device: the feedback, not a new attempt');
  await p.click('.back >> nth=0'); await p.waitForTimeout(1500); say(/lesson-\d+\.html\?s=\d/.test(p.url()), 'a link back to the lesson');
  await T.click('#refresh'); await T.waitForTimeout(900); await T.click('[data-cd="AAAA"]'); say(/שאלה 18/.test(await T.locator('#main').innerText()), 'the teacher sees topics and questions'); await T.screenshot({ path: '/tmp/ck-teacher.png', fullPage: true });
  await T.click('[data-ck="*"][data-v="1"]'); await T.waitForTimeout(800); say(S['מבדק עצמי'].v.length === 3 && S['מבדק עצמי'].v[2][2] === 'כן', 'open for everyone');
  p = await open(''); await go(p, 'check.html?open'); await p.click('#go'); say(await has(p, '.cq'), '?open works without a code, and nothing is sent');
  await b.close(); srv.close(); console.log(bad ? bad + ' BAD' : 'all good'); process.exit(bad ? 1 : 0);
})();
