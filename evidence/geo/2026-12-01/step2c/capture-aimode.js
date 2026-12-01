// GEO Step 2 part C, second pass — capture function run in the built-in browser on google.com (2026-12-01).
// For each prompt: open https://www.google.com/search?q=<prompt>&udm=50&hl=en&gl=us&pws=0 (AI Mode, new thread,
// signed out), wait 5 seconds, then run cap(prompt_id, prompt). It waits until the answer column stops changing,
// then stores the answer text, the links inside the answer, the links in the source panel, and the labels of any
// ads on the page. AI Mode links point to google.com/goto redirects; they were resolved afterwards with curl
// (aimode-goto-resolved.tsv). Prompts were spaced about 10 seconds apart.
// Records were kept in localStorage key 'geo2m' and copied out once at the end.

async function cap(pid,prompt){
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 if(location.pathname.startsWith('/sorry')) return {pid, blocked:true};
 let t0=Date.now(), last='', stable=0;
 while(Date.now()-t0<35000){
  const cols=[...document.querySelectorAll('[data-container-id="main-col"]')]; const c=cols[cols.length-1];
  const txt=c?c.innerText:''; if(txt && txt===last){stable++; if(stable>=3) break;} else stable=0; last=txt; await sleep(1500);
 }
 const cols=[...document.querySelectorAll('[data-container-id="main-col"]')]; const c=cols[cols.length-1];
 const answer=c?c.innerText.trim():'';
 const lab=a=>(a.getAttribute('aria-label')||a.innerText||'').replace(/\s+/g,' ').trim().slice(0,160);
 const inline=c?[...c.querySelectorAll('a[href*="/goto?url="]')].map(a=>({label:lab(a),goto:a.href})):[];
 const scope=document.querySelector('[role="main"]')||document.body;
 const panel=[...scope.querySelectorAll('a[href*="/goto?url="]')].filter(a=>!c||!c.contains(a)).map(a=>({label:lab(a),goto:a.href}));
 const ads=[...scope.querySelectorAll('a[href^="/aclk"], a[href*="googleadservices"]')].map(a=>lab(a));
 const rec={prompt_id:pid,platform:'Google AI Mode',mode:'AI Mode (udm=50), hl=en&gl=us&pws=0, signed out',captured_utc:new Date().toISOString(),page_url:location.href.replace(/&(sei|mstk|mtid|csuir)=[^&]*/g,''),prompt,answer,inline_links:inline,source_links:panel,ads};
 const all=JSON.parse(localStorage.getItem('geo2m')||'[]'); all.push(rec); localStorage.setItem('geo2m',JSON.stringify(all));
 return {pid,n:all.length,chars:answer.length,inline:inline.length,panel:panel.length,ads:ads.length};
}
