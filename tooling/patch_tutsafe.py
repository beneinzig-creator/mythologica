# NOTE (Dec 26 2026): Ben reversed point 1 and 5 below. Lessons now allow only the guide's next move ("Not now"), see
# patch_tutguide.py. What is left of this patch is the safety net under it: skip a step that can't be done, refill the deck.
# patch_tutsafe: lessons can never trap the player (Ben, Dec 2026: "if you don't follow exactly what it tells you to do,
# the tutorial gets confused and you end up stuck").
# Before: each step waited for one exact action, and End turn was refused until it happened. Play the Corsair before the
# Sailor, offer the wrong army member, lose the Spearman, and the guide asked for something that could no longer happen,
# with End turn locked: a dead end. A fuzz of random off-script play got stuck in about 4 games out of 5.
# Now the guide reads the real game state:
# 1. End turn is never blocked. Starting a new turn moves the guide on to that turn's steps.
# 2. A step that no longer applies is skipped: its card is gone from the hand or can't be paid for this turn, its army
#    member is gone, nothing can attack any more, Blood price is used up. Skipping stops at the turn's End turn step.
# 3. Steps that tell the player what just happened only show when it did happen ("Your Spearman held").
# 4. Hints adapt: attack with whoever is ready when the named army members can't, and say how to get mana when short.
# 5. "Skip step" and "Play freely" buttons on the guide. Free play keeps the lesson; winning still completes it.
# 6. If the lesson deck runs out, it is shuffled back in, so the player always has cards to win with.
# Shared lesson flow only: no lesson's cards or step text change (Thoth's included).

_b3("function tutNoEnd(){const s=tutStep();return s&&s.noEnd&&G.phase=='main'?'Finish this step first: '+s.m.replace(/<[^>]+>/g,'').split('.')[0]+'.':''}",
    "function tutNoEnd(){return''}")

_b3("function tutStep(){if(!G||!G.tut)return null;const L=TUT[G.tut.i];if(!L)return null;return L.steps[G.tut.s]||(G.phase!='tutend'?TFIN:null)}",
    "function tutStep(){if(!G||!G.tut)return null;const L=TUT[G.tut.i];if(!L)return null;if(G.tut.free&&G.phase!='tutend')return TFREE;return L.steps[G.tut.s]||(G.phase!='tutend'?TFIN:null)}")

_b3("function tutTick(){if(!G||!G.tut||G.phase=='tutend')return;for(let k=0;k<20;k++){const s=tutStep();if(!s)return;if(G.tut.si!==G.tut.s)tutSnap();if(s.next)return;let ok=false;try{ok=tutIsDone(s)}catch(e){}if(!ok)return;G.tut.s++}}",
    "function tutTick(){if(!G||!G.tut||G.phase=='tutend')return;const t=G.tut,L=TUT[t.i];if(!L)return;tutRefill();\n"
    # a new turn began: whatever the player did, the guide moves to this turn's steps
    " if(G.phase=='main'&&t.tn!==G.turn){if(t.tn!=null){let e=t.s;while(e<L.steps.length&&L.steps[e].k!='end')e++;if(e<L.steps.length&&t.s<=e){if(t.s<e)t.nt=e+1;t.s=e+1;t.si=-1}}t.tn=G.turn}\n"
    " for(let k=0;k<60;k++){const s=tutStep();if(!s||s.k=='free')return;if(t.si!==t.s)tutSnap();\n"
    "  if(s.next){if(s.when&&G.phase=='main'){let w=true;try{w=!!s.when()}catch(e){}if(!w){t.s++;continue}}return}\n"
    "  let ok=false;try{ok=tutIsDone(s)}catch(e){}\n"
    "  if(!ok){let can=true;if(G.phase=='main'&&!G.mode&&!G.pend)try{can=tutCan(s)}catch(e){}if(can)return;t.nt=t.s+1}\n"
    "  t.s++}}")

