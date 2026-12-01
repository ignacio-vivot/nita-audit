// Step 3 part C (2026-11-30): on Contact, where the sentences that point to "the form to the right" and
// "the form above" sit (which tab panel, visible or hidden), and where the Contact form is, at 1280 and
// 375 px. Output: contact-position.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const log = [`Contact page positional instructions, ${new Date().toISOString()}, Chrome ${browser.version()}`, ''];
  for (const w of [1280, 375]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.goto('https://nita.illinois.gov/contact', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    const r = await page.evaluate(() => {
      const form = document.getElementById('long-form'); const fr = form.getBoundingClientRect();
      const ps = [...document.querySelectorAll('p, li, div')].filter((e) => e.childElementCount <= 3 && /form to the right|form above/i.test(e.innerText || '') && !(e.querySelector('p')));
      return ps.map((p) => { const r = p.getBoundingClientRect(); const panel = p.closest('[class*="tab"], [id], section'); const tabDiv = p.closest('.hidden') || (getComputedStyle(p).display === 'none' ? p : null);
        let hidden = false; for (let e = p; e; e = e.parentElement) if (getComputedStyle(e).display === 'none') hidden = true;
        let label = ''; const pane = p.closest('[id]'); if (pane) { const t = document.querySelector(`[data-target="#${pane.id}"], [data-target="${pane.id}"]`); label = t ? t.innerText.trim() : ''; }
        return `"${p.innerText.replace(/\s+/g, ' ').trim().slice(0, 140)}" — in panel #${pane ? pane.id : '?'}${label ? ` (tab “${label}”)` : ''}, hidden=${hidden}, text box x=${Math.round(r.x)} y=${Math.round(r.y + scrollY)}; form x=${Math.round(fr.x)} y=${Math.round(fr.y + scrollY)} w=${Math.round(fr.width)}`; });
    });
    log.push(`## ${w} px`, ...[...new Set(r)].map((x) => '  ' + x), '');
    await page.close();
  }
  fs.writeFileSync(path.join(__dirname, 'contact-position.txt'), log.join('\n') + '\n'); console.log(log.join('\n'));
  await browser.close();
})();
