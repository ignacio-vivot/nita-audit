// Step 3 part A (2026-11-30): NITA mobile submenu "Back" control and mobile search names, 375x812.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  const cdp = await page.context().newCDPSession(page);
  const log = [`NITA mobile Back and search, ${new Date().toISOString()}, Chrome ${browser.version()}, 375x812`, ''];
  await page.goto('https://nita.illinois.gov/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  await page.focus('#mobileopen'); await page.keyboard.press('Enter'); await page.waitForTimeout(900);
  await page.locator('#mobilenav a.mobilesubtrig', { hasText: 'Region' }).first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(900);
  const back = await page.evaluate(() => {
    const sub = [...document.querySelectorAll('#mobilenav .mobilesubcontent')].find((e) => getComputedStyle(e).display !== 'none');
    const el = [...sub.querySelectorAll('*')].find((e) => e.childElementCount <= 2 && /^\s*Back\s*$/.test(e.innerText || ''));
    const host = el.closest('a,button,[role=button],[tabindex],div');
    host.setAttribute('data-probe', 'back');
    return { html: host.outerHTML.replace(/\s+/g, ' ').slice(0, 700), tabIndex: host.tabIndex, cursor: getComputedStyle(host).cursor };
  });
  log.push(`Back control: ${JSON.stringify(back)}`);
  const lst = await cdp.send('Runtime.evaluate', { expression: 'document.querySelector("[data-probe=back]")' });
  const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: lst.result.objectId });
  log.push(`Listeners on Back: ${listeners.map((l) => l.type).join(', ') || 'none'}`);
  // Shift+Tab from the first submenu link
  await page.keyboard.press('Tab'); const f1 = await page.evaluate(() => document.activeElement.innerText.trim());
  await page.keyboard.press('Shift+Tab'); const f2 = await page.evaluate(() => document.activeElement.innerText.replace(/\s+/g, ' ').trim());
  log.push(`Tab from Region -> "${f1}"; Shift+Tab -> "${f2}" (Back is skipped in both directions if neither is Back)`);
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  for (const sel of ['#search-bar-mobile', '#mobilenav button[type=submit]', '#mobilenav form button']) {
    const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: sel });
    for (const nodeId of nodeIds.slice(0, 1)) { const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false });
      const { outerHTML } = await cdp.send('DOM.getOuterHTML', { nodeId });
      log.push(`${sel}: ${nodes.map((n) => `${n.role.value} "${n.name && n.name.value}"`).join(' / ')} — ${outerHTML.replace(/\s+/g, ' ').replace(/<path[^>]*>/g, '').slice(0, 400)}`); }
  }
  fs.writeFileSync(path.join(__dirname, 'nita-mobile-back.txt'), log.join('\n') + '\n');
  await browser.close();
})();
