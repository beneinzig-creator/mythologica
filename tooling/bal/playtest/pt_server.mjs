// AI playtester harness: runs the real game in headless Chrome and exposes it as text over HTTP.
// usage: node pt_server.mjs <repo root> <out dir> [port]
//   GET /state      -> text view of the screen + numbered actions
//   GET /do/N       -> click action N, wait for the game to settle, return the new state
//   POST /note      -> append the body to notes.md (the player's journal)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const [ROOT, OUT] = process.argv.slice(2, 4).map(p => path.resolve(p)), PORT0 = process.argv[4];
const PORT = +(PORT0 || 8787), DBG = 9411 + (PORT - 8787);
fs.mkdirSync(OUT, { recursive: true });
const LOG = path.join(OUT, 'actions.jsonl'), NOTES = path.join(OUT, 'notes.md');

// game page: the repo's index.html, with waits sped up 4x and a pending-wait counter
let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
html = html.replace('<head>', `<head><base href="file://${ROOT}/">`)
  .replace('const wait=ms=>new Promise(r=>setTimeout(r,ms));',
    'var __P=0;const wait=ms=>{__P++;return new Promise(r=>setTimeout(()=>{__P--;r()},ms/4))};');
const PAGE = path.join(OUT, 'game.html');
fs.writeFileSync(PAGE, html);

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${DBG}`, '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', '--mute-audio',
  `--user-data-dir=${path.join(OUT, 'profile')}`, '--window-size=1400,900', 'about:blank'], { stdio: 'ignore' });
process.on('exit', () => chrome.kill());for (const sg of ['SIGTERM','SIGINT']) process.on(sg, () => { chrome.kill(); process.exit(0) });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let ws, seq = 0; const pend = new Map(); const errs = [];
async function connect() {
  for (let i = 0; i < 50; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${DBG}/json`)).json(); const pg = l.find(x => x.type == 'page'); if (pg) { ws = new WebSocket(pg.webSocketDebuggerUrl); break } } catch (e) { }
    await sleep(200);
  }
  await new Promise(r => ws.onopen = r);
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id) }
    if (d.method == 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.exception?.description?.split('\n')[0] || d.params.exceptionDetails.text) };
}
const cdp = (method, params = {}) => new Promise(r => { const id = ++seq; pend.set(id, r); ws.send(JSON.stringify({ id, method, params })) });
async function ev(expr) {
  const r = await cdp('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'eval error');
  return r.result?.result?.value;
}

// ---- in-page helpers ----
const HELPERS = String.raw`
window.PT={};
PT.sel='button:not([disabled]),[data-b],[data-z],[data-v],[data-s],[data-fl],[data-rm],[data-k],[data-hqd],[data-d],[data-cu],[data-hs],.chs [data-hero],.node,#fxin';
PT.vis=el=>{const r=el.getBoundingClientRect();if(r.width<2||r.height<2)return false;const s=getComputedStyle(el);if(!(s.visibility!='hidden'&&s.display!='none'&&s.pointerEvents!='none'&&+s.opacity>0.05))return false;const x=r.left+r.width/2,y=r.top+Math.min(r.height/2,12);if(x<0||y<0||x>innerWidth||y>innerHeight)return true;const h=document.elementFromPoint(x,y);return !!h&&(h===el||el.contains(h)||h.contains(el))};
PT.clean=t=>(t||'').replace(/\s+/g,' ').trim();
PT.cardOf=z=>{if(typeof G=='undefined'||!G)return null;const[k,u]=z.split(':');if(k=='d'&&G.dr&&G.dr.off){const o=G.dr.off[+u];return o?{id:o.id,raw:1}:null}if(!G.p)return null;const S=k=='e'||k=='eh'?G.e:G.p;if(k=='o'||k=='s'){return(G.p.bf||[]).find(c=>String(c.u)==u)||null}if(!S)return null;return(S.bf||[]).concat(S.hand||[],S.items||[]).find(c=>String(c.u)==u)||null};
PT.kwFace=c=>{try{const el=[...document.querySelectorAll('[data-z]')].find(e=>{const z=e.dataset.z.split(':');return z[1]==String(c.u)});const t=el?PT.clean(el.innerText):'';return (t.match(/(?:^|\. |\s)([A-Z][a-z]+(?:-[a-z]+)?(?: [a-z]+)?)\./g)||[]).map(x=>x.replace(/^[. ]+/,'').replace(/\.$/,'')).filter(w=>w.split(' ').length<=2)}catch(e){return[]}};
PT.desc=c=>{try{const d=D[c.id];const inHand=typeof cost=='function'&&G.p&&G.p.hand&&G.p.hand.includes(c);let s=d[0]+' ['+(inHand?cost(c)+' mana':'printed cost '+d[1]);
 if(c.raw){if(d[2]=='C')s+=', '+d[3]+'/'+d[4]+' army member';else s+=', '+({I:'instant',S:'spell',Q:'quick spell',A:'item',E:'rune',T:'item'}[d[2]]||d[2])}
 else if(typeof isC=='function'&&!isC(c)){s+=', '+({I:'instant',S:'spell',Q:'quick spell',A:'item',E:'rune',T:'item'}[d[2]]||d[2])}
 else if(typeof isC=='function'&&isC(c)){s+=', '+(typeof pwr=='function'?pwr(c):c.a)+'/'+(typeof th=='function'?th(c)-(c.dmg||0):c.d)+(c.dmg?' (damaged)':'')}
 s+=']';try{const kw=[...new Set([...String((c.f!=null?c.f:d[5])||'')])].map(k=>NMK[k]).filter(Boolean);const kf=c.u?PT.kwFace(c).filter(w=>!kw.includes(w)&&!((window.TXT&&TXT[c.id])||d[6]||'').includes(w)):[];kw.push(...kf);if(kw.length)s+=' ('+[...new Set(kw)].join(', ')+')'}catch(e){}const fl=[];if(c.tap)fl.push('tapped');const onBf=G.p&&(G.p.bf.includes(c)||(G.e&&G.e.bf.includes(c)));if(onBf&&c.sick)fl.push('just arrived, cannot attack yet');if(c.def||c.stance)fl.push('defense form');if(fl.length)s+=' {'+fl.join(', ')+'}';
 const tx=(window.TXT&&TXT[c.id])||d[6]||'';if(tx)s+=' — '+tx.replace(/<[^>]+>/g,'');return s}catch(e){return null}};
PT.acts=()=>{const out=[],seen=new Set();for(const el of document.querySelectorAll(PT.sel)){if(!PT.vis(el))continue;
 let inner=false;const own=el.matches('button,[data-b],[data-z],[data-v],[data-k],[data-d]');for(const o of seen)if(o.contains(el)&&o!==el&&!own)inner=true;if(inner)continue;seen.add(el);
 let lab='';const z=el.dataset&&el.dataset.z;if(z){const c=PT.cardOf(z);const k=z.split(':')[0];const where={o:'OFFER this army member (sacrifice it for mana)',s:'switch this army member\'s stance (attack/defense form)',h:'your hand',p:'your army',e:'enemy army',ef:'enemy (the opponent itself)',pf:'you (yourself)',d:'draft offer',lib:'your library',gye:'enemy discard pile',gyp:'your discard pile'}[k]||k;const face=PT.clean(el.innerText);const inFight=G.p&&G.phase&&!['draft','map','char'].includes(G.phase)&&k!='d';const ds=c&&(inFight?D[c.id][0]:PT.desc(c));lab=(ds?ds:face.slice(0,80)||z)+'  <'+where+'>'}
 else if(el.dataset&&el.dataset.b&&/^go\d+$/.test(el.dataset.b)){const id=+el.dataset.b.slice(2);const N=G.web.nodes[id];const tp=el.querySelector('.tipx');let t=tp?tp.cloneNode(true):null;if(t){t.querySelectorAll('.flore').forEach(x=>x.remove());t.querySelectorAll('br').forEach(x=>x.replaceWith(' — '))}const here=G.web.nodes[G.pos];lab='MAP NODE '+id+': '+(N.t=='fight'?'FIGHT':N.t)+(N.el?' (ELITE)':'')+(N.cleared?' [won]':N.done?' [closed]':'')+(here&&here.adj.includes(id)?' [next to you]':' [not adjacent]')+' — '+PT.clean(t?t.textContent:'')}
 else if(el.id=='fxin')lab='INTRO SCREEN (click anywhere to start the fight): '+PT.clean(el.innerText).slice(0,1500);
 else lab=PT.clean(el.innerText||el.title||el.getAttribute('aria-label')||el.dataset.b||el.className).slice(0,140);
 if(el.closest&&el.closest('#tutc'))lab='TIP POPUP (close it first): '+lab;if(!lab)continue;try{if(+getComputedStyle(el).opacity<0.6)lab+='  (looks grayed out)'}catch(e){}out.push({el,lab})}out.sort((x,y)=>(/^TIP POPUP/.test(y.lab)?1:0)-(/^TIP POPUP/.test(x.lab)?1:0));PT.cur=out;return out.map((o,i)=>i+': '+o.lab).join('\n')};
PT.state=()=>{const L=[];const g=typeof G!='undefined'?G:null;
 if(!g||!g.p||!g.phase||['char','map','draft','loc','hub','remove','kleos','victory','lost','otg','bossp','a3front','nextf'].includes(g.phase)){
  L.push('SCREEN TEXT:\n'+PT.clean(document.getElementById('app')?.innerText||'').slice(0,2500))}
 else{const p=g.p,e=g.e;L.push('FIGHT vs '+(e&&e.nm)+' — turn '+g.turn+', phase '+g.phase+(g.mode?' (mode '+(typeof g.mode=='object'?(g.mode.k||g.mode.id||'targeting'):g.mode)+')':''));
  if(g.msg)L.push('Message: '+PT.clean(String(g.msg).replace(/<[^>]+>/g,'')));
  L.push('YOU: life '+p.life+'/'+p.max+', mana '+p.mana+(p.mx?'/'+p.mx:'')+', hand '+p.hand.length+', deck '+p.deck.length+', discard '+(p.gy||[]).length+(p.bp?', blood price '+p.bp:''));
  const hud=[...document.querySelectorAll('.me .wkb, #wkhud .wkb, .wkb')].find(PT.vis);if(hud){const h=hud.cloneNode(true);h.querySelectorAll('style,script').forEach(x=>x.remove());L.push('Hero meter: '+PT.clean(h.textContent).slice(0,240))}
  L.push('ENEMY: life '+e.life+'/'+e.max+', hand '+e.hand.length+', deck '+e.deck.length);
  L.push('Enemy army:\n'+(e.bf.map(c=>'  - '+PT.desc(c)).join('\n')||'  (none)'));
  L.push('Your army/items:\n'+(p.bf.map(c=>'  - '+PT.desc(c)).join('\n')||'  (none)'));
  L.push('Your hand:\n'+(p.hand.map(c=>'  - '+PT.desc(c)).join('\n')||'  (empty)'));
  if(g.cmb&&g.cmb.atk){const nm=u=>{const c=[...p.bf,...e.bf].find(x=>x.u==u);return c?D[c.id][0]:'?'};const B=g.cmb.blk||{},X=g.cmb.bx||{};L.push('COMBAT: attackers '+g.cmb.atk.map(nm).join(', ')+(Object.keys(B).length?' | blocks: '+Object.entries(B).map(([a,b])=>[].concat(b,X[a]?[].concat(X[a]):[]).map(nm).join(' + ')+' blocks '+nm(a)).join('; '):' | no blocks set'))}
  if(g.sel&&g.sel.length)L.push('Selected attackers: '+g.sel.map(u=>{const c=p.bf.find(x=>x.u==u);return c?D[c.id][0]:u}).join(', '));
  const lg=(g.log||[]).slice(-8).map(x=>PT.clean(String(x).replace(/<[^>]+>/g,'')));if(lg.length)L.push('Recent log:\n  '+lg.join('\n  '))}
 const ov=[...document.querySelectorAll('.ov,.cfm,#mnuo,.tip,.tipbox,#tutc')].filter(PT.vis).map(o=>PT.clean(o.innerText)).filter(Boolean);
 if(ov.length)L.push('POPUP: '+ov.join(' | ').slice(0,1200));
 L.push('\nACTIONS (call /do/N):\n'+PT.acts());PT.shown=PT.cur;return L.join('\n')};
PT.click=i=>{const o=PT.shown&&PT.shown[i];if(!o)return 'ERROR: no action '+i+' on the last screen you read';if(!o.el.isConnected||!PT.vis(o.el))return 'ERROR: action '+i+' ('+o.lab+') is no longer on screen; read the new state and choose again';o.el.scrollIntoView&&o.el.scrollIntoView({block:'center'});
 const r=o.el.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;
 for(const t of['pointerdown','mousedown','pointerup','mouseup'])o.el.dispatchEvent(new MouseEvent(t,{bubbles:true,clientX:x,clientY:y}));o.el.click();return 'clicked '+o.lab};
PT.sig=()=>{PT.acts();return PT.cur.map(o=>o.lab).join('|')};PT.tw=()=>{try{const T=gsap.globalTimeline;return T.getChildren(true,true,false).some(t=>t.repeat()!==-1&&t.startTime()-T.time()>-4&&t.startTime()-T.time()<4&&(t.isActive()||t.startTime()>=T.time()))}catch(e){return false}};PT.busy=()=>(window.__P||0)>0||(window.__T||0)>0||PT.tw()||((typeof G!='undefined'&&G)&&G.phase=='enemy'&&!G.rv&&!G.qp&&!G.hq&&!document.querySelector('.ov .b, .cfm .b'));
`;

async function settle() {
  await sleep(500); let last = '', same = 0;
  for (let i = 0; i < 60; i++) { const sg = await ev('PT.sig()').catch(() => ''); const b = await ev('PT.busy()').catch(() => true);
    if (!b && sg == last) { if (++same >= 3) break } else same = 0; last = sg; await sleep(300) }
  let calm = 4;
  for (let i = 0; i < 400; i++) { // up to ~60 s
    await sleep(150);
    const b = await ev('(window.PT?PT.busy():false)').catch(() => true);
    calm = b ? 0 : calm + 1; if (calm >= 4) return;
  }
}
async function state() { if (await ev('window.PT?0:1').catch(() => 1)) await ev(HELPERS);
  let s = await ev('PT.state()'); if (errs.length) { s += '\n\nJS ERRORS SINCE LAST CALL: ' + errs.splice(0).slice(0, 5).join(' / ') } return s }

await connect();
await cdp('Runtime.enable'); await cdp('Page.enable');
await cdp('Emulation.setDeviceMetricsOverride', { width: 1400, height: 900, deviceScaleFactor: 1, mobile: false });
await cdp('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__T=0;window.__TS=new Set();const _st=window.setTimeout,_ct=window.clearTimeout;window.setTimeout=function(f,ms,...a){if(typeof f=="function"&&(ms||0)<=2500&&(ms||0)>=30&&(function(k){const K=window.__TK=window.__TK||{};K[k]=(K[k]||0)+1;return K[k]<=6})(String(f).slice(0,120))){let id;id=_st(function(){if(window.__TS.delete(id))window.__T--;return f.apply(this,arguments)},ms,...a);window.__TS.add(id);window.__T++;return id}return _st(f,ms,...a)};window.clearTimeout=function(id){if(window.__TS.delete(id))window.__T--;return _ct(id)};' });
await cdp('Page.navigate', { url: 'file://' + PAGE });
await sleep(3000); await ev(HELPERS); await settle();
let n = 0; const t0 = Date.now();
http.createServer(async (req, res) => {
  try {
    let body = '';
    if (req.url == '/state') body = await state();
    else if (req.url.startsWith('/do/')) {
      const i = +req.url.slice(4);
      const r = await ev(`PT.click(${i})`); await settle(); n++;
      body = '>> ' + r + '\n\n' + await state();
      fs.appendFileSync(LOG, JSON.stringify({ n, t: Date.now() - t0, i, r, phase: await ev("(typeof G!='undefined'&&G)&&G.phase").catch(() => null) }) + '\n');
    } else if (req.url == '/note' && req.method == 'POST') {
      let d = ''; for await (const c of req) d += c; fs.appendFileSync(NOTES, d.trim() + '\n\n'); body = 'noted';
    } else if (req.url == '/shot') {
      const r = await cdp('Page.captureScreenshot', { format: 'png' }); const f = path.join(OUT, 'shot_' + n + '.png');
      fs.writeFileSync(f, Buffer.from(r.result.data, 'base64')); body = f;
    } else if (req.url.startsWith('/sandbox')) {
      // operator only: /sandbox?hero=odin&deck=<deck request>&foe=<opponent name>&fi=<fight 0-3>&pool=<upgrade points>
      const u = new URL(req.url, 'http://x'), q = { hero: u.searchParams.get('hero') || 'odin', deck: u.searchParams.get('deck') || '', foe: u.searchParams.get('foe') || '', fi: +(u.searchParams.get('fi') || 0), pool: u.searchParams.get('pool') || 'auto' };
      body = await ev(`(()=>{const q=${JSON.stringify(q)};SBX.on=1;try{sbxRestore()}catch(e){}SBX.hero=q.hero;const F=sbxFoes().find(x=>x.f.n==q.foe);if(!F)return 'ERROR no opponent named '+q.foe;const act=F.realm=='a3'?3:F.realm==q.hero?1:2,slot=(F.t=='Regular'||F.t=='Elite')?q.fi:4;SBX.pool=q.pool=='auto'?(act-1)*10+2*(slot+1):+q.pool;const b=adBuild(q.deck||q.hero,q.hero);if(!b||!b.recs||!b.recs.length)return 'ERROR deck: '+JSON.stringify(b).slice(0,300);SBX.decks[q.hero]=b.recs;SBX.foe=F.k;SBX.fi=q.fi;if(!sbxStartFight())return 'ERROR could not start';render();return 'SANDBOX: '+CHARS[q.hero].n+' vs '+F.f.n+' ('+F.t+', Act '+act+', '+(slot<4?'fight '+(q.fi+1):'guardian')+', '+SBX.pool+' action points in the deck)\\nDECK ('+b.recs.length+'): '+b.recs.map(r=>D[r.id][0]+(r.k?' (upgraded)':'')).join(', ')})()`);
      await settle(); fs.appendFileSync(NOTES, body + '\n\n');
    } else if (req.url == '/foes') {
      body = await ev(`sbxFoes().map(x=>x.t+' | '+x.realm+' | '+x.f.n).join('\\n')`);
    } else body = 'endpoints: /state /do/N /note(POST) /shot  (operator: /sandbox?hero=&deck=&foe=&fi=&pool=  /foes)';
    res.end(body + '\n');
  } catch (e) { res.end('HARNESS ERROR: ' + e.message + '\n') }
}).listen(PORT, '127.0.0.1', () => console.log('ready on', PORT));
