// Step 2 part D (2026-11-30): scripted keyboard traversal of the accessibility page sample.
// Desktop 1280x800, Google Chrome via Playwright. For each page: presses Tab from the top of the page
// (up to 400 times, stopping when focus returns to an element already visited first or leaves the page)
// and records each focus stop: element, accessible name inputs, region, whether it is visible
// on screen, the URL (to catch changes of context on focus), and the focus indicator: computed outline,
// box-shadow, border, background, color, and text decoration while focused versus after blur. A stop
// with no visual difference is flagged "no visible focus indicator"; the first 60 stops on each page
// also get a screenshot crop (focus/<page>/<n>.png) for review. Also lists visible elements that look
// clickable (cursor: pointer) but cannot receive keyboard focus. Writes results/<slug>.json.
// Run: node keyboard_traverse.cjs sample-nita.txt sample-mtb.txt
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const OUT = path.join(__dirname, 'results'); fs.mkdirSync(OUT, { recursive: true });
const urls = process.argv.slice(2).flatMap((f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean));
const slug = (u) => u.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '').slice(0, 80);
const MAX = 400, SHOTS = 60;

const describe = () => {
  const e = document.activeElement;
  if (!e || e === document.body || e === document.documentElement) return { body: true };
  if (!e.hasAttribute('data-kb-id')) e.setAttribute('data-kb-id', String(Math.random()).slice(2, 10));
  const r = e.getBoundingClientRect(), s = getComputedStyle(e);
  const region = e.closest('footer') ? 'footer' : e.closest('header') ? 'header' : e.closest('nav') ? 'nav' : e.closest('main') ? 'main' : 'content';
  let hiddenBy = null;
  for (let x = e; x; x = x.parentElement) { const st = getComputedStyle(x); if (st.visibility === 'hidden' || st.display === 'none' || Number(st.opacity) === 0) { hiddenBy = x.tagName.toLowerCase() + '.' + (x.className || '').toString().slice(0, 40); break; } }
  const style = { outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`, shadow: s.boxShadow, border: `${s.borderTopColor} ${s.borderTopWidth} ${s.borderBottomColor} ${s.borderBottomWidth}`, bg: s.backgroundColor, color: s.color, deco: s.textDecorationLine };
  return {
    id: e.getAttribute('data-kb-id'), tag: e.tagName.toLowerCase(), type: e.type || '', role: e.getAttribute('role') || '',
    name: (e.getAttribute('aria-label') || e.innerText || e.value || e.getAttribute('title') || e.getAttribute('alt') || '').replace(/\s+/g, ' ').trim().slice(0, 60),
    href: e.getAttribute('href'), region, tabindex: e.getAttribute('tabindex'),
    rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
    zeroSize: r.width < 1 || r.height < 1, offscreen: r.right < 0 || r.bottom < 0 || r.left > innerWidth || r.top > innerHeight,
    hiddenBy, inIframe: e.tagName === 'IFRAME', style,
  };
};
const blurredStyle = (id) => { const e = document.querySelector(`[data-kb-id="${id}"]`); if (!e) return null; e.blur(); const s = getComputedStyle(e); const st = { outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`, shadow: s.boxShadow, border: `${s.borderTopColor} ${s.borderTopWidth} ${s.borderBottomColor} ${s.borderBottomWidth}`, bg: s.backgroundColor, color: s.color, deco: s.textDecorationLine }; e.focus({ focusVisible: true }); return st; };
const pointerOnly = () => [...document.querySelectorAll('body *')].filter((e) => {
  const s = getComputedStyle(e); if (s.cursor !== 'pointer') return false;
  const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || s.visibility === 'hidden' || s.display === 'none') return false;
  if (e.closest('a[href], button, input, select, textarea, summary, label, [tabindex], iframe')) return false;
  if (e.parentElement && getComputedStyle(e.parentElement).cursor === 'pointer' && !e.parentElement.closest('a[href], button, input, select, textarea, summary, label, [tabindex]') ) return false; // report the outermost
  return true;
}).slice(0, 30).map((e) => ({ el: e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + '.' + (e.className || '').toString().slice(0, 50), text: (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 50), parent: e.parentElement.tagName.toLowerCase() + (e.parentElement.id ? '#' + e.parentElement.id : '') }));

