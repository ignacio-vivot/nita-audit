// Step 3 part A (2026-11-30): screenshots for the open mega-menu covering focused elements.
// Opens Riders with Enter, presses Tab N times, records the focused element, what sits on top of its
// center (elementFromPoint), whether the header is fixed or sticky, and saves a viewport screenshot.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`Open menu covering focus, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`, ''];
  for (const n of [4, 18, 37]) {
    await page.goto('https://nita.illinois.gov/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    await page.locator('button.droptrigger', { hasText: 'Riders' }).first().focus();
    await page.keyboard.press('Enter'); await page.waitForTimeout(800);
    for (let i = 0; i < n; i++) { await page.keyboard.press('Tab'); await page.waitForTimeout(100); }
    await page.waitForTimeout(500);
    const info = await page.evaluate(() => {
      const a = document.activeElement; const r = a.getBoundingClientRect();
      const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      const d = (e) => e ? `${e.tagName.toLowerCase()}.${String(e.className).slice(0, 70)} "${(e.innerText || '').trim().slice(0, 40)}"` : 'none';
      let h = a; let fixed = []; for (let e = document.querySelector('.dropitem'); e; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') fixed.push(`${e.tagName.toLowerCase()} ${p}`); }
      return { focused: d(a), rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)], onTop: d(top), insidePanel: !!a.closest('.dropitem'), panelAncestorsPositioned: fixed, scrollY: scrollY };
    });
    log.push(`Tab ${n}: ${JSON.stringify(info)}`);
    await page.screenshot({ path: path.join(__dirname, `menu-covers-focus--riders-tab${n}.png`) });
  }
  fs.writeFileSync(path.join(__dirname, 'menu-cover-shots.txt'), log.join('\n') + '\n');
  await browser.close();
})();
