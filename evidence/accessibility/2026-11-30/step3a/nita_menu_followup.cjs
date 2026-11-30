// Step 3 part A (2026-11-30): follow-up on the NITA mega-menus.
// 1) Open a menu with Enter, keep pressing Tab past the panel: is the next focused element covered by
//    the open panel (elementFromPoint at the focused element's center is inside the panel)?
// 2) Open one menu, move to the next button, press Enter: which panels are visible after 1.2 s?
// 3) Accessible names of the panel links (CDP accessibility tree).
// Output: nita-menu-followup.txt and screenshots.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const URL = 'https://nita.illinois.gov/';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`NITA menu follow-up, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`, ''];
  const fresh = async () => { await page.goto(URL, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500); };
  const covered = () => page.evaluate(() => {
    const a = document.activeElement; const r = a.getBoundingClientRect();
    const vis = (e) => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0.05; };
    const openPanels = [...document.querySelectorAll('.dropitem')].filter(vis);
    const pts = [[0.5, 0.5], [0.1, 0.5], [0.9, 0.5]].map(([fx, fy]) => document.elementFromPoint(r.x + r.width * fx, r.y + r.height * fy));
    const hits = pts.map((p) => !!(p && openPanels.some((d) => d.contains(p)) && !a.contains(p) && p !== a));
    return { el: `${a.tagName.toLowerCase()} "${(a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 40)}"`, inViewport: r.bottom > 0 && r.top < innerHeight,
      coveredPoints: hits.filter(Boolean).length, open: openPanels.length };
  });
  for (const name of ['Riders', 'About NITA']) {
    await fresh();
    await page.locator('button.droptrigger', { hasText: name }).first().focus();
    await page.keyboard.press('Enter'); await page.waitForTimeout(800);
    log.push(`## ${name} opened with Enter, then Tab x40`);
    for (let i = 1; i <= 40; i++) {
      await page.keyboard.press('Tab'); await page.waitForTimeout(150);
      const c = await covered();
      if (c.coveredPoints) {
        log.push(`  Tab ${i}: ${c.el} — ${c.coveredPoints}/3 sample points covered by the open panel (panels open: ${c.open})`);
        if (!fs.existsSync(path.join(__dirname, `menu-covers-focus--${name.toLowerCase().replace(/\W+/g, '-')}.png`)))
          await page.screenshot({ path: path.join(__dirname, `menu-covers-focus--${name.toLowerCase().replace(/\W+/g, '-')}.png`) });
      }
    }
    log.push('');
  }
  // Keyboard: open Region, Tab to Communities, Enter
  await fresh();
  await page.locator('button.droptrigger', { hasText: 'Region' }).first().focus();
  await page.keyboard.press('Enter'); await page.waitForTimeout(800);
  for (let i = 0; i < 7; i++) await page.keyboard.press('Tab');
  const f = await page.evaluate(() => document.activeElement.innerText.trim());
  await page.keyboard.press('Enter'); await page.waitForTimeout(1200);
  const st = await page.evaluate(() => [...document.querySelectorAll('button.droptrigger')].filter((b) => b.offsetParent).map((b) => {
    const d = b.parentElement.querySelector('.dropitem'); const s = getComputedStyle(d);
    return `${b.innerText.trim()}: aria-expanded=${b.getAttribute('aria-expanded')} opacity=${s.opacity} display=${s.display} visibility=${s.visibility} class=${d.className.match(/opacity-\d+|hidden|invisible|block|flex/g)}`;
  }));
  log.push(`## Region open, Tab to "${f}", Enter, wait 1.2 s`, ...st.map((x) => '  ' + x), '');
  await page.screenshot({ path: path.join(__dirname, 'menu-second-opened-by-keyboard.png') });
  // Same with clicks, 1.2 s wait
  await fresh();
  await page.locator('button.droptrigger', { hasText: 'Region' }).first().click(); await page.waitForTimeout(1200);
  await page.locator('button.droptrigger', { hasText: 'Communities' }).first().click(); await page.waitForTimeout(1200);
  const st2 = await page.evaluate(() => [...document.querySelectorAll('button.droptrigger')].filter((b) => b.offsetParent).map((b) => {
    const d = b.parentElement.querySelector('.dropitem'); const s = getComputedStyle(d);
    return `${b.innerText.trim()}: aria-expanded=${b.getAttribute('aria-expanded')} opacity=${s.opacity} display=${s.display}`;
  }));
  log.push('## Click Region, wait, click Communities, wait 1.2 s', ...st2.map((x) => '  ' + x), '');
  await page.screenshot({ path: path.join(__dirname, 'menu-second-opened-by-click.png') });
  // Accessible names of panel links
  const cdp = await page.context().newCDPSession(page);
  await fresh();
  await page.locator('button.droptrigger', { hasText: 'Riders' }).first().click(); await page.waitForTimeout(1000);
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const names = nodes.filter((n) => n.role && n.role.value === 'link' && !n.ignored).map((n) => n.name && n.name.value).filter((n) => /Overview|Discounted|Paying|Access/.test(n || ''));
  log.push('## Accessible names of Riders panel links (sample)', ...names.slice(0, 12).map((n) => `  ${JSON.stringify(n)}`));
  fs.writeFileSync(path.join(__dirname, 'nita-menu-followup.txt'), log.join('\n') + '\n');
  await browser.close();
})();
