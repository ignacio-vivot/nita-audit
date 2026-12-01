// GEO Step 2 part C, third pass — capture functions run in the built-in browser on chatgpt.com (2026-12-01),
// for the second run of the 11 prompts marked for variability.
// Same steps as the first pass (../../2026-11-30/step2c/capture-chatgpt.js): open
// https://chatgpt.com/?hints=search&q=<prompt>, wait 10 seconds, run cap(); scroll to the end and run pos();
// open "More actions" > "View sources" with real mouse clicks; run add().
// Differences: records were kept in localStorage key 'geo2cr', and cap() no longer tries to open the
// menu from script events (that never worked in the first pass).

async function cap(pid,prompt){
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 let t0=Date.now(), last='', stable=0;
 while(Date.now()-t0<35000){
  const secs=[...document.querySelectorAll('section[aria-label="DIL content"]')]; const s=secs[secs.length-1];
  const txt=s?s.innerText:''; const busy=!!document.querySelector('[data-testid="stop-button"], button[aria-label="Stop streaming"], button[aria-label*="Stop"]');
  if(txt && !busy && txt===last){stable++; if(stable>=2) break;} else stable=0; last=txt; await sleep(1500);
 }
 const secs=[...document.querySelectorAll('section[aria-label="DIL content"]')]; const s=secs[secs.length-1];
 const answer=s?s.innerText.trim():'';
 const inline=s?[...new Set([...s.querySelectorAll('a[href^="http"]')].map(a=>a.href))]:[];
 const chips=s?[...s.querySelectorAll('button, span')].filter(e=>/\n\+\d+$|^[A-Z]/.test(e.innerText||'')&&e.querySelector('img,svg,[role=presentation]')).map(e=>e.innerText.replace(/\s+/g,' ').trim()).filter((v,i,a)=>v&&a.indexOf(v)===i).slice(0,20):[];
 let sources=[];
 const rec={prompt_id:pid,platform:'ChatGPT',mode:'Default model, Web search on, signed out',captured_utc:new Date().toISOString(),session_url:location.href,prompt,answer,inline_cited_urls:inline,chips,sources};
 const all=JSON.parse(localStorage.getItem('geo2cr')||'[]'); all.push(rec); localStorage.setItem('geo2cr',JSON.stringify(all));
 return {pid,n:all.length,chars:answer.length,inline:inline.length,sources:sources.length};
}

function pos(){const m=[...document.querySelectorAll('button')].filter(b=>(b.getAttribute('aria-label')||'')==='More actions').pop(); const all=JSON.parse(localStorage.getItem('geo2cr')); const last=all[all.length-1]; if(!m){ last.sources_panel='none (no More actions menu; inline links only)'; localStorage.setItem('geo2cr',JSON.stringify(all)); return {pid:last.prompt_id, panel:false, inline:last.inline_cited_urls.length}; } const r=m.getBoundingClientRect(); const k=800/innerWidth; return {pid:last.prompt_id, panel:true, x:Math.round((r.x+r.width/2)*k), y:Math.round((r.y+r.height/2)*k)};}

function add(){const s=[...document.querySelectorAll('section[aria-label="DIL content"]')].pop(); const src=[...document.querySelectorAll('a[href^="http"]')].filter(a=>!/chatgpt\.com\/|openai\.com/.test(a.href)).map(a=>({url:a.href,text:a.innerText.replace(/\s+/g,' ').trim().slice(0,160)})); const all=JSON.parse(localStorage.getItem('geo2cr')); const last=all[all.length-1]; const now=s?s.innerText.trim():''; let refreshed=false; if(now.length>last.answer.length){last.answer=now; last.inline_cited_urls=[...new Set([...s.querySelectorAll('a[href^="http"]')].map(a=>a.href))]; refreshed=true;} last.sources=src; last.sources_panel_opened=true; localStorage.setItem('geo2cr',JSON.stringify(all)); return {pid:last.prompt_id, n:src.length, refreshed, chars:last.answer.length};}
