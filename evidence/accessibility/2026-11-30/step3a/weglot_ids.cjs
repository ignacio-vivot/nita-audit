// Step 3 part A (2026-11-30): do the Weglot switcher's aria-controls targets exist (closed and open)?
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto('https://nita.illinois.gov/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(3500);
  const check = () => page.evaluate(() => ['language-list', 'weglot-listbox'].map((id) => `${id}: ${document.getElementById(id) ? 'exists' : 'missing'}`).join('; ') + `; listbox id="${document.querySelector('.weglot_switcher [role=listbox]').id}"`);
  const out = [`Weglot aria-controls targets, ${new Date().toISOString()}`, `closed: ${await check()}`];
  await page.focus('.weglot_switcher'); await page.keyboard.press('Enter'); await page.waitForTimeout(600);
  out.push(`open: ${await check()}`);
  fs.writeFileSync(path.join(__dirname, 'weglot-ids.txt'), out.join('\n') + '\n'); console.log(out.join('\n'));
  await browser.close();
})();
