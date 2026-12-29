/* ---------- a duel: two people across the table (Ben, 29 Dec 2026) ----------
   Put into TFT by patch_table.py after ends.js. Hot-seat and online duels are played on one table of Odysseus's realm with nobody painted
   behind it (duel/bg.webp, made from the paintings of Hector and the Cicones), because the one across from you is a person.
   - The rules always have the active player in G.p. Online, each screen gets its own view (netView) and G.netw = the other one's move.
   - Hot-seat: the pass page comes between the seats, so the table is left and entered at every hand-off. handoff() notes how it stood, seen
     from the new seat; lay() puts it back at once, and step() then plays whatever is new (your turn, your card, their attack).
   - The other hand is secret: its cards lie there as numbered places (slot), never as themselves. seat() gives a place to the card played from it. */
const duel=()=>!!(G&&G.hs&&G.p&&G.e&&G.p.seat!=null&&G.e.seat!=null),online=()=>!!(duel()&&G.hs.online);
const DU={id:'duel',back:'',big:'',a:'They attack!',b:'They block.'},kit=()=>KIT[hero()]||KIT.ody;
const duList=()=>[DIR+'duel/bg.webp',...new Set(Object.values(KIT).flatMap(k=>[k.you,k.foe,...k.own])),'horn','bell','ledger','slab','bead','jar0','jar1','m_bronze','m_bone'].map(n=>n.includes('/')?n:DIR+n+'.webp');
const backOf=s=>{const c=CHARS[s.ch];return'art/game/back/'+(c&&c.foe?'en/'+((SCN[c.df.n]||{}).id||'')+'.jpg':'back_'+(s.ch||'ody')+'.jpg')};
const same=()=>cur&&(cur==='net'?online():G&&G.e===cur);
// while the other one's click runs on the host's machine, the game stands in their seat for a moment: that is not for this screen
const hold=()=>{try{return online()&&typeof NET!='undefined'&&NET.on&&NET.seat>=0&&G.p.seat!==NET.seat}catch(e){return false}};
const slot=i=>-(5000+i),OTHER={main:'enemy',enemy:'main',blockP:'dmgP',dmgP:'blockP'};
const duNm=n=>String(n||'').replace(/,[^)]*/,'');
// what lies in a jar of its own for some heroes: said in words beside their dice
const duRes=s=>s.ch=='odin'?'Rage '+(s.rage||0):s.ch=='wukong'?'Momentum '+(s.mo||0):s.ch=='thoth'?'Ink '+(s.ink||0):'';
function duNote(s){s.du=1;s.me=HSN[G.p.seat];s.th=HSN[G.e.seat];s.mnm=duNm(G.p.nm);s.nm=duNm(G.e.nm);s.res=[hero()=='thoth'?duRes(G.p):'',duRes(G.e)];
 if(G.netw){s.ph=OTHER[s.ph]||s.ph;s.bt=[];s.wait=1;for(const it of s.z.values())if(it.cls!='mark')it.cls=''}
 if(online()){s.ev=(G.tfe||[]).filter(e=>e[0]>duSeen).map(e=>e.slice(1));duSeen=G.tfn||0}}
let duSeen=0,base=null;
// offered cards and spells are told to both screens
const duEv=a=>{try{if(online()&&!G.netw){G.tfn=(G.tfn||0)+1;G.tfe=[...(G.tfe||[]).slice(-11),[G.tfn,...a]]}}catch(e){}};
const flipS=s=>{const Z={ph:'eh',eh:'ph',pb:'eb',eb:'pb',pg:'eg',eg:'pg'},o=x=>x=='p'?'e':'p',z=new Map();for(const [u,it] of s.z)z.set(u,{...it,zone:Z[it.zone]||it.zone,side:o(it.side)});
 return{...s,ph:OTHER[s.ph]||s.ph,z,pl:s.el,el:s.pl,mn:s.emn,emn:s.mn,d:s.ed,ed:s.d,me:s.th,th:s.me,nm:s.mnm,mnm:s.nm,bp:0,ev:[],cmb:s.cmb&&{...s.cmb,by:o(s.cmb.by)}}};
