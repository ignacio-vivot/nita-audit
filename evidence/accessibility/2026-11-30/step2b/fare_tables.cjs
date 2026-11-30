// Step 2 part B (2026-11-30): open every <details> accordion on the pages with data tables inside
// accordions, then record each table's header markup and its computed accessibility snapshot.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const pages = ['https://nita.illinois.gov/riders/paying-for-your-ride', 'https://nita.illinois.gov/riders/free-and-reduced-fare-programs'];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const out = [`Tables inside accordions, ${new Date().toISOString()}, Chrome ${b.version()}`, ''];
  for (const u of pages) {
    await p.goto(u, { waitUntil: 'load' }); await p.waitForTimeout(2000);
    await p.$$eval('details', (ds) => ds.forEach((d) => { d.open = true; }));
    await p.waitForTimeout(500);
    out.push(`# ${u}`);
    const n = await p.locator('table').count();
    for (let i = 0; i < n; i++) {
      const t = p.locator('table').nth(i);
      const info = await t.evaluate((t) => ({
        section: (t.closest('details') && t.closest('details').querySelector('summary') ? t.closest('details').querySelector('summary').innerText.trim() : ''),
        th: t.querySelectorAll('th').length, thead: !!t.tHead, caption: t.caption ? t.caption.innerText.trim() : '',
        row0: [...(t.rows[0] ? t.rows[0].cells : [])].map((c) => `${c.tagName.toLowerCase()}:${c.innerText.trim().slice(0, 25)}`).join(' | '),
        col0: [...t.rows].slice(1, 4).map((r) => r.cells[0] ? `${r.cells[0].tagName.toLowerCase()}:${r.cells[0].innerText.trim().slice(0, 25)}` : '').join(' | '),
      }));
      out.push(`## table ${i + 1} [${info.section}] th=${info.th} thead=${info.thead} caption=${JSON.stringify(info.caption)}`, `   row 1: ${info.row0}`, `   col 1: ${info.col0}`);
      try { out.push((await t.ariaSnapshot({ timeout: 5000 })).split('\n').slice(0, 12).map((l) => '   ' + l).join('\n')); } catch (e) { out.push('   ' + e.message.split('\n')[0]); }
    }
    out.push('');
  }
  fs.writeFileSync(path.join(__dirname, 'accordion-tables.txt'), out.join('\n') + '\n');
  await b.close();
})();
