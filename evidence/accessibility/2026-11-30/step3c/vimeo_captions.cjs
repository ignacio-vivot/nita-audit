// Step 3 part C (2026-11-30): caption availability in the two Vimeo players on Ride Safe App, read from
// inside each player frame (the public config is domain-restricted). Records the player's text-track
// menu or CC button, any <track> elements, and the video title and duration. Also records which meeting
// the malformed "Watch" link on Meeting Materials belongs to. Output: vimeo-captions.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`Vimeo captions, ${new Date().toISOString()}, Chrome ${browser.version()}`, ''];
  await page.goto('https://nita.illinois.gov/safety/app', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(5000);
  for (const f of page.frames().filter((fr) => /player\.vimeo\.com/.test(fr.url()))) {
    const info = await f.evaluate(() => {
      const cfg = window.playerConfig || (window.vimeo && window.vimeo.config) || null;
      const tracks = cfg && cfg.request ? cfg.request.text_tracks : undefined;
      const cc = [...document.querySelectorAll('button, [role=button], [aria-label]')].map((b) => b.getAttribute('aria-label') || b.innerText || '').filter((t) => /caption|subtit|\bcc\b/i.test(t));
      return { title: cfg && cfg.video ? cfg.video.title : document.title, duration: cfg && cfg.video ? cfg.video.duration : '', tracks: tracks === undefined ? 'config not readable' : JSON.stringify((tracks || []).map((t) => `${t.lang} ${t.kind} ${t.label}`)), ccControls: cc, trackEls: document.querySelectorAll('track').length };
    }).catch((e) => ({ error: e.message.split('\n')[0] }));
    log.push(`${f.url().split('?')[0]}: ${JSON.stringify(info)}`);
  }
  await page.goto('https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(3000);
  const ctx = await page.evaluate(() => { const a = document.querySelector('a[href="http://bBYSGRLeg4Y"]'); if (!a) return 'not found'; let c = a; for (let i = 0; i < 6 && c; i++) { c = c.parentElement; if (c && /\d{4}/.test(c.innerText) && c.innerText.length > 30) break; } return `link text "${a.innerText.trim()}"; card text: ${c ? c.innerText.replace(/\s+/g, ' ').trim().slice(0, 160) : ''}`; });
  log.push('', `Malformed Watch link on Meeting Materials: ${ctx}`);
  fs.writeFileSync(path.join(__dirname, 'vimeo-captions.txt'), log.join('\n') + '\n'); console.log(log.join('\n'));
  await browser.close();
})();
