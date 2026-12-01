// Step 3 part C (2026-11-30): what text sits next to the My Transit Benefit content icons (Apply, Doing
// Business, Fare Integration, Transit Funding) and on which pages. Output: mtb-icon-context.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`MTB icon context, ${new Date().toISOString()}`, ''];
  for (const p of ['', 'behind-the-benefits', 'employees', 'employers']) {
    await page.goto(`https://www.mytransitbenefit.com/${p}`, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2000);
    const r = await page.evaluate(() => [...document.querySelectorAll('img[src*="/icons/"]')].filter((i) => !i.closest('header, nav, footer, #mobilenav') && i.getBoundingClientRect().width > 0).map((i) => {
      let c = i.parentElement; while (c && (c.innerText || '').trim().length < 20) c = c.parentElement;
      return `alt="${i.alt}" -> nearby text: "${(c ? c.innerText : '').replace(/\s+/g, ' ').trim().slice(0, 140)}"`; }));
    if (r.length) log.push(`## /${p}`, ...r.map((x) => '  ' + x));
  }
  fs.writeFileSync(path.join(__dirname, 'mtb-icon-context.txt'), log.join('\n') + '\n'); console.log(log.join('\n'));
  await browser.close();
})();
