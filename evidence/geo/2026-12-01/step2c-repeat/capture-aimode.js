// Third pass (2026-12-01): the second-pass capture function (../step2c/capture-aimode.js) with records kept in
// localStorage key 'geo2mr' for the second run of the 11 marked prompts.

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
 const all=JSON.parse(localStorage.getItem('geo2mr')||'[]'); all.push(rec); localStorage.setItem('geo2mr',JSON.stringify(all));
 return {pid,n:all.length,chars:answer.length,inline:inline.length,panel:panel.length,ads:ads.length};
}
