# patch_shades (Ben, 2026-12-20): the Shades of Hades drink from a pit that starts full and runs dry.
# - The Blood Pit (opening card, was The Hungry Dead) starts with 8 blood. Deaths no longer add any.
# - Drink X: once, on your turn, remove X blood and tap this army member to get its effect; it can drink the turn it
#   arrives. The rule lives on the trump and in the hover menu, so cards only say "Drink 2: ...". A card that drinks
#   without tapping can say so (DRINK[id].notap).
# - Waking Shade (was Mourning Shade; same id): 1 mana 2/3, Drink 2: gain 2 mana. The deck's mana from blood.
# - Erebus Warden 2/4, Drink 1: 2 damage. Tiresias, Drink X (up to 4): draw X. New: Anticleia, Shade of Agamemnon,
#   Cry of the Dead. Libation of Blood: 0 mana, 2 more blood and a card.
# - Shade of Ajax never drinks: Steadfast, and while he is untapped the tapped ones beside him can't be attacked.
# - Pit of the Dead left the deck. The word "Shade." and its keyword are off every card.
def _sh(a,b,n=1):
    global out
    assert out.count(a)==n,(a[:70],out.count(a))
    out=out.replace(a,b)
_sh("[/\\brestless\\b/i,'Restless',\"the first time it dies, it returns to its owner's hand.\"]",
    "[/\\brestless\\b/i,'Restless',\"the first time this army member dies, it returns to its owner's hand.\"],"
    "[/\\bDrink (X|\\d)/,'Drink',\"once, on its controller's turn, it can remove that much blood from the Blood Pit and tap to get its effect. It can drink the turn it arrives.\"]")
_sh("if(c.sick&&t!='h'&&t!='d'&&t!='v'&&t!='k')L.push('Fatigue: cannot attack yet.');",
    "if(c.drunk)L.push('It has drunk from the Blood Pit.');if(c.sick&&t!='h'&&t!='d'&&t!='v'&&t!='k')L.push('Fatigue: cannot attack yet.');")
_sh(" hdead:s=>'Blood in the pit: '+Math.min(4,s.blood||0)+' of 4.',"," hdead:s=>'Blood in the pit: '+shBlood(s)+'.',")
_sh("Every death on this field spills more blood into the pit. Keep it dry, and the dead stay silent.",
    "Now the pit is full, and all of them are thirsty. Strike the ones that stoop to drink, and outlast the rest when the blood is gone.")
