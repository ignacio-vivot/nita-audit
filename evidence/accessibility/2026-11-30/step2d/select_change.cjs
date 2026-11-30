// Step 2 part D (2026-11-30): change of context on input (3.2.2). For each select menu that acts on
// change, focuses it from the keyboard, chooses the second option (as a keyboard user would with the
// arrow keys and Enter), and records whether the page navigates, opens a new tab or window, or
// reloads, and whether any visible instruction or button tells the user beforehand.
// No form is submitted. Writes select-change.txt.
const path = require('path'), fs = require('fs');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../../../tools/accessibility')] }));
const N = 'https://nita.illinois.gov';
const cases = [
  ['Homepage Quick Links', `${N}/`, '#quickLinksSelect'],
  ['How to ride: first map selector', `${N}/riders/how-to-ride`, 'select.map-select >> nth=0'],
  ['Blog: year filter', `${N}/blog`, '#yearFilterNews'],
  ['Press releases: year filter', `${N}/news/press-releases`, '#yearFilterPR'],
  ['Meeting Materials: category filter', `${N}/about-nita/boards-and-committees/meeting-materials`, '#catFilterMeetings'],
  ['Meeting Materials: year filter', `${N}/about-nita/boards-and-committees/meeting-materials`, '#yearFilterMeetings'],
  ['Contact: state select (form field, control case)', `${N}/contact`, '#formState'],
];
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const out = [`Select change test, ${new Date().toISOString()}, Chrome ${b.version()}, 1280x800`, ''];
  for (const [label, url, sel] of cases) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    const popups = []; ctx.on('page', (np) => popups.push(np));
    await p.goto(url, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2000);
    const el = p.locator(sel).first();
    const info = await el.evaluate((e) => {
      const opts = [...e.options].map((o) => o.value);
      const near = (e.closest('div, form, section') || e.parentElement).innerText.replace(/\s+/g, ' ').slice(0, 160);
      const btn = (e.form && e.form.querySelector('button, input[type=submit]')) || (e.parentElement && e.parentElement.querySelector('button'));
      return { options: opts.length, second: opts[1], nearText: near, hasButton: !!btn, onchangeAttr: e.getAttribute('onchange') };
    });
    await el.focus();
    const before = p.url();
    let navigated = '';
    const nav = p.waitForNavigation({ timeout: 6000 }).then(() => { navigated = p.url(); }).catch(() => {});
    await el.selectOption({ index: 1 });
    await nav; await p.waitForTimeout(1500);
    const after = p.url();
    out.push(`## ${label}`, `URL: ${url}`, `Options: ${info.options}; chosen value: ${info.second}`, `Submit or Go button next to it: ${info.hasButton}; onchange attribute: ${info.onchangeAttr || 'none (script listener)'}`, `Text near the control: ${info.nearText}`,
      `Result: ${after !== before ? 'page navigated to ' + after : navigated ? 'page reloaded' : popups.length ? 'opened a new tab/window: ' + popups.map((x) => x.url()).join(', ') : 'no change of context'}`, '');
    await ctx.close();
  }
  fs.writeFileSync(path.join(__dirname, 'select-change.txt'), out.join('\n') + '\n');
  console.log(out.join('\n'));
  await b.close();
})();
