// usage: node tools/test-lessons.js 2 3 4 5 6   (no numbers = all lessons)
// Full headless pass: every screen, every check (correct answer), every practice question (correct answer).
const path = require('path');
const REPO = path.resolve(__dirname, ".."), LS = (process.argv.length > 2 ? process.argv.slice(2) : ["1","2","3","4","5","6","7","8","9","10","11","12","13","14"]).map(Number);
const { chromium } = require(path.join(REPO, 'node_modules', 'playwright'));
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const N of LS) {
    const p = await b.newPage({ viewport: { width: 420, height: 900 } });
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()) });
    await p.goto('file://' + path.join(REPO, `lesson-${N}.html`) + '?preview=1');
    await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => {
      const sleep = t => new Promise(r => setTimeout(r, t));
      const scr = [...document.querySelectorAll('.screen')], res = { screens: scr.length, checks: 0, checksOk: 0, q: 0, qOk: 0, fails: [] };
      for (let i = 0; i < scr.length; i++) {
        show(i); if (typeof revealAll === 'function') revealAll(scr[i]); await sleep(60);
        // walk every stepper to the end
        for (const w of scr[i].querySelectorAll('.widget')) { const nb = w.querySelector('[data-a=next]'); let g = 0; while (nb && !nb.disabled && g++ < 30) { nb.click(); await sleep(20) } }
        const c = scr[i].querySelector('.check .opts');
        if (c && CHECKS[i]) { res.checks++; c.querySelector(`button[data-j="${CHECKS[i].a}"]`).click(); await sleep(20);
          if (scr[i].querySelector('.check .fb.ok')) res.checksOk++; else res.fails.push('check on screen ' + (i + 1)) }
      }
      for (const [list, id] of [[BASIC, 'basicQ'], [ADV, 'advQ']]) {
        const qs = [...document.getElementById(id).querySelectorAll(':scope > .q')];
        const items = [];
        list.forEach((q, k) => { if (q.parts) { const ps = qs[k].querySelectorAll(':scope > .part'); q.parts.forEach((p, j) => items.push([p, ps[j], `${k + 1}${'אבגדה'[j]}`])) } else items.push([q, qs[k], `${k + 1}`]) });
        for (const [q, d, lab] of items) { res.q++;
          if (q.t === 'mc' || q.t === 'tf') { const j = q.t === 'tf' ? (q.a ? 0 : 1) : q.a; d.querySelector(`.opts button[data-j="${j}"]`).click() }
          else if (q.t === 'num') { const inp = d.querySelector('input'); inp.value = String(q.a); d.querySelector('.row button').click() }
          else if (q.t === 'match') { q.rows.forEach((r, i) => d.querySelector(`.mrow[data-i="${i}"] button[data-j="${r[1]}"]`).click()); d.querySelector(':scope > .row button').click() }
          else if (q.t === 'proof') d.querySelector('.row button').click();
          await sleep(20);
          if (d.querySelector('.fb.ok')) res.qOk++; else res.fails.push(`${id} #${lab}`);
          // open hint and solution panels so they render too
          d.querySelectorAll('.tools button').forEach(x => x.click());
        }
      }
      return res;
    });
    const ok = !errs.length && !r.fails.length && r.checks === r.checksOk && r.q === r.qOk;
    if (!ok) bad++;
    console.log(`lesson ${N}: ${ok ? 'OK' : 'FAIL'} screens=${r.screens} checks=${r.checksOk}/${r.checks} practice=${r.qOk}/${r.q}` + (r.fails.length ? ' fails=' + r.fails.join(', ') : '') + (errs.length ? '\n  errors: ' + errs.join('\n  ') : ''));
    await p.close();
  }
  await b.close();
  process.exit(bad ? 1 : 0);
})();
