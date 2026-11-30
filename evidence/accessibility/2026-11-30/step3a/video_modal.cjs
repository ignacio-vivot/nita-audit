// Step 3 part A (2026-11-30): the fslightbox video modal on Accessible transit (1280x800).
// Trigger name (accessibility tree); after Enter: the .fslightbox-container's role, name, aria-modal,
// its buttons and their names, the iframe title, where focus is, the next 10 Tab stops (inside or outside
// the lightbox, and whether they are covered by it), Escape, and focus after closing.
// Output: video-modal.txt and screenshots.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const cdp = await page.context().newCDPSession(page);
  const log = [`Video modal, ${new Date().toISOString()}, Chrome ${browser.version()}, 1280x800, https://nita.illinois.gov/riders/accessible-transit`, ''];
  await page.goto('https://nita.illinois.gov/riders/accessible-transit', { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(2500);
  const count = await page.locator('a[data-fslightbox]').count();
  log.push(`Lightbox triggers on the page: ${count}`);
  await page.evaluate(() => document.querySelector('a[data-fslightbox]').setAttribute('data-probe', 't'));
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '[data-probe=t]' });
  const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false });
  log.push(`Trigger in the accessibility tree: ${nodes.map((n) => `${n.role.value} "${n.name && n.name.value}"`).join(' / ')}; href=${await page.getAttribute('[data-probe=t]', 'href')}`);
  const where = () => page.evaluate(() => {
    const a = document.activeElement; const c = document.querySelector('.fslightbox-container');
    let cov = '';
    if (c && !c.contains(a) && a !== document.body) { const r = a.getBoundingClientRect(); const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); cov = r.bottom < 0 || r.top > innerHeight ? ' (scrolled out of view)' : (c.contains(top) ? ' (covered by the lightbox)' : ''); }
    return `${a.tagName.toLowerCase()} "${(a.innerText || a.getAttribute('aria-label') || a.getAttribute('title') || '').replace(/\s+/g, ' ').trim().slice(0, 40)}" ${c ? (c.contains(a) ? '[in lightbox]' : '[OUTSIDE lightbox]' + cov) : '[no lightbox]'}`;
  });
  await page.focus('[data-probe=t]'); await page.keyboard.press('Enter'); await page.waitForTimeout(2500);
  const box = await page.evaluate(() => {
    const c = document.querySelector('.fslightbox-container'); if (!c) return 'no .fslightbox-container';
    const s = getComputedStyle(c);
    return `${c.tagName.toLowerCase()} role=${c.getAttribute('role')} aria-modal=${c.getAttribute('aria-modal')} aria-label=${c.getAttribute('aria-label')} position=${s.position} size=${c.getBoundingClientRect().width}x${c.getBoundingClientRect().height}; controls: ${[...c.querySelectorAll('button, [role=button], [class*="toolbar-button"], [class*="slide-btn"], [title]')].map((b) => `${b.tagName.toLowerCase()} title="${b.getAttribute('title')}" aria-label="${b.getAttribute('aria-label')}" tabindex=${b.tabIndex}`).join('; ')}; iframes: ${[...c.querySelectorAll('iframe')].map((f) => `title="${f.title}"`).join(', ')}`;
  });
  log.push(`After Enter on the trigger: ${box}`, `Focus: ${await where()}`);
  await page.screenshot({ path: path.join(__dirname, 'video-modal-open.png') });
  const tabs = []; for (let i = 0; i < 10; i++) { await page.keyboard.press('Tab'); await page.waitForTimeout(200); tabs.push(await where()); }
  log.push('Tab x10:', ...tabs.map((t) => '  ' + t));
  await page.keyboard.press('Escape'); await page.waitForTimeout(1200);
  log.push(`Escape: lightbox present=${await page.evaluate(() => !!document.querySelector('.fslightbox-container'))}; focus: ${await where()}`);
  // Reopen, Escape immediately: focus return?
  await page.focus('[data-probe=t]'); await page.keyboard.press('Enter'); await page.waitForTimeout(2000);
  await page.keyboard.press('Escape'); await page.waitForTimeout(1200);
  log.push(`Reopen then Escape at once: lightbox present=${await page.evaluate(() => !!document.querySelector('.fslightbox-container'))}; focus: ${await where()}`);
  fs.writeFileSync(path.join(__dirname, 'video-modal.txt'), log.join('\n') + '\n');
  await browser.close();
})();
