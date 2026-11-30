// Step 2 part D (2026-11-30): screenshots of keyboard focus on the controls whose focus style showed no
// visible change (footer form fields and Submit button, a How to ride map selector) and, for comparison,
// a link with the browser's default focus ring. Each control is reached with the Tab key from the
// element before it, so :focus-visible styles apply. Saves focus-shot-*.png pairs (unfocused/focused).
const path = require('path');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const N = 'https://nita.illinois.gov';
const shots = [
  ['footer-first-name', `${N}/riders`, '#formFirstName', 'form'],
  ['footer-submit', `${N}/riders`, '#footer-form button[type=submit]', 'form'],
  ['map-select', `${N}/riders/how-to-ride`, 'select.map-select >> nth=0', null],
  ['footer-link-default-ring', `${N}/riders`, 'footer a[href*="facebook"]', null],
  ['content-link', `${N}/riders/paying-for-your-ride`, 'main a[href], .prose-lg a[href] >> nth=0', null],
];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  for (const [id, url, sel, area] of shots) {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(2000);
    const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded();
    const target = area ? el.locator(`xpath=ancestor::${area}[1]`) : el;
    await target.screenshot({ path: path.join(__dirname, `focus-shot-${id}--unfocused.png`) });
    await el.evaluate((e) => { const prev = [...document.querySelectorAll('a[href], button, input, select, textarea')].filter((x) => (x.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) && x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden').pop(); prev && prev.focus(); });
    await p.keyboard.press('Tab'); await p.waitForTimeout(300);
    const ok = await el.evaluate((e) => document.activeElement === e);
    await target.screenshot({ path: path.join(__dirname, `focus-shot-${id}--focused.png`) });
    console.log(id, 'focused via Tab:', ok);
    await p.close();
  }
  await b.close();
})();
