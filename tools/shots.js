// usage: node tools/shots.js N OUTDIR — every screen of lesson N at phone width, all steps shown; widgets in their start state
const path = require('path'), fs = require('fs');
const REPO = path.resolve(__dirname, ".."), [N, OUT] = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require(path.join(REPO, 'node_modules', 'playwright'));
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 });
  await p.goto('file://' + path.join(REPO, `lesson-${N}.html`) + '?preview=1'); await p.waitForTimeout(1500);
  // hide the sticky top bar so it does not cover the shots
  await p.addStyleTag({ content: '.one>.q{display:block!important;margin-bottom:34px}header,.topbar{position:static!important}' });
  const n = await p.evaluate(() => document.querySelectorAll('.screen').length);
  for (let i = 0; i < n; i++) {
    await p.evaluate(i => { show(i); if (typeof revealAll === 'function') revealAll(document.querySelectorAll('.screen')[i]) }, i); await p.waitForTimeout(300);
    await p.locator('.screen').nth(i).screenshot({ path: path.join(OUT, `s${String(i + 1).padStart(2, '0')}.png`) });
  }
  // every step of each stepper / every state of the slider
  await b.close();
})();
