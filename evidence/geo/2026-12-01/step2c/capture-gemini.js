// GEO Step 2 part C, second pass — capture function run in the built-in browser on gemini.google.com (2026-12-01).
// For each prompt: open https://gemini.google.com/app?hl=en (new chat, signed out, default "Auto" model),
// focus the prompt box, type the prompt, press Return, wait 6 seconds, then run cap(prompt_id, prompt).
// It waits until the answer stops changing, stores the answer text and, for every citation chip, the
// source label and the URLs encoded in the chip's jslog attribute (BardVeMetadataKey, base64). Hover cards
// were not used because they did not refresh reliably between chips.
// Records were kept in localStorage key 'geo2g' and copied out once at the end.

async function cap(pid,prompt){
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 let t0=Date.now(), last='', stable=0;
 while(Date.now()-t0<38000){
  const resp=[...document.querySelectorAll('model-response')].pop(); const mc=resp&&resp.querySelector('message-content');
  const txt=mc?mc.innerText:''; const busy=!!document.querySelector('button[aria-label*="Stop"]');
  if(txt && !busy && txt===last){stable++; if(stable>=2) break;} else stable=0; last=txt; await sleep(1500);
 }
 const resp=[...document.querySelectorAll('model-response')].pop(); const mc=resp&&resp.querySelector('message-content');
 const answer=mc?mc.innerText.trim():'';
 const dec=j=>{const m=(j||'').match(/BardVeMetadataKey:([A-Za-z0-9+/=_-]+)/); if(!m) return []; let b=m[1].replace(/-/g,'+').replace(/_/g,'/'); while(b.length%4) b+='='; let d=''; try{d=decodeURIComponent(escape(atob(b)));}catch(e){try{d=atob(b);}catch(e2){}} return [...new Set((d.match(/https?:\/\/[^"\\]+/g)||[]).map(u=>u.split('#:~:')[0]))];};
 const citations=resp?[...resp.querySelectorAll('button[aria-label^="View source details"]')].map(c=>({label:c.getAttribute('aria-label').replace('View source details for citation from ','').replace('. Press Enter to open sources dialog.',''), urls:dec(c.getAttribute('jslog'))})):[];
 const links=mc?[...new Set([...mc.querySelectorAll('a[href^="http"]')].map(a=>a.href))]:[];
 const rec={prompt_id:pid,platform:'Gemini',mode:'Default (Auto), signed out',captured_utc:new Date().toISOString(),session_url:location.href,prompt,answer,citations,links_in_answer:links,finished:!document.querySelector('button[aria-label*="Stop"]')};
 const all=JSON.parse(localStorage.getItem('geo2g')||'[]'); all.push(rec); localStorage.setItem('geo2g',JSON.stringify(all));
 const urls=[...new Set(citations.flatMap(c=>c.urls))];
 return {pid,n:all.length,chars:answer.length,chips:citations.length,urls:urls.length,finished:rec.finished};
}
