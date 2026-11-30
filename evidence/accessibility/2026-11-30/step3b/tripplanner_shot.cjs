// Step 3 part B (2026-11-30): screenshot of the whole trip planner block after an empty submit, and the
// message's position relative to the Submit button. Off-site navigation and non-GET requests aborted.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.route('**/*', (route) => { const r = route.request(); const u = new URL(r.url());
    return (r.method() !== 'GET' || (r.isNavigationRequest() && r.frame() === page.mainFrame() && u.host !== 'nita.illinois.gov')) ? route.abort() : route.continue(); });
  await page.goto('https://nita.illinois.gov/riders/how-to-ride', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const before = await page.evaluate(() => { const e = document.getElementById('error'); return e ? `present before submit: display=${getComputedStyle(e).display}, text="${e.innerText.trim()}"` : 'absent before submit'; });
  await page.focus('#tripPlanner button[type=submit]'); await page.keyboard.press('Enter'); await page.waitForTimeout(1500);
  const pos = await page.evaluate(() => { const e = document.getElementById('error'); const b = document.querySelector('#tripPlanner button[type=submit]'); const re = e.getBoundingClientRect(); const rb = b.getBoundingClientRect();
    return `message top=${Math.round(re.top)} button bottom=${Math.round(rb.bottom)}; message is ${re.top >= rb.bottom ? 'below' : 'above'} the button; DOM order: ${b.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING ? 'after the button' : 'before the button'}`; });
  await page.locator('#tripPlanner').evaluate((f) => f.parentElement.setAttribute('data-probe', 'tp'));
  await page.locator('[data-probe=tp]').screenshot({ path: path.join(__dirname, 'tripplanner-empty-block.png') });
  fs.writeFileSync(path.join(__dirname, 'tripplanner-position.txt'), `Trip planner message, ${new Date().toISOString()}\nBefore: ${before}\nAfter empty submit: ${pos}\n`);
  console.log(fs.readFileSync(path.join(__dirname, 'tripplanner-position.txt'), 'utf8'));
  await browser.close();
})();
