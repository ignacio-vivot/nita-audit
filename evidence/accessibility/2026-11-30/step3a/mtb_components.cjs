// Step 3 part A (2026-11-30): My Transit Benefit components.
// 1) Mobile menu at 375x812 (desktop browser): the menu button's name and state, opening with Enter,
//    Tab stops inside and after the menu, Escape, closing, focus after closing.
// 2) Savings calculators on Employees and Employers (1280x800): field types, how the result is
//    calculated (input, change, or a button), whether the result region is a live region, and the
//    result text after entering sample values with the keyboard.
// 3) The Login control on Employees: element, name, and what it does (form action or navigation),
//    without signing in. Output: mtb-components.txt and screenshots.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const M = 'https://www.mytransitbenefit.com';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const log = [`My Transit Benefit components, ${new Date().toISOString()}`, ''];
  const desc = (page) => page.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); return `${a.tagName.toLowerCase()} "${(a.innerText || a.getAttribute('aria-label') || a.value || '').replace(/\s+/g, ' ').trim().slice(0, 40)}" expanded=${a.getAttribute('aria-expanded')} y=${Math.round(r.y)} ${r.width && r.height ? '' : 'ZERO-SIZE'}`; });
  // 1) Mobile menu
  let page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  const cdp = await page.context().newCDPSession(page);
  await page.goto(M + '/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const btns = await page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => { const r = b.getBoundingClientRect(); return r.width > 0 && r.y < 150; }).map((b, i) => { b.setAttribute('data-probe', 'mb' + i); return `mb${i}: ${b.outerHTML.replace(/\s+/g, ' ').replace(/<path[^>]*>/g, '').slice(0, 500)}`; }));
  log.push('## Mobile menu (375x812)', 'Visible header buttons:', ...btns.map((b) => '  ' + b));
  const stops = []; for (let i = 0; i < 10; i++) { await page.keyboard.press('Tab'); stops.push(await desc(page)); }
  log.push('Tab stops from the top (menu closed):', ...stops.map((s, i) => `  ${i + 1}: ${s}`));
  if (btns.length) {
    const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '[data-probe=mb0]' });
    const ax = async () => { const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false }); return nodes.map((n) => `${n.role.value} "${n.name && n.name.value}"${(n.properties || []).filter((p) => p.name === 'expanded').map((p) => ` expanded=${p.value.value}`).join('')}`).join(' / '); };
    log.push(`Menu button in the accessibility tree: ${await ax()}`);
    await page.focus('[data-probe=mb0]'); await page.keyboard.press('Enter'); await page.waitForTimeout(1000);
    log.push(`After Enter: ${await ax()}; focus=${await desc(page)}`);
    await page.screenshot({ path: path.join(__dirname, 'mtb-mobile-menu-open.png') });
    const s2 = []; for (let i = 0; i < 12; i++) { await page.keyboard.press('Tab'); s2.push(await desc(page)); }
    log.push('Tab stops after opening:', ...s2.map((s, i) => `  ${i + 1}: ${s}`));
    await page.focus('[data-probe=mb0]').catch(() => {}); await page.keyboard.press('Escape'); await page.waitForTimeout(600);
    log.push(`Escape on the menu button: ${await ax()}`);
    await page.keyboard.press('Enter'); await page.waitForTimeout(800);
    log.push(`Enter again on the menu button: ${await ax()}; focus=${await desc(page)}`);
  }
  await page.close();
  // 2) Calculators
  page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  for (const [p, vals] of [['/employees', { trans_expense: '150' }], ['/employers', { employees: '25', trans_expense: '120' }]]) {
    await page.goto(M + p, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    const before = await page.evaluate(() => {
      const f = document.querySelector('#trans_expense') || document.querySelector('#employees');
      const box = f.closest('form, section, .grid') || f.parentElement.parentElement;
      box.setAttribute('data-probe', 'calc');
      const live = [...box.querySelectorAll('[aria-live], [role=status], [role=alert], output')].map((e) => `${e.tagName.toLowerCase()} aria-live=${e.getAttribute('aria-live')} role=${e.getAttribute('role')}`);
      return { fields: [...box.querySelectorAll('input, select, button')].map((e) => `${e.tagName.toLowerCase()}#${e.id} type=${e.type} inputmode=${e.getAttribute('inputmode')}`), live, text: box.innerText.replace(/\s+/g, ' ').slice(0, 500) };
    });
    log.push('', `## Calculator on ${p}`, `Fields: ${before.fields.join('; ')}`, `Live regions in the calculator: ${before.live.join('; ') || 'none'}`, `Text before: ${before.text}`);
    for (const [id, v] of Object.entries(vals)) { await page.focus('#' + id); await page.keyboard.type(v); await page.keyboard.press('Tab'); await page.waitForTimeout(500); }
    const sel = await page.$('#salary_rate'); if (sel) { await page.focus('#salary_rate'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Tab'); await page.waitForTimeout(500); }
    const after = await page.evaluate(() => document.querySelector('[data-probe=calc]').innerText.replace(/\s+/g, ' ').slice(0, 600));
    log.push(`Text after typing ${JSON.stringify(vals)}${sel ? ' and choosing the next salary option' : ''}: ${after}`, `Focus after: ${await desc(page)}`);
    await page.locator('[data-probe=calc]').screenshot({ path: path.join(__dirname, `mtb-calculator${p.replace('/', '-')}.png`) });
  }
  // 3) Login
  await page.goto(M + '/employees', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const login = await page.evaluate(() => { const b = [...document.querySelectorAll('button, a, input[type=submit]')].find((e) => /^\s*login\s*$/i.test(e.innerText || e.value || '')); if (!b) return 'not found'; const f = b.closest('form');
    return `${b.outerHTML.replace(/\s+/g, ' ').slice(0, 300)}; form: ${f ? `action=${f.action} method=${f.method} target=${f.target} fields=${[...f.elements].map((e) => `${e.tagName.toLowerCase()}[${e.type}] name=${e.name}`).join(', ')}` : 'none'}`; });
  log.push('', '## Login control on Employees', login);
  fs.writeFileSync(path.join(__dirname, 'mtb-components.txt'), log.join('\n') + '\n');
  await browser.close();
})();
