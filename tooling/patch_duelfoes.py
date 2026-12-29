# patch_duelfoes (Ben, 2026-12-29): every opponent's deck can be played by a person in a duel (hot-seat and online).
#
# Who: the 24 realm opponents, 12 elites, 16 bosses and 10 Act III opponents. The Dragon of Colchis has no deck, so it is left out.
# Each is registered as a hidden CHARS entry (not listed by Object.keys, so hero screens don't change) whose "staples" are its
# deck and whose draft pool is empty. That makes the draft step finish at once, and the online deck check work, as for a hero.
#
# Rules: no duel-only numbers. Printed cards, 20 life each, none of the adventure's hidden scaling. The opponent keeps its opening
# trump in the opening hand, its special start (Wolf Pups, Golem, Sheep, a Head of the Beast), Hrungnir's 3 mana, and the second
# form at half life.
#
# How: opponent cards were written for one seat: the owner is G.e, the person facing them is G.p. In a duel the active player is
# always G.p. dfAs(owner, fn) runs fn from the owner's point of view: the seats are swapped while fn runs, G.turn is counted the
# way the adventure counts it for the enemy, and nothing is drawn on screen until it is done. Every card hook (FOE.*) goes through it.
# What only the AI's turn did (mark the Quarry, Circe's cup, the Bull's rage, the Norns' foretelling, Gold, the Forge) runs
# from dfUpk / dfIn / dfEnd / dfPlay. Everything is behind dfOn(), so the adventure is unchanged.
# Test: tooling/ut95_duelfoes.js.
def _df(a,b,n=1):
    global out
    assert out.count(a)==n,('patch_duelfoes',out.count(a),a[:90])
    out=out.replace(a,b)

# ---- every card hook runs from its owner's point of view ----
_df("FX[id]=(s,op,t)=>o.fx(s,op,t)","FX[id]=(s,op,t)=>dfAs(s,()=>o.fx(s,op,t))")
_df("try{foH(c)[k](s,o,c,...a)}catch(e)","try{dfAs(s,()=>foH(c)[k](s,o,c,...a))}catch(e)")
_df("if(F0&&F0.etb)F0.etb(s,o,c);if(isC(c)){for(const x of fOn(s,'allyEnter'))if(x!==c&&s.bf.includes(x))foH(x).allyEnter(s,o,x,c);for(const x of fOn(o,'oppEnter'))foH(x).oppEnter(o,s,x,c)}",
    "if(F0&&F0.etb)dfAs(s,()=>F0.etb(s,o,c));if(isC(c)){for(const x of fOn(s,'allyEnter'))if(x!==c&&s.bf.includes(x))dfAs(s,()=>foH(x).allyEnter(s,o,x,c));for(const x of fOn(o,'oppEnter'))dfAs(o,()=>foH(x).oppEnter(o,s,x,c))}")
_df("if(F0&&F0.die)F0.die(s,o,c);if(isC(c)){for(const x of fOn(s,'allyDie'))if(x!==c)foH(x).allyDie(s,o,x,c);for(const x of fOn(o,'oppDie'))foH(x).oppDie(o,s,x,c)}",
    "if(F0&&F0.die)dfAs(s,()=>F0.die(s,o,c));if(isC(c)){for(const x of fOn(s,'allyDie'))if(x!==c)dfAs(s,()=>foH(x).allyDie(s,o,x,c));for(const x of fOn(o,'oppDie'))dfAs(o,()=>foH(x).oppDie(o,s,x,c))}")
_df("if(F0&&F0.sac)F0.sac(s,o,c);if(isC(c))for(const x of fOn(s,'allySac'))if(x!==c)foH(x).allySac(s,o,x,c)",
    "if(F0&&F0.sac)dfAs(s,()=>F0.sac(s,o,c));if(isC(c))for(const x of fOn(s,'allySac'))if(x!==c)dfAs(s,()=>foH(x).allySac(s,o,x,c))")
_df("if(foH(a)&&foH(a).atk&&s.bf.includes(a))foH(a).atk(s,o,a);for(const x of fOn(o,'dfd'))foH(x).dfd(o,s,x,S)",
    "if(foH(a)&&foH(a).atk&&s.bf.includes(a))dfAs(s,()=>foH(a).atk(s,o,a));for(const x of fOn(o,'dfd'))dfAs(o,()=>foH(x).dfd(o,s,x,S))")
_df("if(n>0)foH(a).hit(A,o,a,n)}else if(A.bf.includes(a))foH(a).blk(A,o,a)","if(n>0)dfAs(A,()=>foH(a).hit(A,o,a,n))}else if(A.bf.includes(a))dfAs(A,()=>foH(a).blk(A,o,a))")

