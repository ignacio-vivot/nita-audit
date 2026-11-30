// Step 2 part C (2026-11-30): images of text (1.4.5) and text alternatives in context.
// Collects every content image (outside header navigation and footer, rendered at least 120x80 px)
// on the sample pages at 1280x800, de-duplicates by file, and renders numbered contact sheets
// (images-sheet-<n>.png) so a reviewer can see which images contain text. Writes images.csv.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const urls = ['sample-nita.txt', 'sample-mtb.txt'].flatMap((f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(Boolean));
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const seen = new Map();
  for (const u of urls) {
    await p.goto(u, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2000);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });
    const imgs = await p.$$eval('img', (els) => els.map((e) => { const r = e.getBoundingClientRect(); return { src: e.currentSrc || e.src, alt: e.getAttribute('alt'), w: Math.round(r.width), h: Math.round(r.height), inFooter: !!e.closest('footer'), inNav: !!e.closest('nav'), link: e.closest('a') ? e.closest('a').getAttribute('href') : '' }; }));
    for (const i of imgs) {
      if (i.inFooter || i.inNav || i.w < 120 || i.h < 80 || !i.src) continue;
      const key = i.src.split('?')[0].replace(/_[a-zA-Z0-9]+\//, '/');
      if (!seen.has(key)) seen.set(key, { ...i, pages: [u] }); else seen.get(key).pages.push(u);
    }
  }
  const list = [...seen.values()].map((x, i) => ({ n: i + 1, ...x }));
  const csv = ['n,src,alt,width,height,link,pages', ...list.map((x) => [x.n, x.src, x.alt, x.w, x.h, x.link, x.pages.join(' ')].map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))].join('\n') + '\n';
  fs.writeFileSync(path.join(__dirname, 'images.csv'), csv);
  for (let s = 0; s < list.length; s += 24) {
    const chunk = list.slice(s, s + 24);
    const html = `<html><body style="margin:0;font:12px sans-serif;display:grid;grid-template-columns:repeat(4,320px);gap:8px;padding:8px;background:#ddd">${chunk.map((x) => `<div style="background:#fff;padding:4px"><b>#${x.n}</b> alt: ${String(x.alt).replace(/</g, '&lt;').slice(0, 70)}<br><img src="${x.src}" style="max-width:312px;max-height:220px"></div>`).join('')}</body></html>`;
    await p.setContent(html, { waitUntil: 'load' }); await p.waitForTimeout(1500);
    await p.screenshot({ path: path.join(__dirname, `images-sheet-${s / 24 + 1}.png`), fullPage: true });
  }
  console.log(`${list.length} unique content images, ${Math.ceil(list.length / 24)} sheets`);
  await b.close();
})();
