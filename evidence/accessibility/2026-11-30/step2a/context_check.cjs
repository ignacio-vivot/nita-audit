// Step 2 part A (2026-11-30): context of unlabeled fields and empty links (visible text next to them,
// whether a <label> exists but is not associated, visibility and tab order of empty links).
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const checks = [
  ['https://nita.illinois.gov/riders/how-to-ride', ['#tripPlanner input:not([type=hidden]), #tripPlanner select', 'select.map-select', 'a[href="#"].text-xl']],
  ['https://nita.illinois.gov/blog', ['#yearFilterNews']],
  ['https://nita.illinois.gov/region/section-5310', ['a[href$=".pdf"]']],
  ['https://www.mytransitbenefit.com/employees', ['#trans_expense, #salary_rate, input, select']],
  ['https://www.mytransitbenefit.com/employers', ['input, select']],
];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const out = [`Context check, ${new Date().toISOString()}, Chrome ${b.version()}, 1280x800`, ''];
  for (const [url, sels] of checks) {
    await p.goto(url, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2500);
    out.push(`# ${url}`);
    for (const sel of sels) {
      const rows = await p.$$eval(sel, (els) => els.map((el) => {
        const r = el.getBoundingClientRect();
        const lab = document.querySelectorAll('label');
        const nearLabel = [...lab].find((l) => l.parentElement && l.parentElement.contains(el));
        const prevText = (() => { let e = el.closest('div'); for (let i = 0; i < 3 && e; i++) { const t = (e.previousElementSibling && e.previousElementSibling.innerText || '').trim(); if (t) return t.slice(0, 80); e = e.parentElement; } return ''; })();
        return {
          tag: el.tagName.toLowerCase(), id: el.id, type: el.type || '', name: el.getAttribute('name'),
          text: (el.innerText || '').trim().slice(0, 40), ariaLabel: el.getAttribute('aria-label'),
          assocLabels: el.labels ? [...el.labels].map((l) => l.innerText.trim()) : null,
          nearbyLabel: nearLabel ? `${nearLabel.innerText.trim()} (for="${nearLabel.getAttribute('for') || ''}")` : '',
          prevText, placeholder: el.getAttribute('placeholder'),
          visible: r.width > 0 && r.height > 0, tabindex: el.tabIndex,
          parent: el.parentElement.outerHTML.replace(/\s+/g, ' ').slice(0, 160),
        };
      }).filter((x) => x.tag !== 'a' || !x.text));
      out.push(`## ${sel}`); rows.forEach((r) => out.push('  ' + JSON.stringify(r)));
    }
    out.push('');
  }
  fs.writeFileSync(path.join(__dirname, 'live-confirmation', 'context-check.txt'), out.join('\n') + '\n');
  await b.close();
})();
