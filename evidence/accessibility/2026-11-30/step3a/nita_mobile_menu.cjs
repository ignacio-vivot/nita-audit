// Step 3 part A (2026-11-30): NITA mobile menu at 375x812 (desktop browser, the layout a keyboard user
// also gets at high zoom). Records the visible focusable header controls, the menu button's name, role,
// and ARIA state; then opens it with Enter and records the next 40 Tab stops (inside or outside the
// menu, visible or not), whether Escape closes it, the close control, and submenu buttons.
// Output: nita-mobile-menu.txt and screenshots.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  const log = [`NITA mobile menu, ${new Date().toISOString()}, Chrome ${browser.version()}, 375x812 desktop browser`, ''];
  await page.goto('https://nita.illinois.gov/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const desc = () => page.evaluate(() => {
    const a = document.activeElement; const r = a.getBoundingClientRect(); const s = getComputedStyle(a);
    const vis = r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && r.bottom > 0 && r.top < innerHeight + 2000;
    let inMenu = a.closest('[class*="mobile"], [id*="mobile"], [x-show], [aria-modal]');
    return `${a.tagName.toLowerCase()} "${(a.innerText || a.getAttribute('aria-label') || a.value || '').replace(/\s+/g, ' ').trim().slice(0, 50)}" aria-expanded=${a.getAttribute('aria-expanded')} at y=${Math.round(r.y)} size=${Math.round(r.width)}x${Math.round(r.height)} ${vis ? '' : 'NOT VISIBLE'} container=${inMenu ? (inMenu.id || String(inMenu.className).slice(0, 50)) : '-'}`;
  });
  // Tab from top until the first button
  log.push('Tab stops from the top of the page (closed menu):');
  let menuBtnIndex = -1;
  for (let i = 1; i <= 8; i++) { await page.keyboard.press('Tab'); const d = await desc(); log.push(`  ${i}: ${d}`); if (menuBtnIndex < 0 && /^button/.test(d)) menuBtnIndex = i; }
  const btnInfo = await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => { const r = x.getBoundingClientRect(); return r.width > 0 && r.y < 120; });
    if (!b) return null; b.setAttribute('data-probe', 'menu');
    return { html: b.outerHTML.replace(/\s+/g, ' ').slice(0, 900), controls: b.getAttribute('aria-controls') };
  });
  log.push('', `First visible header button: ${JSON.stringify(btnInfo)}`);
  const cdp = await page.context().newCDPSession(page);
  const ax = async (sel) => { const { root } = await cdp.send('DOM.getDocument'); const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: sel });
    const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false }); return nodes.map((n) => `${n.role && n.role.value} "${n.name && n.name.value}"${(n.properties || []).filter((p) => ['expanded', 'haspopup'].includes(p.name)).map((p) => ` ${p.name}=${p.value.value}`).join('')}`).join(' | '); };
  log.push(`Accessibility tree of the menu button: ${await ax('[data-probe="menu"]')}`);
  await page.screenshot({ path: path.join(__dirname, 'mobile-menu-closed.png') });
  await page.focus('[data-probe="menu"]'); await page.keyboard.press('Enter'); await page.waitForTimeout(1000);
  log.push(`After Enter: ${await ax('[data-probe="menu"]')}; focus=${await desc()}`);
  await page.screenshot({ path: path.join(__dirname, 'mobile-menu-open.png') });
  const menuHtml = await page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 300 && r.height > 300 && s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0.5; };
    const cand = [...document.querySelectorAll('div, nav')].filter((e) => vis(e) && getComputedStyle(e).position.match(/fixed|absolute/));
    const m = cand[cand.length - 1]; if (!m) return 'not found';
    m.setAttribute('data-probe', 'panel');
    return `${m.tagName.toLowerCase()} id=${m.id} class=${String(m.className).slice(0, 150)} role=${m.getAttribute('role')} aria-modal=${m.getAttribute('aria-modal')} position=${getComputedStyle(m).position}; buttons inside: ${[...m.querySelectorAll('button')].map((b) => `"${b.innerText.trim() || b.getAttribute('aria-label') || '(no text)'}" expanded=${b.getAttribute('aria-expanded')}`).join('; ')}`;
  });
  log.push(`Open panel: ${menuHtml}`, '', 'Tab stops after opening:');
  for (let i = 1; i <= 40; i++) {
    await page.keyboard.press('Tab');
    const inPanel = await page.evaluate(() => { const p = document.querySelector('[data-probe="panel"]'); return p ? p.contains(document.activeElement) : null; });
    log.push(`  ${i}: ${await desc()} ${inPanel ? '[in panel]' : '[OUTSIDE panel]'}`);
  }
  await page.focus('[data-probe="menu"]').catch(() => {});
  await page.keyboard.press('Escape'); await page.waitForTimeout(600);
  log.push('', `Escape (focus on menu button): ${await ax('[data-probe="menu"]')}; panel visible=${await page.evaluate(() => { const p = document.querySelector('[data-probe="panel"]'); if (!p) return null; const s = getComputedStyle(p); return s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0.5; })}`);
  fs.writeFileSync(path.join(__dirname, 'nita-mobile-menu.txt'), log.join('\n') + '\n');
  await browser.close();
})();
