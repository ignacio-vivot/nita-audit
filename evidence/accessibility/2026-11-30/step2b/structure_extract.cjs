// Step 2 part B (2026-11-30): structure and semantics of the accessibility page sample.
// For each URL, loads the page in Chrome (desktop 1280x800), reads Chrome's computed accessibility
// tree (CDP Accessibility.getFullAXTree: the roles and names assistive technologies receive) and
// joins it with DOM facts (page region, visibility, href, target, autocomplete, lang ancestors).
// Writes structure/<slug>.json per page. Analysis: analyze_structure.py.
// Run: node structure_extract.cjs <url-list> [<url-list> ...]
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));

const OUT = path.join(__dirname, 'structure');
fs.mkdirSync(OUT, { recursive: true });
const urls = process.argv.slice(2).flatMap((f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean));
const slug = (u) => u.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '').slice(0, 150);

const SEL = 'a[href], button, input, select, textarea, h1, h2, h3, h4, h5, h6, [role], table, iframe, header, nav, main, footer, aside, form, img, svg, ul, ol, dl, label';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  for (const url of urls) {
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 60000 });
      await page.waitForTimeout(3000);
      const dom = await page.evaluate((SEL) => {
        const regionOf = (el) => {
          for (let e = el; e; e = e.parentElement) {
            const r = e.getAttribute && e.getAttribute('role');
            if (e.tagName === 'HEADER' || r === 'banner') return 'header';
            if (e.tagName === 'FOOTER' || r === 'contentinfo') return 'footer';
            if (e.tagName === 'NAV' || r === 'navigation') return 'nav';
            if (e.tagName === 'MAIN' || r === 'main') return 'main';
            if (e.tagName === 'ASIDE' || r === 'complementary') return 'aside';
          }
          return 'none';
        };
        const els = [...document.querySelectorAll(SEL)];
        return {
          title: document.title, lang: document.documentElement.getAttribute('lang'), dir: document.documentElement.getAttribute('dir'),
          firstFocusable: (() => { const f = document.querySelector('a[href], button, input, select, textarea, [tabindex]'); return f ? { tag: f.tagName.toLowerCase(), text: (f.innerText || f.getAttribute('aria-label') || '').trim().slice(0, 60), href: f.getAttribute('href') } : null; })(),
          skipTargets: [...document.querySelectorAll('a[href^="#"]')].slice(0, 5).map((a) => ({ text: a.innerText.trim().slice(0, 40), href: a.getAttribute('href'), targetExists: a.getAttribute('href').length > 1 && !!document.getElementById(a.getAttribute('href').slice(1)) })),
          elements: els.map((el, i) => {
            el.setAttribute('data-a11y-idx', i);
            const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
            const langAnc = el.closest('[lang]');
            return {
              idx: i, tag: el.tagName.toLowerCase(), region: regionOf(el), id: el.id || '',
              visible: r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none',
              text: (el.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 160),
              href: el.getAttribute('href'), target: el.getAttribute('target'), type: el.getAttribute('type'),
              autocomplete: el.getAttribute('autocomplete'), required: el.required || el.getAttribute('aria-required') === 'true',
              ariaLabel: el.getAttribute('aria-label'), role: el.getAttribute('role'), alt: el.getAttribute('alt'),
              lang: langAnc ? langAnc.getAttribute('lang') : null,
              rows: el.tagName === 'TABLE' ? el.rows.length : null,
              cols: el.tagName === 'TABLE' && el.rows[0] ? el.rows[0].cells.length : null,
              th: el.tagName === 'TABLE' ? el.querySelectorAll('th').length : null,
              thScope: el.tagName === 'TABLE' ? el.querySelectorAll('th[scope]').length : null,
              caption: el.tagName === 'TABLE' ? (el.caption ? el.caption.innerText.trim().slice(0, 80) : '') : null,
              firstRow: el.tagName === 'TABLE' && el.rows[0] ? el.rows[0].innerText.replace(/\s+/g, ' ').trim().slice(0, 120) : null,
              parentTag: el.parentElement ? el.parentElement.tagName.toLowerCase() : '',
              inHeader: !!(el.parentElement && el.parentElement.closest('header, [role=banner]')),
            };
          }),
          textBlocks: [...document.querySelectorAll('p, li, td, span, div')].filter((e) => e.children.length === 0 || e.tagName === 'P').map((e) => ({ text: (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 200), lang: (e.closest('[lang]') || {}).getAttribute ? e.closest('[lang]').getAttribute('lang') : null })).filter((b) => b.text.length > 15),
        };
      }, SEL);
      const client = await ctx.newCDPSession(page);
      const { root } = await client.send('DOM.getDocument', { depth: -1, pierce: true });
      const backendToIdx = {};
      (function walk(n) {
        if (n.attributes) { const a = n.attributes; for (let i = 0; i < a.length; i += 2) if (a[i] === 'data-a11y-idx') backendToIdx[n.backendNodeId] = Number(a[i + 1]); }
        (n.children || []).forEach(walk); (n.shadowRoots || []).forEach(walk); if (n.contentDocument) walk(n.contentDocument);
      })(root);
      const { nodes } = await client.send('Accessibility.getFullAXTree');
      const ax = nodes.filter((n) => n.backendDOMNodeId in backendToIdx).map((n) => ({
        idx: backendToIdx[n.backendDOMNodeId], ignored: n.ignored, role: n.role && n.role.value, name: n.name && n.name.value,
        nameSource: n.name && n.name.sources ? (n.name.sources.find((s) => s.value && s.value.value) || {}).type || '' : '',
        level: ((n.properties || []).find((p) => p.name === 'level') || { value: {} }).value.value || null,
      }));
      fs.writeFileSync(path.join(OUT, `${slug(url)}.json`), JSON.stringify({ url, date: new Date().toISOString(), chrome: browser.version(), ...dom, ax }, null, 1));
      console.log(`ok ${url}: ${dom.elements.length} elements, ${ax.length} ax nodes`);
    } catch (e) {
      console.log(`ERROR ${url}: ${e.message.split('\n')[0]}`);
    } finally { await page.close(); }
  }
  await browser.close();
})();
