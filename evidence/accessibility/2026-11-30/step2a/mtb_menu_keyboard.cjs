// Step 2 part A (2026-11-30): keyboard and accessibility-tree behavior of the My Transit Benefit
// header menu, where axe reports links nested inside <button> elements (nested-interactive).
// Tabs from the top of the homepage through the first 12 focus stops and records each one,
// then presses Enter on the first menu item and records the URL and aria-expanded state.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const url = 'https://www.mytransitbenefit.com/';
  await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(2000);
  const out = [`MTB header keyboard check, ${new Date().toISOString()}, Chrome ${b.version()}, 1280x800`, ''];
  out.push('Accessibility tree of the header navigation (Playwright ariaSnapshot):');
  out.push(await p.locator('header, nav').first().ariaSnapshot());
  out.push('', 'Tab sequence:');
  for (let i = 1; i <= 12; i++) {
    await p.keyboard.press('Tab');
    out.push(`${i}. ` + await p.evaluate(() => {
      const e = document.activeElement;
      return `${e.tagName.toLowerCase()} "${(e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 40)}"` +
        (e.closest('button.droptrigger') && e.tagName !== 'BUTTON' ? ' [inside droptrigger button]' : '') +
        (e.matches('button.droptrigger') ? ` [droptrigger, aria-expanded=${e.getAttribute('aria-expanded')}]` : '');
    }));
  }
  await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(1500);
  await p.locator('button.droptrigger').first().focus();
  await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
  out.push('', `Enter on first droptrigger button: now at ${p.url()}; aria-expanded=${await p.locator('button.droptrigger').first().getAttribute('aria-expanded').catch(() => 'n/a')}`);
  fs.writeFileSync(path.join(__dirname, 'live-confirmation', 'mtb-menu-keyboard.txt'), out.join('\n') + '\n');
  await b.close();
})();
