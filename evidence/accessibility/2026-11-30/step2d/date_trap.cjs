// Step 2 part D (2026-11-30): possible keyboard trap in the How to ride trip planner date field.
// Focuses the date input, presses Tab and Shift+Tab, with the field empty and after typing a date,
// and records which element has focus after each press; checks for keydown handlers on the field.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const out = [`Trip planner date field keyboard test, ${new Date().toISOString()}, Chrome ${b.version()}`];
  const where = (p) => p.evaluate(() => { const e = document.activeElement; return `${e.tagName.toLowerCase()}${e.type ? '[' + e.type + ']' : ''} ${(e.name || e.id || e.innerText || '').toString().slice(0, 30)}`; });
  for (const scenario of ['empty', 'typed', 'shift-tab']) {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    await p.goto('https://nita.illinois.gov/riders/how-to-ride', { waitUntil: 'load' }); await p.waitForTimeout(2000);
    const date = p.locator('#tripPlanner input[type=date]');
    await date.focus();
    if (scenario === 'typed') await p.keyboard.type('12152026');
    const seq = [];
    for (let i = 0; i < 8; i++) { await p.keyboard.press(scenario === 'shift-tab' ? 'Shift+Tab' : 'Tab'); seq.push(await where(p)); }
    out.push(`${scenario}: ${seq.join(' -> ')}`);
    if (scenario === 'empty') {
      const client = await p.context().newCDPSession(p);
      const { result } = await client.send('Runtime.evaluate', { expression: "document.querySelector('#tripPlanner input[type=date]')" });
      const { listeners } = await client.send('DOMDebugger.getEventListeners', { objectId: result.objectId, depth: 0 });
      out.push(`listeners on the date input: ${listeners.map((l) => l.type).join(', ') || 'none'}`);
      const { result: w } = await client.send('Runtime.evaluate', { expression: 'document' });
      const dl = await client.send('DOMDebugger.getEventListeners', { objectId: w.objectId, depth: 0 });
      out.push(`document listeners: ${[...new Set(dl.listeners.map((l) => l.type))].join(', ')}`);
    }
    await p.close();
  }
  fs.writeFileSync(path.join(__dirname, 'date-field-test.txt'), out.join('\n') + '\n');
  console.log(out.join('\n'));
  await b.close();
})();
