// Step 3 part C (2026-11-30): content checks on the 28 sample pages (desktop 1280x800, load + 3 s).
// 1) Embedded media: every iframe and <video>/<audio> (src, title, page).
// 2) Sensory wording: sentences in the page text that refer to shape, color, size, position, or sound
//    ("click the button on the right", "shown in red", "see below", "above", "the green ...").
// 3) Link text: links whose text alone is generic ("here", "click here", "read more", "learn more", "more",
//    "this", "link", "download", "view"), with their sentence or list-item context and accessible name;
//    links to PDF/DOC files and whether the text or name mentions the format; links with target=_blank and
//    whether they say so.
// 4) <a> elements without href (not focusable, not exposed as links) that look like links.
// Output: media.csv, sensory.txt, generic-links.csv, file-links.csv, a-without-href.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const S = path.resolve(__dirname, '../step2a');
const URLS = [...fs.readFileSync(path.join(S, 'sample-nita.txt'), 'utf8').split('\n'), ...fs.readFileSync(path.join(S, 'sample-mtb.txt'), 'utf8').split('\n')].map((x) => x.trim()).filter(Boolean);
const q = (v) => `"${String(v ?? '').replace(/"/g, '""').replace(/\s+/g, ' ').trim()}"`;
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const media = [['page', 'tag', 'src', 'title'].join(',')]; const sensory = []; const generic = [['page', 'text', 'href', 'region', 'context'].join(',')];
  const files = [['page', 'text', 'href', 'mentions_format', 'target_blank', 'region'].join(',')]; const noHref = [];
  for (const url of URLS) {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(3000);
    const r = await page.evaluate(() => {
      const region = (e) => e.closest('footer') ? 'footer' : e.closest('.dropitem, #mobilenav') ? 'menu panel' : e.closest('header nav, nav') ? 'nav' : 'content';
      const med = [...document.querySelectorAll('iframe, video, audio')].map((e) => ({ tag: e.tagName.toLowerCase(), src: e.src || e.currentSrc || e.getAttribute('data-src') || '', title: e.getAttribute('title') || '' }));
      const lb = [...document.querySelectorAll('a[data-fslightbox]')].map((a) => ({ tag: 'lightbox link', src: a.getAttribute('href'), title: '' }));
      const main = [...document.body.querySelectorAll('p, li, td, h1, h2, h3, h4, span, div')].filter((e) => !e.closest('footer, .dropitem, #mobilenav, header nav') && e.childElementCount === 0 || (e.tagName === 'P' && !e.closest('footer, .dropitem, #mobilenav')));
      const text = [...new Set(main.map((e) => (e.innerText || '').replace(/\s+/g, ' ').trim()).filter((t) => t.length > 15))];
      const sens = text.flatMap((t) => (t.match(/[^.!?]*\b(click (the|on) (the )?(button|icon|link)|on the (left|right)|to the (left|right)|(see|shown|listed|found|scroll) (below|above)|(below|above)\b|in (red|green|blue|yellow|orange|bold)|(red|green|blue|orange|yellow) (button|box|text|icon|line|dot|circle|area|section)|round|square (button|icon)|top of (the|this) page|bottom of (the|this) page|sidebar|you will hear|listen for)[^.!?]*[.!?]?/gi) || []));
      const gen = [...document.querySelectorAll('a[href]')].filter((a) => /^\s*(here|click here|read more|learn more|more|this|link|download|view|details|more info(rmation)?|this link|this page|visit)\s*\.?\s*$/i.test(a.innerText)).map((a) => { const c = a.closest('p, li, td, div'); return { text: a.innerText.trim(), href: a.getAttribute('href'), region: region(a), ctx: c ? c.innerText.replace(/\s+/g, ' ').trim().slice(0, 220) : '' }; });
      const fl = [...document.querySelectorAll('a[href]')].filter((a) => /\.(pdf|docx?|xlsx?|pptx?)(\?|#|$)/i.test(a.getAttribute('href'))).map((a) => { const name = (a.getAttribute('aria-label') || a.innerText || a.title || '').replace(/\s+/g, ' ').trim(); return { text: name.slice(0, 120), href: a.getAttribute('href'), fmt: /\b(pdf|docx?|word|excel|xlsx?|powerpoint|pptx?)\b/i.test(name + ' ' + (a.title || '')), blank: a.target === '_blank', region: region(a) }; });
      const nh = [...document.querySelectorAll('a:not([href])')].filter((a) => (a.innerText || '').trim() && a.getBoundingClientRect().width > 0 && !a.closest('.weglot-container, #mobilenav, .dropitem')).map((a) => { const s = getComputedStyle(a); return `"${a.innerText.trim().slice(0, 60)}" color=${s.color} weight=${s.fontWeight} underline=${s.textDecorationLine} cursor=${s.cursor} parent="${a.parentElement.innerText.replace(/\s+/g, ' ').trim().slice(0, 120)}"`; });
      return { med: med.concat(lb), sens: [...new Set(sens.map((s) => s.trim()))], gen, fl, nh };
    });
    r.med.forEach((m) => media.push([url, m.tag, m.src, m.title].map(q).join(',')));
    if (r.sens.length) sensory.push(`## ${url}`, ...r.sens.map((s) => `  - ${s.slice(0, 260)}`));
    r.gen.forEach((g) => generic.push([url, g.text, g.href, g.region, g.ctx].map(q).join(',')));
    r.fl.forEach((f) => files.push([url, f.text, f.href, f.fmt, f.blank, f.region].map(q).join(',')));
    if (r.nh.length) noHref.push(`## ${url}`, ...r.nh.map((x) => '  ' + x));
    console.log(`${url}: media ${r.med.length}, sensory ${r.sens.length}, generic ${r.gen.length}, files ${r.fl.length}, a-no-href ${r.nh.length}`);
  }
  fs.writeFileSync(path.join(__dirname, 'media.csv'), media.join('\n') + '\n');
  fs.writeFileSync(path.join(__dirname, 'sensory.txt'), sensory.join('\n') + '\n');
  fs.writeFileSync(path.join(__dirname, 'generic-links.csv'), generic.join('\n') + '\n');
  fs.writeFileSync(path.join(__dirname, 'file-links.csv'), files.join('\n') + '\n');
  fs.writeFileSync(path.join(__dirname, 'a-without-href.txt'), noHref.join('\n') + '\n');
  await browser.close();
})();