# can this step still be done right now? (if not, the guide skips it)
_b3("/* ---------- screens ---------- */",
    "const TFREE={k:'free',m:'Free play: no more steps. <b>Bring the enemy\\'s life to 0</b> any way you like.'};\n"
    "function tutSpare(){const p=G.p;let m=cr(p).reduce((a,c)=>a+Math.max(0,sv(c)),0);"
    "if(G.ch=='odin'&&(p.bp||0)<bpMax()&&p.life>bpc())m++;return m}\n"
    "function tutCanPay(c){const p=G.p;return cost(c)<=p.mana+tutSpare()&&!(lcost(c)>0&&p.life<=lcost(c))}\n"
    "function tutCanStance(c){return!G.atkd&&!c.forced&&!c.sw&&!(!c.def&&c.att)&&!(!c.def&&has(c,'n'))}\n"
    "function tutCan(s){const p=G.p,e=G.e;switch(s.k){\n"
    " case'play':{const c=p.hand.find(x=>tMatch(x,s.id));if(!c||!tutCanPay(c))return false;"
    "if(s.tgt&&s.tgt.startsWith('p:')&&!p.bf.length)return false;if(s.tgt&&s.tgt.startsWith('e:')&&!e.bf.length)return false;return true}\n"
    " case'atk':return!G.atkd&&cr(p).some(canAtk);\n"
    " case'offer':return onBf(s.id);\n"
    " case'stance':return bfAll(s.id).some(c=>!!c.def!=!!s.want&&tutCanStance(c));\n"
    " case'bp':return G.ch=='odin'&&(p.bp||0)<bpMax()&&p.life>bpc();\n"
    " case'speak':return p.bf.some(c=>canSpeak(c));\n"
    " case'equip':return p.bf.some(x=>tMatch(x,s.id)&&!x.on)&&bfAll(s.tgt).some(isC)}return true}\n"
    # the hint, adjusted to what is possible now
    "function tutMsg(s){const p=G.p;let m=s.m;if(G.phase!='main'||s.next)return m;\n"
    " if(s.k=='atk'&&!s.ids.some(id=>bfAll(id).some(canAtk))&&cr(p).some(canAtk))m='Attack with the army members that are ready: click them, press <b>Attack</b>, then <b>Resolve combat</b>.';\n"
    " if(s.k=='play'){const c=p.hand.find(x=>tMatch(x,s.id));if(c&&cost(c)>p.mana)m+=' <i>You need '+(cost(c)-p.mana)+' more mana first: offer an army member (💀)'+(G.ch=='odin'?' or press <b>Blood price</b>':'')+'.</i>'}\n"
    " return m}\n"
    # endless cards: an empty lesson deck is shuffled back in
    "function tutRefill(){const p=G.p,L=TUT[G.tut.i];if(!p||!L||p.deck.length)return;p.deck=L.deck.map(id=>mk(id)).reverse();log('Your lesson deck is shuffled back in.')}\n"
    # steps that describe what just happened only show when it did
    "(()=>{const W=(id,start,f)=>{const L=TUT.find(x=>x.id==id);const s=L&&L.steps.find(x=>x.k=='info'&&x.m.startsWith(start));if(s)s.when=f};\n"
    " const eGy=id=>!!(G.e&&G.e.gy&&G.e.gy.some(x=>x.id==id)),eBf=id=>!!(G.e&&G.e.bf.some(x=>x.id==id));\n"
    " W('ody3','In defense form the Spearman hits',()=>eGy('tbrute')&&onBf('spear'));\n"
    " W('ody3','Quick spells like Testudo',()=>!eBf('tbrute'));\n"
    " W('odin2','The Housecarl fell',()=>inGy('huscl')&&eGy('tspear'));\n"
    " W('odin2','The Thegn died',()=>inGy('thegn'));\n"
    " W('th1','Your Medjay is back as an',()=>cr(G.p).some(c=>c.akh&&!D[c.id][0].startsWith('Nameless')));\n"
    " W('th1','Your Medjay came back',()=>cr(G.p).some(c=>c.akh&&D[c.id][0].startsWith('Nameless')))})();\n"
    "/* ---------- screens ---------- */")

