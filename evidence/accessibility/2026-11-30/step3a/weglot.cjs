// Step 3 part A (2026-11-30): operate the Weglot language switcher on the NITA homepage (1280x800).
// Records its markup and accessibility tree, then: Enter/Space opens? aria-expanded? where focus goes,
// arrow keys, Tab through options, Escape, choosing Español with the keyboard (URL, lang, focus after),
// and whether the open list covers content. Output: weglot.txt and screenshots.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const cdp = await page.context().newCDPSession(page);
  const log = [`Weglot switcher, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`, ''];
  const fresh = async () => { await page.goto('https://nita.illinois.gov/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(3500); };
  const focus = () => page.evaluate(() => { const a = document.activeElement; return `${a.tagName.toLowerCase()}${a.id ? '#' + a.id : ''} role=${a.getAttribute('role')} "${(a.innerText || a.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40)}" lang=${a.getAttribute('lang')} expanded=${a.getAttribute('aria-expanded')}`; });
  const listState = () => page.evaluate(() => { const l = document.querySelector('.weglot_switcher ul, .wg-drop ul, [role=listbox], .country-selector ul'); if (!l) return 'no list'; const s = getComputedStyle(l); const r = l.getBoundingClientRect(); return `list visible=${s.display !== 'none' && s.visibility !== 'hidden' && r.height > 5} height=${Math.round(r.height)}`; });
  await fresh();
  const html = await page.evaluate(() => { const w = document.querySelector('.weglot_switcher, .weglot-container, [class*="weglot"]'); return w ? w.outerHTML.replace(/\s+/g, ' ').slice(0, 2500) : 'not found'; });
  log.push(`Markup: ${html}`, '');
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const wg = nodes.filter((n) => !n.ignored && n.name && /English|Español|Polski|Français|العربية|中文/.test(n.name.value || '') && ['combobox', 'listbox', 'option', 'button', 'link', 'menuitem', 'menu', 'list', 'listitem'].includes(n.role && n.role.value));
  log.push('Accessibility tree nodes (closed):', ...wg.slice(0, 12).map((n) => `  ${n.role.value} "${n.name.value}"${(n.properties || []).filter((p) => ['expanded', 'haspopup', 'focusable', 'controls'].includes(p.name)).map((p) => ` ${p.name}=${JSON.stringify(p.value.value || p.value.relatedNodes)}`).join('')}`), '');
  // Reach by Tab: how many presses from the top?
  let n = 0; let f = '';
  for (; n < 150; n++) { await page.keyboard.press('Tab'); f = await focus(); if (/English|weglot|wg-/i.test(f) || /lang=en/.test(f)) break; }
  log.push(`Reached by Tab after ${n + 1} presses: ${f}`);
  await page.keyboard.press('Enter'); await page.waitForTimeout(700);
  log.push(`Enter: focus=${await focus()}; ${await listState()}`);
  await page.screenshot({ path: path.join(__dirname, 'weglot-open.png') });
  await page.keyboard.press('ArrowDown'); await page.waitForTimeout(300); log.push(`ArrowDown: focus=${await focus()}; ${await listState()}`);
  await page.keyboard.press('ArrowUp'); await page.waitForTimeout(300); log.push(`ArrowUp: focus=${await focus()}; ${await listState()}`);
  const tabs = []; for (let i = 0; i < 6; i++) { await page.keyboard.press('Tab'); await page.waitForTimeout(150); tabs.push(await focus()); }
  log.push('Tab x6 after opening:', ...tabs.map((t) => '  ' + t), `  ${await listState()}`);
  await page.keyboard.press('Escape'); await page.waitForTimeout(400); log.push(`Escape: focus=${await focus()}; ${await listState()}`);
  // Choose Español by keyboard
  await fresh();
  for (let i = 0; i <= n; i++) await page.keyboard.press('Tab');
  await page.keyboard.press('Enter'); await page.waitForTimeout(600);
  let chosen = ''; for (let i = 0; i < 25; i++) { await page.keyboard.press('Tab'); const ff = await focus(); if (/Español|lang=es/.test(ff)) { chosen = ff; break; } }
  log.push(`Tabbed to Spanish option: ${chosen || 'not reached by Tab'}`);
  if (chosen) {
    await page.keyboard.press('Enter'); await page.waitForTimeout(4000);
    log.push(`After Enter: url=${page.url()} html lang=${await page.evaluate(() => document.documentElement.lang)} focus=${await focus()}`);
  }
  fs.writeFileSync(path.join(__dirname, 'weglot.txt'), log.join('\n') + '\n');
  await browser.close();
})();
