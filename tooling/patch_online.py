# patch_online: Online duels with a room code (Draft Duels milestones 2 and 3, Nov 2026). Builds on patch_hotseat(2).
#
# Player flow: Home -> "Online duel" -> Create room (shows a code like KQ7M-3XPA and an invite link) or Join room (type
# the code, or open the invite link). In the lobby each player picks a hero and presses Ready; the host also picks the
# draft format. When both are ready, both players draft AT THE SAME TIME on their own screens (normal draft screen, a
# 30-second pick timer that picks at random when it runs out, and the opponent's progress shown at the top). Then the
# duel. At the end: Rematch (same decks, loser goes first) or New draft (back to the lobby).
#
# Transport: PeerJS 1.5.5 (vendor/peerjs-1.5.5.min.js, MIT), inlined like GSAP. The room code is the host's PeerJS ID
# ("mythologica-" + code) on the free public PeerJS server, which only introduces the two browsers; after that they
# talk directly (WebRTC data channel, JSON). No server of our own.
#
# Sync model: the HOST runs the real game (the hot-seat engine, NET.eng). The guest never runs game logic.
# - Every host render of the engine schedules netSync(): it sends the guest a view of the game from the guest's seat,
#   and shows the host a view from the host's seat (netView). A view is a copy of G with the two sides swapped when
#   needed, so "you" (G.p) are always at the bottom, on both screens, and G.netw=1 when it is the other player's move.
# - Hidden information: in each view the opponent's hand and library are replaced by blank cards, decklists are
#   removed, and your own library is sorted (contents are yours to see; the order is not).
# - Input: the game's own entry points are bt(button) and hd(zone). On the guest they are forwarded to the host as
#   {t:'act'} messages (view-only ones such as closing the library stay local); the host runs them on the engine
#   only when it is the guest's move. While it is the other player's move, buttons are disabled on your screen.
# - Hot-seat pass screens are skipped online (the hand-off is automatic).
# - Drafts run locally on each screen; the guest sends its finished deck (the host checks every card is from that
#   hero's pool). Trust model: friends. A modified client could cheat (e.g. the host can read memory); see the doc.
# - Disconnects: the host keeps the room open; the guest gets a Reconnect button and rejoins with the same code (the
#   host resends the lobby, restarts the guest's draft, or sends the current game). Leaving closes the room.
# - Not yet: animations and sounds on the guest's screen for the opponent's actions (the board just updates).
# Test: tooling/ut63_online.js (two game instances in two VMs, wired by a fake connection).

_CSSNET = r"""
.net .netcode{font:700 clamp(30px,6vw,56px) var(--fd);letter-spacing:.12em;color:var(--gold);text-shadow:0 0 24px var(--gl),0 3px 0 #000a}
.net input.netin{background:#06101a;color:#efe6cf;border:1px solid #d8b45a88;border-radius:8px;padding:8px 12px;font:700 24px var(--fd);letter-spacing:.12em;text-transform:uppercase;width:min(300px,70vw);text-align:center}
.net .neterr{color:#ff8a7a;max-width:520px;text-align:center}
.net .netok{color:#8ad86a}
.net .netst{font-size:15px;opacity:.9}
.netdb{margin-top:4px;font:700 14px var(--fd);color:var(--gold);letter-spacing:.04em}
html.netw .ctl .b,html.netw [data-b]:not([data-b="okl"]),html.netw .hand .cd{cursor:default}
html.netw .ctl .b{opacity:.35;pointer-events:none}
#netov{position:fixed;inset:0;z-index:470;background:#000b;display:flex;align-items:center;justify-content:center}
#netov .box{background:#0b1820f2;border:1px solid #d8b45a88;border-radius:14px;padding:20px 26px;max-width:460px;text-align:center;display:flex;flex-direction:column;gap:12px;align-items:center}
#netov .t{font:700 22px var(--fd);color:var(--gold)}
.hnet{margin:4px 0;text-align:center}
#app .hsel .hbtns:has(.hnet){max-width:700px;margin-left:auto;margin-right:auto}
html.ph #app .hsel .hbtns:has(.hnet){max-width:560px}
html.ph .net .netcode{font-size:30px}
html.ph .net input.netin{font-size:18px;padding:5px 10px}
html.ph #netov .box{padding:12px 16px;gap:8px}
"""