# guide panel: adapted hint, a note when the guide skipped ahead, Skip step and Play freely
_b3("el.innerHTML=`<div class=\"tutch\">${L.t}<span>${Math.min(G.tut.s+1,L.steps.length)} / ${L.steps.length}</span></div><div class=\"tutcm\">${s.m}</div><div class=\"tutcb\">${s.next?'<button class=\"b\" data-b=\"tutnext\">Next</button>':''}<button class=\"tutx\" data-b=\"tutmenu\">Leave lesson</button></div>`;",
    "const act=!s.next&&s.k!='fin'&&s.k!='free'&&s.k!='end',nt=G.tut.nt===G.tut.s&&!G.tut.free;\n"
    "  el.innerHTML=`<div class=\"tutch\">${L.t}<span>${G.tut.free?'Free play':Math.min(G.tut.s+1,L.steps.length)+' / '+L.steps.length}</span></div>`"
    "+(nt?'<div class=\"tutnt\">The guide has caught up with your moves.</div>':'')"
    "+`<div class=\"tutcm\">${tutMsg(s)}</div><div class=\"tutcb\">${s.next?'<button class=\"b\" data-b=\"tutnext\">Next</button>':''}`"
    "+(act&&G.phase=='main'?'<button class=\"b gh\" data-b=\"tutskip\">Skip step</button>':'')"
    "+(G.tut.free?'<button class=\"b gh\" data-b=\"tutguide\">Guide me</button>':'<button class=\"tutx\" data-b=\"tutfree\">Play freely</button>')"
    "+`<button class=\"tutx\" data-b=\"tutmenu\">Leave lesson</button></div>`;")
_b3(".tutx{background:none;border:0;color:#efe6cf99;font:13px var(--fb);cursor:pointer;text-decoration:underline;margin-left:auto}",
    ".tutx{background:none;border:0;color:#efe6cf99;font:13px var(--fb);cursor:pointer;text-decoration:underline;margin-left:auto}.tutx+.tutx{margin-left:0}"
    ".tutnt{font-size:13px;font-style:italic;opacity:.75;margin:-2px 0 4px}.tutcb{flex-wrap:wrap}")
_b3(" if(b=='tutnext'){if(G&&G.tut){G.tut.s++;render()}return true}",
    " if(b=='tutnext'){if(G&&G.tut){G.tut.s++;render()}return true}\n"
    " if(b=='tutskip'){if(G&&G.tut){G.tut.s++;G.tut.nt=-1;render()}return true}\n"
    " if(b=='tutfree'){if(G&&G.tut){G.tut.free=1;render()}return true}\n"
    " if(b=='tutguide'){if(G&&G.tut){G.tut.free=0;G.tut.si=-1;render()}return true}")

# the last "finish the fight" hint: when nothing can attack, play a card before ending the turn
_b3(" if(s.k=='fin')return!G.atkd&&cr(G.p).some(canAtk)?'[data-b=\"atkall\"],[data-b=\"res\"]':'[data-b=\"end\"]';",
    " if(s.k=='fin'){if(!G.atkd&&cr(G.p).some(canAtk))return'[data-b=\"atkall\"],[data-b=\"res\"]';const d=tutFlip();if(d)return`.fp .sb[data-z=\"s:${d.u}\"]`;const c=tutPlayable();return c?`.hand .cd[data-z=\"h:${c.u}\"]`:'[data-b=\"end\"]'}")
