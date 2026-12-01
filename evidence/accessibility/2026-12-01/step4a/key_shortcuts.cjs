// Step 4 part A (2026-12-01): WCAG 2.1.4 Character Key Shortcuts.
// On one NITA page and one My Transit Benefit page: lists the keydown/keyup/keypress listeners on window,
// document, and body with the script that registered them (CDP scriptId -> URL). Then, with focus on the
// page body (not in a field), presses single printable keys and records whether anything happens: URL,
// focused element, scroll position, visible dialogs or panels, or document text length.
// Output: key-shortcuts.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const KEYS = ['s', 'f', 'm', 'h', 'j', 'k', 'n', 'p', '/', '?', '1', 'g', 'c', 'Space'];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const log = [`Character key shortcuts, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`, ''];
  for (const url of ['https://nita.illinois.gov/riders', 'https://www.mytransitbenefit.com/employers']) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const cdp = await page.context().newCDPSession(page);
    const scripts = {};
    await cdp.send('Debugger.enable');
    cdp.on('Debugger.scriptParsed', (e) => { scripts[e.scriptId] = e.url || '(inline script)'; });
    await page.goto(url, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(6000);
    log.push(`## ${url}`);
    for (const expr of ['window', 'document', 'document.body']) {
      const { result } = await cdp.send('Runtime.evaluate', { expression: expr });
      const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId });
      listeners.filter((l) => /^key/.test(l.type)).forEach((l) => log.push(`  ${expr} ${l.type} from ${scripts[l.scriptId] || 'script ' + l.scriptId} line ${l.lineNumber}`));
    }
    const state = () => page.evaluate(() => {
      const vis = [...document.querySelectorAll('[role=dialog], dialog, .dropitem, #mobilenav, .fslightbox-container, [aria-modal]')].filter((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.height > 0 && parseFloat(s.opacity) > 0.1; }).length;
      return `${location.href}|${document.activeElement.tagName}|${Math.round(scrollY)}|${vis}|${document.body.innerText.length}`; });
    const changes = [];
    for (const k of KEYS) {
      await page.evaluate(() => { document.activeElement && document.activeElement.blur && document.activeElement.blur(); scrollTo(0, 0); });
      await page.waitForTimeout(200);
      const before = await state();
      await page.keyboard.press(k); await page.waitForTimeout(700);
      const after = await state();
      if (before !== after) changes.push(`${k}: ${before} -> ${after}`);
      if (page.url() !== url) { await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(3000); }
    }
    log.push(`  keys pressed with focus on the page: ${KEYS.join(' ')}`, `  changes: ${changes.length ? '' : 'none, except as listed'}`, ...changes.map((c) => '    ' + c), '');
    await page.close();
  }
  fs.writeFileSync(path.join(__dirname, 'key-shortcuts.txt'), log.join('\n') + '\n'); console.log(log.join('\n'));
  await browser.close();
})();
