// Step 3 part A (2026-11-30): My Transit Benefit follow-up.
// 1) Mobile menu (375x812): after the last menu item, is the next focused page element covered by the
//    open menu? Close menu button: focus after closing.
// 2) Login dropdown on Employees (1280x800): accessibility tree of the button, Enter opens? items
//    reachable by Tab? Escape? click outside? Output: mtb-followup.txt and screenshots.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const M = 'https://www.mytransitbenefit.com';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const log = [`My Transit Benefit follow-up, ${new Date().toISOString()}`, ''];
  const desc = (page) => page.evaluate(() => { const a = document.activeElement; return `${a.tagName.toLowerCase()}${a.id ? '#' + a.id : ''} "${(a.innerText || a.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40)}"`; });
  let page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  const open = async () => { await page.goto(M + '/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500); await page.focus('#mobileopen'); await page.keyboard.press('Enter'); await page.waitForTimeout(1000); };
  await open();
  for (let i = 0; i < 9; i++) await page.keyboard.press('Tab');
  await page.waitForTimeout(400);
  const cov = await page.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    const panel = document.querySelector('#mobilenav') || [...document.querySelectorAll('div')].find((d) => /absolute|fixed/.test(getComputedStyle(d).position) && d.getBoundingClientRect().height > 300 && d.querySelector('#mobileclose, [id*=close]'));
    return `focused ${a.tagName.toLowerCase()} "${a.innerText.trim().slice(0, 30)}" at y=${Math.round(r.y)}; element on top: ${top ? top.tagName.toLowerCase() + ' "' + (top.innerText || '').trim().slice(0, 30) + '"' : 'none'}; inside the open menu: ${panel ? panel.contains(top) : 'menu panel not identified'}`; });
  log.push('## Mobile menu', `After the last menu item (9 Tabs from the open button): ${cov}`);
  await page.screenshot({ path: path.join(__dirname, 'mtb-mobile-menu-covers-focus.png') });
  await open();
  const closeSel = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /close menu/i.test(x.innerText) && x.getBoundingClientRect().width > 0); if (!b) return null; b.setAttribute('data-probe', 'close'); return b.id || 'no id'; });
  if (closeSel) { await page.focus('[data-probe=close]'); await page.keyboard.press('Enter'); await page.waitForTimeout(900);
    log.push(`Close menu with Enter: focus=${await desc(page)}; open button expanded=${await page.getAttribute('#mobileopen', 'aria-expanded')}`); }
  await page.close();
  page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const cdp = await page.context().newCDPSession(page);
  await page.goto(M + '/employees', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const parent = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((e) => /^\s*login\s*$/i.test(e.innerText) && e.getBoundingClientRect().width > 0); b.setAttribute('data-probe', 'login'); return b.parentElement.outerHTML.replace(/\s+/g, ' ').replace(/<path[^>]*>/g, '').slice(0, 1500); });
  log.push('', '## Login dropdown on Employees (1280x800)', `Markup: ${parent}`);
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '[data-probe=login]' });
  const ax = async () => { const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false }); return nodes.map((n) => `${n.role.value} "${n.name && n.name.value}"${(n.properties || []).filter((p) => ['expanded', 'haspopup'].includes(p.name)).map((p) => ` ${p.name}=${p.value.value}`).join('')}`).join(' / '); };
  const menuVis = () => page.evaluate(() => { const b = document.querySelector('[data-probe=login]'); const links = [...b.parentElement.querySelectorAll('a')]; return links.map((a) => { const r = a.getBoundingClientRect(); const s = getComputedStyle(a); return `"${a.innerText.trim()}" visible=${r.width > 0 && r.height > 0 && s.visibility !== 'hidden'}`; }).join(', ') || 'no links in the same container'; });
  log.push(`Accessibility tree: ${await ax()}`, `Closed: ${await menuVis()}`);
  await page.focus('[data-probe=login]'); await page.keyboard.press('Enter'); await page.waitForTimeout(600);
  log.push(`Enter: ${await ax()}; ${await menuVis()}; focus=${await desc(page)}`);
  await page.screenshot({ path: path.join(__dirname, 'mtb-login-open.png') });
  const t = []; for (let i = 0; i < 3; i++) { await page.keyboard.press('Tab'); t.push(await desc(page)); }
  log.push(`Tab x3: ${t.join(' | ')}; ${await menuVis()}`);
  await page.focus('[data-probe=login]'); await page.keyboard.press('Escape'); await page.waitForTimeout(500);
  log.push(`Escape: ${await menuVis()}`);
  await page.mouse.click(640, 700); await page.waitForTimeout(500);
  log.push(`Click outside: ${await menuVis()}`);
  fs.writeFileSync(path.join(__dirname, 'mtb-followup.txt'), log.join('\n') + '\n');
  await browser.close();
})();
