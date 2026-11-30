// Step 2 part A (2026-11-30): confirm each grouped axe violation on one live page.
// For each case: load the page in Chrome (desktop 1280x800 unless noted), record the element's
// outerHTML (trimmed), computed text and background colors, accessible-name inputs, and save an
// element screenshot. Output: live-confirmation/confirmation.txt and PNG files.
// Run: node confirm_live.cjs   (uses the packages installed in tools/accessibility)
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));

const OUT = path.join(__dirname, 'live-confirmation');
fs.mkdirSync(OUT, { recursive: true });

const N = 'https://nita.illinois.gov';
const M = 'https://www.mytransitbenefit.com';
const CASES = [
  ['nita-breadcrumb', `${N}/riders/access`, 'ul.text-lg', 'list + color-contrast: breadcrumb list and link color'],
  ['nita-bold-in-light-section', `${N}/riders/access`, 'strong', 'color-contrast: bold text in a light-blue section (first match)'],
  ['nita-link-in-dark-section', `${N}/safety/app`, 'a[href="https://www.transitchicago.com/"]', 'color-contrast: link on dark-blue section'],
  ['nita-vimeo-iframe', `${N}/safety/app`, 'iframe[src*="vimeo"]', 'frame-title: embedded Vimeo player'],
  ['nita-tag-archive-news-link', `${N}/blog/tags/cta`, 'a[href="/news"]', 'color-contrast: light-blue link on white'],
  ['nita-year-filter', `${N}/blog`, '#yearFilterNews', 'select-name: year filter on the blog listing'],
  ['nita-trip-planner', `${N}/riders/how-to-ride`, '#start', 'label: trip planner fields (form shown)', 'form'],
  ['nita-empty-link', `${N}/riders/how-to-ride`, 'a[href="#"].text-xl', 'link-name: empty link'],
  ['nita-map-selects', `${N}/riders/how-to-ride`, 'select:not([id])', 'select-name: map selectors'],
  ['nita-newsletter-button', `${N}/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide`, '#mc-embedded-subscribe', 'label-content-name-mismatch: newsletter button'],
  ['nita-empty-document-link', `${N}/region/section-5310`, 'a[href$="2026-HSTP-Report.pdf"]', 'link-name: empty document links (all matches listed)'],
  ['mtb-menu-trigger', `${M}/`, 'button.droptrigger', 'nested-interactive: header menu button'],
  ['mtb-nav-link', `${M}/employees`, 'a.mr-6.text-nitalinkblue-500', 'color-contrast: header link'],
  ['mtb-calculator', `${M}/employees`, '#trans_expense', 'label + select-name: savings calculator (container shown)', 'div.grid, form, section'],
];

const lum = (rgb) => {
  const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map((v) => {
    v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const log = [`Live confirmation, ${new Date().toISOString()}, Chrome ${browser.version()}, desktop 1280x800`, ''];
  const cache = {};
  for (const [id, url, sel, what, container] of CASES) {
    let page = cache[url];
    if (!page) {
      page = await ctx.newPage(); cache[url] = page;
      await page.goto(url, { waitUntil: 'load', timeout: 60000 });
      await page.waitForTimeout(3000);
    }
    log.push(`## ${id} — ${what}`, `URL: ${url}`, `Selector: ${sel}`);
    const loc = page.locator(sel);
    const count = await loc.count();
    log.push(`Matches: ${count}`);
    if (!count) { log.push('NOT FOUND', ''); continue; }
    const info = await loc.first().evaluate((el, container) => {
      const bgOf = (e) => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c && !c.endsWith(', 0)') && c !== 'transparent') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; };
      const box = container ? (el.closest(container) || el.parentElement) : el;
      const s = getComputedStyle(el);
      const labels = el.labels ? [...el.labels].map((l) => l.textContent.trim()) : [];
      return {
        html: box.outerHTML.replace(/\s+/g, ' ').slice(0, 1500),
        color: s.color, background: bgOf(el), fontSize: s.fontSize, fontWeight: s.fontWeight,
        textDecoration: s.textDecorationLine, text: (el.innerText || '').trim().slice(0, 80),
        ariaLabel: el.getAttribute('aria-label'), title: el.getAttribute('title'), labels,
      };
    }, container || null);
    log.push(`Text: ${JSON.stringify(info.text)} | aria-label: ${info.ariaLabel} | title: ${info.title} | <label>: ${JSON.stringify(info.labels)}`);
    log.push(`Color ${info.color} on ${info.background} = ${ratio(info.color, info.background)}:1 | ${info.fontSize} weight ${info.fontWeight} | underline: ${info.textDecoration}`);
    if (count > 1 && /all matches/.test(what)) {
      const all = await loc.evaluateAll((els) => els.map((e) => e.outerHTML.replace(/\s+/g, ' ').slice(0, 200)));
      all.forEach((h) => log.push(`  - ${h}`));
    }
    log.push(`HTML: ${info.html}`, '');
    try {
      const target = container ? page.locator(sel).first().locator(`xpath=ancestor-or-self::*[self::form or self::section or contains(@class,'grid')][1]`) : loc.first();
      await (await target.count() ? target : loc.first()).screenshot({ path: path.join(OUT, `${id}.png`), timeout: 10000 });
    } catch (e) { log.push(`(screenshot failed: ${e.message.split('\n')[0]})`, ''); }
  }
  fs.writeFileSync(path.join(OUT, 'confirmation.txt'), log.join('\n') + '\n');
  await browser.close();
  console.log('done');
})();
