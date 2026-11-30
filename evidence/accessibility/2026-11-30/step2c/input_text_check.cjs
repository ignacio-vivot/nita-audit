// Step 2 part C (2026-11-30): text typed into the blog newsletter fields and the Ride Safe hero.
// Types sample text into the newsletter fields (no submission), records the computed text and
// background colors, and screenshots the fields; screenshots the Ride Safe App hero at desktop width.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const out = [`Input text check, ${new Date().toISOString()}, Chrome ${b.version()}`];
  await p.goto('https://nita.illinois.gov/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide', { waitUntil: 'load' }); await p.waitForTimeout(2500);
  for (const [sel, txt] of [['#mce-EMAIL', 'name@example.com'], ['#mce-FNAME', 'Alex'], ['#mce-LNAME', 'Rivera']]) {
    await p.fill(sel, txt);
    out.push(sel + ' ' + JSON.stringify(await p.$eval(sel, (e) => { const s = getComputedStyle(e); return { color: s.color, background: s.backgroundColor, value: e.value }; })));
  }
  await p.locator('#mce-EMAIL').locator('xpath=ancestor::form[1]').screenshot({ path: path.join(__dirname, 'screenshots', 'newsletter-typed.png') });
  await p.goto('https://nita.illinois.gov/safety/app', { waitUntil: 'load' }); await p.waitForTimeout(2500);
  await p.screenshot({ path: path.join(__dirname, 'screenshots', 'ride-safe-hero--desktop.jpg'), type: 'jpeg', quality: 65 });
  out.push('Ride Safe text-button: ' + JSON.stringify(await p.$eval('a.border-2', (e) => { const s = getComputedStyle(e); return { color: s.color, bg: s.backgroundColor, border: s.borderColor, href: e.getAttribute('href') }; })));
  fs.writeFileSync(path.join(__dirname, 'input-text-check.txt'), out.join('\n') + '\n');
  console.log(out.join('\n'));
  await b.close();
})();
