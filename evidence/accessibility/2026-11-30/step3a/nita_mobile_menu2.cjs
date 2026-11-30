// Step 3 part A (2026-11-30): NITA mobile menu follow-up at 375x812.
// Section items (a.mobilesubtrig): markup, accessibility tree, what Enter does (navigate or expand),
// and the submenu's links. Search field and button names. Close button: focus after closing.
// Whether page content focused after the panel is covered by it. Output: nita-mobile-menu-2.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  const cdp = await page.context().newCDPSession(page);
  const log = [`NITA mobile menu follow-up, ${new Date().toISOString()}, Chrome ${browser.version()}, 375x812`, ''];
  const open = async () => { await page.goto('https://nita.illinois.gov/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    await page.focus('#mobileopen'); await page.keyboard.press('Enter'); await page.waitForTimeout(900); };
  const ax = async (sel) => { const { root } = await cdp.send('DOM.getDocument', { depth: -1 }); const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: sel });
    const out = []; for (const nodeId of nodeIds.slice(0, 3)) { const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false });
      out.push(nodes.map((n) => `${n.role && n.role.value} "${n.name && n.name.value}"${(n.properties || []).filter((p) => ['expanded', 'haspopup', 'focusable'].includes(p.name)).map((p) => ` ${p.name}=${p.value.value}`).join('')}`).join(' / ')); }
    return out.join(' || '); };
  await open();
  const trig = await page.evaluate(() => { const t = document.querySelector('#mobilenav a.mobilesubtrig'); return t.outerHTML.replace(/\s+/g, ' ').slice(0, 900); });
  log.push(`First section item container: ${trig}`);
  log.push(`AX of section links: ${await ax('#mobilenav a.mobilesubtrig')}`);
  log.push(`AX of search field and button: ${await ax('#search-bar-mobile input')} || ${await ax('#mobilenav form button, #search-bar-mobile button')}`);
  const sub = await page.evaluate(() => { const t = document.querySelector('#mobilenav a.mobilesubtrig'); const n = t.nextElementSibling; return n ? `${n.tagName.toLowerCase()} class=${String(n.className).slice(0, 100)} display=${getComputedStyle(n).display} links=${n.querySelectorAll('a').length}` : 'none'; });
  log.push(`Element after the first section item: ${sub}`);
  // Enter on Region
  const before = page.url();
  await page.locator('#mobilenav a.mobilesubtrig', { hasText: 'Region' }).first().focus();
  await page.keyboard.press('Enter'); await page.waitForTimeout(1200);
  const after = await page.evaluate(() => { const t = document.querySelector('#mobilenav a.mobilesubtrig'); const n = t.nextElementSibling; return { url: location.href, sub: n ? `display=${getComputedStyle(n).display} height=${Math.round(n.getBoundingClientRect().height)}` : 'none', focus: document.activeElement.innerText.trim().slice(0, 40) }; });
  log.push(`Enter on "Region": url ${before} -> ${after.url}; submenu ${after.sub}; focus "${after.focus}"`);
  await page.screenshot({ path: path.join(__dirname, 'mobile-menu-region-enter.png') });
  log.push(`AX of section links after Enter: ${await ax('#mobilenav a.mobilesubtrig')}`);
  // Tab into submenu
  const stops = []; for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab'); stops.push(await page.evaluate(() => document.activeElement.innerText.replace(/\s+/g, ' ').trim().slice(0, 40))); }
  log.push(`Next 8 Tab stops: ${stops.map((s) => JSON.stringify(s)).join(', ')}`);
  // Close button
  await open();
  await page.focus('#mobileclose'); await page.keyboard.press('Enter'); await page.waitForTimeout(900);
  log.push(`Close menu with Enter: focus on ${await page.evaluate(() => { const a = document.activeElement; return `${a.tagName.toLowerCase()}#${a.id} "${(a.innerText || '').trim().slice(0, 30)}"`; })}; open button ${await ax('#mobileopen')}`);
  // Covered focus after panel
  await open();
  for (let i = 0; i < 14; i++) await page.keyboard.press('Tab');
  await page.waitForTimeout(400);
  const cov = await page.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); const p = document.getElementById('mobilenav');
    return `focused ${a.tagName.toLowerCase()} "${a.innerText.trim().slice(0, 30)}" at y=${Math.round(r.y)}; element on top is inside the open menu panel: ${p.contains(top)}; panel bottom y=${Math.round(p.getBoundingClientRect().bottom)}`; });
  log.push(`After 14 Tabs from the open button: ${cov}`);
  await page.screenshot({ path: path.join(__dirname, 'mobile-menu-covers-focus.png') });
  fs.writeFileSync(path.join(__dirname, 'nita-mobile-menu-2.txt'), log.join('\n') + '\n');
  await browser.close();
})();
