// Step 3 part C (2026-11-30): incoming UX observations.
// 1) UX-NITA-022: in the Riders mega-menu panel, color of sub-page links (e.g. "Registration Sites") vs the
//    description text and titles, underline, and contrast between link and text colors (1.4.1 needs 3:1
//    plus another cue on hover/focus when color alone distinguishes a link).
// 2) UX-NITA-029: the "Text 312.313.9015" controls on Ride Safe App: href, accessible name.
// 3) UX-MTB-001: the text before and after the ArcGIS map on Employers (does text convey the map's content?).
// Output: incoming-checks.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const lum = (rgb) => { const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`Incoming UX observations, ${new Date().toISOString()}, Chrome ${browser.version()}`, ''];
  await page.goto('https://nita.illinois.gov/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  await page.locator('button.droptrigger', { hasText: 'Riders' }).first().click(); await page.waitForTimeout(1000);
  const m = await page.evaluate(() => {
    const d = [...document.querySelectorAll('.dropitem')].find((x) => getComputedStyle(x).display !== 'none');
    const bg = getComputedStyle(d).backgroundColor;
    const desc = d.querySelector('span'); const title = d.querySelector('p');
    const subs = [...d.querySelectorAll('a')].filter((a) => !a.querySelector('p') && a.innerText.trim());
    return { bg, desc: desc ? { t: desc.innerText.trim().slice(0, 40), c: getComputedStyle(desc).color } : null, title: title ? getComputedStyle(title).color : '', subs: subs.map((a) => ({ t: a.innerText.trim(), c: getComputedStyle(a).color, u: getComputedStyle(a).textDecorationLine, html: a.outerHTML.slice(0, 160) })) };
  });
  log.push('## UX-NITA-022, Riders panel', `background ${m.bg}; title color ${m.title}; description "${m.desc && m.desc.t}" color ${m.desc && m.desc.c} (${m.desc && ratio(m.desc.c, m.bg)}:1 on background)`);
  m.subs.forEach((s) => log.push(`  sub-link "${s.t}": color ${s.c} (${ratio(s.c, m.bg)}:1 on background; ${m.desc ? ratio(s.c, m.desc.c) : ''}:1 against the description color) underline=${s.u} — ${s.html}`));
  await page.goto('https://nita.illinois.gov/safety/app', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const t = await page.evaluate(() => [...document.querySelectorAll('a')].filter((a) => /312\.?313\.?9015/.test(a.innerText + a.href)).map((a) => `"${a.innerText.replace(/\s+/g, ' ').trim()}" href=${a.getAttribute('href')} aria-label=${a.getAttribute('aria-label')}`));
  log.push('', '## UX-NITA-029, Ride Safe App', ...t.map((x) => '  ' + x));
  await page.goto('https://www.mytransitbenefit.com/employers', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const a = await page.evaluate(() => { const f = document.querySelector('iframe[src*="arcgis"]'); if (!f) return 'no map'; let c = f.parentElement; while (c && c.innerText.trim().length < 200) c = c.parentElement;
    return `iframe title="${f.title}"; surrounding text: ${c.innerText.replace(/\s+/g, ' ').trim().slice(0, 700)}`; });
  log.push('', '## UX-MTB-001, Employers map', '  ' + a);
  fs.writeFileSync(path.join(__dirname, 'incoming-checks.txt'), log.join('\n') + '\n'); console.log(log.join('\n'));
  await browser.close();
})();