# ---- the turn: what the AI's turn did for its own cards ----
_df("p.mana=2+(p.bf.some(x=>isId(x,'karma'))?p.mana:0)","p.mana=(dfMp(p)||2)+(p.bf.some(x=>isId(x,'karma'))?p.mana:0)")
_df("upkeep(p,G.e);draw(p,1+wkDraw());","dfUpk(p);draw(p,1+wkDraw());dfIn(p);")
_df("thEnd(G.p);sphCheck();clean();","thEnd(G.p);sphCheck();dfEnd();clean();")
_df("log('You cast '+d[0]+'.');wkPlay(p,c);","log('You cast '+d[0]+'.');if(dfFoe(p))p.cpt=(p.cpt||0)+1;wkPlay(p,c);")
_df("if('CEA'.includes(d[2])){enter(p,c);","if('CEA'.includes(d[2])){enter(p,c);dfPlay(p,c);")
_df("const code=TS[c.id];if(code){const ok=","const dn=dfNo(c,p);if(dn)return msg(dn);const code=dfTS(c);if(code){const ok=")
_df("(code=='c'?isC(T):code=='d'?","(code=='xd'?(k=='e'&&isC(T)&&T.dmg>0):code=='xn'?(k=='e'&&isC(T)&&(T.eT||0)>=G.turn-1&&fHp(T)<=3):code=='c'?isC(T):code=='d'?")
_df("const u=c&&D[c.id]&&D[c.id][2]=='C';const r=_c.apply(this,arguments);try{if(u&&G&&G.p&&!G.p.hand.includes(c))G.p.ltA=1}catch(e){}return r",
    "const u=c&&D[c.id]&&D[c.id][2]=='C',q=G&&G.p;const r=_c.apply(this,arguments);try{if(u&&q&&!q.hand.includes(c))q.ltA=1}catch(e){}return r")
_df("const idle=()=>{const p=G.p;return!G.tut&&","const idle=()=>{const p=G.p;return!G.tut&&!dfDrinks().length&&")
_df("${bpBtn()}${a3BargBtn()}`;","${bpBtn()}${a3BargBtn()}${dfBtns()}`;")
_df("function nagAI(s){if(s!==G.e)return;","function nagAI(s){if(s!==G.e||dfOn())return;")
_df("function polyClubs(e){if(!e||!e.bf)return 0;","function polyClubs(e){if(!e||!e.bf||dfOn())return 0;")
_df("const log=m=>{","const log=m=>{m=dfLog(m);")

# ---- combat: in a duel the attacker is always G.p, so rules for "the enemy attacks" look at who really attacks ----
_df("if(da>0&&c.side=='e'&&A.bf.some(x=>isId(x,'heads')))EDI=1","if(da>0&&(c.side=='e'||dfOn())&&A.bf.some(x=>isId(x,'heads')))EDI=1")
_df("webHook(c);if(EDI){EDI=0;edict()}","webHook(c);if(EDI){EDI=0;dfAs(A,edict)}")
_df("if(!c||c.side!='e'||!G.e.bf.some(x=>isId(x,'sfire')))return;","if(!c)return;if(dfOn()&&c.side=='p')return dfAs(G.p,()=>{if(c.side=='e')sFire(c)});if(c.side!='e'||!G.e.bf.some(x=>isId(x,'sfire')))return;")
_df("if(c&&c.side=='e')for(const u of Object.values(c.blk||{})){const b=G.p.bf.find(x=>x.u==u);if(b)b.blkd=G.turn}",
    "if(c&&(c.side=='e'||dfOn())){const A=c.side=='e'?G.e:G.p,N=c.side=='e'?G.p:G.e;for(const u of Object.values(c.blk||{})){const b=N.bf.find(x=>x.u==u);if(b)b.blkd=G.turn-dfOff(A)}}")
_df("if(c&&c.side=='e'){for(const u of Object.values(c.blk||{})){const b=G.p.bf.find(x=>x.u==u&&isId(x,'tmedj'))","if(c&&(c.side=='e'||dfOn())){for(const u of Object.values(c.blk||{})){const b=(c.side=='e'?G.p:G.e).bf.find(x=>x.u==u&&isId(x,'tmedj'))")
_df("dmgIn:(t,n,src)=>G.cmb&&G.cmb.side=='e'&&src&&sideOf(src)===G.p?2:0","dmgIn:(t,n,src)=>G.cmb&&(dfOn()?G.cmb.atk.includes(t.u)&&src&&sideOf(src)!==sideOf(t):G.cmb.side=='e'&&src&&sideOf(src)===G.p)?2:0")
_df("if([G.p,G.e].some(s=>s.bf.includes(t)))continue;if(!G.e.bf.includes(src))continue;done.add(t.u);src.pa++;src.pd++;draw(G.e,1);",
    "if([G.p,G.e].some(s=>s.bf.includes(t)))continue;const h=dfOn()?sideOf(src):G.e;if(!h||!h.bf.includes(src))continue;done.add(t.u);src.pa++;src.pd++;draw(h,1);")
