// Step 2 part B (2026-11-30): Playwright ariaSnapshot (computed roles and names) of selected
// page regions, to check how tables, link groups, and headings are exposed to assistive technology.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const N = 'https://nita.illinois.gov', M = 'https://www.mytransitbenefit.com';
const T = [
  ['paying-tables', `${N}/riders/paying-for-your-ride`, 'table', 3],
  ['access-to-transit-table', `${N}/communities/access-to-transit-program`, 'table', 1],
  ['community-planning-table', `${N}/communities/community-planning`, 'table', 1],
  ['meeting-materials-first-meetings', `${N}/about-nita/boards-and-committees/meeting-materials`, 'main ~ *', 1],
  ['mtb-home-learn-more', `${M}/`, 'a:text-is("Learn More")', 4],
  ['budget-tables', `${N}/transit-funding/2027-regional-transit-budget`, 'table', 2],
];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const out = [`ariaSnapshot check, ${new Date().toISOString()}, Chrome ${b.version()}, 1280x800`, ''];
  let cur = '';
  for (const [id, url, sel, n] of T) {
    if (url !== cur) { await p.goto(url, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2500); cur = url; }
    const loc = p.locator(sel);
    const c = await loc.count();
    out.push(`## ${id} (${url}) selector ${sel}: ${c} matches`);
    for (let i = 0; i < Math.min(n, c); i++) {
      const target = id.includes('learn-more') ? loc.nth(i).locator('xpath=ancestor::*[self::div or self::section][2]') : loc.nth(i);
      try { out.push((await target.ariaSnapshot({ timeout: 5000 })).split('\n').slice(0, 40).join('\n')); } catch (e) { out.push(`(snapshot failed: ${e.message.split('\n')[0]})`); }
      out.push('---');
    }
    out.push('');
  }
  fs.writeFileSync(path.join(__dirname, 'aria-snapshots.txt'), out.join('\n') + '\n');
  await b.close();
})();
