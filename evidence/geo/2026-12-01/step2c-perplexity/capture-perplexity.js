// GEO Step 2 part C, fifth pass — capture function run in the built-in browser on perplexity.ai (2026-12-01).
// Signed in to a free account by a team member; Search mode; default model (model selection locked on the free plan).
// For each prompt: open https://www.perplexity.ai/ (new thread), wait 2 seconds, type the prompt in the question box,
// press Return, wait 6 seconds, then run cap(prompt_id, prompt). It waits until the answer shows "Finished" and stops
// changing, stores the answer text (the outermost answer block, including the source labels Perplexity prints after
// each paragraph), notes whether the "Free preview of advanced search enabled" notice is shown, opens the "Links" tab,
// and stores every source listed there. Records are kept in localStorage under "geo5px" and exported at the end.

async function cap(pid, prompt){
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const outer=()=>[...document.querySelectorAll('main [class*="prose"]')].filter(e=>!e.parentElement.closest('[class*="prose"]'));
  const done=()=>[...document.querySelectorAll('main *')].some(e=>e.children.length===0 && /^Finished$/.test((e.textContent||'').trim()));
  let t0=Date.now(), last='', stable=0;
  while(Date.now()-t0<90000){
    const p=outer().map(e=>e.innerText).join('\n');
    if(done() && p && p===last){stable++; if(stable>=2) break;} else stable=0;
    last=p; await sleep(1500);
  }
  const proseEls=outer();
  const answer=proseEls.map(e=>e.innerText.trim()).join('\n\n');
  const inline=[...new Set(proseEls.flatMap(e=>[...e.querySelectorAll('a[href^="http"]')]).map(a=>a.href).filter(h=>!h.includes('perplexity.ai')))];
  const fin=[...document.querySelectorAll('main *')].find(e=>e.children.length===0 && /^Finished$/.test((e.textContent||'').trim()));
  const status=fin? ('Finished '+((fin.nextElementSibling||fin.parentElement.nextElementSibling||{}).textContent||'').trim()).trim() : 'not finished';
  const nsrc=([...document.querySelectorAll('main button')].find(b=>/\d+ sources?$/.test(b.innerText.trim()))||{}).innerText||'';
  const pro=[...document.querySelectorAll('main *')].some(e=>e.children.length===0 && /advanced search enabled/i.test(e.textContent||''));
  const tab=document.querySelector('[role="tab"][aria-label="Links"]');
  if(tab){tab.click(); await sleep(3000);}
  const sources=[...document.querySelectorAll('main a[href^="http"]')].filter(a=>!a.href.includes('perplexity.ai')).map(a=>({url:a.href,text:a.innerText.replace(/\s+/g,' ').trim().slice(0,200)}));
  const ans=document.querySelector('[role="tab"][aria-label="Answer"]'); if(ans) ans.click();
  const rec={prompt_id:pid,platform:'Perplexity',mode:'Search (default), signed in, free account',captured_utc:new Date().toISOString(),session_url:location.href.split('?')[0],prompt,status,sources_label:nsrc,pro_preview_notice:pro,answer,inline_cited_urls:inline,sources};
  const all=JSON.parse(localStorage.getItem('geo5px')||'[]'); all.push(rec); localStorage.setItem('geo5px',JSON.stringify(all));
  return {pid, n:all.length, chars:answer.length, inline:inline.length, sources:sources.length, label:nsrc, status, pro};
}
