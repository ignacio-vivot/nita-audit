// Step 3 part A (2026-11-30): after opening the video lightbox on Accessible transit with Enter, how many
// Tab presses until focus enters the lightbox (the YouTube player), and does Shift+Tab from the trigger
// get there faster? Output: video-modal-reach.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`Video lightbox reachability, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`];
  for (const key of ['Tab', 'Shift+Tab']) {
    await page.goto('https://nita.illinois.gov/riders/accessible-transit', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    await page.focus('a[data-fslightbox]'); await page.keyboard.press('Enter'); await page.waitForTimeout(2500);
    let i = 1; let inBox = false; let last = '';
    for (; i <= 200; i++) {
      await page.keyboard.press(key);
      const r = await page.evaluate(() => { const c = document.querySelector('.fslightbox-container'); const a = document.activeElement; return { inBox: !!(c && c.contains(a)), d: `${a.tagName.toLowerCase()} "${(a.innerText || a.title || '').trim().slice(0, 30)}"` }; });
      if (r.inBox) { inBox = true; last = r.d; break; }
    }
    log.push(`${key}: ${inBox ? `focus entered the lightbox after ${i} presses (${last})` : 'did not enter the lightbox in 200 presses'}`);
  }
  fs.writeFileSync(path.join(__dirname, 'video-modal-reach.txt'), log.join('\n') + '\n'); console.log(log.join('\n'));
  await browser.close();
})();
