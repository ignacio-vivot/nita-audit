// Step 2 part D (2026-11-30): focus style of the footer form's Submit button with CSS transitions
// disabled: computed styles focused (reached with Tab) versus unfocused, and screenshots of both.
const path = require('path');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto('https://nita.illinois.gov/riders', { waitUntil: 'load' }); await p.waitForTimeout(2000);
  await p.addStyleTag({ content: '*, *::before, *::after { transition: none !important; }' });
  const btn = p.locator('#footer-form button[type=submit]');
  await btn.scrollIntoViewIfNeeded();
  const st = () => btn.evaluate((e) => { const s = getComputedStyle(e); return { outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`, shadow: s.boxShadow, border: `${s.borderTopStyle} ${s.borderTopWidth} ${s.borderTopColor}`, bg: s.backgroundColor }; });
  console.log('unfocused', JSON.stringify(await st()));
  await btn.screenshot({ path: path.join(__dirname, 'focus-shot-footer-submit-notransition--unfocused.png') });
  await p.locator('#formCheckbox').focus(); await p.keyboard.press('Tab');
  console.log('focused?', await btn.evaluate((e) => document.activeElement === e), JSON.stringify(await st()));
  await btn.screenshot({ path: path.join(__dirname, 'focus-shot-footer-submit-notransition--focused.png') });
  await b.close();
})();
