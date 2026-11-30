// Step 2 part C (2026-11-30): homepage carousel indicator dots (1.4.11 non-text contrast, state).
// Records each indicator button's size, colors (inactive and active), accessible name, and the
// background behind it, and saves a screenshot of the indicator area.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto('https://nita.illinois.gov/', { waitUntil: 'load' }); await p.waitForTimeout(3000);
  const dots = await p.$$eval('header button, header [role=button], header [role=tab]', (els) => els.map((e) => {
    const s = getComputedStyle(e), r = e.getBoundingClientRect();
    let bg = null; for (let x = e.parentElement; x; x = x.parentElement) { const c = getComputedStyle(x).backgroundColor; if (c && !/, 0\)$/.test(c) && c !== 'transparent') { bg = c; break; } }
    return { html: e.outerHTML.replace(/\s+/g, ' ').slice(0, 220), name: e.getAttribute('aria-label') || e.innerText.trim(), current: e.getAttribute('aria-current') || e.getAttribute('aria-selected') || e.getAttribute('aria-pressed'), w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x), y: Math.round(r.y), bgColor: s.backgroundColor, border: s.borderColor + ' ' + s.borderWidth, behind: bg, visible: r.width > 0 && r.height > 0 };
  }));
  fs.writeFileSync(path.join(__dirname, 'carousel-dots.json'), JSON.stringify(dots, null, 1));
  const vis = dots.filter((d) => d.visible && d.w < 40);
  if (vis.length) { const xs = vis.map((d) => d.x), ys = vis.map((d) => d.y); await p.screenshot({ path: path.join(__dirname, 'screenshots', 'carousel-dots.png'), clip: { x: Math.min(...xs) - 30, y: Math.min(...ys) - 30, width: Math.max(...xs) - Math.min(...xs) + 90, height: 80 } }); }
  console.log(JSON.stringify(dots.filter((d) => d.visible), null, 1).slice(0, 2500));
  await b.close();
})();