_df("if(hsOn()&&b=='res'&&G.phase=='blockP'){hsSwap();return","if(hsOn()&&b=='res'&&G.phase=='blockP'){hsSwap();dfDrag();return")
_df("const duelOn=()=>!!(G&&G.e&&G.e.bf&&G.e.bf.some(x=>isId(x,'holm'))&&(G.turn||0)<=8);","const duelOn=()=>!!(G&&G.e&&G.e.bf&&(G.e.bf.some(x=>isId(x,'holm'))||dfOn()&&G.p.bf.some(x=>isId(x,'holm')))&&(G.turn||0)+DFT<=8);")

# ---- rules that asked "is this the enemy's side?" ----
_df("if(s===E){\n  /* xbab","if(s===E||dfOn()){\n  /* xbab")
_df("if(s===P){const M=cr(s).filter(c=>c.mk)","if(s===P||dfOn()){const M=cr(s).filter(c=>c.mk)")
_df("if(s===P&&a3Has(o,'xtorm'))","if((s===P||dfOn())&&a3Has(o,'xtorm'))")
_df("if(s===G.p&&a3Has(o,'xlil'))","if((s===G.p||dfOn())&&a3Has(o,'xlil'))")
_df("if(s===G.p&&a3Has(o,'xassa')&&a3Room(o))","if((s===G.p||dfOn())&&a3Has(o,'xassa')&&a3Room(o))")
_df("if(s===G.e&&isId(c,'xloc')","if((s===G.e||dfOn())&&isId(c,'xloc')")
_df("if(s===G.p&&a3Has(o,'xsmoke')&&pw(c)>=3","if((s===G.p||dfOn())&&a3Has(o,'xsmoke')&&pw(c)>=3")
_df("if(s===G.e){if(a3Has(s,'xlil')","if(s===G.e||dfOn()){if(a3Has(s,'xlil')")
_df("if(s!==G.p)return;s.cp=0;","if(s!==G.p&&!dfOn())return;s.cp=0;")
_df("[a,h,s===G.p?'p':'e']","[a,h,dfSd(s)]")
_df("fUnhold(s===G.p?'p':'e')","fUnhold(dfSd(s))")
_df("try{if(G&&G.e&&s===G.p){const L=cr(s).filter(x=>x.burn)","try{if(G&&G.e&&(s===G.p||dfOn())){const L=cr(s).filter(x=>x.burn)")
_df("if(G&&G.e&&s===G.p&&!G.e.bf.some(x=>isId(x,'pgrd')))","if(G&&G.e&&(s===G.p||dfOn())&&!oppOf(s).bf.some(x=>isId(x,'pgrd')))")
_df("if(G&&G.e&&s===G.p&&s.manaCut)","if(G&&G.e&&(s===G.p||dfOn())&&s.manaCut)")
_df("try{if(G&&s===G.p)s.ltA=0;if(G&&s===G.e){s.cpt=0;if(s.bf.some","try{if(G&&(s===G.p||dfOn()))s.ltA=0;if(G&&(s===G.e||dfFoe(s))){s.cpt=0;if(s.bf.some")
_df("G.e.sirDead=(G.e.sirDead||0)+1","{G.e.sirDead=(G.e.sirDead||0)+1;if(dfOn())G.p.sirDead=(G.p.sirDead||0)+1}")
_df("TRC.canto=s=>{const n=sirFallen();","TRC.canto=s=>{const n=dfOn()?s.sirDead||0:sirFallen();")
_df("c:t,own:o===G.p?'p':'e'}","c:t,own:dfSd(o)}")
_df("const s=r.own=='p'?G.p:G.e;","const s=r.own==dfSd(G.p)?G.p:G.e;")
_df("x.rOwn=from===s?null:from;","x.rOwn=from===s?null:dfOn()?dfSd(from):from;")
_df("const ow=c.rOwn;","let ow=c.rOwn;if(typeof ow=='string')ow=dfSd(G.p)==ow?G.p:G.e;")
_df("G.rdFail=(G.rdFail||0)+1;","if(dfOn())G.e.rdF=1;G.rdFail=(G.rdFail||0)+1;")
_df("if(!G.rdFail)","if(!(dfOn()?s.rdF:G.rdFail))",2)
_df("function sphPlay(c){if(G&&G.riddle){","function sphPlay(c){if(G&&G.riddle&&!(dfOn()&&G.rdSeat!==G.p.seat)){")
_df("G.bargN=(G.bargN||0)+1;","G.bargN=(G.bargN||0)+1;G.e.bargN=(G.e.bargN||0)+1;")
_df("self:()=>{const n=Math.min(3,G.bargN||0);return[n,n]}","self:c=>{const n=Math.min(3,(dfOn()?(sideOf(c)||{}).bargN:G.bargN)||0);return[n,n]}")
_df("const hfTk=()=>G.turn*2+(G.hfMine?0:1);","const hfTk=()=>dfOn()?(G.turn+DFT)*2+(G.hs.tn===G.hs.first?0:1):G.turn*2+(G.hfMine?0:1);")

