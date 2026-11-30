// Step 3 part B (2026-11-30): error handling of the forms in scope, with empty and clearly invalid values.
// SAFETY: every non-GET request and every top-level navigation to another host is aborted before it leaves
// the browser (page.route), so no message, comment, or subscription can be sent. The only exception is
// reCAPTCHA (google.com/recaptcha/*), which must run for the forms to attempt a submission; its requests
// carry no form data. Aborted requests are logged
// (method, host, path, and the names of the posted fields only).
// For each test the script focuses the submit button and presses Enter, waits, and records:
// - requests that were attempted (and aborted);
// - the browser's native validation (checkValidity, first invalid field, validationMessage);
// - new visible text inside or next to the form (error or status messages), with its role / aria-live;
// - aria-invalid and aria-describedby on the fields;
// - where focus ends up; and saves a screenshot of the form.
// Output: form-errors.txt and screenshots form-*.png.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const N = 'https://nita.illinois.gov';
const M = 'https://www.mytransitbenefit.com';
const TESTS = [
  ['footer-empty', `${N}/`, '#footer-form', {}],
  ['footer-invalid', `${N}/`, '#footer-form', { '#formEmail': 'not-an-email', '#formHomePhone': 'abc' }],
  ['contact-empty', `${N}/contact`, '#long-form', {}],
  ['contact-invalid', `${N}/contact`, '#long-form', { '#formEmail': 'not-an-email', '#formHomePhone': 'abc', '#formZipCode': 'abc' }],
  ['budget-empty', `${N}/transit-funding/2027-regional-transit-budget`, '#custom-form', {}],
  ['budget-invalid', `${N}/transit-funding/2027-regional-transit-budget`, '#custom-form', { '#form-input-email': 'not-an-email' }],
  ['newsletter-empty', `${N}/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide`, '#mc-embedded-subscribe-form', {}],
  ['newsletter-invalid', `${N}/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide`, '#mc-embedded-subscribe-form', { '#mce-EMAIL': 'not-an-email' }],
  ['tripplanner-empty', `${N}/riders/how-to-ride`, '#tripPlanner', {}],
  ['mtb-contact-empty', `${M}/employers`, '#custom-form', {}],
  ['mtb-contact-invalid', `${M}/employers`, '#custom-form', { '#form-input-email': 'not-an-email', '#form-input-homePhone': 'abc' }],
];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const log = [`Form error handling, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800. All POST requests and off-site top-level navigations aborted, except reCAPTCHA.`, ''];
  for (const [id, url, sel, vals] of TESTS) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    const host = new URL(url).host;
    const aborted = [];
    await page.route('**/*', (route) => {
      const r = route.request(); const u = new URL(r.url());
      const offsiteNav = r.isNavigationRequest() && r.frame() === page.mainFrame() && u.host !== host;
      const recaptcha = /(^|\.)google\.com$|(^|\.)gstatic\.com$/.test(u.host) && u.pathname.startsWith('/recaptcha/');
      if (recaptcha) return route.continue();
      if (r.method() !== 'GET' || offsiteNav) {
        let fields = '';
        try { const pd = r.postData() || ''; fields = [...new Set((pd.match(/name="([^"]+)"/g) || []).map((x) => x.slice(6, -1)).concat(pd.includes('=') && !pd.includes('name="') ? pd.split('&').map((kv) => decodeURIComponent(kv.split('=')[0])) : []))].join(','); } catch (e) {}
        aborted.push(`${r.method()} ${u.host}${u.pathname}${offsiteNav ? ` (navigation, query keys: ${[...u.searchParams.keys()].join(',')})` : ''}${fields ? ` fields: ${fields.slice(0, 300)}` : ''}`);
        return route.abort();
      }
      return route.continue();
    });
    await page.goto(url, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(3000);
    const snap = () => page.evaluate((sel) => {
      const f = document.querySelector(sel); const box = f.parentElement;
      const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
      const texts = [...box.querySelectorAll('*')].filter((e) => vis(e) && e.childElementCount === 0 && (e.innerText || '').trim()).map((e) => { const live = e.closest('[aria-live],[role=alert],[role=status]'); return `${(e.innerText || '').trim().slice(0, 120)}${live ? ` [in ${live.getAttribute('role') ? 'role=' + live.getAttribute('role') : 'aria-live=' + live.getAttribute('aria-live')}]` : ''}`; });
      return texts;
    }, sel);
    const before = await snap();
    for (const [s, v] of Object.entries(vals)) { await page.fill(s, v); }
    const submit = page.locator(`${sel} button[type=submit], ${sel} input[type=submit]`).first();
    await submit.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(6000);
    const after = await snap();
    const added = after.filter((t) => !before.includes(t));
    const state = await page.evaluate((sel) => {
      const f = document.querySelector(sel); const a = document.activeElement;
      const inv = [...f.elements].filter((e) => !e.checkValidity || !e.checkValidity());
      return {
        native: `checkValidity=${f.checkValidity()}; invalid fields: ${inv.map((e) => `${e.name} ("${e.validationMessage}")`).join('; ') || 'none'}`,
        ariaInvalid: [...f.elements].filter((e) => e.getAttribute('aria-invalid')).map((e) => `${e.name}=${e.getAttribute('aria-invalid')} describedby=${e.getAttribute('aria-describedby')}`).join('; ') || 'none',
        errorClasses: [...f.querySelectorAll('[class*=error], [class*=invalid], .ff-errors, .mce_inline_error')].filter((e) => e.getBoundingClientRect().height > 0).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).slice(0, 50)} "${(e.innerText || '').trim().slice(0, 60)}"`).slice(0, 10).join('; ') || 'none',
        focus: `${a.tagName.toLowerCase()}${a.id ? '#' + a.id : ''} name=${a.name || ''}`,
        url: location.href,
      };
    }, sel).catch((e) => ({ native: 'page changed: ' + e.message.split('\n')[0] }));
    log.push(`## ${id} — ${url} ${sel} values=${JSON.stringify(vals)}`,
      `  requests attempted (aborted): ${aborted.length ? aborted.join(' || ') : 'none'}`,
      `  native validation: ${state.native}`, `  aria-invalid: ${state.ariaInvalid}`, `  visible error elements: ${state.errorClasses}`,
      `  new text after submit: ${added.length ? added.map((t) => JSON.stringify(t)).join(' | ') : 'none'}`,
      `  focus after: ${state.focus}; url after: ${state.url}`, '');
    await page.locator(sel).screenshot({ path: path.join(__dirname, `form-${id}.png`) }).catch(() => {});
    await ctx.close();
  }
  fs.writeFileSync(path.join(__dirname, 'form-errors.txt'), log.join('\n') + '\n');
  await browser.close();
})();
