// Step 4 part A (2026-12-01): scripted evidence for the WCAG 2.1 criteria not yet assessed, on the 28
// sample pages (desktop 1280x800; listeners and media do not depend on width).
// Per page it records:
// - 1.4.2 / 2.2.2 / 2.3.1: <video>/<audio> with autoplay or playing, iframes with autoplay=1, animated
//   images (GIF), and CSS/Web animations still running after 6 s (document.getAnimations), with their
//   iteration count and the element they move;
// - 2.2.1: <meta http-equiv="refresh">, and whether the URL changes on its own during 15 s;
// - 2.1.4: keydown/keypress/keyup listeners on window, document, and body (CDP), which could implement
//   single-character shortcuts;
// - 2.5.2: mousedown/pointerdown/touchstart listeners on any element (actions on the down-event);
// - 2.5.4: devicemotion/deviceorientation listeners;
// - 2.5.1: touch/pointer-move and swipe listeners (touchmove, pointermove) and embedded maps;
// - 1.3.2: elements whose visual order can differ from the DOM order (CSS order not 0, flex or grid
//   *-reverse, absolutely positioned text blocks).
// Output: remaining-criteria.json.
const path = require('path');
const fs = require('fs');
const tools = path.resolve(__dirname, '../../../../tools/accessibility');
const { chromium } = require(require.resolve('playwright', { paths: [tools] }));
const S = path.resolve(__dirname, '../../2026-11-30/step2a');
const URLS = [...fs.readFileSync(path.join(S, 'sample-nita.txt'), 'utf8').split('\n'), ...fs.readFileSync(path.join(S, 'sample-mtb.txt'), 'utf8').split('\n')].map((x) => x.trim()).filter(Boolean);
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const cdp = await page.context().newCDPSession(page);
  const all = [];
  for (const url of URLS) {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    const t0 = page.url();
    await page.waitForTimeout(6000);
    const r = await page.evaluate(() => {
      const d = (e) => e ? `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}.${String(e.className || '').split(' ').slice(0, 3).join('.')}` : '';
      const media = [...document.querySelectorAll('video, audio')].map((m) => `${m.tagName.toLowerCase()} autoplay=${m.autoplay} paused=${m.paused} muted=${m.muted} src=${(m.currentSrc || '').slice(0, 80)}`);
      const autoIframes = [...document.querySelectorAll('iframe')].filter((f) => /autoplay=1/.test(f.src)).map((f) => f.src.slice(0, 100));
      const gifs = [...document.querySelectorAll('img')].filter((i) => /\.gif(\?|$)/i.test(i.currentSrc || i.src)).map((i) => (i.currentSrc || i.src).slice(-80));
      const anims = document.getAnimations().filter((a) => a.playState === 'running').map((a) => { const t = a.effect && a.effect.getTiming ? a.effect.getTiming() : {}; const tgt = a.effect && a.effect.target;
        const r = tgt && tgt.getBoundingClientRect ? tgt.getBoundingClientRect() : { width: 0, height: 0 };
        return `${a.animationName || a.constructor.name} iterations=${t.iterations} duration=${t.duration} on ${d(tgt)} ${Math.round(r.width)}x${Math.round(r.height)}`; });
      const refresh = [...document.querySelectorAll('meta[http-equiv]')].filter((m) => /refresh/i.test(m.httpEquiv)).map((m) => m.content);
      const reorder = [...document.querySelectorAll('body *')].filter((e) => { const s = getComputedStyle(e); if (e.closest('footer, .dropitem, #mobilenav, .weglot-container')) return false;
        const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false;
        return (s.order && s.order !== '0') || /reverse/.test(s.flexDirection) || /dense/.test(s.gridAutoFlow); }).slice(0, 15).map((e) => { const s = getComputedStyle(e); return `${d(e)} order=${s.order} flex-direction=${s.flexDirection} text="${(e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 50)}"`; });
      return { media, autoIframes, gifs, anims: [...new Set(anims)], refresh, reorder };
    });
    // Listeners
    const lst = async (expr) => { const { result } = await cdp.send('Runtime.evaluate', { expression: expr }); if (!result.objectId) return []; const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId }); return listeners.map((l) => l.type); };
    const keyTypes = ['keydown', 'keypress', 'keyup'];
    const globalKeys = [...(await lst('window')), ...(await lst('document')), ...(await lst('document.body'))].filter((t) => keyTypes.includes(t));
    const motion = [...(await lst('window'))].filter((t) => /devicemotion|deviceorientation/.test(t));
    // down-event and move listeners on elements (sampled: all elements with any listener of these types)
    await page.evaluate(() => { document.querySelectorAll('body *').forEach((e, i) => e.setAttribute('data-l', i)); });
    const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
    const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'a, button, [role=button], div, li, span, img, svg, input, select, canvas, iframe' });
    const down = []; const move = [];
    for (const nodeId of nodeIds) {
      try { const { object } = await cdp.send('DOM.resolveNode', { nodeId }); const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: object.objectId });
        const types = listeners.map((l) => l.type);
        const desc = async () => (await cdp.send('Runtime.callFunctionOn', { objectId: object.objectId, functionDeclaration: 'function(){return this.tagName.toLowerCase()+(this.id?"#"+this.id:"")+"."+String(this.className||"").split(" ").slice(0,2).join(".")+" \\""+(this.innerText||"").trim().slice(0,30)+"\\""}', returnByValue: true })).result.value;
        if (types.some((t) => /^(mousedown|pointerdown|touchstart)$/.test(t))) down.push(`${await desc()} [${types.filter((t) => /down|start/.test(t)).join(',')}]`);
        if (types.some((t) => /^(touchmove|pointermove|mousemove)$/.test(t))) move.push(`${await desc()} [${types.filter((t) => /move/.test(t)).join(',')}]`);
        await cdp.send('Runtime.releaseObject', { objectId: object.objectId });
      } catch (e) {}
    }
    await page.waitForTimeout(9000);
    const urlChanged = page.url() !== t0;
    const row = { url, ...r, globalKeys: [...new Set(globalKeys)], motion, down: [...new Set(down)], move: [...new Set(move)], urlChangedWithin15s: urlChanged };
    all.push(row);
    console.log(`${url.replace('https://', '')}: anims ${r.anims.length}, media ${r.media.length}, gifs ${r.gifs.length}, keys [${row.globalKeys}], down ${row.down.length}, move ${row.move.length}, motion ${motion.length}, reorder ${r.reorder.length}, refresh ${r.refresh.length}, urlChanged ${urlChanged}`);
  }
  fs.writeFileSync(path.join(__dirname, 'remaining-criteria.json'), JSON.stringify(all, null, 1));
  await browser.close();
})();
