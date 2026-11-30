// Step 2 part C (2026-11-30): targeted screenshots of the clipped and overflowing elements found by
// visual_check.cjs, for the evidence and for human review.
const path = require('path');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const N = 'https://nita.illinois.gov';
const SPACING_CSS = `*, *::before, *::after { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }`;
const shots = [
  ['improving-table--reflow320', `${N}/transit-funding/improving-the-system`, 320, 'table', null],
  ['improving-table--zoom200', `${N}/transit-funding/improving-the-system`, 640, 'table', null, 2],
  ['access-to-transit-table--reflow320', `${N}/communities/access-to-transit-program`, 320, 'table', null],
  ['budget-highlights--reflow320', `${N}/transit-funding/2027-regional-transit-budget`, 320, 'table >> nth=1', null],
  ['ride-safe-hero--reflow320', `${N}/safety/app`, 320, 'h1', null],
  ['footer-social--reflow320', `${N}/riders`, 320, 'footer a[href*="tiktok"] >> xpath=..', null],
  ['pension-banner--base', `${N}/about-nita/boards-and-committees/pension-committee`, 1280, 'header .bg-nitalightblue-500', null],
  ['pension-banner--spacing', `${N}/about-nita/boards-and-committees/pension-committee`, 1280, 'header .bg-nitalightblue-500', SPACING_CSS],
  ['how-to-ride-banner--spacing', `${N}/riders/how-to-ride`, 1280, 'header .bg-nitalightblue-500', SPACING_CSS],
  ['mtb-employers-clipped--reflow320', 'https://www.mytransitbenefit.com/employers', 320, 'text=New law requires employers', null],
];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  for (const [id, url, w, sel, css, dsf] of shots) {
    const p = await b.newPage({ viewport: { width: w, height: w === 320 ? 640 : 800 }, deviceScaleFactor: dsf || 1 });
    try {
      await p.goto(url, { waitUntil: 'load', timeout: 60000 }); if (css) await p.addStyleTag({ content: css }); await p.waitForTimeout(2500);
      const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded();
      const box = await el.boundingBox();
      const vp = p.viewportSize();
      await p.screenshot({ path: path.join(__dirname, 'screenshots', `crop-${id}.png`), clip: { x: 0, y: Math.max(0, box.y - 20), width: vp.width, height: Math.min(Math.max(box.height + 40, 200), 900) } });
      console.log('ok', id);
    } catch (e) { console.log('ERR', id, e.message.split('\n')[0]); }
    await p.close();
  }
  await b.close();
})();