# Ajax's shield: one rule, used by the player's clicks, the launch and both attack planners
_sh("const canHit=(a,T)=>isC(T)&&T.tap&&","const shWall=T=>{const s=sideOf(T);return s?s.bf.find(x=>x!==T&&isId(x,'shajax')&&isC(x)&&!x.tap):0};\nconst canHit=(a,T)=>isC(T)&&T.tap&&!shWall(T)&&")
_sh("return msg('Only tapped army members can be targeted.');","return msg('Only tapped army members can be targeted.');{const w=shWall(T);if(w)return msg(D[w.id][0]+' stands over '+D[T.id][0]+'. Tapped army members can\\'t be attacked while he is untapped.')}")
# the trump already spells the Drink rule out, so its hover does not repeat it
_sh("if(re.test(tx)&&!seen.includes(nm+':')","if(re.test(tx)&&!(nm=='Drink'&&isId(c,'hdead'))&&!seen.includes(nm+':')")
# Tiresias kept a hidden bonus from his first version (+1/+1 for every 4 cards in both graveyards)
_n=out.count("+(isId(c,'tiresias')&&sideOf(c)?Math.floor((G.p.gy.length+G.e.gy.length)/4):0)");assert _n>=1,_n
out=out.replace("+(isId(c,'tiresias')&&sideOf(c)?Math.floor((G.p.gy.length+G.e.gy.length)/4):0)","")
_SH_JS=r"""
/* ---- patch_shades ---- */
const SHB0=8;
function shBlood(s){return s.blood==null?SHB0:s.blood}
D.hdead[0]='The Blood Pit';D.hdead[7]='🩸';
F('hdead',{t:'Ward. The pit starts with '+SHB0+' blood. Drink X: once, on your turn, remove X blood from the pit and tap this army member to get its effect. It can drink the turn it arrives.',
 etb:s=>{if(s.blood==null)s.blood=SHB0}});
F('shade1',{f:'',t:'Restless.'});
DEATH.shade1={p:4,fn:(s,o,c)=>{if(c.rt)return;c.rt=1;const i=s.gy.indexOf(c);if(i<0)return;s.gy.splice(i,1);c.sick=1;s.hand.push(c);log('The Restless Shade drifts back to its owner\'s hand.')}};
D.mourner[0]='Waking Shade';LORE.mourner='Shade of the dead';D.mourner[7]='👁️';
F('mourner',{c:1,a:2,h:3,f:'',t:'Drink 2: gain 2 mana.'});
F('warden',{c:2,a:2,h:4,f:'za',t:"Resilient. Range. Drink 1: deal 2 damage to an opponent's army member."});
F('tiresias',{c:3,a:3,h:4,f:'',t:'Drink X (up to 4): draw X cards.'});
D.shanti=['Anticleia',2,'C',1,4,'','','🕯️','B',1];LORE.shanti='Mother of Odysseus';
F('shanti',{c:2,a:1,h:4,f:'',t:"Drink 2: tap your opponent's strongest army member. It doesn't untap next turn."});
D.shagam=['Shade of Agamemnon',3,'C',3,4,'','','👑','B',2];LORE.shagam='Murdered king';
F('shagam',{c:3,a:3,h:4,f:'',t:'Drink 3: your other army members get +2/+2 permanently.'});
D.shajax=['Shade of Ajax',3,'C',4,6,'','','🛡️','B',3];LORE.shajax='Silent hero';
/* Ajax never drinks. The tower shield: while he stands, the shades that tapped to drink (or to attack) can't be attacked */
F('shajax',{c:3,a:4,h:6,f:'s',t:"Steadfast. While Ajax is untapped, your opponent can't attack your tapped army members."});
D.shajax[6]=FOE.shajax.t;
D.tantal=['Tantalus',2,'C',2,3,'','','💧','B',1];LORE.tantal='The thirsting king';
F('tantal',{c:2,a:2,h:3,f:'',t:'Whenever another of your army members drinks, Tantalus gets +1/+1 permanently.'});
D.tantal[6]=FOE.tantal.t;
Object.assign(RAR,{tantal:'R',mourner:'C',shanti:'R',shagam:'L',shajax:'R',libation:'U',crydead:'U'});
Object.assign(TAG,{tantal:'E',shanti:'E',shagam:'E',shajax:'E'});
Object.assign(LB.cards,{shade1:LB.cards.shade1,
 hdead:"Odysseus cut a trench a cubit long and a cubit wide, and let the blood of a ram and a black ewe run into it. Then the dead came.",
 mourner:"One mouthful, and it remembers it was strong.",
 tantal:"He stood in the water up to his chin, and every time he stooped to drink, it vanished.",
 tiresias:"Blind in the world above, he alone keeps his mind among the dead. No other shade may touch the blood until he has drunk.",
 libation:"First milk and honey, then sweet wine, then water and white barley. Then the blood.",
 shanti:"She died of longing for her son. Three times he tried to hold her, and three times she slipped through his arms like a shadow.",
 shagam:"He came home from Troy to a feast, and was cut down at the table. The men who died beside him still stand around him.",
 shajax:"He lost the arms of Achilles to Odysseus, and then his mind, and then his life. Odysseus begged him to speak. He turned away into the dark.",
 crydead:"They came up in their thousands around the pit, with an eerie cry, and pale fear took hold of Odysseus."});

/* ---- Drink ---- */
/* DRINK[id]: n = blood it needs; x = the most it can take (Drink X); fx(s,o,c,n) */
const DRINK={
 mourner:{n:2,fx:s=>{s.mana+=2;log('Its strength comes back: +2 mana.')}},
 warden:{n:1,fx:(s,o)=>{const t=shHit(o);if(t){t.dmg+=2;log('The Erebus Warden strikes '+fNm(t)+' for 2.')}}},
 shanti:{n:2,fx:(s,o)=>{const t=strongest(tg(o));if(t){fTap(t,1);log(fNm(t)+' stands still, reaching for Anticleia.')}}},
 shagam:{n:3,fx:(s,o,c)=>{cr(s).forEach(x=>{if(x!==c){x.pa+=2;x.pd+=2}});log('Agamemnon gathers his men: the rest of the army gets +2/+2.')}},
 tiresias:{n:1,x:4,fx:(s,o,c,n)=>{draw(s,n);log('Tiresias prophesies: '+n+' card'+(n>1?'s':'')+' drawn.')}}};
function shCan(s,c){const K=c&&DRINK[c.id];return !!K&&isC(c)&&!c.drunk&&!c.tap&&s.bf.includes(c)&&s.bf.some(x=>isId(x,'hdead'))&&shBlood(s)>=K.n}
function shDrink(s,c,n){if(!shCan(s,c))return 0;const K=DRINK[c.id];n=K.x?Math.max(K.n,Math.min(K.x,n||K.x,shBlood(s))):K.n;
 s.blood=shBlood(s)-n;c.drunk=1;if(!K.notap)c.tap=1;log(fNm(c)+' drinks '+n+' blood from the pit ('+s.blood+' left).');K.fx(s,oppOf(s),c,n);for(const t of cr(s))if(t!==c&&isId(t,'tantal')){t.pa+=1;t.pd+=1;log('Tantalus watches '+fNm(c)+' drink, and his thirst grows: +1/+1.')}sweep();return n}
{const _e=enter;enter=function(s,c){if(c&&c.drunk)c.drunk=0;return _e.apply(this,arguments)}}
/* 2 damage: the best army member it kills, else the strongest */
function shHit(o){const L=tg(o),K=L.filter(x=>fHp(x)<=2&&!(has(x,'z')&&!x.rs));return strongest(K)||strongest(L)}

F('libation',{c:0,t:'Add 2 blood to the pit. Draw a card.',
 ai:s=>s.bf.some(x=>isId(x,'hdead'))?{s:30}:null,fx:s=>{s.blood=shBlood(s)+2;log('Blood is poured: '+s.blood+' in the pit.');draw(s,1)}});
/* -2/-0 until the caster's next turn. It covers army members that arrive later too, and never takes power below 0 */
D.crydead=['Cry of the Dead',1,'S',0,0,'',"Your opponent's army members get -2/-0 until your next turn.",'😱','B'];LORE.crydead='Spell';
F('crydead',{c:1,t:D.crydead[6],fx:(s,o)=>{o.cried=1;log('An eerie cry rises from the pit: opposing army members get -2/-0.')},
 ai:(s,o)=>{if(o.cried)return null;const L=cr(o).filter(x=>pwr(x)>0&&!has(x,'k')&&!(x.tap&&x.frz)),v=L.reduce((n,x)=>n+Math.min(2,pwr(x)),0);
  if(v<2)return null;const open=cr(s).filter(x=>x.tap).length,hit=L.reduce((n,x)=>n+pwr(x),0);
  return{s:1+v*.9+Math.min(2,open)+(hit>=s.life?20:0)}}});
{const _p=px;px=function(c){let r=_p.apply(this,arguments);try{const s=c&&sideOf(c);if(s&&s.cried&&isC(c))r-=Math.min(2,Math.max(0,pw(c)+r))}catch(e){}return r}}
{const _u=egUp;egUp=function(s,o){if(o&&o.cried)o.cried=0;return _u.apply(this,arguments)}}

/* ---- AI: who drinks, and when ---- */
const SHW=['shagam','tiresias','shajax'];
/* blood the AI keeps back for its biggest drinker (in play or in hand) */
function shKeep(e,c){const w=x=>x!==c&&!x.drunk&&isId(x,'shagam');return cr(e).some(w)||e.hand.some(w)?3:0}
/* would tapping these leave the AI open to lethal? */
function shSafe(e,p,c){const A=cr(p).filter(x=>!has(x,'k')&&pw(x)>0&&!(x.tap&&x.frz)).sort((a,b)=>pwr(b)-pwr(a)),B=cr(e).filter(b=>b!==c&&!b.tap&&!has(b,'n'));
 return combatEval(A,B,e.life,{}).dmg<e.life||combatEval(A,[...B,c],e.life,{}).dmg>=e.life}
const shPlay=(e,c,m)=>cost(c)<=m&&(D[c.id][2]!='C'||cr(e).length<AM())&&(()=>{try{const P=planScore(c);return P&&P.s>0}catch(x){return false}})();
function shAct(e){const p=G.p,bl=shBlood(e),can=cr(e).filter(c=>shCan(e,c)&&shSafe(e,p,c));if(!can.length)return 0;
 const by=id=>can.find(c=>c.id==id),go=(c,n)=>shDrink(e,c,n)?1:0;let c;
 /* Tiresias first, as in the myth: cards come before every other choice. He leaves Agamemnon his share */
 if((c=by('tiresias'))){const n=Math.min(4,bl-shKeep(e,c));if(n>=2||(n>=1&&!shKeep(e,c)))return go(c,Math.max(1,n))}
 /* mana, only when it buys a play this turn that nothing else pays for */
 if((c=by('mourner'))){const free=cr(e).filter(x=>x.id=='shade1'&&!x.rt).reduce((n,x)=>n+sv(x),0),now=e.mana+free;
  const big=e.hand.find(x=>SHW.includes(x.id)&&!shPlay(e,x,now)&&shPlay(e,x,e.mana+2)),any=e.hand.find(x=>!shPlay(e,x,e.mana)&&shPlay(e,x,e.mana+2));
  const keep=shKeep(e,c);if((big&&(!isId(big,'shagam')||bl-2>=3))||(any&&!free&&bl-2>=keep))return go(c)}
 /* Anticleia: hold their best fighter (and a blocker) still */
 if((c=by('shanti'))&&bl-2>=shKeep(e,c)){const t=strongest(tg(p));if(t&&!t.frz&&swV(t)>=4)return go(c)}
 /* the Warden: a kill, or a wound when it could not attack this turn anyway */
 if((c=by('warden'))&&bl-1>=shKeep(e,c)){const t=shHit(p);if(t&&(fHp(t)<=2||c.sick||!canAtk(c)))return go(c)}
 /* Agamemnon waits until everything that can be played has been, then lifts two or more (or any, if he may not live) */
 if((c=by('shagam'))){const more=e.hand.some(x=>D[x.id][2]=='C'&&shPlay(e,x,e.mana)),n=cr(e).length-1;if(!more&&(n>=2||(n>=1&&(c.dmg>0||bl<5))))return go(c)}
 return 0}
/* a 3-cost shade is out of reach on 2 mana: offer for it. Restless Shades first (they come back), then shades that have
   already drunk. Agamemnon needs two others left to lift; Ajax is only worth a Restless or a spent Waking Shade */
const shWant=e=>[...(shBlood(e)>=2?['tiresias']:[]),...(shBlood(e)>=3?['shagam']:[]),'shajax','tiresias','shagam'];
function shRush(e){const ord=['shade1','mourner','warden','shanti','tiresias'];
 for(const id of shWant(e)){const c=e.hand.find(x=>x.id==id);if(!c)continue;const need=cost(c)-e.mana;if(need<=0)return 0;
  const P=cr(e).filter(x=>x.id=='shade1'||(x.drunk&&ord.includes(x.id)&&(id!='shajax'||x.id=='mourner'))).sort((a,b)=>(a.rt?1:0)-(b.rt?1:0)||ord.indexOf(a.id)-ord.indexOf(b.id)||ev(a)-ev(b));
  const S=[];let g=0;for(const x of P){if(g>=need)break;S.push(x);g+=sv(x)}
  if(g<need||S.length>2||cr(e).length-S.length>=AM())continue;
  if(id=='shagam'&&cr(e).length-S.length<2)continue;
  S.forEach(x=>offer(e,x));sweep();G.eForce=c;return 1}
 /* a full army: a Restless or spent Waking Shade makes room for a shade that can still drink (once a turn) */
 if(cr(e).length>=AM()&&e.shR!==G.turn){const c=e.hand.find(x=>DRINK[x.id]&&x.id!='mourner'&&shBlood(e)>=DRINK[x.id].n&&cost(x)<=e.mana+1),
  x=c&&weakest(cr(e).filter(x=>x.id=='shade1'||(x.id=='mourner'&&x.drunk&&swV(x)<=5)));if(x){e.shR=G.turn;offer(e,x);sweep();G.eForce=c;return 1}}
 return 0}
/* Libation first: it is free, it draws, and every drink after it has more to take */
{const _r=aiRush;aiRush=function(e){if(e===G.e&&!G.boss&&aiTr(e)=='hdead'){let c=e.hand.find(x=>x.id=='libation'&&cost(x)<=e.mana);if(c){G.eForce=c;return 0}
 /* Tantalus next: every drink after he arrives feeds him */
 c=e.hand.find(x=>x.id=='tantal'&&cost(x)<=e.mana&&cr(e).length<AM());if(c&&!cr(e).some(x=>isId(x,'tantal'))){G.eForce=c;return 0}}return _r.apply(this,arguments)}}
AIDK.hdead={d:2.2,k:.15,l:.35,fod:[],always:e=>shAct(e)||shRush(e),want:()=>SHW};
/* play first what pays for the bigger card this same turn: a Waking Shade (drinks for 2) or a Restless Shade (offers for 2) */
{const _p=planScore;planScore=function(c){const r=_p.apply(this,arguments);try{const e=G.e;if(r&&!G.shp&&e.hand.includes(c)&&aiTr(e)=='hdead'&&cr(e).length<AM()){
 const wk=isId(c,'mourner')&&shBlood(e)>=2&&cr(e).length<AM()-1,rs=isId(c,'shade1');
 if(wk||rs){const m=e.mana-cost(c);G.shp=1;try{if(e.hand.some(x=>x!==c&&cost(x)>e.mana&&cost(x)<=m+2&&(wk||SHW.includes(x.id))&&(!isId(x,'shagam')||(shBlood(e)>=3&&cr(e).length>=2))&&shPlay(e,x,99)))return Object.assign({},r,{s:Math.max(r.s,rs?46:45)})}finally{G.shp=0}}}}catch(x){}return r}}
for(const k of ['hdead','shade1','mourner','warden','tiresias','libation'])if(typeof TXT!='undefined'&&TXT[k])TXT[k]=D[k][6];
DK('The Shades of Hades',{d:'shade1:2,tantal,mourner:2,warden:2,shanti,tiresias,shagam,shajax,libation:2,crydead:2',
 hint:'The pit is full of blood, and every shade that drinks grows dangerous. Strike the ones that have just drunk, and outlast the rest.'});
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_SH_JS+out[_i:]
