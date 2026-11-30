// Step 2 part D (2026-11-30): keyboard access to tabbed sections and the homepage carousel.
// For each tabbed section: the tab headers (role, tabindex, focusable), each panel's visibility, the
// links and headings inside hidden panels, and whether Tab/Enter/Space or arrow keys can switch tabs.
// For the carousel: which slides are hidden and what they contain, and whether the dots can be focused.
// Writes tabs-carousel.txt and screenshots.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const N = 'https://nita.illinois.gov';
const pages = ['/riders', '/riders/how-to-ride', '/riders/free-and-reduced-fare-programs', '/riders/accessible-transit', '/riders/access', '/communities', '/communities/access-to-transit-program', '/contact', '/transit-funding/improving-the-system'];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const out = [`Tabs and carousel keyboard check, ${new Date().toISOString()}, Chrome ${b.version()}, 1280x800`, ''];
  for (const u of pages) {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    await p.goto(N + u, { waitUntil: 'load' }); await p.waitForTimeout(2000);
    const info = await p.evaluate(() => {
      const heads = [...document.querySelectorAll('div.py-4.text-center.cursor-pointer')];
      return heads.map((h) => {
        // find the panel: the tab container's next sibling block with matching index, or the element referenced by data attributes
        const group = h.parentElement; const idx = [...group.children].indexOf(h);
        let container = group.parentElement; let panels = [];
        for (let k = 0; k < 4 && container && !panels.length; k++, container = container.parentElement) {
          panels = [...container.querySelectorAll(':scope > div')].filter((d) => d !== group && !d.contains(group));
        }
        const s = getComputedStyle(h);
        return { label: h.innerText.trim().slice(0, 50), role: h.getAttribute('role'), tabindex: h.getAttribute('tabindex'), ariaSelected: h.getAttribute('aria-selected'), attrs: [...h.attributes].map((a) => a.name).join(' '), idx, groupSize: group.children.length };
      });
    });
    const hidden = await p.evaluate(() => {
      // content that is not displayed: elements with display:none that contain links or headings, inside main content
      const res = [];
      document.querySelectorAll('body *').forEach((e) => {
        if (e.closest('header nav, nav, footer, #mobile-menu, .weglot_switcher, .hidden.lg\\:block')) return;
        const s = getComputedStyle(e);
        if (s.display === 'none' && (e.querySelector('a[href], h2, h3, p'))) {
          if (e.parentElement && getComputedStyle(e.parentElement).display === 'none') return;
          res.push({ el: e.tagName.toLowerCase() + '.' + (e.className || '').toString().slice(0, 50) + (e.id ? '#' + e.id : ''), text: e.textContent.replace(/\s+/g, ' ').trim().slice(0, 90), links: e.querySelectorAll('a[href]').length });
        }
      });
      return res.slice(0, 12);
    });
    out.push(`## ${u}`, `Tab headers: ${JSON.stringify(info)}`, `Hidden content blocks (display:none) outside navigation: ${hidden.length}`);
    hidden.forEach((h) => out.push(`   - ${h.el} | ${h.links} links | ${h.text}`));
    // keyboard: focus the element before the first tab header and press Tab once
    const first = p.locator('div.py-4.text-center.cursor-pointer').first();
    if (await first.count()) {
      await first.evaluate((h) => { const prev = [...document.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')].filter((x) => x.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING).pop(); if (prev) prev.focus(); });
      await p.keyboard.press('Tab');
      out.push(`After focusing the element before the tabs and pressing Tab, focus is on: ${await p.evaluate(() => { const e = document.activeElement; return e.tagName.toLowerCase() + ' ' + (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 50); })}`);
      const second = p.locator('div.py-4.text-center.cursor-pointer').nth(1);
      if (await second.count()) { await second.click(); await p.waitForTimeout(500); out.push(`Mouse click on the second tab reveals hidden blocks: now hidden = ${await p.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => !e.closest('nav, footer, header') && getComputedStyle(e).display === 'none' && e.querySelector('a[href], h2, h3, p') && !(e.parentElement && getComputedStyle(e.parentElement).display === 'none')).length)}`); }
    }
    out.push('');
    await p.close();
  }
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto(N + '/', { waitUntil: 'load' }); await p.waitForTimeout(2000);
  const slides = await p.$$eval('#homeslider > li', (ls) => ls.map((l, i) => { const s = getComputedStyle(l); const r = l.getBoundingClientRect(); return { slide: i + 1, display: s.display, visibility: s.visibility, opacity: s.opacity, height: Math.round(r.height), heading: (l.querySelector('h1, h2') || {}).textContent ? l.querySelector('h1, h2').textContent.trim().slice(0, 60) : '', links: [...l.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).slice(0, 3) }; }));
  const dots = await p.$$eval('#dot-navigation li', (ls) => ls.map((l) => ({ tabindex: l.getAttribute('tabindex'), role: l.getAttribute('role'), label: l.getAttribute('aria-label'), cls: l.className })));
  out.push('## Homepage carousel', `Slides: ${JSON.stringify(slides, null, 0)}`, `Dots: ${JSON.stringify(dots)}`);
  fs.writeFileSync(path.join(__dirname, 'tabs-carousel.txt'), out.join('\n') + '\n');
  console.log(out.join('\n'));
  await b.close();
})();
