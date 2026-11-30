// Step 2 part C (2026-11-30): non-text contrast (1.4.11) and links distinguished only by color (1.4.1).
// Desktop 1280x800, sample pages. For each visible form control and button-like control without text
// (carousel dots), records the border color and width on each side, the control's own background, and
// the effective background behind it, with WCAG contrast ratios. For each link inside a paragraph or
// list item, records whether it is underlined and the contrast between link color and the surrounding
// text color (WCAG technique G183 asks for 3:1 plus a non-color cue on focus and hover).
// Writes nontext.csv and links-in-text.csv.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const urls = ['sample-nita.txt', 'sample-mtb.txt'].flatMap((f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(Boolean));
function collect() {
  const parse = (c) => { const m = (c || '').match(/[\d.]+/g); if (!m) return null; return { r: +m[0], g: +m[1], b: +m[2], a: m[3] === undefined ? 1 : +m[3] }; };
  const lum = ({ r, g, b }) => [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (x, y) => { const [a, b] = [lum(x), lum(y)].sort((p, q) => q - p); return +((a + 0.05) / (b + 0.05)).toFixed(2); };
  const bgOf = (e) => { for (let x = e; x; x = x.parentElement) { const s = getComputedStyle(x); if (s.backgroundImage !== 'none') return { img: true, c: parse(s.backgroundColor) }; const c = parse(s.backgroundColor); if (c && c.a > 0.5) return { c }; } return { c: { r: 255, g: 255, b: 255, a: 1 } }; };
  const hex = (c) => c ? '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('') + (c.a < 1 ? `@${c.a}` : '') : '';
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const region = (e) => (e.closest('footer') ? 'footer' : e.closest('header') ? 'header' : e.closest('nav') ? 'nav' : 'content');
  const controls = [...document.querySelectorAll('input:not([type=hidden]), select, textarea, [class*="indicator"], [data-carousel-slide-to], .carousel button, button[aria-label*="slide" i]')].filter(vis).map((e) => {
    const s = getComputedStyle(e); const parentBg = bgOf(e.parentElement); const own = parse(s.backgroundColor);
    const sides = ['Top', 'Right', 'Bottom', 'Left'].map((k) => ({ w: parseFloat(s[`border${k}Width`]), c: parse(s[`border${k}Color`]) }));
    const b = sides.find((x) => x.w > 0 && x.c && x.c.a > 0);
    const behind = parentBg.c;
    return {
      region: region(e), tag: e.tagName.toLowerCase(), type: e.type || '', id: e.id || '', cls: (e.className || '').toString().slice(0, 60),
      label: e.getAttribute('aria-label') || (e.labels && e.labels[0] ? e.labels[0].innerText.trim().slice(0, 30) : ''),
      borderWidth: b ? b.w : 0, borderColor: hex(b && b.c), ownBg: hex(own), behind: hex(behind), behindIsImage: !!parentBg.img,
      borderVsBehind: b ? ratio(b.c, behind) : null,
      ownBgVsBehind: own && own.a > 0.5 ? ratio(own, behind) : null,
      boxShadow: s.boxShadow !== 'none' ? s.boxShadow.slice(0, 60) : '',
    };
  });
  const links = [...document.querySelectorAll('p a[href], li a[href]')].filter(vis).filter((a) => !a.closest('nav, header, footer') && (a.innerText || '').trim().length > 1).map((a) => {
    const s = getComputedStyle(a); const block = a.closest('p, li'); const ps = getComputedStyle(block);
    const lc = parse(s.color), tc = parse(ps.color); const otherText = (block.innerText || '').replace(a.innerText, '').trim().length > 3;
    const underline = /underline/.test(s.textDecorationLine) || /underline/.test(getComputedStyle(a.parentElement).textDecorationLine) || parseFloat(s.borderBottomWidth) > 0;
    return { text: a.innerText.trim().slice(0, 50), href: a.getAttribute('href').slice(0, 80), underline, linkColor: hex(lc), textColor: hex(tc), linkVsText: ratio(lc, tc), fontWeightLink: s.fontWeight, fontWeightText: ps.fontWeight, hasSurroundingText: otherText };
  });
  return { controls, links };
}
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const C = [], L = [];
  for (const u of urls) {
    const p = await ctx.newPage();
    try { await p.goto(u, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2500); const r = await p.evaluate(collect); r.controls.forEach((x) => C.push({ url: u, ...x })); r.links.forEach((x) => L.push({ url: u, ...x })); console.log(`${u}: ${r.controls.length} controls, ${r.links.length} links in text`); }
    catch (e) { console.log(`${u}: ERROR ${e.message.split('\n')[0]}`); }
    await p.close();
  }
  const csv = (rows) => { const k = Object.keys(rows[0]); return [k.join(','), ...rows.map((r) => k.map((x) => `"${String(r[x] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n') + '\n'; };
  fs.writeFileSync(path.join(__dirname, 'nontext.csv'), csv(C)); fs.writeFileSync(path.join(__dirname, 'links-in-text.csv'), csv(L));
  await b.close();
})();
