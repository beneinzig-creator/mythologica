# patch_suitors (Ben, 2026-12-20): the Suitors replace the Phaeacians (who were never Odysseus's enemies).
# A crowd that wins by staying: The Endless Feast costs you 1 life for every 2 army members they have.
# - Lords of Dulichium bring a Young Suitor every turn; Antinous grows with every arrival; Stolen Arms and Masters of
#   the Hall make the crowd dangerous; Irus counts as two at the table
# - AI plan: keep 4 at the table (a full 2 damage), offer the spare fifth for mana, a Maid's card and a free seat,
#   swap Young Suitors for better bodies, cast Another Round while the table is full, stall in defense form
# - ART: none yet. Cards show their emoji, and the scene, figure, music and voice still point at the Phaeacians'.
def _su(a,b,n=1):
    global out
    assert out.count(a)==n,(a[:60],out.count(a))
    out=out.replace(a,b)
# stances: the Suitors settle into defense form all at once (the loop pauses after every single change)
_su("for(const c of cr(e)){const want=has(c,'k')?1:","try{suiSettle(e,LETHAL)}catch(x){}for(const c of cr(e)){const want=aiTr(e)=='sfeast'&&!G.boss?c.def:has(c,'k')?1:")
_SU_JS=r"""
/* ---- patch_suitors ---- */
Object.assign(D,{
 sfeast:['The Endless Feast',1,'E',0,0,'w','','🍖','W'],
 ysuit:['Young Suitor',0,'C',1,1,'','','🍷','W',1],
 slord:['Lord of Dulichium',2,'C',1,3,'','','🏛️','W',1],
 santin:['Antinous',1,'C',1,3,'','','🐍','W',2],
 seury:['Eurymachus',1,'C',1,1,'','','🎭','W',1],
 smaid:['Disloyal Maid',1,'C',1,2,'','','🕯️','W',1],
 sirus:['Irus',1,'C',1,4,'','','🍗','W',1],
 smelan:['Melanthius',1,'C',1,1,'','','🐐','W',1],
 sarms:['Stolen Arms',1,'A',0,0,'','Equip ◆1: the army member wearing it gets +3/+1 and has Range.','🔱','W'],
 slaer:['Shield of Laertes',1,'A',0,0,'','Equip ◆1: the army member wearing it gets +1/+3.','🛡️','W'],
 smast:['Masters of the Hall',1,'E',0,0,'','','🪑','W'],
 sround:['Another Round',0,'S',0,0,'','','🏺','W'],
 sambush:['Ambush at Sea',0,'S',0,0,'','','⛵','W']});
TOKE.push('ysuit','slaer');
Object.assign(LORE,{sfeast:'Opening trump',ysuit:'Suitor',slord:'Suitor',santin:'Ringleader of the suitors',seury:'Suitor',smaid:'Maid of the hall',sirus:'Beggar of Ithaca',smelan:'Goatherd',sarms:'Item',slaer:'Item',smast:'Modifier',sround:'Spell',sambush:'Spell'});
Object.assign(RAR,{ysuit:'C',slord:'U',santin:'R',seury:'R',smaid:'C',sirus:'U',smelan:'U',sarms:'U',slaer:'U',smast:'U',sround:'C',sambush:'C',sfeast:'R'});
AMU.sarms={eq:1,p:3,h:1,k:'a'};AMU.slaer={eq:1,p:1,h:3};
const suTable=s=>cr(s).length+cr(s).filter(x=>isId(x,'sirus')).length;
const suBite=s=>Math.floor(suTable(s)/2);
F('sfeast',{t:'Ward. At the start of your turn, your opponent loses 1 life for every 2 army members you have.',
 ai:()=>({s:200})/* the plan hangs on it: always first */,
 up:(s,o)=>{const n=suBite(s);if(n<=0)return;o.life-=n;log('The suitors feast on: '+(o===G.p?'you lose ':G.e.nm+' lose ')+n+' life.')}});
TRC.sfeast=s=>'At the table: '+suTable(s)+'. The next feast takes '+suBite(s)+' life.';try{TRCN.sfeast='at the table'}catch(e){}
F('ysuit',{tag:'suit'});
F('slord',{tag:'suit',ev:3,t:'At the start of your turn, a Young Suitor (1/1) joins your army.',up:s=>{if(fSum(s,'ysuit',1))log('Another suitor joins the feast.')}});
F('santin',{tag:'suit',ev:2,t:'Whenever another army member joins your army, he gets +1/+1 permanently.',allyEnter:(s,o,c)=>{c.pa++;c.pd++;log('Antinous grows bolder: +1/+1.')}});
F('seury',{tag:'suit',t:'When he enters, a Young Suitor (1/1) joins your army.',etb:s=>{fSum(s,'ysuit',1)}});
F('smaid',{tag:'suit',ev:1,t:'When she enters, draw a card. The first time you offer an army member each turn, draw a card.',etb:s=>draw(s,1)});
{const _o=offer;offer=function(s,c){let n=0;try{if(isC(c)&&s.suOf!==hfTk()){s.suOf=hfTk();n=cr(s).filter(x=>isId(x,'smaid')).length}}catch(e){}
 const r=_o.apply(this,arguments);if(n){draw(s,n);log('The maid carries tales: '+(s===G.p?'you draw':'they draw')+(n>1?' '+n+' cards.':' a card.'))}return r}}
F('sirus',{tag:'suit',t:'The Endless Feast counts him as two army members.'});
F('smelan',{tag:'suit',t:'He enters wearing the Shield of Laertes (+1/+3).',etb:(s,o,c)=>{const a=mk('slaer');enter(s,a);a.on=c.u;log('Melanthius comes from the storeroom with the Shield of Laertes.')}});
F('smast',{t:'Your Young Suitors get +1/+1.',aura:x=>isC(x)&&x.id=='ysuit'?[1,1]:[0,0],ai:s=>{const n=fCnt(s,'ysuit');return n?{s:14+4*n}:fCnt(s,'slord')?{s:12}:null}});
F('sround',{c:0,t:'Gain 1 mana for every 2 army members you have.',ai:()=>null/* cast by suiAct, once the table is as full as it gets */,
 fx:s=>{const n=Math.floor(cr(s).length/2);s.mana+=n;log(s.nm+' call for another round: +'+n+' mana.')}});
F('sambush',{c:0,t:'Deal 2 damage to target army member.',fx:(s,o,t)=>{t.dmg+=2},
 ai:(s,o)=>{const L=fTg(o).filter(x=>fHp(x)<=2);const v=x=>ev(x)+(has(x,'f')?2:0);const t=L.sort((a,b)=>v(b)-v(a))[0];return t&&ev(t)>=2.4?{s:30+ev(t),t}:null}});
/* bodies: Antinous before anyone, so he counts every arrival */
const suPr={santin:60,slord:50,smaid:48,seury:46,smelan:42,sirus:40};
for(const k in suPr)FOE[k].ai=s=>fRoom(s)?{s:suPr[k]+(k=='sirus'&&cr(s).length>=2?8:0)+(k=='smaid'&&s.hand.length<=2?6:0)}:null;
F('sarms',{c:1,t:D.sarms[6],ai:s=>{const free=s.bf.filter(x=>AMU[x.id]&&!x.on&&!x.ren).length;if(free||!cr(s).length)return null;return{s:suFly(s)?44:10}}});

/* ---------- the plan ---------- */
/* the player has fliers we can't block */
function suFly(e){const p=oppOf(e),n=cr(p).filter(x=>has(x,'f')&&pwr(x)>0).length;return Math.max(0,n-cr(e).filter(x=>!x.tap&&(has(x,'a')||has(x,'f'))).length)}
/* who can go: a plain Young Suitor first, then a spent Eurymachus; never Antinous, a Lord, a Maid, Irus or anyone holding an item */
function suSpare(e){return cr(e).filter(x=>(x.id=='ysuit'||x.id=='seury')&&!amOf(x).length).sort((a,b)=>(a.id=='ysuit'?0:1)-(b.id=='ysuit'?0:1)||fHp(a)-fHp(b)||(a.sick?0:1)-(b.sick?0:1))[0]}
function suSafe(e,t){const p=G.p,A=cr(p).filter(c=>!has(c,'k')&&pw(c)>0&&!(c.tap&&c.frz));return combatEval(A,cr(e).filter(b=>b!==t&&!b.tap),e.life,{}).dmg<e.life}
function suWear1(e){const a=e.bf.find(x=>(x.id=='sarms'||x.id=='slaer')&&!x.on);return a&&cr(e).some(x=>!amOf(x).length)?a:null}
function suiAct(e){const H=e.hand,n=cr(e).length,room=n<AM(),body=H.filter(x=>D[x.id][2]=='C'&&FOE[x.id]).sort((a,b)=>(suPr[b.id]||0)-(suPr[a.id]||0));
 if(room&&body.some(x=>cost(x)<=e.mana))return 0;
 const m=H.find(x=>x.id=='smast'),ar=H.find(x=>x.id=='sarms'),w=suWear1(e);
 /* what more mana would buy right now */
 const uses=[];if(body[0])body.forEach(b=>uses.push(cost(b)));if(m&&fCnt(e,'ysuit'))uses.push(cost(m));if(w)uses.push(eqCost(w,e));if(ar&&!w)uses.push(cost(ar)+1);
 const gap=uses.filter(c=>c>e.mana).sort((a,b)=>a-b)[0];
 /* Another Round while the table is as full as it gets, before anyone is offered */
 const r=H.find(x=>x.id=='sround'),g=Math.floor(n/2);
 if(r&&g&&gap&&gap<=e.mana+g){e.hand=H.filter(x=>x!==r);log(e.nm+' plays '+D.sround[0]+'.');FX.sround(e,G.p);bury(e,r);return 1}
 const t=suSpare(e);if(!t||e._ro>=4)return 0;
 const go=c=>{e._ro++;offer(e,t);if(c)G.eForce=c;return 1};
 /* trade a Young Suitor for a better body: the table stays just as full (one offering must be enough) */
 const b=body.find(x=>cost(x)<=e.mana+sv(t));if(b)return go(b);
 /* a spare seat: leaving doesn't weaken the feast */
 if(n<4||Math.floor((suTable(e)-1)/2)<suBite(e)||!suSafe(e,t))return 0;
 const maid=cr(e).some(x=>isId(x,'smaid'))&&e.suOf!==hfTk(),seat=n>=AM()&&fCnt(e,'slord')>0;
 if(maid||seat||(gap&&gap<=e.mana+sv(t)))return go();return 0}
AIDK.sfeast={agg:0,d:1,k:1,l:1.4,fod:[],nosalv:['ysuit','santin','slord','smaid','sirus'],want:e=>[],always:suiAct};
/* who would attack if everyone stood up */
function suPlan(e,p){const was=cr(e).map(c=>[c,c.def]);for(const c of cr(e))if(!c.sw)c.def=0;try{const r=attackPlan(e,p);return r&&r.S?r.S.slice():[]}finally{was.forEach(([c,d])=>{c.def=d})}}
/* stances: whoever attacks stands up, everyone else digs in (+2 health), all in one go */
function suiSettle(e,lethal){if(aiTr(e)!='sfeast'||G.boss)return;const p=G.p,S=lethal?cr(e).filter(c=>!c.tap&&!c.sick&&pwr(c)>0):suPlan(e,p);let n=0;
 for(const c of cr(e)){const w=S.includes(c)?0:1;if(!!c.def!=!!w&&!c.sw&&!(w&&c.att)&&!c.forced)if(!stance(e,c))n+=w}
 if(n)log('The suitors settle in: '+n+(n>1?' take':' takes')+' defense form.')}
/* arms: win now > someone who can reach a flier > whoever it lets attack > Antinous > the sturdiest */
function suiWear(e){const p=G.p;let k=0;for(const a of e.bf.filter(x=>(x.id=='sarms'||x.id=='slaer')&&!x.on)){if(e.mana<eqCost(a,e))break;
 const L=cr(e).filter(x=>!amOf(x).some(y=>y.id==a.id));if(!L.length)break;const rd=L.filter(x=>!x.tap&&!x.sick&&!x.sw),B=cr(p).filter(b=>!b.tap&&!has(b,'n'));let t=null;
 const all=()=>cr(e).filter(x=>!x.tap&&!x.sick&&pwr(x)>0);
 for(const x of rd){a.on=x.u;const win=combatEval(all(),B,p.life,{}).dmg>=p.life;a.on=0;if(win){t=x;break}}
 if(!t&&a.id=='sarms'&&suFly(e))t=L.filter(x=>!x.tap&&!has(x,'a')&&x.id!='slord').sort((x,y)=>(x.id=='santin'?1:0)-(y.id=='santin'?1:0)||fHp(y)-fHp(x))[0];
 if(!t){const C=[];for(const x of rd){a.on=x.u;if(suPlan(e,p).includes(x))C.push(x);a.on=0}t=C.sort((x,y)=>(y.id=='santin'?1:0)-(x.id=='santin'?1:0)||(x.id=='slord'?1:0)-(y.id=='slord'?1:0)||fHp(y)-fHp(x))[0]}
 if(!t)t=L.find(x=>x.id=='santin')||L.filter(x=>!x.tap).sort((x,y)=>fHp(y)-fHp(x))[0];
 if(!t||thWear(a,t,e))break;k++}return k}
{const _w=thEnemyWear;thEnemyWear=function(e,early){if(aiTr(e)=='sfeast'&&!early&&!G.boss){let n=0;try{n=suiWear(e)}catch(x){}return n+(_w.apply(this,arguments)||0)}return _w.apply(this,arguments)}}

/* ---------- the opponent ---------- */
Object.assign(LB.cards,{
 sfeast:"They slaughter his oxen, his sheep and his fat goats, and drink his dark wine as if it had no end. Three years of it, and no one to stop them.",
 ysuit:"Young, rich and idle. He has never met Odysseus and is quite sure he never will.",
 slord:"Dulichium sent fifty-two suitors, more than any other island, and every one of them brought an appetite.",
 santin:"The loudest voice in the hall and the first to die in it. The arrow found his throat as he lifted his cup.",
 seury:"He swears to Penelope that no man will ever touch her son, and plots the boy's murder as he says it.",
 smaid:"For three years Penelope wove a shroud by day and unpicked it by night, until one of her own maids told the suitors.",
 sirus:"A beggar known all over Ithaca for his bottomless belly. He was big to look at, but there was no strength in him.",
 smelan:"The goatherd kicked a beggar on the road and never asked his name. Later he crept to the storeroom to arm the suitors.",
 sarms:"Telemachus left the storeroom door ajar. It was his one mistake that day, and Melanthius found it.",
 slaer:"The shield old Laertes carried when he was young. It had lain so long that the stitching on its straps had rotted.",
 smast:"They give orders to his servants, sleep with his maids and argue over which of them will have his bed.",
 sround:"The heralds mix the wine, the boys carve the meat, and no one asks whose it is.",
 sambush:"Twenty men in a fast ship lay in wait off the rocks of Asteris, to catch Telemachus on his way home."});
{const x=fFoe('The Phaeacians');if(x){const old=x.n;x.n='The Suitors';x.ic='🍖';x.l=13;x.mt='sfeast';x.bg=['#1c0f0a','#7a4a22'];
 x.hint="The hall keeps filling, and every guest eats what's yours. Throw out the lords who bring them.";
 x.lore=LB.foes[x.n]="Odysseus has been gone for twenty years, and everyone believes he is dead. More than a hundred young nobles have moved into his hall on Ithaca, each wanting to marry Penelope and take his place. They slaughter his herds, drink his wine and plot to murder his son. Penelope held them off for three years: she would choose, she said, when her weaving was done, and every night she unpicked what she had woven. Now the trick is found out and the feast goes on, louder every day. They do not need to beat anyone. They only need to stay.";
 /* their own art: fight background, pre-fight figure, portrait and moods, card back (music and voice still to come) */
 try{SCN[x.n]={id:'suitors',bg:x.bg}}catch(e){}try{FIG[x.n]='suitors'}catch(e){}try{FFH.suitors=[33,18,.22]}catch(e){}try{FMOOD.add('suitors')}catch(e){}try{ENBX.add('suitors')}catch(e){}}}
DK('The Suitors',{d:'sround:2,sambush,santin:2,seury,smaid:2,sirus,smelan,sarms:3,smast:2,slord:3'});
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_SU_JS+out[_i:]