(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  for (const url of urls) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    const res = { url, date: new Date().toISOString(), chrome: b.version(), stops: [], end: '' };
    const dir = path.join(__dirname, 'focus', slug(url)); fs.mkdirSync(dir, { recursive: true });
    try {
      await p.goto(url, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2500);
      // Disable CSS transitions so focus styles are read in their final state (a first run read some
      // border and ring colors mid-transition and reported them as unchanged).
      await p.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
      res.pointerOnly = await p.evaluate(pointerOnly);
      await p.mouse.click(5, 5); await p.evaluate(() => { document.activeElement && document.activeElement.blur(); window.scrollTo(0, 0); });
      const seen = new Map(); let repeats = 0, lastId = null;
      for (let i = 1; i <= MAX; i++) {
        await p.keyboard.press('Tab'); await p.waitForTimeout(60);
        if (p.url() !== url) { res.end = `navigated to ${p.url()} after Tab ${i}`; break; }
        const d = await p.evaluate(describe);
        if (d.body) { res.end = `focus left the page or returned to the document after ${i - 1} stops`; break; }
        // Blurring and refocusing resets the internal position of date/time inputs (and is impossible inside
        // iframes), so their unfocused style is not sampled.
        if (d.inIframe || /^(date|time|datetime-local|month|week)$/.test(d.type)) { d.blurred = null; } else { d.blurred = await p.evaluate(blurredStyle, d.id); }
        d.n = i;
        d.noVisibleChange = !!d.blurred && JSON.stringify(d.blurred) === JSON.stringify(d.style);
        // Tab moves inside some elements without changing document.activeElement: the month/day/year parts of a
        // date input, or the controls inside an iframe. Allow up to 60 consecutive presses on the same element
        // before reporting a possible trap.
        if (d.id === lastId) { repeats++; if (repeats >= 60) { res.end = `focus stayed on the same element for ${repeats} presses (possible trap)`; res.stops.push(d); break; } continue; } else { if (repeats) res.stops[res.stops.length - 1].pressesInside = repeats + 1; repeats = 0; }
        lastId = d.id;
        if (seen.has(d.id)) { res.end = `cycle: focus returned to stop ${seen.get(d.id)} after ${i - 1} stops`; break; }
        seen.set(d.id, i);
        if (i <= SHOTS && !d.zeroSize && !d.hiddenBy) {
          try { const box = { x: Math.max(0, d.rect.x - 12), y: Math.max(0, d.rect.y - 12), width: Math.min(1280, d.rect.w + 24), height: Math.min(800, d.rect.h + 24) }; if (box.y + box.height <= 800 && box.width > 2 && box.height > 2) await p.screenshot({ path: path.join(dir, `${String(i).padStart(3, '0')}.png`), clip: box }); } catch (e) {}
        }
        res.stops.push(d);
        if (i === MAX) res.end = `stopped at ${MAX} presses`;
      }
    } catch (e) { res.end = 'ERROR ' + e.message.split('\n')[0]; }
    fs.writeFileSync(path.join(OUT, `${slug(url)}.json`), JSON.stringify(res, null, 1));
    const s = res.stops;
    console.log(`${url}: ${s.length} stops; hidden/zero-size ${s.filter((x) => x.hiddenBy || x.zeroSize).length}; no visible indicator ${s.filter((x) => x.noVisibleChange).length}; pointer-only ${(res.pointerOnly || []).length}; end: ${res.end}`);
    await ctx.close();
  }
  await b.close();
})();