_df("||''}catch(e){}return(!h||h=='ody')?'art/game/icons/grave.png'","||'';h=dfC(h)?dfC(h).home:h}catch(e){}return(!h||h=='ody')?'art/game/icons/grave.png'")
# ---- the deal ----
_df("try{draw(A,4);draw(B,5)}finally{G.deal69=0}","try{dfDeal(A,4);dfDeal(B,5)}finally{G.deal69=0}")

# ---- online: other versions of the game don't know the opponents' decks ----
_df("const NETV=1,","const NETV=2,")
# ---- pickers ----
_df("""${netH(CHARS[k].n)}</button>`).join(''):`<span class="netst">${conn?""","""${netH(CHARS[k].n)}</button>`).join('')+dfPickBtn(L.h[i],'data-net="pk:1"'):`<span class="netst">${conn?""")
_df("""data-hs="h:${i}:${k}">${hsH(CHARS[k].n)}</button>`).join('')}</div>`;""","""data-hs="h:${i}:${k}">${hsH(CHARS[k].n)}</button>`).join('')}${dfPickBtn(H.h[i],'data-hs="pk:'+i+'"')}</div>${dfAbout(H.h[i])}`;""")
_df("Each player gets a deck, then you take turns.","Each player picks a hero and drafts a deck, or takes the deck of one of the game's opponents. Then you take turns.")
_df("The draft starts when both players are ready. The host is ${HSN[0]}.</div>${err}","The game starts when both players are ready. Heroes draft a deck first; an opponent's deck is ready-made. The host is ${HSN[0]}.</div>${err}")

_CSSDF=r"""
.dfb{display:inline-flex;align-items:center;gap:6px}
.dfb img{width:26px;height:26px;border-radius:50%}
.dfab{max-width:640px;margin:-6px auto 0;font-size:13px;line-height:1.35;opacity:.85;text-align:center}
.dft.dfpk{display:block!important;zoom:1!important;box-sizing:border-box;height:var(--vh,100vh);max-height:var(--vh,100vh);overflow-y:auto;padding:0 18px 28px!important;-webkit-overflow-scrolling:touch}
.dfpk .dfhd{position:sticky;top:0;z-index:3;display:flex;align-items:center;justify-content:center;gap:16px;padding:12px 0 10px;background:linear-gradient(#0b1820 80%,#0b182000)}
.dfpk .dfhd .hsbig{font-size:26px}
.dfpk h3{font:700 18px var(--fd);color:var(--gold);margin:14px auto 8px;max-width:1080px;text-align:left}
.dfg{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;max-width:1080px;margin:0 auto}
.dft1{display:flex;align-items:center;gap:10px;min-height:60px;padding:5px 10px 5px 6px;border:1px solid #d8b45a44;border-radius:10px;background:#0a141ce0;color:#efe6cf;text-align:left;cursor:pointer;font:600 15px var(--fd);line-height:1.2}
.dft1:hover,.dft1:focus-visible{border-color:#d8b45a;background:#152733}
.dft1.on{border-color:#ffd45a;box-shadow:0 0 0 1px #ffd45a}
.dft1 img{width:50px;height:50px;flex:none;border-radius:50%}
.dft1 small{display:block;margin-top:2px;font:500 12px var(--fb,inherit);opacity:.75}
html.ph .dft.dfpk{padding:0 10px 16px!important}
html.ph .dfpk .dfhd{padding:6px 0}
html.ph .dfpk .dfhd .hsbig{font-size:18px}
html.ph .dfpk h3{font-size:14px;margin:8px 0 5px}
html.ph .dfg{grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:5px}
html.ph .dft1{font-size:12px;min-height:46px;gap:7px;padding:3px 6px 3px 4px}
html.ph .dft1 img{width:36px;height:36px}
html.ph .dft1 small{font-size:10px}
html.ph .dfab{font-size:11px;margin-top:-2px;max-width:90vw}
.ctl .dfdm{position:absolute;right:calc(100% + 8px);bottom:0;display:flex;flex-direction:column;gap:5px;padding:8px 10px;border:1px solid #d8b45a88;border-radius:10px;background:#0a141cf2;box-shadow:0 6px 20px #000a}
.ctl .dfdr{display:flex;align-items:center;justify-content:flex-end;gap:5px;white-space:nowrap;font:600 13px var(--fd);color:#efe6cf}
.ctl .dfdr span{margin-right:4px}
html .ctl .dfdr .b,html:not(.ph) .ctl .dfdr .b,html.ph .ctl .dfdr .b{width:auto;white-space:nowrap}
html.ph .ctl .b[data-b=a3barg]{white-space:normal;line-height:1.1}
html.ph .dfb img{width:18px;height:18px}
"""

