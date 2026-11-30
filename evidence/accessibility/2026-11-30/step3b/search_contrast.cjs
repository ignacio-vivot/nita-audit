// Step 3 part B (2026-11-30): search results page structure (Google Programmable Search) and the
// contrast of the CSS required-field asterisks. GET requests only; nothing is submitted.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const lum = (rgb) => { const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const cdp = await page.context().newCDPSession(page);
  const log = [`Search results and asterisk contrast, ${new Date().toISOString()}, Chrome ${browser.version()}`, ''];
  await page.goto('https://nita.illinois.gov/search?q=fare', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(5000);
  const s = await page.evaluate(() => {
    const gsc = document.querySelector('.gsc-results, .gsc-control-cse, [class*="gsc"]');
    const results = [...document.querySelectorAll('.gsc-webResult .gs-title a.gs-title, .gsc-result a.gs-title')];
    const count = document.querySelector('.gsc-result-info');
    return { gsc: !!gsc, results: results.length, firstTitles: results.slice(0, 4).map((a) => a.innerText.trim().slice(0, 60)), count: count ? count.innerText.trim() : 'none',
      searchBoxes: [...document.querySelectorAll('input[type=search], input.gsc-input, input[name=search]')].filter((i) => i.getBoundingClientRect().width > 0).map((i) => `${i.id || i.name} value="${i.value}" aria-label=${i.getAttribute('aria-label')} title=${i.getAttribute('title')}`),
      title: document.title, headings: [...document.querySelectorAll('h1,h2')].filter((h) => !h.closest('header,footer,.dropitem,#mobilenav')).map((h) => `${h.tagName} ${h.innerText.trim().slice(0, 40)}`).slice(0, 6) };
  });
  log.push(`## Search results for "fare": ${JSON.stringify(s, null, 1)}`);
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const links = nodes.filter((n) => !n.ignored && n.role && n.role.value === 'link' && n.name && /fare/i.test(n.name.value)).slice(0, 5).map((n) => n.name.value.slice(0, 80));
  log.push(`Links mentioning "fare" in the accessibility tree: ${JSON.stringify(links)}`, '');
  await page.screenshot({ path: path.join(__dirname, 'search-fare.png') });
  for (const u of ['https://www.mytransitbenefit.com/employers', 'https://nita.illinois.gov/transit-funding/2027-regional-transit-budget']) {
    await page.goto(u, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    const r = await page.evaluate(() => [...document.querySelectorAll('form label.required')].map((l) => { const bg = (e) => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c && !c.endsWith(', 0)') && c !== 'transparent') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; };
      return { t: l.innerText.trim(), c: getComputedStyle(l, '::after').color, bg: bg(l), fs: getComputedStyle(l, '::after').fontSize, fw: getComputedStyle(l, '::after').fontWeight }; }));
    log.push(`## Asterisks on ${u}`, ...r.map((x) => `  ${x.t}: ${x.c} on ${x.bg} = ${ratio(x.c, x.bg)}:1 (${x.fs}, weight ${x.fw})`));
  }
  fs.writeFileSync(path.join(__dirname, 'search-contrast.txt'), log.join('\n') + '\n');
  await browser.close();
})();
