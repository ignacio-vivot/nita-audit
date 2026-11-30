// Step 3 part C (2026-11-30): inventory of images and their text alternatives on the 28 sample pages.
// For every <img>, <svg>, [role=img], and CSS background used as content (not collected), records: page,
// region (header, nav panel, content, footer), src, alt (null when the attribute is missing), aria-hidden,
// role, aria-label, the accessible name Chrome computes, rendered size, whether it is visible, whether it
// is inside a link or button, that control's href and the control's other text, and a figcaption.
// Output: alt-inventory.csv (one row per image per page). Desktop 1280x800, load + 3 s.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const S = path.resolve(__dirname, '../step2a');
const URLS = [...fs.readFileSync(path.join(S, 'sample-nita.txt'), 'utf8').split('\n'), ...fs.readFileSync(path.join(S, 'sample-mtb.txt'), 'utf8').split('\n')].map((x) => x.trim()).filter(Boolean);
const q = (v) => `"${String(v ?? '').replace(/"/g, '""').replace(/\s+/g, ' ').trim()}"`;
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const cdp = await page.context().newCDPSession(page);
  const rows = [['page', 'region', 'kind', 'src', 'alt_attr', 'aria_hidden', 'role', 'aria_label', 'computed_name', 'width', 'height', 'visible', 'in_control', 'control_href', 'control_other_text', 'figcaption'].join(',')];
  for (const url of URLS) {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 }); await page.waitForTimeout(3000);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } scrollTo(0, 0); });
    const items = await page.evaluate(() => {
      const out = []; let i = 0;
      const els = [...document.querySelectorAll('img, svg, [role=img]')].filter((e) => !(e.tagName.toLowerCase() === 'svg' && e.closest('svg') !== e && e.parentElement.closest('svg')));
      for (const e of els) {
        const tag = e.tagName.toLowerCase();
        const r = e.getBoundingClientRect(); const s = getComputedStyle(e);
        const hiddenAnc = e.closest('[aria-hidden="true"]');
        const region = e.closest('footer') ? 'footer' : e.closest('.dropitem, #mobilenav') ? 'menu panel' : e.closest('header, nav') ? 'header' : 'content';
        const ctrl = e.closest('a, button');
        let other = '';
        if (ctrl) { const c = ctrl.cloneNode(true); c.querySelectorAll('img, svg, [role=img]').forEach((x) => x.remove()); other = (c.textContent || '').replace(/\s+/g, ' ').trim() || (ctrl.getAttribute('aria-label') || ''); }
        const fig = e.closest('figure'); const cap = fig && fig.querySelector('figcaption');
        e.setAttribute('data-alt-probe', String(i++));
        out.push({ region, kind: tag, src: tag === 'img' ? (e.currentSrc || e.src) : (tag === 'svg' ? `inline svg${e.getAttribute('class') ? ' .' + String(e.getAttribute('class')).split(' ')[0] : ''}` : e.getAttribute('src') || tag),
          alt: tag === 'img' ? (e.hasAttribute('alt') ? e.getAttribute('alt') : null) : null, ariaHidden: hiddenAnc ? 'true' : '', role: e.getAttribute('role') || '', ariaLabel: e.getAttribute('aria-label') || '',
          w: Math.round(r.width), h: Math.round(r.height), visible: r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none',
          inControl: ctrl ? ctrl.tagName.toLowerCase() : '', href: ctrl && ctrl.getAttribute('href') || '', other, cap: cap ? cap.innerText : '' });
      }
      return out;
    });
    // computed names for imgs via CDP
    const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
    for (let i = 0; i < items.length; i++) {
      const it = items[i]; let name = '';
      if (it.kind === 'img' || it.role === 'img') {
        try { const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: `[data-alt-probe="${i}"]` });
          const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false });
          name = nodes[0] && !nodes[0].ignored ? `${nodes[0].role && nodes[0].role.value}: ${nodes[0].name ? nodes[0].name.value : ''}` : 'ignored'; } catch (e) { name = 'n/a'; }
      } else if (it.kind === 'svg') name = it.ariaHidden || it.role ? '' : 'svg (no role)';
      rows.push([url, it.region, it.kind, it.src, it.alt === null ? '(missing)' : it.alt, it.ariaHidden, it.role, it.ariaLabel, name, it.w, it.h, it.visible, it.inControl, it.href, it.other, it.cap].map(q).join(','));
    }
    console.log(`${url}: ${items.length}`);
  }
  fs.writeFileSync(path.join(__dirname, 'alt-inventory.csv'), rows.join('\n') + '\n');
  await browser.close();
})();
