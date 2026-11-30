// Step 3 part A (2026-11-30): NITA blog listing pagination and the related-posts list on a blog article.
// Records the pagination markup (landmark, list, current page, link names) and the related-posts block
// (heading, list markup, link names, duplicate links per card) from the DOM. Header, footer, and menu
// panels are excluded (a first version matched mega-menu links such as “Section 5310”).
// Output: blog-lists.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const URLS = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`Blog pagination and related posts, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`, ''];
  for (const u of URLS) {
    await page.goto(u, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    const r = await page.evaluate(() => {
      const out = [];
      const scope = document.querySelector('header') ? [...document.querySelectorAll('a')].filter((a) => !a.closest('header, footer, #mobilenav, .dropitem')) : [...document.querySelectorAll('a')];
      const pag = scope.filter((a) => /^\s*(next page|previous page|prev|next|older posts|newer posts|\d+|›|»|‹|«)\s*$/i.test(a.innerText));
      if (pag.length) { const box = pag[0].closest('nav, ul, div'); out.push(`Pagination container: ${box.outerHTML.replace(/\s+/g, ' ').replace(/<path[^>]*>/g, '').slice(0, 1200)}`);
        out.push(`Pagination links: ${pag.map((a) => `"${a.innerText.trim()}" -> ${a.getAttribute('href')} aria-current=${a.getAttribute('aria-current')} aria-label=${a.getAttribute('aria-label')}`).join('; ')}`); }
      else out.push('Pagination: none found');
      const h = [...document.querySelectorAll('h1,h2,h3,h4')].filter((e) => !e.closest('header, footer, #mobilenav, .dropitem')).find((e) => /related|recent|more (posts|stories|from)/i.test(e.innerText));
      if (h) { const sec = h.closest('section') || h.parentElement.parentElement;
        const links = [...sec.querySelectorAll('a')];
        const byHref = {}; links.forEach((a) => { (byHref[a.href] = byHref[a.href] || []).push((a.innerText || a.querySelector('img')?.alt || '').replace(/\s+/g, ' ').trim().slice(0, 60) || '(no text)'); });
        out.push(`Related block heading: <${h.tagName.toLowerCase()}> "${h.innerText.trim()}"; lists inside: ${sec.querySelectorAll('ul,ol').length}; articles: ${sec.querySelectorAll('article').length}; links: ${links.length} to ${Object.keys(byHref).length} destinations`);
        Object.entries(byHref).slice(0, 6).forEach(([k, v]) => out.push(`  ${k.replace(location.origin, '')}: ${v.map((x) => JSON.stringify(x)).join(' | ')}`));
      } else out.push('Related block: none found');
      return out;
    });
    log.push(`## ${u}`, ...r, '');
  }
  fs.writeFileSync(path.join(__dirname, 'blog-lists.txt'), log.join('\n') + '\n');
  await browser.close();
})();
