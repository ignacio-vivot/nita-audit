// GEO Step 2 part C — capture function run in the built-in browser on perplexity.ai (2026-11-30).
// For each prompt: open https://www.perplexity.ai/ (new thread, signed out, Search mode), type the
// prompt in the question box, press Return, wait 4 seconds, then run cap(prompt_id, prompt). It
// waits until the answer shows "Finished" and stops changing, stores the answer text (including the
// source labels Perplexity prints after each paragraph), opens the "Links" tab, and stores every
// source listed there. Perplexity asked for sign-in on the fifth prompt, so only three prompts
// (plus one setup run) were captured.

async function cap(pid, prompt){
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  let t0=Date.now(), last='', stable=0;
  while(Date.now()-t0<30000){
    const done=[...document.querySelectorAll('main button')].some(b=>/^Finished/.test(b.innerText.trim()));
    const p=[...document.querySelectorAll('main [class*="prose"]')].map(e=>e.innerText).join('\n');
    if(done && p && p===last){stable++; if(stable>=2) break;} else stable=0;
    last=p; await sleep(1500);
  }
  const proseEls=[...document.querySelectorAll('main [class*="prose"]')];
  const answer=proseEls.map(e=>e.innerText.trim()).join('\n\n');
  const inline=[...new Set(proseEls.flatMap(e=>[...e.querySelectorAll('a[href^="http"]')]).map(a=>a.href).filter(h=>!h.includes('perplexity.ai')))];
  const finished=([...document.querySelectorAll('main button')].find(b=>/^Finished/.test(b.innerText.trim()))||{}).innerText||'not finished';
  const nsrc=([...document.querySelectorAll('main button')].find(b=>/sources?$/.test(b.innerText.trim()))||{}).innerText||'';
  const tab=[...document.querySelectorAll('[role="tab"],button')].find(b=>b.innerText.trim()==='Links');
  if(tab){tab.click(); await sleep(3000);}
  const sources=[...document.querySelectorAll('main a[href^="http"]')].filter(a=>!a.href.includes('perplexity.ai')).map(a=>({url:a.href,text:a.innerText.replace(/\s+/g,' ').trim().slice(0,200)}));
  const rec={prompt_id:pid,platform:'Perplexity',mode:'Search (default), signed out',captured_utc:new Date().toISOString(),session_url:location.href.split('?')[0],prompt,status:finished.replace(/\s+/g,' '),sources_label:nsrc,answer,inline_cited_urls:inline,sources};
  const all=JSON.parse(localStorage.getItem('geo2c')||'[]'); all.push(rec); localStorage.setItem('geo2c',JSON.stringify(all));
  return {pid, n:all.length, chars:answer.length, inline:inline.length, sources:sources.length, status:rec.status};
}
