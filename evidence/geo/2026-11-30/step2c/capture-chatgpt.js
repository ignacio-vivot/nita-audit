// GEO Step 2 part C — capture functions run in the built-in browser on chatgpt.com (2026-11-30).
// They were stored in the page's localStorage and run with the browser's JavaScript tool.
//
// For each prompt:
// 1. Open https://chatgpt.com/?hints=search&q=<prompt> in a new conversation (signed out). The
//    hints=search parameter sends the prompt with the Web search tool on.
// 2. Wait 10 seconds, then run cap(prompt_id, prompt). It waits until the answer stops changing,
//    then stores the answer text, links inside the answer, and citation chips.
// 3. Scroll to the end of the conversation and run pos(). If the answer has a "More actions" menu,
//    pos() returns its screen position. If not, the answer has no sources panel and only its
//    inline links are kept.
// 4. Open "More actions" > "View sources" with real mouse clicks (the menu does not open from
//    script events), then run add(). It stores every external link on the page (the answer's
//    inline links plus the sources panel) and refreshes the answer text if it grew after cap().
// All records were kept in localStorage key 'geo2c' and copied out once at the end.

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
 const more=[...document.querySelectorAll('button')].filter(b=>(b.getAttribute('aria-label')||'')==='More actions').pop();
 if(more){ more.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); more.click(); await sleep(800);
   const vs=[...document.querySelectorAll('[role="menuitem"], div, button')].filter(e=>e.innerText&&e.innerText.trim()==='View sources').pop();
   if(vs){ vs.click(); await sleep(2000);
     sources=[...document.querySelectorAll('a[href^="http"]')].filter(a=>!/chatgpt\.com\/|openai\.com/.test(a.href)).map(a=>({url:a.href,text:a.innerText.replace(/\s+/g,' ').trim().slice(0,160)}));
   } }
 const rec={prompt_id:pid,platform:'ChatGPT',mode:'Default model, Web search on, signed out',captured_utc:new Date().toISOString(),session_url:location.href,prompt,answer,inline_cited_urls:inline,chips,sources};
 const all=JSON.parse(localStorage.getItem('geo2c')||'[]'); all.push(rec); localStorage.setItem('geo2c',JSON.stringify(all));
 return {pid,n:all.length,chars:answer.length,inline:inline.length,sources:sources.length};
}

function pos(){const m=[...document.querySelectorAll('button')].filter(b=>(b.getAttribute('aria-label')||'')==='More actions').pop(); const all=JSON.parse(localStorage.getItem('geo2c')); const last=all[all.length-1]; if(!m){ last.sources_panel='none (no More actions menu; inline links only)'; localStorage.setItem('geo2c',JSON.stringify(all)); return {pid:last.prompt_id, panel:false, inline:last.inline_cited_urls.length}; } const r=m.getBoundingClientRect(); const k=800/innerWidth; return {pid:last.prompt_id, panel:true, x:Math.round((r.x+r.width/2)*k), y:Math.round((r.y+r.height/2)*k)};}

function add(){const s=[...document.querySelectorAll('section[aria-label="DIL content"]')].pop(); const src=[...document.querySelectorAll('a[href^="http"]')].filter(a=>!/chatgpt\.com\/|openai\.com/.test(a.href)).map(a=>({url:a.href,text:a.innerText.replace(/\s+/g,' ').trim().slice(0,160)})); const all=JSON.parse(localStorage.getItem('geo2c')); const last=all[all.length-1]; const now=s?s.innerText.trim():''; let refreshed=false; if(now.length>last.answer.length){last.answer=now; last.inline_cited_urls=[...new Set([...s.querySelectorAll('a[href^="http"]')].map(a=>a.href))]; refreshed=true;} last.sources=src; last.sources_panel_opened=true; localStorage.setItem('geo2c',JSON.stringify(all)); return {pid:last.prompt_id, n:src.length, refreshed, chars:last.answer.length};}
