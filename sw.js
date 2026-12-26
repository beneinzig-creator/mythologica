/* Keeps the game's art and sound on the player's device, so a file is downloaded once.
   assets.json (written on every deploy) holds a content hash for each file: a saved file is used only while its hash
   matches, so changed art is always downloaded again. Without assets.json this does nothing. The page itself is never saved. */
const C='mythologica-files-1',MK='/__assets';let man=null,manP=null;
const file=u=>{const x=new URL(u);if(x.origin!==location.origin)return null;const p=decodeURIComponent(x.pathname).slice(1);return /^(art\/game|audio)\/.+\.(jpg|jpeg|png|webp|svg|mp3)$/.test(p)?p:null};
const key=(p,h)=>location.origin+'/'+encodeURI(p)+'?h='+h;
async function refresh(){let f=null;try{const r=await fetch('/assets.json',{cache:'no-cache'});if(r.ok){const t=await r.text();f=JSON.parse(t).f;const c=await caches.open(C);await c.put(MK,new Response(t)).catch(()=>{});prune(c,f)}}
 catch(e){try{const r=await(await caches.open(C)).match(MK);if(r)f=(await r.json()).f}catch(_){}}   // offline: the last list
 man=f}
async function prune(c,f){try{const ok=new Set(Object.keys(f).map(p=>key(p,f[p][0])));for(const r of await c.keys())if(!r.url.endsWith(MK)&&!ok.has(r.url))await c.delete(r)}catch(e){}}
async function serve(e,p){try{await(manP||(manP=refresh()))}catch(_){}
 const m=man&&man[p];if(!m)return fetch(e.request);
 let c=null;try{c=await caches.open(C);const hit=await c.match(key(p,m[0]));if(hit)return hit}catch(_){}
 const r=await fetch(e.request);if(c&&r.status===200&&r.type==='basic'){const cp=r.clone();e.waitUntil(c.put(key(p,m[0]),cp).catch(()=>{}))}return r}
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate'){manP=refresh();e.waitUntil(manP);return}
 if(q.headers.has('range'))return;const p=file(q.url);if(p)e.respondWith(serve(e,p))});
self.addEventListener('message',e=>{const L=e.data&&e.data.keep;if(!Array.isArray(L))return;e.waitUntil((async()=>{await(manP||(manP=refresh()));if(!man)return;const c=await caches.open(C);
 for(const u of L){try{const p=file(new URL(u,location.origin+'/').href),m=p&&man[p];if(!m||await c.match(key(p,m[0])))continue;const r=await fetch('/'+encodeURI(p));if(r.status===200)await c.put(key(p,m[0]),r)}catch(_){}}})())});
