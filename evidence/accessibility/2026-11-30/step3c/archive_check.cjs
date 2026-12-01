// Step 3 part C (2026-11-30): the blog "Archive" listing (/blog/archive): H1 and post-title colors against
// their background, any text that identifies the area as archived, and a screenshot. Also an old post
// (2016) for an archive notice. Output: archive-check.txt, archive-listing.png.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const lum = (rgb) => { const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`Blog archive, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`, ''];
  for (const u of ['https://nita.illinois.gov/blog/archive', 'https://nita.illinois.gov/blog/2016/12/15/rta-sub-regional-maps-bring-transit-home']) {
    await page.goto(u, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    const r = await page.evaluate(() => {
      const bg = (e) => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c && !c.endsWith(', 0)') && c !== 'transparent') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; };
      const h1 = document.querySelector('h1');
      const titles = [...document.querySelectorAll('main h2, main h3, h2 a, h3 a')].filter((e) => !e.closest('header, footer, .dropitem, #mobilenav')).slice(0, 3);
      const body = document.body.innerText;
      return { h1: h1 ? { t: h1.innerText.trim(), c: getComputedStyle(h1).color, b: bg(h1) } : null, titles: titles.map((e) => ({ t: e.innerText.trim().slice(0, 60), c: getComputedStyle(e).color, b: bg(e) })),
        archiveWords: (body.match(/[^.\n]*\b(archiv\w*|historical|no longer (current|updated)|for reference)\b[^.\n]*/gi) || []).filter((s) => !/^\s*Archive\s*$/.test(s)).slice(0, 5) };
    });
    log.push(`## ${u}`, `H1: ${r.h1 ? `"${r.h1.t}" ${r.h1.c} on ${r.h1.b} = ${ratio(r.h1.c, r.h1.b)}:1` : 'none'}`);
    r.titles.forEach((t) => log.push(`  heading "${t.t}": ${t.c} on ${t.b} = ${ratio(t.c, t.b)}:1`));
    log.push(`  text identifying archived content: ${r.archiveWords.length ? r.archiveWords.map((s) => JSON.stringify(s.trim().slice(0, 120))).join(' | ') : 'none'}`, '');
    if (u.endsWith('/archive')) await page.screenshot({ path: path.join(__dirname, 'archive-listing.png') });
  }
  fs.writeFileSync(path.join(__dirname, 'archive-check.txt'), log.join('\n') + '\n'); console.log(log.join('\n'));
  await browser.close();
})();
