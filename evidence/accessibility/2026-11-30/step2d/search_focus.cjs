// Step 2 part D (2026-11-30): focus style of the header search button (the arrow next to "Search"),
// reached with Tab from the search field, transitions disabled; plus the empty "#" links found without
// a visible focus indicator. Saves before/after screenshots and prints computed styles.
const path = require('path');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto('https://nita.illinois.gov/riders', { waitUntil: 'load' }); await p.waitForTimeout(2000);
  await p.addStyleTag({ content: '*, *::before, *::after { transition: none !important; }' });
  const area = p.locator('form.hidden.lg\\:block[action="/search"]');
  const btn = area.locator('button');
  const st = () => btn.evaluate((e) => { const s = getComputedStyle(e); return { label: e.getAttribute('aria-label') || e.innerText, outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`, shadow: s.boxShadow, border: `${s.borderTopStyle} ${s.borderTopWidth} ${s.borderTopColor}`, bg: s.backgroundColor }; });
  await area.screenshot({ path: path.join(__dirname, 'focus-shot-search-button--unfocused.png') });
  await p.locator('#search-bar').focus(); await p.keyboard.press('Tab');
  console.log('focused:', await btn.evaluate((e) => document.activeElement === e), JSON.stringify(await st()));
  await area.screenshot({ path: path.join(__dirname, 'focus-shot-search-button--focused.png') });
  await p.goto('https://nita.illinois.gov/region/how-system-working', { waitUntil: 'load' }); await p.waitForTimeout(1500);
  console.log('empty # links:', JSON.stringify(await p.$$eval('a[href="#"]', (as) => as.map((a) => ({ text: a.innerText.trim(), html: a.outerHTML.slice(0, 160), parent: a.parentElement.outerHTML.replace(/\s+/g, ' ').slice(0, 200), size: [a.getBoundingClientRect().width, a.getBoundingClientRect().height] })))));
  await b.close();
})();