_JSNET = r"""
/* ===== patch_online: online duels with a room code ===== */
const NETV=1,NETPFX='mythologica-',NETAB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',NETPT=30;
const NET={on:0,role:'',code:'',peer:null,conn:null,ph:'',seat:-1,err:'',L:null,eng:null,last:'',left:NETPT,tmr:0,sched:0,dc:0,lost:0,remote:0};
const netH=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const netFmt=c=>c?c.slice(0,4)+'-'+c.slice(4):'';
const netNorm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/O/g,'0').replace(/I/g,'1').slice(0,8);
function netNewCode(){let s='';for(let i=0;i<8;i++)s+=NETAB[Math.floor(Math.random()*NETAB.length)];return s}
const netGuest=()=>NET.on&&NET.role=='guest',netHost=()=>NET.on&&NET.role=='host';
const netInDuel=()=>!!(NET.on&&G&&G.hs&&G.hs.online&&G.phase!='draft'&&G.phase!='net');
function netSend(m){try{if(NET.conn&&NET.conn.open!==false)NET.conn.send(m)}catch(e){}}
function netBlankG(){return{phase:'net',log:[],fi:0,sel:[],tg:{},p:side([],20)}}
/* ---- screens ---- */
function netOpen(){netReset();NET.on=1;NET.ph='menu';UND=null;U=0;A2R='';G=netBlankG();render()}
function netReset(){try{if(NET.tmr&&typeof clearInterval=='function')clearInterval(NET.tmr)}catch(e){}try{NET.conn&&NET.conn.close&&NET.conn.close()}catch(e){}try{NET.peer&&NET.peer.destroy&&NET.peer.destroy()}catch(e){}
 Object.assign(NET,{on:0,role:'',code:'',peer:null,conn:null,ph:'',seat:-1,err:'',L:null,eng:null,last:'',left:NETPT,tmr:0,sched:0,dc:0,lost:0,remote:0});netOv()}
function netLeave(){netSend({t:'bye'});netReset();G={phase:'char',lib:0,log:[],fi:0,sel:[],tg:{},p:side([],20)};showChars()}
function netInitLobby(){NET.L={h:[(typeof CH!='undefined'&&CHARS[CH])?CH:'ody','odin'],ready:[0,0],fmt:'std',prog:[0,0],decks:[0,0],score:[0,0],conn:0}}
const netPub=()=>{const L=NET.L||{};return{h:L.h,ready:L.ready,fmt:L.fmt,prog:L.prog,decks:L.decks,score:L.score,conn:L.conn}};
function netRender(){const app=document.getElementById('app'),L=NET.L,ph=NET.ph,me=NET.seat,op=1-me;let h='';
 try{const R=document.documentElement.style;R.setProperty('--b1','#0b1820');R.setProperty('--b2','#1d4452')}catch(e){}
 const err=NET.err?`<div class="neterr">${netH(NET.err)}</div>`:'';
 const back='<button class="b gh" data-net="leave">Back to home</button>';
 if(ph=='menu'){h=`<div class="dft hs net" style="gap:16px"><div class="hsbig">Online duel</div><div class="dsub">Play a friend on another device. One of you creates a room and shares the code; the other joins with it. You each draft a deck, then duel.</div>
<div class="hsrow"><button class="b" data-net="host">Create a room</button></div>
<div class="dsub">or join a friend's room:</div><div class="hsrow"><input class="netin" id="netcode" maxlength="9" placeholder="ROOM CODE" autocomplete="off" spellcheck="false"><button class="b" data-net="join">Join</button></div>${err}${back}</div>`}
 else if(ph=='connecting'){h=`<div class="dft hs net" style="gap:16px"><div class="hsbig">Online duel</div><div class="netst">${NET.role=='host'?'Opening a room…':'Joining room '+netH(netFmt(NET.code))+'…'}</div>${err}${back}</div>`}
 else if(ph=='lobby'&&L){const conn=NET.role=='guest'||L.conn;
  const row=i=>{const mine=i==me,lab=HSN[i]+(mine?' (you)':'');return`<div class="hsrow"><span class="hsl">${lab}</span>${mine?Object.keys(CHARS).map(k=>`<button class="b gh${L.h[i]==k?' on':''}" data-net="hero:${k}">${netH(CHARS[k].n)}</button>`).join(''):`<span class="netst">${conn?netH(CHARS[L.h[i]]?CHARS[L.h[i]].n:'…'):'not here yet'}</span>`}<span class="netst ${L.ready[i]?'netok':''}">${L.ready[i]?'✔ Ready':'Not ready'}</span></div>`};
  const fmt=`<div class="hsrow"><span class="hsl">Format</span>${NET.role=='host'?Object.keys(HSFMT).map(k=>`<button class="b gh${L.fmt==k?' on':''}" data-net="fmt:${k}">${HSFMT[k].t}</button>`).join(''):`<span class="netst">${netH((HSFMT[L.fmt]||HSFMT.std).t)} (the host chooses)</span>`}</div>`;
  const link=netLink();
  h=`<div class="dft hs net" style="gap:14px"><div class="dsub">Room code</div><div class="netcode">${netH(netFmt(NET.code))}</div>
${NET.role=='host'?`<div class="hsrow"><button class="b gh" data-net="copy">Copy code</button>${link?'<button class="b gh" data-net="copylink">Copy invite link</button>':''}</div><div class="netst">${L.conn?'<span class="netok">Your friend has joined.</span>':'Waiting for your friend to join… Send them the code'+(link?' or the invite link':'')+'.'}</div>`:'<div class="netst netok">Connected to the host.</div>'}
${row(0)}${row(1)}${fmt}
<div class="dsub">Score this session: ${HSN[0]} ${L.score[0]} · ${HSN[1]} ${L.score[1]}</div>
<div class="hsrow"><button class="b" data-net="ready"${conn?'':' disabled'}>${L.ready[me]?'Not ready':'Ready'}</button>${back}</div>
<div class="dsub">The draft starts when both players are ready. The host is ${HSN[0]}.</div>${err}</div>`}
 else if(ph=='dwait'&&L){h=`<div class="dft hs net" style="gap:16px"><div class="hsbig">Deck ready</div><div class="netst">Waiting for your opponent to finish drafting (pick ${Math.min(L.prog[op]+1,(HSFMT[L.fmt]||HSFMT.std).n)} of ${(HSFMT[L.fmt]||HSFMT.std).n})…</div>${back}</div>`}
 app.innerHTML=h}
function netLink(){try{if(typeof location=='undefined'||!/^https?:/.test(location.protocol))return'';return location.origin+location.pathname+'?room='+netFmt(NET.code)}catch(e){return''}}
function netCopy(t){try{navigator.clipboard.writeText(t);NET.err='';NET.msgOk=1}catch(e){}}
/* disconnect overlay */
function netOv(){try{let o=document.getElementById('netov');const show=NET.on&&(NET.lost||(NET.dc&&NET.role=='host'&&NET.ph!='menu'&&NET.ph!='connecting'));
 if(!show){if(o)o.remove();return}if(!o){o=document.createElement('div');o.id='netov';document.body.appendChild(o)}
 o.innerHTML=NET.lost?`<div class="box"><div class="t">Connection lost</div><div>The link to the host dropped.${NET.err?' '+netH(NET.err):''}</div><button class="b" data-net="reconnect">Reconnect</button><button class="b gh" data-net="leave">Leave</button></div>`
  :`<div class="box"><div class="t">Your opponent disconnected</div><div>The room stays open. They can rejoin with the code <b>${netH(netFmt(NET.code))}</b>.</div><button class="b gh" data-net="leave">Close the room</button></div>`}catch(e){}}
/* ---- connection ---- */
function netMakePeer(id){if(typeof Peer=='undefined')throw new Error('Online play needs an internet connection (the PeerJS library did not load).');return id?new Peer(id,{debug:0}):new Peer({debug:0})}
function netHostStart(){NET.role='host';NET.seat=0;NET.ph='connecting';NET.err='';netInitLobby();render();
 const go=()=>{NET.code=netNewCode();let p;try{p=netMakePeer(NETPFX+NET.code)}catch(e){NET.ph='menu';NET.err=e.message;return render()}NET.peer=p;
  p.on('open',()=>{NET.ph='lobby';render()});p.on('connection',c=>netIncoming(c));
  p.on('disconnected',()=>{try{p.reconnect()}catch(e){}});
  p.on('error',e=>{if(e&&e.type=='unavailable-id'){try{p.destroy()}catch(x){}return go()}if(NET.ph=='connecting'){NET.ph='menu';NET.err='Could not open a room ('+((e&&e.type)||'network error')+'). Check your internet connection and try again.';render()}})};go()}
function netJoinStart(code){code=netNorm(code);if(code.length!=8){NET.err='A room code has 8 letters and numbers, like KQ7M-3XPA.';return render()}
 NET.role='guest';NET.seat=1;NET.code=code;NET.ph=NET.ph=='menu'||!NET.ph?'connecting':NET.ph;NET.err='';NET.lost=0;netOv();if(!NET.L)netInitLobby();render();
 let p;try{p=NET.peer&&!NET.peer.destroyed?NET.peer:netMakePeer()}catch(e){NET.ph='menu';NET.err=e.message;return render()}NET.peer=p;
 const con=()=>{const c=p.connect(NETPFX+code,{reliable:true,serialization:'json'});netBind(c)};
 if(p.open)con();else p.on('open',con);
 p.on('error',e=>{const t=e&&e.type;if(t=='peer-unavailable'){NET.err='No room with that code. Check it with your friend and try again.';if(NET.lost){NET.lost=1;netOv()}else{NET.ph='menu'}return render()}
  if(NET.ph=='connecting'){NET.ph='menu';NET.err='Could not connect ('+(t||'network error')+'). Check your internet connection and try again.';render()}})}
function netIncoming(c){if(NET.conn&&NET.conn.open!==false&&!NET.dc){const bye=()=>{try{c.send({t:'full'});setTimeout(()=>c.close(),400)}catch(e){}};if(c.open)bye();else c.on('open',bye);return}netBind(c)}
function netBind(c){NET.conn=c;c.on('data',m=>{try{netRecv(m)}catch(e){try{console.error(e)}catch(x){}}});c.on('close',()=>{if(NET.conn===c)netClosed()});c.on('error',()=>{});
 if(c.open)netOpened();else c.on('open',()=>netOpened())}
function netOpened(){if(NET.role=='guest')netSend({t:'hello',v:NETV})}
function netClosed(){if(!NET.on)return;NET.conn=null;if(NET.role=='host'){NET.dc=1;if(NET.L)NET.L.conn=0;if(NET.ph=='lobby'){NET.L.ready=[NET.L.ready[0],0];NET.dc=0}netOv();if(G&&G.phase=='net')render()}else{NET.lost=1;netOv()}}
/* ---- messages ---- */
function netRecv(m){if(!m||!m.t||!NET.on)return;if(NET.role=='host')return netRecvHost(m);return netRecvGuest(m)}
function netRecvHost(m){const L=NET.L;
 if(m.t=='hello'){if(m.v!==NETV){netSend({t:'bad',v:NETV});return}NET.dc=0;L.conn=1;netOv();
  if(NET.ph=='lobby'){netCast();return render()}
  if(NET.ph=='draft'||NET.ph=='dwait'){netSend({t:'lobby',L:netPub()});if(L.decks[1])netSend({t:'dwait',L:netPub()});else netSend({t:'draft',L:netPub()});return}
  if(NET.ph=='duel'){netSend({t:'lobby',L:netPub()});NET.last='';return netSync()}return}
 if(m.t=='bye'){NET.dc=1;L.conn=0;netOv();if(G&&G.phase=='net')render();return}
 if(NET.ph=='lobby'){
  if(m.t=='hero'&&CHARS[m.k]){L.h[1]=m.k;L.ready[1]=0;netCast();return render()}
  if(m.t=='ready'){L.ready[1]=m.v?1:0;netCast();netMaybeDraft();return render()}return}
 if(NET.ph=='draft'||NET.ph=='dwait'){
  if(m.t=='prog'){L.prog[1]=Math.max(0,Math.min(99,m.n|0));netCast();return netDraftBanner()}
  if(m.t=='deck'){const r=netCheckDeck(m.recs,L.h[1],L.fmt);if(!r)return;L.recs=L.recs||[null,null];L.recs[1]=r;L.decks[1]=1;L.prog[1]=(HSFMT[L.fmt]||HSFMT.std).n;netCast();netMaybeDuel();if(G&&G.phase=='net')render();return}return}
 if(NET.ph=='duel'){const E=NET.eng;if(!E)return;
  if(m.t=='act'&&(m.k=='bt'||m.k=='hd')&&typeof m.a=='string'&&m.a.length<64){if(netActor(E)!==1)return netSync();
   G=E;setChar(E.ch);NET.remote=1;try{m.k=='bt'?bt(m.a):hd(m.a)}catch(e){try{console.error(e)}catch(x){}}finally{NET.remote=0}if(G===E)render();return netSync()}
  if(m.t=='rematch'&&E.phase=='hsEnd'){G=E;hsRematch();return netSync()}
  if(m.t=='newdraft'&&E.phase=='hsEnd')return netToLobby();return}}
function netRecvGuest(m){
 if(m.t=='bad'){NET.err='Your game version does not match the host\'s. Both of you should reload the page.';NET.ph='menu';return render()}
 if(m.t=='full'){NET.err='That room already has two players.';NET.ph='menu';NET.conn=null;return render()}
 if(m.t=='bye'){NET.lost=1;NET.err='The host closed the room.';netOv();return}
 if(m.t=='lobby'){NET.L=m.L;if(NET.ph=='menu'||NET.ph=='connecting'||NET.ph=='lobby'){NET.ph='lobby';G=netBlankG();return render()}if(NET.ph=='dwait'&&G&&G.phase=='net')return render();if(NET.ph=='draft')return netDraftBanner();return}
 if(m.t=='tolobby'){NET.L=m.L;NET.ph='lobby';G=netBlankG();return render()}
 if(m.t=='draft'){NET.L=m.L;return netDraftStart()}
 if(m.t=='dwait'){NET.L=m.L;NET.ph='dwait';G=netBlankG();return render()}
 if(m.t=='g'&&m.g){const keep=G&&G.hs&&G.hs.online?{lib:G.lib,gv:G.gv,cv:G.cv}:{};G=m.g;if(keep.lib||keep.gv){G.lib=keep.lib;G.gv=keep.gv;G.cv=keep.cv}
  NET.ph='duel';try{setChar(G.ch)}catch(e){}if(NET.L&&G.hs&&G.hs.score)NET.L.score=G.hs.score;netRelink(G);return render()}}
function netCast(){if(NET.role=='host')netSend({t:'lobby',L:netPub()})}
/* ---- lobby ---- */
function netMaybeDraft(){const L=NET.L;if(NET.role=='host'&&NET.ph=='lobby'&&L.conn&&L.ready[0]&&L.ready[1])netStartDraft()}
function netStartDraft(){const L=NET.L;L.prog=[0,0];L.decks=[0,0];L.recs=[null,null];NET.ph='draft';netSend({t:'draft',L:netPub()});netDraftStart()}
function netDraftStart(){const L=NET.L;NET.ph='draft';NET.left=NETPT;
 G={phase:'draft',hs:{online:1,h:L.h.slice(),fmt:L.fmt,mode:'draft',recs:[null,null],first:0,cur:0,score:(L.score||[0,0]).slice(),pass:0,dseat:NET.seat,blk:0,win:-2},log:[],fi:0,sel:[],tg:{},p:side([],20)};
 hsDraft(NET.seat);netTimer()}
function netTimer(){try{if(NET.tmr&&typeof clearInterval=='function')clearInterval(NET.tmr);if(typeof setInterval!='function')return;NET.tmr=setInterval(()=>{
 if(!(NET.on&&G&&G.phase=='draft'&&G.hs&&G.hs.online&&G.dr)){return}if(G.dr.busy)return;NET.left--;
 if(NET.left<=0&&G.dr.off&&G.dr.off.length){NET.left=NETPT;try{pickDraft(Math.floor(Math.random()*G.dr.off.length))}catch(e){}if(G.phase=='draft')render();return}netDraftBanner()},1000)}catch(e){}}
function netDraftBanner(){try{if(!(G&&G.phase=='draft'&&G.hs&&G.hs.online))return;const L=NET.L,op=1-NET.seat,n=(HSFMT[L.fmt]||HSFMT.std).n;
 const t=`Online draft · your opponent: ${L.decks[op]?'done':'pick '+Math.min((L.prog[op]|0)+1,n)+' of '+n} · ⏱ ${Math.max(0,NET.left)}s`;
 let b=document.getElementById('netdb');if(!b){const hd0=document.querySelector('.dhd');if(!hd0)return;b=document.createElement('div');b.id='netdb';b.className='netdb';hd0.appendChild(b)}b.textContent=t}catch(e){}}
function netCheckDeck(recs,h,fmt){if(!Array.isArray(recs)||!CHARS[h])return null;const C=CHARS[h],ok=new Set([...C.pool,...C.staples]),n=C.staples.length+(HSFMT[fmt]||HSFMT.std).n;
 if(recs.length!=n||recs.some(r=>!r||!D[r.id]||!ok.has(r.id)))return null;return recs.map(r=>({id:r.id,a:0,d:0,c:0,s:0,k:0,fl:0}))}
function netMaybeDuel(){const L=NET.L;if(!(L.decks[0]&&L.decks[1]&&L.recs[0]&&L.recs[1]))return;
 NET.ph='duel';NET.last='';G={phase:'net',hs:{online:1,h:L.h.slice(),recs:[L.recs[0],L.recs[1]],fmt:L.fmt,mode:'draft',first:Math.random()<.5?0:1,cur:0,score:(L.score||[0,0]).slice(),pass:0,dseat:0,blk:0,win:-2},log:[],fi:0,sel:[],tg:{},p:side([],20)};
 NET.eng=G;hsStartDuel();netSync()}
function netToLobby(){const L=NET.L;NET.eng=null;NET.ph='lobby';NET.last='';L.ready=[0,0];L.decks=[0,0];L.prog=[0,0];G=netBlankG();netSend({t:'tolobby',L:netPub()});render()}
/* ---- the game: host runs it, both see their own seat ---- */
const netActor=E=>E&&E.phase=='hsEnd'?-1:(E&&E.p&&E.p.seat!=null?E.p.seat:-1);
function netWaitMsg(E){const n=E.p&&E.p.nm||'Your opponent';if(E.phase=='blockP')return n+' is choosing blockers…';if(E.phase=='dmgP')return n+' is deciding what to do before damage…';if(E.phase=='enemy')return n+' may respond with a quick spell…';return n+' is taking their turn…'}
function netRelink(g){try{const m=new Map();[g.p,g.e].forEach(S=>S&&['hand','deck','bf','gy'].forEach(z=>(S[z]||[]).forEach(c=>{if(c&&c.u!=null&&c.u>0)m.set(c.u,c)})));
 const fix=o=>o&&typeof o=='object'&&o.u!=null&&m.has(o.u)?m.get(o.u):o;g.pc=fix(g.pc);if(g.mode&&typeof g.mode=='object')for(const k in g.mode)g.mode[k]=fix(g.mode[k])}catch(e){}}
function netView(E,seat){const g=JSON.parse(JSON.stringify(E));g.log=(g.log||[]).slice(-40);g.netw=0;
 if(g.p&&g.e&&g.p.seat!=null&&g.p.seat!==seat){const t=g.p;g.p=g.e;g.e=t;g.ch=g.p.ch;if(g.cmb)g.cmb.side=g.cmb.side=='p'?'e':'p';const f=g.ft;g.ft=g.fte;g.fte=f;
  if(g.phase!='hsEnd'){g.netw=1;g.msg=netWaitMsg(E);g.sel=[];g.tg={};g.mode=0;g.pend=0;g.pc=0;g.blk=0;g.hq=0;g.qp=0;g.qk=0}}
 const BL=Object.keys(D)[0],blank=i=>({id:BL,u:-(i+1),rec:null,a:0,d:0,f:'',dmg:0,tap:0,sick:0,frz:0,pa:0,pd:0,ta:0,td:0,forced:0,t:0,def:0,att:0,sw:0,rs:0,vn:0,blank:1});
 if(g.e){g.e.hand=(g.e.hand||[]).map((c,i)=>blank(i));g.e.deck=(g.e.deck||[]).map((c,i)=>blank(100+i));delete g.e.recs}
 if(g.p){g.p.deck=(g.p.deck||[]).slice().sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);delete g.p.recs}
 if(g.hs)g.hs.recs=[null,null];netNoFly(g);netRelink(g);return g}
/* a drawn card stays hidden until its fly-in animation lands; the animation stops if G changes under it (it does online),
   so views (and the engine, when the host's screen switches back to it) show every card at once */
function netNoFly(g){try{[g.p,g.e].forEach(S=>S&&['hand','deck','bf','gy'].forEach(z=>(S[z]||[]).forEach(c=>{if(c&&c.fly)c.fly=0})));g.ft=0;g.fte=0}catch(e){}}
function netSync(){const E=NET.eng;if(!(NET.role=='host'&&E))return;
 if(E.hs&&E.hs.score&&NET.L)NET.L.score=E.hs.score.slice();
 const gv=netView(E,1),js=JSON.stringify(gv);if(js!==NET.last){NET.last=js;netSend({t:'g',g:gv})}
 const a=netActor(E);if(a===0){if(G!==E){netNoFly(E);G=E;try{setChar(E.ch)}catch(e){}render()}}else{G=netView(E,0);try{setChar(G.ch)}catch(e){}render()}}
function netSchedule(){if(NET.sched)return;NET.sched=1;Promise.resolve().then(()=>{NET.sched=0;if(netHost()&&NET.eng&&G===NET.eng)netSync()})}
/* ---- hooks ---- */
/* screen-only buttons (tips, closing the library) act locally on whichever screen pressed them; never forwarded or blocked */
const NETLOCALB=new Set(['okl','tipoff','tiptog']),netLocalB=b=>NETLOCALB.has(b)||String(b).indexOf('tipok:')==0;
{const _b=bt;bt=function(b){if(netGuest()&&netInDuel()){if(netLocalB(b))return _b.apply(this,arguments);if(G.netw||G.phase=='hsEnd')return;return netSend({t:'act',k:'bt',a:String(b)})}
 if(netHost()&&netInDuel()&&!NET.remote&&NET.eng&&G!==NET.eng&&!netLocalB(b))return;return _b.apply(this,arguments)}}
{const _h=hd;hd=function(z){if(netGuest()&&netInDuel()){if(String(z).indexOf('v:')==0)return _h.apply(this,arguments);if(G.netw)return;return netSend({t:'act',k:'hd',a:String(z)})}
 if(netHost()&&netInDuel()&&!NET.remote&&NET.eng&&G!==NET.eng&&String(z).indexOf('v:')!=0)return;return _h.apply(this,arguments)}}
{const _p=hsPass;hsPass=function(seat,kind){if(G&&G.hs&&G.hs.online){G.hs.pass={seat,kind};G.phase='hsPass';return hsGo()}return _p.apply(this,arguments)}}
{const _f=finishDraft;finishDraft=function(){if(!(NET.on&&G&&G.hs&&G.hs.online&&G.dr&&G.dr.mode=='start'))return _f.apply(this,arguments);
 const nr=id=>({id,a:0,d:0,c:0,s:0,k:0,fl:0}),recs=[...STAPLES,...G.dr.picks].map(nr),L=NET.L;G.dr=0;G.lib=0;
 try{if(NET.tmr&&typeof clearInterval=='function')clearInterval(NET.tmr)}catch(e){}NET.tmr=0;NET.ph='dwait';G=netBlankG();
 if(NET.role=='host'){L.recs=L.recs||[null,null];L.recs[0]=recs;L.decks[0]=1;L.prog[0]=(HSFMT[L.fmt]||HSFMT.std).n;netCast();render();netMaybeDuel()}
 else{L.decks[1]=1;netSend({t:'deck',recs});render()}}}
{const _k=pickDraft;pickDraft=function(){const r=_k.apply(this,arguments);try{if(NET.on&&G&&G.hs&&G.hs.online&&G.dr){NET.left=NETPT;const n=G.dr.n|0,L=NET.L;
 if(NET.role=='host'){L.prog[0]=n;netCast()}else{L.prog[1]=n;netSend({t:'prog',n})}netDraftBanner()}}catch(e){}return r}}
{const _r=renderDraft;renderDraft=function(){const r=_r.apply(this,arguments);netDraftBanner();return r}}
{const _d=hsDo;hsDo=function(a){if(NET.on&&G&&G.hs&&G.hs.online&&G.phase=='hsEnd'){
  if(a=='rematch'){if(NET.role=='host'){G=NET.eng;hsRematch();return netSync()}return netSend({t:'rematch'})}
  if(a=='setup'){if(NET.role=='host')return netToLobby();return netSend({t:'newdraft'})}
  if(a=='home')return netLeave();return}
 return _d.apply(this,arguments)}}
{const _r=hsRender;hsRender=function(){const r=_r.apply(this,arguments);try{if(NET.on&&G&&G.phase=='hsEnd'){const app=document.getElementById('app');app.innerHTML=app.innerHTML.replace('>New duel<','>New draft<').replace('Rematch (same decks)','Rematch (same decks)').replace('Back to home','Leave the room')}}catch(e){}return r}}
{const _b=hsBanner;hsBanner=function(){const r=_b.apply(this,arguments);try{const b=document.getElementById('hsbn');if(b&&NET.on&&G){if(G.netw)b.textContent='Opponent\'s move · '+(G.e&&G.e.nm||'');else if(G.p&&['main','blockP','dmgP','enemy'].includes(G.phase))b.textContent=(G.p.nm||'You')+' · '+(G.phase=='blockP'?'blocking':G.phase=='dmgP'?'before damage':G.phase=='enemy'?'responding':'your turn')}}catch(e){}return r}}
{const _s=hsStartDuel;hsStartDuel=function(){const r=_s.apply(this,arguments);try{if(G&&G.hs&&G.hs.online&&G.log)G.log=G.log.map(m=>typeof m=='string'?m.replace('Hot-seat duel: ','Online duel: '):m)}catch(e){}return r}}
{const _r=render0;render0=function(){if(NET.on&&G&&G.phase=='net')return netRender();return _r.apply(this,arguments)}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{document.documentElement.classList.toggle('netw',!!(NET.on&&G&&G.netw))}catch(e){}netOv();if(netHost()&&NET.eng&&G===NET.eng)netSchedule();return r}}
{const _p=persist;persist=function(){if(NET.on)return;return _p.apply(this,arguments)}}
{const _c=clearSave;clearSave=function(){if(NET.on)return;return _c.apply(this,arguments)}}
{const _s=sendRec;sendRec=function(kind){if(NET.on&&kind=='runs')return Promise.resolve(0);return _s.apply(this,arguments)}}
{const _e=endRunNow;endRunNow=function(){if(NET.on)return netLeave();return _e.apply(this,arguments)}}
{const _u=doUndo;doUndo=function(){if(NET.on)return;return _u.apply(this,arguments)}}
{const _si=savedInfo;savedInfo=function(){return _si.apply(this,arguments)+'<div class="hnet"><button class="b gh" data-net="open">Online duel: play a friend with a room code</button></div>'}}
/* home screen: patch_hometidy gathers the home buttons into one row (.hbtns); put the online button in it too */
function netHomeBtn(){try{const w=document.querySelector('#app .dft.hsel .hbtns'),b=document.querySelector('#app .dft.hsel .hnet');if(w&&b&&b.parentNode!==w)w.appendChild(b)}catch(e){}}
try{const a=document.getElementById('app');if(a&&typeof MutationObserver!='undefined')new MutationObserver(netHomeBtn).observe(a,{childList:true,subtree:true})}catch(e){}
function netDo(a){const i=a.indexOf(':'),c=i<0?a:a.slice(0,i),v=i<0?'':a.slice(i+1),L=NET.L;NET.err=c=='leave'?NET.err:'';
 if(c=='open')return netOpen();if(!NET.on)return;
 if(c=='leave')return netLeave();
 if(c=='host'&&NET.ph=='menu')return netHostStart();
 if(c=='join'&&NET.ph=='menu'){const el=document.getElementById('netcode');return netJoinStart(el?el.value:'')}
 if(c=='reconnect'&&NET.role=='guest'){NET.lost=0;netOv();try{NET.conn&&NET.conn.close&&NET.conn.close()}catch(e){}NET.conn=null;return netJoinStart(NET.code)}
 if(c=='copy')return netCopy(netFmt(NET.code));if(c=='copylink')return netCopy(netLink());
 if(NET.ph!='lobby'||!L)return;
 if(c=='hero'&&CHARS[v]){if(NET.role=='host'){L.h[0]=v;L.ready[0]=0;netCast()}else{L.h[1]=v;L.ready[1]=0;netSend({t:'hero',k:v})}return render()}
 if(c=='ready'){const me=NET.seat;L.ready[me]=L.ready[me]?0:1;if(NET.role=='host'){netCast();netMaybeDraft()}else netSend({t:'ready',v:L.ready[me]});return render()}
 if(c=='fmt'&&NET.role=='host'&&HSFMT[v]){L.fmt=v;L.ready=[0,0];netCast();return render()}}
if(typeof document!='undefined'&&typeof document.addEventListener=='function'){
 document.addEventListener('click',ev=>{const t=ev.target&&ev.target.closest&&ev.target.closest('[data-net]');if(!t||t.disabled)return;ev.stopPropagation();ev.preventDefault();try{SFX.play('click')}catch(e){}netDo(t.dataset.net)},true);
 document.addEventListener('keydown',ev=>{if(ev.key=='Enter'&&ev.target&&ev.target.id=='netcode'){ev.preventDefault();netDo('join')}},true)}
try{const st=document.createElement('style');st.id='pnet';st.textContent=NETCSS;document.body.appendChild(st)}catch(e){}
/* invite links: ?room=CODE opens the join screen and joins */
try{if(typeof location!='undefined'&&location.search){const m=/[?&]room=([A-Za-z0-9-]+)/.exec(location.search);if(m)setTimeout(()=>{netOpen();netJoinStart(m[1])},50)}}catch(e){}
"""

PEERJS = open(S+'vendor/peerjs-1.5.5.min.js', encoding='utf-8').read().replace('//# sourceMappingURL=peerjs.min.js.map', '')
assert '</script' not in PEERJS
_b3("showChars();\n</script>", "/* PeerJS 1.5.5 (MIT), inlined for online duels; only defined in a browser */\ntry{if(typeof window!='undefined'&&typeof navigator!='undefined'&&typeof RTCPeerConnection!='undefined'){" + PEERJS + "\n}}catch(e){}\nconst NETCSS=" + repr(_CSSNET) + ";\n" + _JSNET + "showChars();\n</script>")
