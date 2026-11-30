// Step 3 part A (2026-11-30): accordions and the video modal on NITA (1280x800).
// Accordions: on Discounted Fare and Ride Free Programs, Accessible transit, Paying for your ride and
// Access Program, list <details>/<summary> and any custom accordion triggers (aria-expanded or
// cursor:pointer elements followed by hidden content); for the first of each, toggle with Enter and
// Space and record open state, aria-expanded, and focus. Video modal on Accessible transit: find the
// trigger, open it with Enter, record dialog role/name/aria-modal, where focus goes, Tab containment,
// Escape, and focus return. Output: accordions-video.txt and screenshots.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const N = 'https://nita.illinois.gov';
const PAGES = ['/riders/free-and-reduced-fare-programs', '/riders/accessible-transit', '/riders/paying-for-your-ride', '/riders/access'];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const log = [`Accordions and video modal, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800`, ''];
  const focus = () => page.evaluate(() => { const a = document.activeElement; return `${a.tagName.toLowerCase()} "${(a.innerText || a.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 50)}"`; });
  for (const p of PAGES) {
    await page.goto(N + p, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
    const info = await page.evaluate(() => {
      const det = [...document.querySelectorAll('details')];
      const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const custom = [...document.querySelectorAll('[aria-expanded]')].filter((e) => !e.closest('header, nav, .weglot-container, #mobilenav') && vis(e));
      return {
        details: det.length, visibleDetails: det.filter((d) => vis(d.querySelector('summary') || d)).length,
        summaries: det.slice(0, 40).map((d) => { const s = d.querySelector('summary'); return s ? `${(s.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60)}${s.querySelector('h1,h2,h3,h4,h5,h6') ? ' [heading inside summary: ' + s.querySelector('h1,h2,h3,h4,h5,h6').tagName + ']' : ''}${vis(s) ? '' : ' (not visible: inside a hidden tab panel?)'}` : '(no summary)'; }),
        custom: custom.slice(0, 10).map((e) => `${e.tagName.toLowerCase()} "${e.innerText.trim().slice(0, 40)}" aria-expanded=${e.getAttribute('aria-expanded')}`),
        summaryHtml: det[0] ? det[0].querySelector('summary').outerHTML.replace(/\s+/g, ' ').replace(/<path[^>]*>/g, '').slice(0, 600) : '',
      };
    });
    log.push(`## ${p}: ${info.details} <details> (${info.visibleDetails} visible without opening a tab); other aria-expanded controls in content: ${info.custom.length ? info.custom.join('; ') : 'none'}`);
    info.summaries.forEach((s) => log.push(`  - ${s}`));
    if (info.summaryHtml) log.push(`  First summary markup: ${info.summaryHtml}`);
    const first = page.locator('details > summary').filter({ hasText: /\S/ });
    const idx = await page.evaluate(() => [...document.querySelectorAll('details > summary')].findIndex((s) => { const r = s.getBoundingClientRect(); return r.width > 0 && r.height > 0; }));
    if (idx >= 0) {
      const s = page.locator('details > summary').nth(idx);
      await s.focus(); log.push(`  focus on first visible summary: ${await focus()}`);
      await page.keyboard.press('Enter'); await page.waitForTimeout(400);
      log.push(`  Enter: open=${await s.evaluate((e) => e.parentElement.open)}`);
      await page.keyboard.press('Space'); await page.waitForTimeout(400);
      log.push(`  Space: open=${await s.evaluate((e) => e.parentElement.open)}`);
    }
    log.push('');
  }
  // Video modal
  await page.goto(N + '/riders/accessible-transit', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const trig = await page.evaluate(() => {
    const c = [...document.querySelectorAll('a, button, [onclick], [data-video], [data-src], [x-on\\:click], .cursor-pointer')].filter((e) => /video|youtube|play|watch/i.test(e.outerHTML.slice(0, 400)) && e.getBoundingClientRect().width > 0);
    return c.slice(0, 5).map((e, i) => { e.setAttribute('data-probe-video', i); return `${e.tagName.toLowerCase()} tabindex=${e.tabIndex} role=${e.getAttribute('role')} "${(e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 40)}" ${e.outerHTML.replace(/\s+/g, ' ').replace(/<path[^>]*>/g, '').slice(0, 500)}`; });
  });
  log.push('## Video modal on Accessible transit', 'Candidate triggers:', ...trig.map((t) => '  ' + t));
  if (trig.length) {
    const t = page.locator('[data-probe-video="0"]');
    await t.focus(); const f0 = await focus(); log.push(`focus on trigger: ${f0}`);
    await page.keyboard.press('Enter'); await page.waitForTimeout(2000);
    const dlg = await page.evaluate(() => {
      const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 200 && r.height > 150 && s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0.5; };
      const ifr = [...document.querySelectorAll('iframe')].filter(vis).map((f) => `iframe title="${f.title}" src=${f.src.slice(0, 80)}`);
      const cand = [...document.querySelectorAll('[role=dialog], dialog, [aria-modal], .modal, [class*="modal"], [class*="lightbox"], [class*="fixed"]')].filter(vis);
      const d = cand[0];
      if (d) d.setAttribute('data-probe-dialog', '1');
      return { iframes: ifr, dialog: d ? `${d.tagName.toLowerCase()} role=${d.getAttribute('role')} aria-modal=${d.getAttribute('aria-modal')} aria-label=${d.getAttribute('aria-label')} labelledby=${d.getAttribute('aria-labelledby')} class=${String(d.className).slice(0, 100)}; buttons: ${[...d.querySelectorAll('button, [role=button], a')].map((b) => `"${(b.innerText || b.getAttribute('aria-label') || '(none)').trim()}"`).join(', ')}` : 'none', url: location.href };
    });
    log.push(`After Enter: url=${dlg.url}; visible iframes: ${dlg.iframes.join('; ') || 'none'}; dialog: ${dlg.dialog}; focus=${await focus()}`);
    await page.screenshot({ path: path.join(__dirname, 'video-modal-open.png') });
    const tabs = []; for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab'); await page.waitForTimeout(200); tabs.push(`${await focus()} ${await page.evaluate(() => { const d = document.querySelector('[data-probe-dialog]'); return d ? (d.contains(document.activeElement) ? '[in dialog]' : '[OUTSIDE dialog]') : ''; })}`); }
    log.push('Tab x8:', ...tabs.map((x) => '  ' + x));
    await page.keyboard.press('Escape'); await page.waitForTimeout(800);
    log.push(`Escape: dialog visible=${await page.evaluate(() => { const d = document.querySelector('[data-probe-dialog]'); if (!d) return null; const s = getComputedStyle(d); const r = d.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.height > 0 && parseFloat(s.opacity) > 0.5; })}; focus=${await focus()}`);
  }
  fs.writeFileSync(path.join(__dirname, 'accordions-video.txt'), log.join('\n') + '\n');
  await browser.close();
})();
