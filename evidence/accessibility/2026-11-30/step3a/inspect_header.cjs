// Step 3 part A (2026-11-30): inspect the NITA header menu markup before scripted operation.
// Records the outerHTML (trimmed) of the nav buttons and of the element each one controls,
// their ARIA attributes, and the event listeners on the button and its ancestors (CDP).
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto('https://nita.illinois.gov/', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(3000);
  const out = [];
  const info = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('nav button')].filter((b) => b.offsetParent);
    return btns.map((b, i) => {
      b.setAttribute('data-probe', i);
      const attrs = [...b.attributes].map((a) => `${a.name}=${JSON.stringify(a.value)}`).join(' ');
      const li = b.closest('li') || b.parentElement;
      return { i, text: b.innerText.trim(), attrs, parent: li.outerHTML.replace(/\s+/g, ' ').slice(0, 1800) };
    });
  });
  const cdp = await page.context().newCDPSession(page);
  for (const b of info) {
    out.push(`## ${b.text}`, `button: ${b.attrs}`);
    const { result } = await cdp.send('Runtime.evaluate', { expression: `document.querySelector('[data-probe="${b.i}"]')` });
    let obj = result.objectId; let depth = 0;
    while (obj && depth < 4) {
      const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: obj });
      const desc = await cdp.send('Runtime.callFunctionOn', { objectId: obj, functionDeclaration: 'function(){return this.tagName+(this.id?"#"+this.id:"")+"."+(this.className||"").toString().slice(0,60)}', returnByValue: true });
      if (listeners.length) out.push(`  listeners on ${desc.result.value}: ${listeners.map((l) => l.type).join(', ')}`);
      const parent = await cdp.send('Runtime.callFunctionOn', { objectId: obj, functionDeclaration: 'function(){return this.parentElement}' });
      obj = parent.result.objectId; depth++;
    }
    out.push(`parent li: ${b.parent}`, '');
  }
  // document-level key listeners
  const { result: doc } = await cdp.send('Runtime.evaluate', { expression: 'document' });
  const { listeners: dl } = await cdp.send('DOMDebugger.getEventListeners', { objectId: doc.objectId });
  const { result: win } = await cdp.send('Runtime.evaluate', { expression: 'window' });
  const { listeners: wl } = await cdp.send('DOMDebugger.getEventListeners', { objectId: win.objectId });
  out.push(`document listeners: ${dl.map((l) => l.type).join(', ')}`, `window listeners: ${wl.map((l) => l.type).join(', ')}`);
  fs.writeFileSync(path.join(__dirname, 'header-inspect.txt'), out.join('\n') + '\n');
  await browser.close();
})();
