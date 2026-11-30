// Step 2 part C (2026-11-30): what the CTA tag archive shows at desktop and mobile widths, to check
// the white-on-white text that axe-core and the pixel analysis report (1:1).
const path = require('path');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  for (const [name, vp] of [['desktop', { width: 1280, height: 800 }], ['mobile', { width: 375, height: 812 }]]) {
    const p = await b.newPage({ viewport: vp });
    await p.goto('https://nita.illinois.gov/blog/tags/cta', { waitUntil: 'load' }); await p.waitForTimeout(3000);
    await p.screenshot({ path: path.join(__dirname, 'screenshots', `tag-archive-cta--${name}.jpg`), type: 'jpeg', quality: 60, fullPage: false });
    const info = await p.evaluate(() => { const h = [...document.querySelectorAll('h1, h2, h3')].slice(0, 3).map((e) => { let bg = ''; let bi = ''; for (let x = e; x; x = x.parentElement) { const s = getComputedStyle(x); if (!bi && s.backgroundImage !== 'none') bi = s.backgroundImage.slice(0, 120); if (!bg && !/, 0\)$/.test(s.backgroundColor)) bg = s.backgroundColor + ' on ' + x.tagName + '.' + x.className.toString().slice(0, 60); } return { text: e.innerText.slice(0, 50), color: getComputedStyle(e).color, bg, bi }; }); return h; });
    console.log(name, JSON.stringify(info, null, 1));
    await p.close();
  }
  await b.close();
})();
