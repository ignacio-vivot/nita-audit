// Step 2 part B (2026-11-30): follow-up snapshots. (1) Why the Paying for your ride tables are
// missing from the accessibility tree; (2) the context of generic "Learn more" links on NITA pages;
// (3) the first meeting block on Meeting Materials.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const N = 'https://nita.illinois.gov';
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const out = [`ariaSnapshot follow-up, ${new Date().toISOString()}, Chrome ${b.version()}`, ''];
  await p.goto(`${N}/riders/paying-for-your-ride`, { waitUntil: 'load' }); await p.waitForTimeout(2500);
  out.push('## Paying for your ride: table ancestors with aria-hidden / role / hidden');
  out.push(JSON.stringify(await p.$$eval('table', (ts) => ts.map((t) => {
    const anc = []; for (let e = t; e; e = e.parentElement) { const a = []; if (e.getAttribute('aria-hidden')) a.push('aria-hidden=' + e.getAttribute('aria-hidden')); if (e.getAttribute('role')) a.push('role=' + e.getAttribute('role')); if (e.hidden) a.push('hidden'); if (getComputedStyle(e).display === 'none') a.push('display:none'); if (a.length) anc.push(e.tagName.toLowerCase() + '.' + (e.className || '').toString().slice(0, 30) + ' ' + a.join(',')); }
    return { first: t.rows[0] && t.rows[0].innerText.replace(/\s+/g, ' ').slice(0, 60), th: t.querySelectorAll('th').length, anc };
  })), null, 1));
  out.push('Table section ariaSnapshot:');
  try { out.push((await p.locator('table').first().locator('xpath=ancestor::*[4]').ariaSnapshot({ timeout: 5000 })).split('\n').slice(0, 40).join('\n')); } catch (e) { out.push(e.message.split('\n')[0]); }
  for (const u of ['/riders', '/communities', '/about-nita', '/']) {
    await p.goto(N + u, { waitUntil: 'load' }); await p.waitForTimeout(2000);
    const l = p.locator('main a, a').filter({ hasText: /^\s*learn more\s*$/i });
    const c = await l.count(); out.push('', `## ${u} "Learn more" links: ${c}`);
    for (let i = 0; i < c; i++) {
      out.push(await l.nth(i).evaluate((a) => {
        let ctx = a.parentElement; for (let k = 0; k < 3 && ctx && ctx.innerText.trim().length < 40; k++) ctx = ctx.parentElement;
        const h = (() => { let e = a; while (e) { let s = e.previousElementSibling; while (s) { const hh = s.matches('h1,h2,h3,h4,h5,h6') ? s : s.querySelector('h1,h2,h3,h4,h5,h6'); if (hh) return hh.tagName + ' ' + hh.innerText.trim().slice(0, 50); s = s.previousElementSibling; } e = e.parentElement; } return ''; })();
        return `- href=${a.getAttribute('href')} | parent=${a.parentElement.tagName.toLowerCase()} | preceding heading: ${h} | context: ${ctx.innerText.replace(/\s+/g, ' ').trim().slice(0, 120)}`;
      }));
    }
  }
  await p.goto(`${N}/about-nita/boards-and-committees/meeting-materials`, { waitUntil: 'load' }); await p.waitForTimeout(2500);
  out.push('', '## Meeting Materials: first meeting card');
  try { out.push((await p.locator('a:has(h2:text-is("Agenda"))').first().locator('xpath=ancestor::*[3]').ariaSnapshot({ timeout: 5000 })).split('\n').slice(0, 40).join('\n')); } catch (e) { out.push(e.message.split('\n')[0]); }
  fs.writeFileSync(path.join(__dirname, 'aria-snapshots-2.txt'), out.join('\n') + '\n');
  await b.close();
})();
