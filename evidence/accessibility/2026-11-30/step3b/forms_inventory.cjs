// Step 3 part B (2026-11-30): inventory of the forms in scope, before any input.
// For each visible form: action, method, novalidate, submit control, and for each field the type,
// required / aria-required, pattern, maxlength, autocomplete, aria-describedby target text, the
// visible label text, and nearby instruction text (required-field legend, format hints).
// No input is typed and nothing is submitted. Output: forms-inventory.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const PAGES = [
  ['NITA homepage (footer form, search)', 'https://nita.illinois.gov/'],
  ['NITA Contact', 'https://nita.illinois.gov/contact'],
  ['NITA 2027 budget (comment form)', 'https://nita.illinois.gov/transit-funding/2027-regional-transit-budget'],
  ['NITA blog article (newsletter)', 'https://nita.illinois.gov/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide'],
  ['NITA How to ride (trip planner)', 'https://nita.illinois.gov/riders/how-to-ride'],
  ['MTB Employers (contact form, calculator)', 'https://www.mytransitbenefit.com/employers'],
];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`Form inventory, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`, ''];
  for (const [name, url] of PAGES) {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(3000);
    const forms = await page.evaluate(() => {
      const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden'; };
      return [...document.querySelectorAll('form')].filter((f) => [...f.elements].some(vis)).map((f) => {
        const region = f.closest('footer') ? 'footer' : f.closest('header, #mobilenav') ? 'header' : 'content';
        const fields = [...f.elements].filter((e) => vis(e) && !['submit', 'button', 'hidden'].includes(e.type)).map((e) => {
          const lab = e.labels && e.labels.length ? [...e.labels].map((l) => l.innerText.replace(/\s+/g, ' ').trim()).join(' / ') : '';
          const desc = (e.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean).map((id) => { const d = document.getElementById(id); return d ? `"${d.innerText.trim().slice(0, 60)}"` : `#${id} MISSING`; }).join(' ');
          return `${e.tagName.toLowerCase()}[${e.type}] name=${e.name} id=${e.id} label="${lab}" aria-label=${JSON.stringify(e.getAttribute('aria-label'))} placeholder=${JSON.stringify(e.getAttribute('placeholder'))} required=${e.required} aria-required=${e.getAttribute('aria-required')} pattern=${e.getAttribute('pattern')} maxlength=${e.getAttribute('maxlength')} autocomplete=${e.getAttribute('autocomplete')} describedby=${desc || '-'}`;
        });
        const submit = [...f.querySelectorAll('button, input[type=submit]')].filter(vis).map((b) => `${b.tagName.toLowerCase()}[${b.type}] "${(b.innerText || b.value || b.getAttribute('aria-label') || '').trim()}" aria-label=${JSON.stringify(b.getAttribute('aria-label'))}`);
        const text = f.innerText.replace(/\s+/g, ' ');
        const hints = (text.match(/[^.]*(required|\*|format|example|e\.g\.|must)[^.]*\./gi) || []).slice(0, 5);
        return { region, action: f.getAttribute('action'), method: f.method, novalidate: f.noValidate, id: f.id, cls: String(f.className).slice(0, 60), data: [...f.attributes].filter((a) => a.name.startsWith('data-')).map((a) => a.name).join(','), fields, submit, hints, liveRegions: [...f.querySelectorAll('[aria-live],[role=alert],[role=status]')].map((e) => `${e.tagName.toLowerCase()} aria-live=${e.getAttribute('aria-live')} role=${e.getAttribute('role')}`) };
      });
    });
    log.push(`## ${name} — ${url}`);
    forms.forEach((f, i) => {
      log.push(`Form ${i + 1} (${f.region}): id=${f.id} class=${f.cls} action=${f.action} method=${f.method} novalidate=${f.novalidate} data-attrs=${f.data}`);
      f.fields.forEach((x) => log.push(`  field: ${x}`));
      log.push(`  submit: ${f.submit.join('; ') || 'none'}`, `  instruction text: ${f.hints.map((h) => JSON.stringify(h.trim())).join(' | ') || 'none'}`, `  live regions: ${f.liveRegions.join('; ') || 'none'}`);
    });
    log.push('');
  }
  fs.writeFileSync(path.join(__dirname, 'forms-inventory.txt'), log.join('\n') + '\n');
  await browser.close();
})();