_DF_JS=r"""
/* ===== patch_duelfoes: the opponents' decks in duels ===== */
var DFT=0,DFL=0,DFR=0;            /* DFT: how far G.turn is shifted right now; DFL: depth inside dfAs; DFR: a render is waiting */
function dfOn(){return !!(G&&G.hs&&G.hs.h&&G.p&&G.e&&G.p.seat!=null&&G.e.seat!=null)}
function dfFoe(s){return dfOn()&&s&&s.foe?1:0}
function dfSd(s){return dfOn()?'s'+s.seat:s===G.p?'p':'e'}
/* the adventure counts rounds so that the person's turn comes before the enemy's in the same round. For an owner who goes first
   in the duel, their own turn therefore belongs to the round before */
function dfOff(s){const H=G&&G.hs;return dfOn()&&s&&s.seat===H.tn&&s.seat===H.first?1:0}
function dfFlip(){const t=G.p;G.p=G.e;G.e=t;G.ch=G.p.ch;if(G.cmb)G.cmb.side=G.cmb.side=='p'?'e':'p';const f=G.ft;G.ft=G.fte;G.fte=f}
function dfAs(s,fn){if(!dfOn()||!s||s.seat==null)return fn();
 const g=G,H=g.hs,flip=s===g.p,off=dfOff(s),d0=DFT,ph=g.phase,hm=g.hfMine,ph2=['main','enemy'].includes(ph)?(s.seat===H.tn?'enemy':'main'):ph;
 if(flip)dfFlip();g.turn+=d0-off;DFT=off;if(ph2!=ph)g.phase=ph2;g.hfMine=s.seat===H.tn?0:1;DFL++;
 try{return fn()}finally{DFL--;if(G===g){if(flip)dfFlip();g.turn+=off-d0;if(ph2!=ph&&g.phase==ph2)g.phase=ph;g.hfMine=hm}DFT=d0;if(!DFL&&DFR){DFR=0;render()}}}
{const _r=render;render=function(){if(DFL){DFR=1;return}return _r.apply(this,arguments)}}
{const _f=flyIn;flyIn=function(c,s){if(!DFL||!dfOn())return _f.apply(this,arguments);/* cards drawn by a hook: animate from the real seats */
 const real=s&&s.seat===G.hs.cur;if((s===G.p)===real)return _f.apply(this,arguments);dfFlip();try{return _f.apply(this,arguments)}finally{dfFlip()}}}

/* ---- who can be played ---- */
const DFLIST=[],DFGRP=[];
{const TR=id=>'f_'+id,dirs={ody:'',odin:'odin/',wukong:'wukong/',thoth:'thoth/',a3:'act3/'};
 const add=(f,kind,realm,home,x)=>{const t=f.trump||f.mt;if(!f.d||!f.d.length||!t)return null;const k=TR(t),fig=FIG[f.n];
  Object.defineProperty(CHARS,k,{enumerable:false,configurable:true,writable:true,value:Object.assign({n:f.n,ic:f.ic,staples:f.d.slice(),pool:[],en:[],foe:1,df:f,trump:t,kind,home,img:fig?'art/game/icons/'+dirs[realm]+'med_'+fig+'.png':''},x)});
  DFLIST.push(k);return k};
 const grp=(t,realm,home,L)=>{DFGRP.push({t,k:L.map(([f,kind,x])=>add(f,kind,realm,home,x)).filter(Boolean)})};
 for(const [r,t] of [['ody','The Odyssey'],['odin','The Norse Realm'],['wukong','Journey to the West'],['thoth','Egypt']]){const C=CHARS[r];
  grp(t,r,r,[...C.en.map(f=>[f,'Opponent']),...(C.el||[]).filter(i=>!ELITES[i].mon).map(i=>[ELITES[i],'Elite']),...(C.bo||[]).map(i=>[BOSS[i],'Boss',{bi:i}])])}
 grp('The War in Heaven','a3','ody',[...A3.en.map(f=>[f,'Opponent']),...A3.el.map(i=>[ELITES[i],'Elite']),...A3.bo.map(i=>[BOSS[i],'Boss',{bi:i}]),[BOSS[A3.fin],'Final boss',{bi:A3.fin}]])}
const dfC=k=>k&&CHARS[k]&&CHARS[k].foe?CHARS[k]:null;

/* ---- targets for a person: the AI picks its own, so most opponent spells had none on file. 0 = no target ---- */
const DFTS={hrope:0,ygale:0,cocn:'x',hbot:'x',xbribe:'x',drag:'xd',xamulet:'xn',hgrasp:'d',xsting:'d'};
for(const k of ['sip','melody','lure','hurl','undertow','honey','xfall','xtest'])DFTS[k]='x';
for(const k of ['sambush','javel','maul','icesp','mspear','sickb','lsnare','lcurse','torch','sting','curse2','cwand','cdraft','scorch','ndoom','fspit','curse','jbck','jgrp','jspt','hhrn','hhbt','hwhet','xcurse','xspear','xfheav','xcast','xclub','xglam','xjav','tide'])DFTS[k]='c';
Object.assign(TSM,{xd:'Choose a damaged opposing army member.',xn:'Choose an opposing army member that arrived this turn or last and has 3 or less health left.'});
function dfTS(c){return dfOn()&&(c.id in DFTS)?DFTS[c.id]:TS[c.id]}
/* the AI never casts Burn before dawn; its text forbids it */
function dfNo(c,p){return dfOn()&&c.id=='burn'&&!p.dawn?'Burn can only be cast after dawn.':''}
/* Famine is an item, but is on file as a quick spell. Read it as the item it is while a duel is on */
{let t=D.famine[2];Object.defineProperty(D.famine,2,{configurable:true,enumerable:true,get:()=>dfOn()?'A':t,set:v=>{t=v}})}

/* ---- the deal: the adventure's own opening hand for this opponent ---- */
function dfDeal(s,n){const C=dfC(s.ch);if(!C)return draw(s,n);
 dfAs(s,()=>{G.boss=C.bi!=null?1:0;try{startHand(C.df)}finally{G.boss=0}if(C.df.fin)G.e.bf.push(mk('xhb'))});if(n>4)draw(s,n-4)}
{const _s=hsSeat;hsSeat=function(i){const s=_s.apply(this,arguments);if(dfC(s.ch))s.foe=1;return s}}
{const _d=hsStartDuel;hsStartDuel=function(){Object.assign(G,{imh:[],riddle:0,rdOk:0,rdFail:0,bargN:0,rose:0,ph2:0,dkx:0});DFT=0;G.hs.tn=G.hs.first;return _d.apply(this,arguments)}}
/* no draft: the deck is ready-made, so the draft step ends at once */
{const _d=hsDraft;hsDraft=function(i){const H=G.hs,k=H.h[i];if(!dfC(k))return _d.apply(this,arguments);H.dseat=i;setChar(k);G.ch=k;G.p=side([],20);G.lib=0;G.dr={mode:'start',rounds:0,n:0,picks:[],off:[],busy:0,pause:0};G.phase='draft';return finishDraft()}}
{const _p=hsPass;hsPass=function(seat,kind){if(kind=='draft'&&G&&G.hs&&dfC(G.hs.h[seat]))return hsDraft(seat);return _p.apply(this,arguments)}}
{const _k=netCheckDeck;netCheckDeck=function(recs,h){const C=dfC(h);if(!C)return _k.apply(this,arguments);if(!Array.isArray(recs)||recs.some(r=>!r||typeof r.id!='string'))return null;
 return recs.map(r=>r.id).sort().join()==C.staples.slice().sort().join()?C.staples.map(id=>({id,a:0,d:0,c:0,s:0,k:0,fl:0})):null}}

/* ---- the owner's turn ---- */
function dfMp(p){const C=dfFoe(p)&&dfC(p.ch);return C&&C.df.mp||0}
{const _s=startP;startP=function(){if(dfOn()){G.hs.tn=G.p.seat;DFT=0}return _s.apply(this,arguments)}}
function dfUpk(p){if(!dfOn())return upkeep(p,G.e);
 /* the riddle belongs to whoever has to answer it */
 const rd=p.rid||0;p.rid=0;G.riddle=0;if(dfFoe(p)){const o=G.e;dfAs(p,()=>{upkeep(p,o);sweep();markQ();circeStart();try{bossStart()}catch(e){}});if(G.riddle)o.rid=G.riddle}else upkeep(p,G.e);
 G.riddle=rd;G.rdOk=0;G.rdSeat=p.seat;
 if(p.foe)p.bf.forEach(c=>{if(isId(c,'poly')&&canAtk(c))c.forced=1})}
{const _m=turnMsg;turnMsg=function(){const m=_m.apply(this,arguments),n=dfMp(G&&G.p);return n?m.replace('refills to 2','refills to '+n):m}}
function dfIn(p){if(dfFoe(p))dfAs(p,foreIn)}
function dfEnd(){const p=G.p;if(!dfFoe(p))return;dfAs(p,foretell);p.stk0=mDeaths}
function dfPlay(p,c){if(dfFoe(p))dfAs(p,()=>{ffGrow(p,c);hoardAdd(p,c)})}
/* crocodiles: once blocks are set, the blocked army member is dragged under before it can strike */
function dfDrag(){const c=G.cmb,N=G.e,A=G.p;if(!dfOn()||!c||c.side!='p')return;c.bx=c.bx||{};for(const u of c.atk.slice()){const a=A.bf.find(x=>x.u==u);if(!a)continue;
  for(const b of [c.blk[u],c.bx[u]]){const B=b&&N.bf.find(x=>x.u==b);if(!B||!(isId(B,'sobek')||isId(B,'lurk')&&fHp(a)<=3))continue;c.atk=c.atk.filter(x=>x!=u);delete c.blk[u];delete c.bx[u];fDrag(N,A,a,isId(B,'sobek')?'Sobek: ':'The Nile Lurker rolls: ');break}}}
/* ---- second forms at half life, for either seat ---- */
function dfPhase(){if(!dfOn()||G.phase=='hsEnd')return;for(const s of [G.e,G.p]){const C=dfFoe(s)&&dfC(s.ch);if(!C||C.bi==null||!C.df.a3)continue;
  dfAs(s,()=>{const nm=s.nm,b=G.bi;G.boss=1;G.bi=C.bi;G.ph2=s.ph2||0;G.rose=s.rose||0;try{a3Phase()}finally{s.ph2=G.ph2;s.rose=G.rose;G.boss=0;G.bi=b;G.ph2=0;G.rose=0;if(s.nm!==nm)s.nm=HSN[s.seat]+' ('+s.nm+')'}})}}
{const _k=chk;chk=function(){try{dfPhase()}catch(e){try{console.warn('dfPhase',e)}catch(x){}}return _k.apply(this,arguments)}}

/* ---- Drink (the Shades of Hades): a button for each army member that can ---- */
function dfDrinks(){return dfOn()&&!G.netw&&G.phase=='main'&&dfFoe(G.p)&&!G.pend?cr(G.p).filter(c=>shCan(G.p,c)):[]}
function dfBtns(){const L=dfDrinks();if(!L.length)return'';const p=G.p;let h='';
 if(G.dkx)for(const c of L){const K=DRINK[c.id],m=K.x?Math.min(K.x,shBlood(p)):K.n;h+=`<div class="dfdr"><span title="${String(D[c.id][6]).replace(/"/g,'&quot;')}">${hsH(fNm(c))}</span>`;for(let i=K.n;i<=m;i++)h+=`<button class="b" data-b="dk:${c.u}:${i}">Drink ${i}</button>`;h+='</div>'}
 return`<button class="b${G.dkx?' on':''}" data-b="dkx" title="Your army members at the Blood Pit can drink">Drink 🩸 ${shBlood(p)}</button>`+(h?`<div class="dfdm">${h}</div>`:'')}
{const _b=bt0;bt0=function(b){b=String(b);if(b.indexOf('dk')!=0||!/^dk(x$|:)/.test(b))return _b.apply(this,arguments);
 if(b=='dkx'){G.dkx=G.dkx?0:1;return render()}
 const[k,u,n]=b.split(':'),c=dfDrinks().find(x=>x.u==u);if(!c)return;
const p=G.p;dfAs(p,()=>shDrink(p,c,Math.max(1,+n||1)));sweep();chk();return render()}}

/* ---- the log names the players: "you" means someone else every turn ---- */
const DFV={are:'is',have:'has',were:'was','don\'t':'doesn\'t','aren\'t':'isn\'t',do:'does',go:'goes'},DFNV=new Set('for and or of to from with in at on by is if as while when until the a can can\'t cannot will did must may then now back again hold held chose gave lost'.split(' '));
function dfLog(m){if(typeof m!='string'||!dfOn()||!(G.p.foe||G.e.foe))return m;const nm=HSN[G.p.seat];
 return m.replace(/\b[Yy]ou( [a-z']+)?/g,(q,w)=>{if(/^you(r|rs)?$/i.test(q)&&w)return q;if(!w)return nm;const v=w.trim();if(DFNV.has(v)||/ed$/.test(v))return nm+w;return nm+' '+(DFV[v]||(/(s|sh|ch|x|z)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s'))})
  .replace(new RegExp(nm+'rs\\b','g'),nm+"'s").replace(new RegExp(nm+'r\\b','g'),nm+"'s").replace(/\b[Yy]ours?\b/g,nm+"'s")}

/* ---- the picker ---- */
const dfImg=C=>C.img?`<img src="${C.img}" alt="" draggable="false">`:'';
function dfPickBtn(k,attr){const C=dfC(k);return`<button class="b gh dfb${C?' on':''}" ${attr}>${C?dfImg(C)+hsH(C.n):'An opponent’s deck…'}</button>`}
function dfAbout(k){const C=dfC(k);if(!C)return'';const t=C.trump;return`<div class="dfab"><b>${hsH(D[t][0])}:</b> ${hsH(String(DFTR[t]||D[t][6]||''))}</div>`}
/* five cards are worded from the chair of the person facing them. In a duel their owner reads them, so they say "you" like every other card */
const DFTR={sacril:"Ward. Sacred cattle are the herd of Helios. Whenever one dies (not offered by its owner), a Sacrilege counter is added. At the start of your turn, Helios burns your opponent for 1 per counter. When your opponent offers one of their army members, a counter is removed.",
 fate:"Ward. At the end of your turn, you foretell the most expensive card in your hand that you could play (cost 2 or more): it is shown to your opponent, set aside face up, and played free at the start of your next turn, before anything else.",
 hoard:"Ward. Whenever you play an army member, a Gold is added (up to 3). Fáfnir gets +1/+1 for each Gold. When the Hoard is full, Fáfnir comes to guard it from your hand or deck, and the gold is spent.",
 helios:"Flying. Helios demands justice: at the start of your turn, if the Sun God's tally is 2 or more, your opponent's strongest army member takes 2 damage.",
 ifan:"Ward. On your first turn with the fan in play, and every other turn after that, it blows away your opponent's army member with the highest printed cost, if that is 4 or more: three cards down in their deck."};
{const dyn=typeof DYN!='undefined'?DYN:{},had=k=>Object.prototype.hasOwnProperty.call(dyn,k);
 for(const k of ['sacril','fate','hoard'])if(had(k)){const _y=dyn[k];dyn[k]=function(c){const r=_y.apply(this,arguments);if(!dfOn())return r;const m=/ ?<b>.*<\/b>$/.exec(String(r));return DFTR[k]+(m?m[0]:'')}}
 for(const k of ['helios','ifan']){let t=D[k][6];Object.defineProperty(D[k],6,{configurable:true,enumerable:true,get:()=>dfOn()?DFTR[k]:t,set:v=>{t=v}})}
 const _cd=card;card=function(c){const h=_cd.apply(this,arguments);return c&&c.id=='anub'&&dfOn()&&typeof h=='string'?h.replace(/Souls they hold/g,'Souls you hold'):h}}
function dfPicker(kind,seat,cur){const at=k=>kind=='net'?`data-net="hero:${k}"`:`data-hs="h:${seat}:${k}"`;
 return`<div class="dft hs dfpk"><div class="dfhd"><button class="b gh" ${kind=='net'?'data-net="pk:0"':'data-hs="pk:x"'}>Back</button><div class="hsbig">${hsH(HSN[seat])}: pick an opponent’s deck</div></div>
${DFGRP.map(g=>`<h3>${hsH(g.t)}</h3><div class="dfg">${g.k.map(k=>{const C=CHARS[k];return`<button class="dft1${cur==k?' on':''}" ${at(k)}>${dfImg(C)}<span>${hsH(C.n)}<small>${C.kind} · ${C.staples.length+1} cards</small></span></button>`}).join('')}</div>`).join('')}</div>`}
{const _r=hsRender;hsRender=function(){const H=G.hs;if(G.phase=='hsSetup'&&H.pk!=null&&H.pk!==''){_r.apply(this,arguments);document.getElementById('app').innerHTML=dfPicker('hs',H.pk,H.h[H.pk]);return}
 const r=_r.apply(this,arguments);try{if(G.phase=='hsSetup'){const app=document.getElementById('app'),a=dfC(H.h[0]),b=dfC(H.h[1]);
  if(a&&b)app.innerHTML=app.innerHTML.replace(/<div class="hsrow"><span class="hsl">(Decks|Format)<\/span>.*?<\/div>/g,'').replace('<div class="dsub">Both players start','<div class="dsub">Both decks are ready-made, so there is no draft.</div><div class="dsub">Both players start')}}catch(e){}return r}}
{const _d=hsDo;hsDo=function(a){if(G&&G.hs&&G.phase=='hsSetup'){if(a.indexOf('pk:')==0){const v=a.slice(3);G.hs.pk=v=='0'||v=='1'?+v:'';return render()}if(a.indexOf('h:')==0)G.hs.pk=''}return _d.apply(this,arguments)}}
{const _r=netRender;netRender=function(){if(NET.pk&&NET.ph=='lobby'&&NET.L){_r.apply(this,arguments);document.getElementById('app').innerHTML=dfPicker('net',NET.seat,NET.L.h[NET.seat]);return}NET.pk=0;const r=_r.apply(this,arguments);
 try{if(NET.ph=='lobby'&&NET.L){const app=document.getElementById('app'),t=dfAbout(NET.L.h[NET.seat]);if(t)app.innerHTML=app.innerHTML.replace('<div class="hsrow"><span class="hsl">Format',t.replace('"dfab"','"dfab" style="margin-top:0"')+'<div class="hsrow"><span class="hsl">Format')}
  if(NET.ph=='dwait'&&NET.L&&dfC(NET.L.h[1-NET.seat])){const app=document.getElementById('app');app.innerHTML=app.innerHTML.replace(/Waiting for your opponent to finish drafting \([^)]*\)…/,'Waiting for your opponent’s deck…')}}catch(e){}return r}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{const E=document.documentElement,C=G&&G.hs&&G.e&&dfC(G.e.ch);if(C&&E.dataset)E.dataset.opp=C.home}catch(e){}return r}}
{const _d=netDo;netDo=function(a){if(a.indexOf('pk:')==0){if(NET.on&&NET.ph=='lobby'){NET.pk=a=='pk:1'?1:0;render()}return}if(a.indexOf('hero:')==0||a=='leave')NET.pk=0;return _d.apply(this,arguments)}}
/* looks: an opponent has no hero theme of its own, so it borrows its home realm's */
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{const C=typeof CH!='undefined'&&dfC(CH);if(C&&document.documentElement.dataset)document.documentElement.dataset.hero=C.home}catch(e){}return r}}
try{const st=document.createElement('style');st.id='pdf';st.textContent=DFCSS;document.body.appendChild(st)}catch(e){}
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+"const DFCSS="+repr(_CSSDF)+";\n"+_DF_JS+out[_i:]