_b3("function tutMsg(s){const p=G.p;let m=s.m;if(G.phase!='main'||s.next)return m;\n",
    "function tutPlayables(){const p=G.p;return p.hand.filter(c=>cost(c)<=p.mana&&!(lcost(c)>0&&p.life<=lcost(c))&&!(D[c.id][2]=='C'&&cr(p).length>=AM()))}\n"
    "function tutPlayable(){return tutPlayables()[0]}\n"
    "function tutFlip(){return G.atkd?null:cr(G.p).find(c=>c.def&&!has(c,'k')&&tutCanStance(c)&&!c.tap&&!c.sick)}\n"
    "function tutMsg(s){const p=G.p;let m=s.m;if(G.phase!='main'||s.next)return m;\n"
    " if(s.k=='fin'&&!(!G.atkd&&cr(p).some(canAtk))&&tutFlip())return'Finish the fight: switch an army member to <b>attack form</b> (click its form label), then attack.';\n"
    " if(s.k=='fin'&&!(!G.atkd&&cr(p).some(canAtk)))return tutPlayable()?'Finish the fight: play cards from your hand to build your army or hit the enemy, then attack. Press <b>End turn</b> when you are done.':'Nothing more to do this turn: press <b>End turn</b>.';\n")
# the guide followed exactly (tests) does the same as the adapted hints
_b3(" if(s.k=='atk'){const used=new Set();G.sel=[];s.ids.forEach(id=>{const c=G.p.bf.find(x=>tMatch(x,id)&&!used.has(x.u)&&canAtk(x));if(c){used.add(c.u);G.sel.push(c.u)}});bt('atk');",
    " if(s.k=='atk'){const used=new Set();G.sel=[];s.ids.forEach(id=>{const c=G.p.bf.find(x=>tMatch(x,id)&&!used.has(x.u)&&canAtk(x));if(c){used.add(c.u);G.sel.push(c.u)}});if(!G.sel.length)G.sel=cr(G.p).filter(canAtk).map(c=>c.u);bt('atk');")
_b3(" if(s.k=='fin'){if(!G.atkd&&cr(G.p).some(canAtk)){bt('atkall');if(G.phase=='dmgP')bt('res')}else bt('end');return}",
    " if(s.k=='fin'){if(!G.atkd&&cr(G.p).some(canAtk)){bt('atkall');if(G.phase=='dmgP')bt('res');return}const d=tutFlip();if(d&&G.tut.ff!==G.turn){G.tut.ff=G.turn;hd0('s:'+d.u);return}"
    "if(G.tut.fp!==G.turn){for(const c of tutPlayables()){hd0('h:'+c.u);for(const t of ['ef',...G.e.bf.map(x=>'e:'+x.u),...G.p.bf.map(x=>'p:'+x.u)]){if(!(G.mode||G.pend))break;hd0(t)}"
    "if(G.mode||G.pend){G.mode=null;G.pend=null}if(!G.p.hand.includes(c))return}G.tut.fp=G.turn}bt('end');return}")
# a spell's named target is gone (the Berserker died, no Medjay left): any army member on that side will do
_b3("const c=L.find(x=>!x.tap)||L[0];if(c)hd0(k+':'+c.u)}",
    "const c=L.find(x=>!x.tap)||L[0];if(c)hd0(k+':'+c.u);if(G.mode||G.pend)for(const x of [...(k=='e'?e:p).bf,...(k=='e'?p:e).bf]){if(!(G.mode||G.pend))break;hd0((x.u&&p.bf.includes(x)?'p:':'e:')+x.u)}if(G.mode||G.pend)hd0('ef');if(G.mode||G.pend){G.mode=null;G.pend=null}}")
_b3(" if(s.k=='play'){const c=p.hand.find(x=>tMatch(x,s.id));if(c&&cost(c)>p.mana)",
    " if(s.k=='play'&&s.tgt&&s.tgt.includes(':')){const [k,id]=s.tgt.split(':');const nm={'@akh':'An Akh','@ba':'A Spirit','@ka':'A Body','@ren':'A Name'}[id]||(D[id]?'The '+D[id][0]:'That target');if(!(k=='e'?G.e:p).bf.some(x=>tMatch(x,id)))m+=' <i>'+nm+' isn\\'t on the battlefield, so pick another target.</i>'}\n"
    " if(s.k=='play'){const c=p.hand.find(x=>tMatch(x,s.id));if(c&&cost(c)>p.mana)")