// the device changes hands: finish the ledger, and keep how things stand for the one who sits down now
function handoff(){const K=G.hs.pass&&G.hs.pass.kind,ph={turn:'enemy',block:'blockP',dmg:'dmgP',resp:'enemy',main:'main'}[K];base=null;if(!ph||!last&&!Q.length)return;let P=last;
 for(const S of Q){record(P,S);P=S}for(const l of LOG)l[0]=l[0].replace(/\b[pe]\b/,c=>c=='p'?'e':'p');const B=note(ph);record(flipS(P),B);base=B}
function lay(S){opened=true;const cv=$('.cv');for(const d of[DI.p,DI.e,JR.p,JR.e]){d.ev=[];d.v=0}lowSig='';clock+=20;const old=clock-9;for(const [d,v] of[[DI.p,S.pl],[DI.e,S.el],[JR.p,S.mn],[JR.e,S.emn]]){d.v=Math.max(0,v);d.ev=[[old,d.v,0]]}
 dark.v=Math.max(0,(10-S.pl)/10)*.45;Object.values(moods).forEach(m=>gsap.set(m,{opacity:0}));const th=theirs(S);stone.im[0].style.opacity=th?0:1;stone.im[1].style.opacity=th?1:0;thick(deckP,S.d);thick(deckE,S.ed);
 for(const zn of['eh','ph','pb','eb'])for(const u of S.order[zn]){const it=S.z.get(u),k=mkCard(u,it.side),r=rest(u,S);dress(k,it);Object.assign(k,{x:r.x,s:r.s,z:r.z,rx:r.rx||0,ry:r.ry||0,rz:r.rz||0,w:r.w,so:r.so==null?.7:r.so,br:r.br||1,o:1});setHome(k,r)}
 rage(S.rage,0);chain(S,0);gsap.fromTo(cv,{opacity:1},{opacity:0,duration:still()?.001:.35});wake(1)}
// a card that came out of the hidden hand takes the place of the last one lying there
function seat(P,S){if(!P||!S.du)return;for(const [u,it] of S.z){if(it.side!='e'||P.z.has(u)||C.has(u)||!['eb','eg'].includes(it.zone))continue;const L=P.order.eh;if(!L.length||!(S.order.eh.length<L.length||it.zone=='eg'&&'SI'.includes(D[it.id][2])))continue;
  const q=L[L.length-1],k=C.get(q);P.order.eh=L.slice(0,-1);P.z.delete(q);P.z.set(u,{...it,zone:'eh'});if(k){C.delete(q);k.u=u;k.home='';C.set(u,k)}}}
const duSay=m=>/Mana refills/.test(m)?'':duNm(m).replace(/ Then press Resolve combat\./,' Then blow the horn.');
function duRsc(S){for(const [i,c] of[[0,'p'],[1,'e']]){const e=hot.querySelector('.rsc.'+c),t=S&&S.res?S.res[i]:'';if(e&&e.textContent!==t)e.textContent=t}}
// the pictures of both decks, fetched before the first deal. What you can't know yet (a friend's drafted deck) fades in on its card
function duReady(){try{if(typeof ldReady=='undefined'||typeof ldUrl!='function')return;const R=G.hs.recs||[],A=[G.p,G.e].flatMap(s=>[...s.hand,...s.deck,...s.bf].filter(c=>!c.blank).map(c=>c.id).concat(CHARS[s.ch]&&CHARS[s.ch].foe?[CHARS[s.ch].trump,...CHARS[s.ch].staples]:[])).concat(R.flatMap(r=>(r||[]).map(x=>x.id)));
 const L=ldKin([...new Set(A)]).filter(k=>ARTF[k]).flatMap(k=>[artu(k),'art/game/frames/'+(typeof afc=='function'?afc(k):ARTF[k])+'.jpg']);
 ldReady=Promise.race([Promise.all([...new Set(L)].map(u=>ldUrl(u))),new Promise(z=>setTimeout(z,4000))]).catch(()=>{})}catch(e){}}
