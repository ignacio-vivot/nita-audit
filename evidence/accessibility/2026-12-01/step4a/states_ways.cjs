// Step 4 part A (2026-12-01): 1.4.11 states and 2.4.5 ways.
// 1.4.11: (a) footer form field border unfocused vs focused, against the field and the footer background;
// (b) homepage carousel indicators: active vs inactive color and size, against the background;
// (c) tab labels on Riders: selected vs unselected styling (color, background, border) and contrast.
// 2.4.5: My Transit Benefit header navigation and homepage links to each of the four pages; NITA search,
// navigation, footer navigation, and breadcrumb presence on a sample page.
// Output: states-ways.txt.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const lum = (rgb) => { const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}'; document.head.appendChild(s); }); });
  const log = [`States (1.4.11) and ways (2.4.5), ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`, ''];
  const bgOf = `(e) => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c && !c.endsWith(', 0)') && c !== 'transparent') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; }`;
  await page.goto('https://nita.illinois.gov/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const field = async () => page.evaluate((bg) => { const f = document.getElementById('formFirstName'); const s = getComputedStyle(f); const B = eval(bg);
    return { border: s.borderTopColor, width: s.borderTopWidth, shadow: s.boxShadow, outline: `${s.outlineStyle} ${s.outlineColor} ${s.outlineWidth}`, fieldBg: s.backgroundColor, outer: B(f.parentElement) }; }, bgOf);
  const u = await field(); await page.focus('#formFirstName'); await page.waitForTimeout(200); const fo = await field();
  log.push('## 1.4.11 (a) footer field focus', `  unfocused: border ${u.border} ${u.width}, shadow ${u.shadow}, field ${u.fieldBg}, footer ${u.outer}`, `  focused:   border ${fo.border} ${fo.width}, shadow ${fo.shadow}, outline ${fo.outline}`,
    `  focused border vs field background ${ratio(fo.border, fo.fieldBg)}:1; vs unfocused border ${ratio(fo.border, u.border)}:1; unfocused border vs footer ${ratio(u.border, u.outer)}:1`);
  await page.locator('#formFirstName').screenshot({ path: path.join(__dirname, 'footer-field-focused.png') });
  const dots = await page.evaluate((bg) => { const B = eval(bg); return [...document.querySelectorAll('#dot-navigation li')].map((d) => { const s = getComputedStyle(d); const r = d.getBoundingClientRect(); return { active: d.classList.contains('active'), color: s.backgroundColor, opacity: s.opacity, size: `${Math.round(r.width)}x${Math.round(r.height)}`, around: B(d.parentElement) }; }); }, bgOf);
  log.push('', '## 1.4.11 (b) carousel indicators', ...dots.map((d) => `  ${d.active ? 'active  ' : 'inactive'} ${d.color} opacity ${d.opacity} ${d.size} on ${d.around} = ${ratio(d.color, d.around)}:1`));
  if (dots.length > 1) { const a = dots.find((d) => d.active); const i = dots.find((d) => !d.active); if (a && i) log.push(`  active vs inactive: ${ratio(a.color, i.color)}:1`); }
  await page.locator('#dot-navigation').screenshot({ path: path.join(__dirname, 'carousel-dots.png') }).catch(() => {});
  await page.goto('https://nita.illinois.gov/riders', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const tabs = await page.evaluate((bg) => { const B = eval(bg); return [...document.querySelectorAll('[data-target]')].filter((t) => t.getBoundingClientRect().width > 0).slice(0, 3).map((t) => { const s = getComputedStyle(t);
    return { label: t.innerText.trim(), cls: t.className, color: s.color, bg: B(t), border: `${s.borderBottomWidth} ${s.borderBottomStyle} ${s.borderBottomColor}`, weight: s.fontWeight, deco: s.textDecorationLine, around: B(t.parentElement.parentElement) }; }); }, bgOf);
  log.push('', '## 1.4.11 (c) tab labels on Riders (first tab is selected on load)', ...tabs.map((t) => `  "${t.label}" class="${t.cls}" color ${t.color} bg ${t.bg} border-bottom ${t.border} weight ${t.weight}`));
  if (tabs.length > 1) log.push(`  selected vs unselected background: ${ratio(tabs[0].bg, tabs[1].bg)}:1; selected bg vs surrounding ${tabs[0].around}: ${ratio(tabs[0].bg, tabs[0].around)}:1; selected border vs unselected bg ${tabs[0].border.split(' ').slice(2).join(' ')}`);
  await page.locator('[data-target]').first().evaluate((e) => e.parentElement.scrollIntoView({ block: 'center' }));
  await page.locator('[data-target]').first().evaluate((e) => e.parentElement.setAttribute('data-probe', 'tabs'));
  await page.locator('[data-probe=tabs]').screenshot({ path: path.join(__dirname, 'riders-tabs.png') }).catch(() => {});
  // 2.4.5
  await page.goto('https://www.mytransitbenefit.com/', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2000);
  const mtb = await page.evaluate(() => { const pages = ['/', '/behind-the-benefits', '/employers', '/employees'];
    const norm = (h) => { try { const u = new URL(h, location.href); return u.host === location.host ? u.pathname.replace(/\/$/, '') || '/' : null; } catch (e) { return null; } };
    const inRegion = (sel) => new Set([...document.querySelectorAll(sel + ' a[href]')].map((a) => norm(a.getAttribute('href'))).filter(Boolean));
    const header = inRegion('header'); const footer = inRegion('footer'); const all = new Set([...document.querySelectorAll('a[href]')].map((a) => norm(a.getAttribute('href'))).filter(Boolean));
    return pages.map((p) => `${p}: header ${header.has(p)}, footer ${footer.has(p)}, anywhere on the homepage ${all.has(p)}`); });
  log.push('', '## 2.4.5 My Transit Benefit (links on the homepage to each page)', ...mtb.map((x) => '  ' + x));
  await page.goto('https://nita.illinois.gov/riders/access', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2000);
  const nita = await page.evaluate(() => `search form: ${!!document.querySelector('form[action="/search"]')}; header menu links: ${document.querySelectorAll('.dropitem a').length}; footer links: ${document.querySelectorAll('footer a').length}; breadcrumb: ${(document.querySelector('ul.text-lg') || {}).innerText ? document.querySelector('ul.text-lg').innerText.replace(/\s+/g, ' ').trim() : 'none'}`);
  log.push('', '## 2.4.5 NITA (Access Program)', '  ' + nita);
  fs.writeFileSync(path.join(__dirname, 'states-ways.txt'), log.join('\n') + '\n'); console.log(log.join('\n'));
  await browser.close();
})();
