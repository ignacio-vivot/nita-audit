// Step 3 part B (2026-11-30): details of required markers, the trip planner message, search, and the
// My Transit Benefit calculator with invalid input. Same network safety as form_errors.cjs: all non-GET
// requests are aborted (except reCAPTCHA), and top-level navigation is limited to the two audited hosts.
// 1) Labels with class "required": the ::before/::after content and color, the input's required and
//    aria-required, and the accessibility tree's "required" property; is there a legend explaining it?
// 2) Trip planner: message markup, role/aria-live, color contrast, association with the fields, after an
//    empty submit and after filling only the start field.
// 3) Search: empty query and the query "fare" (GET on the site): page title, H1, result count text,
//    live regions, focus after load.
// 4) Calculator (Employees): letters and a negative number in the expense field: result text.
// Output: form-details.txt and screenshots (the trip planner block is captured by tripplanner_shot.cjs).
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const N = 'https://nita.illinois.gov';
const M = 'https://www.mytransitbenefit.com';
const lum = (rgb) => { const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.route('**/*', (route) => { const r = route.request(); const u = new URL(r.url());
    if (/(^|\.)google\.com$|(^|\.)gstatic\.com$/.test(u.host) && u.pathname.startsWith('/recaptcha/')) return route.continue();
    const off = r.isNavigationRequest() && r.frame() === page.mainFrame() && !['nita.illinois.gov', 'www.mytransitbenefit.com'].includes(u.host);
    return (r.method() !== 'GET' || off) ? route.abort() : route.continue(); });
  const cdp = await ctx.newCDPSession(page);
  const log = [`Form details, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`, ''];
  // 1) Required markers
  for (const u of [`${N}/transit-funding/2027-regional-transit-budget`, `${M}/employers`, `${N}/contact`]) {
    await page.goto(u, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    const info = await page.evaluate(() => [...document.querySelectorAll('form label')].filter((l) => l.getBoundingClientRect().width > 0).map((l) => {
      const f = l.control || document.getElementById(l.htmlFor); const a = getComputedStyle(l, '::after'); const b = getComputedStyle(l, '::before');
      return { text: l.innerText.trim().slice(0, 40), cls: l.classList.contains('required'), after: a.content, afterColor: a.color, before: b.content, input: f ? `${f.id} required=${f.required} aria-required=${f.getAttribute('aria-required')}` : 'no control' };
    }));
    const legend = await page.evaluate(() => { const t = [...document.querySelectorAll('form')].map((f) => f.innerText).join(' '); return (t.match(/[^.\n]*(required|\*)[^.\n]*/i) || ['none'])[0].trim().slice(0, 120); });
    log.push(`## Required markers — ${u}`, ...info.map((i) => `  label "${i.text}" class required=${i.cls} ::after=${i.after} (${i.afterColor}) ::before=${i.before} -> ${i.input}`), `  text in forms mentioning required or *: ${legend}`, '');
  }
  // AX required property for the MTB email field
  await page.goto(`${M}/employers`, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  { const { root } = await cdp.send('DOM.getDocument', { depth: -1 }); const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '#form-input-firstName' });
    const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false });
    log.push(`MTB First Name in the accessibility tree: ${nodes.map((n) => `${n.role.value} "${n.name && n.name.value}" required=${((n.properties || []).find((p) => p.name === 'required') || { value: { value: 'absent' } }).value.value}`).join(' / ')}`, ''); }
  await page.locator('#custom-form').screenshot({ path: path.join(__dirname, 'mtb-contact-form-labels.png') });
  // 2) Trip planner
  for (const [label, vals] of [['empty', {}], ['start only', { '#start': 'Union Station' }]]) {
    await page.goto(`${N}/riders/how-to-ride`, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    for (const [s, v] of Object.entries(vals)) await page.fill(s, v);
    await page.focus('#tripPlanner button[type=submit]'); await page.keyboard.press('Enter'); await page.waitForTimeout(2000);
    const m = await page.evaluate(() => {
      const el = [...document.querySelectorAll('#tripPlanner *, #tripPlanner ~ *')].find((e) => e.childElementCount === 0 && /Please add/i.test(e.innerText || ''));
      if (!el) return null;
      const bg = (e) => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c && !c.endsWith(', 0)') && c !== 'transparent') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; };
      const live = el.closest('[aria-live],[role=alert],[role=status]');
      const ids = el.id ? [...document.querySelectorAll(`[aria-describedby~="${el.id}"],[aria-errormessage="${el.id}"]`)].map((x) => x.id) : [];
      return { html: el.outerHTML.slice(0, 300), parent: el.parentElement.outerHTML.replace(/\s+/g, ' ').slice(0, 300), color: getComputedStyle(el).color, bg: bg(el), size: getComputedStyle(el).fontSize, live: live ? live.outerHTML.slice(0, 120) : 'none', describedBy: ids, invalid: [...document.querySelectorAll('#tripPlanner input')].map((i) => `${i.id || i.name} aria-invalid=${i.getAttribute('aria-invalid')}`).join(', '), focus: document.activeElement.tagName.toLowerCase() + ' ' + (document.activeElement.innerText || '').trim().slice(0, 20) };
    });
    log.push(`## Trip planner, ${label}: ${m ? `message ${m.html}; parent ${m.parent}; color ${m.color} on ${m.bg} = ${m ? ratio(m.color, m.bg) : ''}:1, ${m.size}; live region: ${m.live}; referenced by aria-describedby: ${m.describedBy.join(',') || 'none'}; ${m.invalid}; focus: ${m.focus}` : 'no message'}; url ${page.url()}`);
  }
  log.push('');
  // 3) Search
  for (const q of ['', 'fare', 'zzqxv']) {
    await page.goto(`${N}/`, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2000);
    await page.fill('#search-bar', q); await page.focus('#search-bar'); await page.keyboard.press('Enter');
    await page.waitForLoadState('load'); await page.waitForTimeout(2500);
    const s = await page.evaluate(() => { const h1 = document.querySelector('h1'); const main = document.querySelector('main:last-of-type') || document.body;
      const txt = document.body.innerText; const m = txt.match(/[^\n]*(result|found|no match|nothing)[^\n]*/i);
      return `title="${document.title}" h1="${h1 ? h1.innerText.trim() : ''}" count/status text="${m ? m[0].trim().slice(0, 100) : 'none'}" live regions=${document.querySelectorAll('[aria-live],[role=status],[role=alert]').length} result links=${[...document.querySelectorAll('h2 a, h3 a')].filter((a) => !a.closest('header,footer,nav,.dropitem,#mobilenav')).length} focus=${document.activeElement.tagName.toLowerCase()} search field value="${(document.querySelector('#search-bar') || {}).value}"`; });
    log.push(`## Search "${q}": url ${page.url()}; ${s}`);
    if (q === 'fare') await page.screenshot({ path: path.join(__dirname, 'search-fare.png') });
  }
  log.push('');
  // 4) Calculator with invalid input
  for (const v of ['abc', '-50', '1e3']) {
    await page.goto(`${M}/employees`, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2000);
    await page.focus('#trans_expense'); await page.keyboard.type(v); await page.focus('#salary_rate'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Tab'); await page.waitForTimeout(600);
    const t = await page.evaluate(() => { const f = document.querySelector('#trans_expense'); const box = f.closest('form, section, .grid') || f.parentElement.parentElement; return `field value="${f.value}" -> ${box.innerText.replace(/\s+/g, ' ').match(/Estimated Total Tax Rate.*$/)?.[0].slice(0, 150)}`; });
    log.push(`## Calculator, expense "${v}": ${t}`);
    if (v === 'abc') await page.locator('#trans_expense').evaluate((e) => e.scrollIntoView({ block: 'center' }));
    if (v === 'abc') await page.screenshot({ path: path.join(__dirname, 'mtb-calculator-abc.png') });
  }
  fs.writeFileSync(path.join(__dirname, 'form-details.txt'), log.join('\n') + '\n');
  await browser.close();
})();
