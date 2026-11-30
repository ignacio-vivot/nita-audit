// Step 2 part B (2026-11-30): page language after a Weglot language change (WCAG 3.1.1).
// Opens the homepage and Riders in a fresh context (English browser locale), opens the language
// switcher, picks a language, and records <html lang>/<html dir>, the URL, and a text sample.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const cases = [['https://nita.illinois.gov/', 'Español'], ['https://nita.illinois.gov/riders', 'Polski'], ['https://nita.illinois.gov/riders', 'العربية']];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const out = [`Weglot language test, ${new Date().toISOString()}, Chrome ${b.version()}, locale en-US`, ''];
  for (const [url, lang] of cases) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, locale: 'en-US' });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(2500);
    const before = await p.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, h1: (document.querySelector('h1') || {}).innerText }));
    const options = await p.$$eval('.weglot_switcher li, .weglot_switcher a', (els) => els.map((e) => `${(e.innerText || '').trim()}[lang=${e.getAttribute('lang') || (e.querySelector('[lang]') || {}).lang || ''}]`));
    await p.locator('.weglot_switcher').first().click(); await p.waitForTimeout(800);
    const code = { 'Español': 'es', 'Polski': 'pl', 'العربية': 'ar' }[lang];
    const opt = p.locator(`.weglot_switcher [lang="${code}"], .weglot_switcher li[data-l="${code}"]`).first(); // by lang code: the Arabic label ends with an invisible RLM character
    let clicked = true; try { await opt.click({ timeout: 5000 }); } catch (e) { clicked = false; }
    await p.waitForTimeout(4000);
    const after = await p.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, url: location.href, h1: (document.querySelector('h1') || {}).innerText, switcherLabel: (document.querySelector('.weglot_switcher') || {}).getAttribute ? document.querySelector('.weglot_switcher').getAttribute('aria-label') : '' }));
    out.push(`## ${url} -> ${lang} (option clicked: ${clicked})`, `options: ${[...new Set(options)].join(', ')}`, `before: ${JSON.stringify(before)}`, `after:  ${JSON.stringify(after)}`, '');
    await p.screenshot({ path: path.join(__dirname, `weglot-${lang === 'العربية' ? 'ar' : lang.slice(0, 2).toLowerCase()}-${url.endsWith('/') ? 'home' : 'riders'}.png`) });
    await ctx.close();
  }
  fs.writeFileSync(path.join(__dirname, 'weglot-lang.txt'), out.join('\n') + '\n');
  await b.close();
})();
