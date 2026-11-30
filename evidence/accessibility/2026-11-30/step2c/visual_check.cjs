// Step 2 part C (2026-11-30): visual adaptation checks on the accessibility page sample.
// Conditions (Google Chrome via Playwright):
//   base      1280x800                         reference for "new" problems
//   zoom200   640x400, deviceScaleFactor 2      equivalent of 200% browser zoom on a 1280x800 window (1.4.4)
//   reflow320 320x640, desktop browser           equivalent of 400% zoom on a 1280 px window (1.4.10)
//   spacing   1280x800 + WCAG text-spacing CSS   line-height 1.5, paragraph spacing 2em, letter 0.12em, word 0.16em (1.4.12)
//   landscape 812x375, mobile emulation          orientation (1.3.4)
// Overflow is measured against the configured viewport width, not window.innerWidth: with mobile
// emulation Chrome widens the layout viewport to the content width (for example 336 px at 320),
// which would hide the overflow.
// For each page and condition it records horizontal overflow of the page, the elements that stick
// out past the viewport (and whether they sit in a horizontally scrollable container), text clipped by
// containers with overflow hidden, and orientation-dependent CSS. Writes results/<slug>.json and a
// JPEG screenshot for every page/condition with a detected problem.
// Run: node visual_check.cjs sample-nita.txt sample-mtb.txt
const path = require('path'), fs = require('fs');
const { chromium, devices } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const OUT = path.join(__dirname, 'results'), SHOTS = path.join(__dirname, 'screenshots');
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const urls = process.argv.slice(2).flatMap((f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean));
const slug = (u) => u.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '').slice(0, 120);
const SPACING_CSS = `*, *::before, *::after { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }`;
const COND = {
  base: { viewport: { width: 1280, height: 800 } },
  zoom200: { viewport: { width: 640, height: 400 }, deviceScaleFactor: 2 },
  reflow320: { viewport: { width: 320, height: 640 } },
  spacing: { viewport: { width: 1280, height: 800 }, css: SPACING_CSS },
  landscape: { viewport: { width: 812, height: 375 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};

function measure(W) {
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && s.opacity !== '0'; };
  const path = (e) => { const p = []; for (let x = e; x && x !== document.body && p.length < 4; x = x.parentElement) p.unshift(x.tagName.toLowerCase() + (x.id ? '#' + x.id : '') + (x.classList.length ? '.' + [...x.classList].slice(0, 3).join('.') : '')); return p.join(' > '); };
  const scrollAncestor = (e) => { for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (/(auto|scroll)/.test(s.overflowX) && x.scrollWidth > x.clientWidth) return path(x); } return null; };
  const hiddenAncestor = (e) => { for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (/(hidden|clip)/.test(s.overflowX)) { const r = x.getBoundingClientRect(); if (r.right <= W + 1) return path(x); } } return null; };
  const all = [...document.body.querySelectorAll('*')].filter((e) => !['SCRIPT', 'STYLE', 'NOSCRIPT', 'svg', 'path'].includes(e.tagName));
  // elements sticking out to the right of the viewport, deepest first
  const out = all.filter((e) => vis(e) && e.getBoundingClientRect().right > W + 1 && !e.closest('[aria-hidden="true"]'));
  const leaf = out.filter((e) => !out.some((o) => o !== e && e.contains(o)));
  const overflow = leaf.slice(0, 25).map((e) => ({ el: path(e), tag: e.tagName.toLowerCase(), right: Math.round(e.getBoundingClientRect().right), text: (e.innerText || e.getAttribute('alt') || '').replace(/\s+/g, ' ').trim().slice(0, 60), scrollContainer: scrollAncestor(e), clippedBy: hiddenAncestor(e) }));
  // text clipped by overflow hidden containers
  const clipped = all.filter((e) => {
    if (!vis(e)) return false; const s = getComputedStyle(e);
    if (!/(hidden|clip)/.test(s.overflowY + s.overflowX)) return false;
    const r = e.getBoundingClientRect(); if (r.width < 20 || r.height < 10) return false; // skip sr-only and icons
    if (!(e.innerText || '').trim()) return false;
    return (/(hidden|clip)/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 4) || (/(hidden|clip)/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 4);
  }).filter((e, i, arr) => !arr.some((o) => o !== e && o.contains(e)))
    .slice(0, 25).map((e) => ({ el: path(e), hiddenPx: { y: e.scrollHeight - e.clientHeight, x: e.scrollWidth - e.clientWidth }, text: (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 80) }));
  // orientation-dependent CSS rules
  const orient = [];
  for (const sh of document.styleSheets) { let rules; try { rules = sh.cssRules; } catch (e) { continue; } for (const r of rules) if (r.media && /orientation/.test(r.media.mediaText)) orient.push(r.media.mediaText + ' { ' + r.cssText.slice(r.cssText.indexOf('{') + 1, r.cssText.indexOf('{') + 120) + ' …'); }
  return { viewportWidth: W, innerWidth: window.innerWidth, scrollWidth: document.documentElement.scrollWidth, bodyScrollWidth: document.body.scrollWidth, pageHeight: document.documentElement.scrollHeight, overflow, clipped, orientationRules: orient.slice(0, 10), rotateMessage: /rotate (your )?(device|phone|screen)/i.test(document.body.innerText) };
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  for (const url of urls) {
    const res = { url, date: new Date().toISOString(), chrome: browser.version(), conditions: {} };
    for (const [name, c] of Object.entries(COND)) {
      const ctx = await browser.newContext({ viewport: c.viewport, deviceScaleFactor: c.deviceScaleFactor || 1, isMobile: !!c.isMobile, hasTouch: !!c.hasTouch, locale: 'en-US' });
      const page = await ctx.newPage();
      try {
        await page.goto(url, { waitUntil: 'load', timeout: 60000 });
        if (c.css) await page.addStyleTag({ content: c.css });
        await page.waitForTimeout(2500);
        const m = await page.evaluate(measure, c.viewport.width);
        const hOverflow = m.scrollWidth > c.viewport.width + 1;
        const flagged = hOverflow || m.clipped.length > 0;
        m.horizontalOverflow = hOverflow;
        if (flagged && name !== 'base') {
          const file = `${slug(url)}--${name}.jpg`;
          await page.screenshot({ path: path.join(SHOTS, file), fullPage: true, type: 'jpeg', quality: 55 });
          m.screenshot = `screenshots/${file}`;
        }
        res.conditions[name] = m;
        console.log(`${name.padEnd(9)} ${url}: width ${m.scrollWidth}/${c.viewport.width}, sticking out ${m.overflow.length}, clipped ${m.clipped.length}`);
      } catch (e) { res.conditions[name] = { error: e.message.split('\n')[0] }; console.log(`${name} ${url}: ERROR ${e.message.split('\n')[0]}`); }
      await ctx.close();
    }
    fs.writeFileSync(path.join(OUT, `${slug(url)}.json`), JSON.stringify(res, null, 1));
  }
  await browser.close();
})();
