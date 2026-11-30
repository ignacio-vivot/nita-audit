// Step 2 part C (2026-11-30): text contrast on every blog tag archive in the 2026-11-19 baseline
// (78 URLs, tag-archives.txt). For each page: the H1, breadcrumb, first post title, date, and excerpt
// with their text color, the effective background color behind them, and the contrast ratio; also
// the number of post cards. Writes tag-archives.csv. Desktop 1280x800.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const urls = fs.readFileSync(path.join(__dirname, 'tag-archives.txt'), 'utf8').split('\n').filter(Boolean);
function probe() {
  const parse = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
  const bgOf = (e) => { for (let x = e; x; x = x.parentElement) { const s = getComputedStyle(x); if (s.backgroundImage !== 'none' && !x.matches('body')) return { img: true, c: parse(s.backgroundColor) }; const c = parse(s.backgroundColor); if (c.length && (c[3] === undefined || c[3] > 0.5)) return { c }; } return { c: [255, 255, 255] }; };
  const item = (e) => { if (!e) return null; const s = getComputedStyle(e); const b = bgOf(e); return { text: e.innerText.replace(/\s+/g, ' ').trim().slice(0, 50), color: s.color, bg: `rgb(${b.c.slice(0, 3).join(', ')})${b.img ? ' +image' : ''}`, ratio: ratio(parse(s.color), b.c) }; };
  const main = document.querySelector('main');
  const cards = [...document.querySelectorAll('h2, h3')].filter((h) => !h.closest('footer') && h.innerText.trim());
  return { h1: item(document.querySelector('h1')), breadcrumbLast: item(main && main.querySelector('ul li:last-child, ul')), firstPostTitle: item(cards[0]), cardCount: cards.length };
}
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const rows = [];
  for (const u of urls) {
    try { await p.goto(u, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(800); const r = await p.evaluate(probe); rows.push({ url: u, h1: r.h1 && r.h1.text, h1Color: r.h1 && r.h1.color, h1Bg: r.h1 && r.h1.bg, h1Ratio: r.h1 && r.h1.ratio, firstTitle: r.firstPostTitle && r.firstPostTitle.text, titleColor: r.firstPostTitle && r.firstPostTitle.color, titleBg: r.firstPostTitle && r.firstPostTitle.bg, titleRatio: r.firstPostTitle && r.firstPostTitle.ratio, headingsOutsideFooter: r.cardCount }); }
    catch (e) { rows.push({ url: u, h1: 'ERROR ' + e.message.split('\n')[0] }); }
  }
  const k = Object.keys(rows.find((r) => r.h1Color) || rows[0]);
  fs.writeFileSync(path.join(__dirname, 'tag-archives.csv'), [k.join(','), ...rows.map((r) => k.map((x) => `"${String(r[x] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n') + '\n');
  await b.close();
})();
