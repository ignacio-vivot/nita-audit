// Step 3 part A (2026-11-30): operate the NITA header mega-menus with the keyboard and the pointer.
// For each top-level button (desktop 1280x800, homepage): Enter opens? aria-expanded? where Tab goes
// next, how many Tab presses cross the panel, whether Escape closes it and where focus ends, whether
// Enter toggles it closed, whether Space opens it, and whether the panel stays open when focus moves
// to the next button. Pointer: whether hover alone opens a panel (WCAG 1.4.13), and whether a click
// outside closes it. Output: nita-menus.txt and screenshots menu-*.png.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const URL = 'https://nita.illinois.gov/';

const state = (page) => page.evaluate(() => {
  const vis = (e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect();
    return s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0.05 && r.height > 2; };
  const t = [...document.querySelectorAll('button.droptrigger')].filter((b) => b.offsetParent);
  const a = document.activeElement;
  return {
    expanded: t.map((b) => `${b.innerText.trim()}=${b.getAttribute('aria-expanded')}`).filter((x) => x.endsWith('true')),
    open: t.filter((b) => { const d = b.parentElement.querySelector('.dropitem'); return d && vis(d); }).map((b) => b.innerText.trim()),
    focus: a ? `${a.tagName.toLowerCase()} "${(a.innerText || a.getAttribute('aria-label') || a.value || '').trim().slice(0, 50)}"${a.closest('.dropitem') ? ' (inside a panel)' : ''}` : 'none',
  };
});

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`NITA header menus, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800, ${URL}`, ''];
  const fresh = async () => { await page.goto(URL, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500); };
  const s = async (label) => { const st = await state(page); log.push(`  ${label}: open=[${st.open}] aria-expanded=true on [${st.expanded}] focus=${st.focus}`); return st; };
  await fresh();
  const names = await page.$$eval('button.droptrigger', (bs) => bs.filter((b) => b.offsetParent).map((b) => b.innerText.trim()));
  // Panel contents
  const panels = await page.$$eval('button.droptrigger', (bs) => bs.filter((b) => b.offsetParent).map((b) => {
    const d = b.parentElement.querySelector('.dropitem');
    const links = d ? [...d.querySelectorAll('a')] : [];
    return `${b.innerText.trim()}: panel ${d ? `<${d.tagName.toLowerCase()} class="${d.className.slice(0, 120)}">` : 'none'}; ${links.length} links; headings ${d ? d.querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading]').length : 0}; lists ${d ? d.querySelectorAll('ul,ol').length : 0}; id=${d && d.id}`;
  }));
  log.push('Panels:', ...panels.map((p) => '  ' + p), '');
  for (const name of names) {
    log.push(`## ${name}`);
    await fresh();
    const btn = page.locator('button.droptrigger', { hasText: name }).first();
    await btn.focus(); await s('focused');
    await page.keyboard.press('Enter'); await page.waitForTimeout(500); const o = await s('after Enter');
    if (name === names[2]) await page.screenshot({ path: path.join(__dirname, `menu-${name.toLowerCase().replace(/\W+/g, '-')}-open.png`) });
    // Tab through the panel
    let n = 0; let st;
    for (; n < 60; n++) { await page.keyboard.press('Tab'); st = await state(page); if (!/inside a panel/.test(st.focus)) break; }
    log.push(`  Tab presses spent inside the panel: ${n}; then focus=${st.focus}; open=[${st.open}]`);
    // Escape from inside the panel
    await fresh(); await btn.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(400);
    await page.keyboard.press('Tab'); await s('Tab once after opening');
    await page.keyboard.press('Escape'); await page.waitForTimeout(400); await s('Escape from first panel link');
    // Escape with focus on the button
    await fresh(); await btn.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(400);
    await page.keyboard.press('Escape'); await page.waitForTimeout(400); await s('Escape on the button');
    await page.keyboard.press('Enter'); await page.waitForTimeout(400); await s('Enter again (toggle)');
    // Space
    await fresh(); await btn.focus(); await page.keyboard.press('Space'); await page.waitForTimeout(400); await s('after Space');
    // Arrow down
    await fresh(); await btn.focus(); await page.keyboard.press('ArrowDown'); await page.waitForTimeout(400); await s('ArrowDown on closed button');
    // Shift+Tab to previous button while open
    await fresh(); await btn.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(400);
    await page.keyboard.press('Shift+Tab'); await page.waitForTimeout(300); await s('Shift+Tab from the open button');
    // Hover
    await fresh(); const box = await btn.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(800); await s('pointer hover only');
    await btn.click(); await page.waitForTimeout(500); await s('click');
    await page.mouse.click(640, 700); await page.waitForTimeout(500); await s('click outside the panel');
    log.push('');
  }
  // Two menus open at once?
  await fresh();
  await page.locator('button.droptrigger', { hasText: names[0] }).first().click(); await page.waitForTimeout(400);
  await page.locator('button.droptrigger', { hasText: names[1] }).first().click(); await page.waitForTimeout(400);
  log.push('## Click one menu, then the next'); await s('after clicking two buttons');
  await page.screenshot({ path: path.join(__dirname, 'menu-two-clicked.png') });
  fs.writeFileSync(path.join(__dirname, 'nita-menus.txt'), log.join('\n') + '\n');
  await browser.close();
})();
