// Step 2 part C (2026-11-30): capture text and background for the contrast cases axe-core could not
// decide (Step 2 part A "needs review": background images, gradients, overlapping elements).
// For each case: element screenshot as shown, then a second screenshot with the element's text made
// transparent (so only the background remains); records the computed text color, size, weight, and
// text-shadow. Pixel analysis: contrast_pixels.py. Extra cases: the My Transit Benefit homepage hero
// caption at 900 px (UX-MTB-002) and the NITA homepage carousel heading.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const OUT = path.join(__dirname, 'contrast');
const VIEW = { desktop: { viewport: { width: 1280, height: 800 } }, mobile: { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, w900: { viewport: { width: 900, height: 800 } } };
const rows = [];
for (const line of fs.readFileSync(path.join(__dirname, '../step2a/nodes.csv'), 'utf8').split('\n').slice(1)) {
  // nodes.csv is a simple CSV; parse with a small state machine
  const cells = []; let cur = '', q = false;
  for (const ch of line) { if (ch === '"') q = !q; else if (ch === ',' && !q) { cells.push(cur); cur = ''; } else cur += ch; }
  cells.push(cur);
  const [set, url, mode, type, rule, , , target] = cells;
  // axe writes some attribute selectors without quotes (a[href$=#content1]); quote them so they are valid CSS
  if (set && set.startsWith('sample') && type === 'incomplete' && rule === 'color-contrast' && !target.includes('[\'')) rows.push({ url, mode, target: target.replace(/\[([a-z-]+)([$^*~|]?=)([^\]"']+)\]/g, '[$1$2"$3"]') });
}
const extra = [
  { url: 'https://www.mytransitbenefit.com/', mode: 'w900', target: 'header .text-white', note: 'UX-MTB-002 hero caption at 900 px' },
  { url: 'https://nita.illinois.gov/', mode: 'desktop', target: 'header h1', note: 'homepage carousel heading' },
];
const cases = [...new Map([...rows, ...extra].map((r) => [`${r.url}|${r.mode}|${r.target}`, r])).values()];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const meta = [];
  const groups = {};
  cases.forEach((c, i) => { c.id = String(i + 1).padStart(3, '0'); (groups[`${c.url}|${c.mode}`] ||= []).push(c); });
  for (const [key, list] of Object.entries(groups)) {
    const [url, mode] = key.split('|'); const v = VIEW[mode];
    const ctx = await b.newContext({ viewport: v.viewport, deviceScaleFactor: v.deviceScaleFactor || 1, isMobile: !!v.isMobile, hasTouch: !!v.hasTouch });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(3000);
    for (const c of list) {
      const rec = { ...c };
      try {
        const el = p.locator(c.target).first();
        if (!(await el.count())) { rec.status = 'not found'; meta.push(rec); continue; }
        const info = await el.evaluate((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return { color: s.color, fontSize: parseFloat(s.fontSize), fontWeight: Number(s.fontWeight) || 400, textShadow: s.textShadow, text: (e.innerText || e.value || '').replace(/\s+/g, ' ').trim().slice(0, 80), w: r.width, h: r.height, visible: r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0 }; });
        Object.assign(rec, info);
        if (!info.visible) { rec.status = 'not visible (hidden slide or collapsed)'; meta.push(rec); continue; }
        await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
        await el.screenshot({ path: path.join(OUT, `${c.id}-fg.png`), timeout: 8000 });
        await el.evaluate((e) => { e.setAttribute('data-ct', '1'); const st = document.createElement('style'); st.id = 'ct-style'; st.textContent = '[data-ct], [data-ct] * { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; text-decoration-color: transparent !important; caret-color: transparent !important; }'; document.head.appendChild(st); });
        await p.waitForTimeout(150);
        await el.screenshot({ path: path.join(OUT, `${c.id}-bg.png`), timeout: 8000 });
        await el.evaluate((e) => { e.removeAttribute('data-ct'); document.getElementById('ct-style').remove(); });
        rec.status = 'captured';
      } catch (e) { rec.status = 'error: ' + e.message.split('\n')[0].slice(0, 100); }
      meta.push(rec);
    }
    await ctx.close();
    console.log(`${key}: ${list.length} cases`);
  }
  fs.writeFileSync(path.join(__dirname, 'contrast-cases.json'), JSON.stringify({ date: new Date().toISOString(), chrome: b.version(), cases: meta }, null, 1));
  await b.close();
})();
