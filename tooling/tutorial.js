/* ===== v106-107: tutorial (lessons for every hero) and first-time tips for runs ===== */
const TUTK='myth_tut_done',TIPK='myth_tips',TIPSEEN='myth_tips_seen';
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const tutDone=()=>{let d=[];try{d=JSON.parse(lsGet(TUTK,'[]'))}catch(e){}if(!Array.isArray(d))d=[];
 /* v107: lessons are saved by id; older saves stored numeric indices (0-3 = Odysseus lessons, 9 = the journey) */
 return d.map(x=>x===9?'journey':typeof x=='number'?'ody'+(x+1):x)};
const tutMark=id=>{const d=tutDone();if(!d.includes(id)){d.push(id);lsSet(TUTK,JSON.stringify(d))}};
const TUTH=['ody','odin','wukong','thoth'];
const tutOf=h=>TUT.map((L,i)=>[L,i]).filter(([L])=>(L.h||'ody')==h);
const handU=id=>{const c=G.p&&G.p.hand.find(x=>x.id==id);return c?c.u:0};
const bfU=id=>{const c=G.p&&G.p.bf.find(x=>x.id==id);return c?c.u:0};
const inGy=id=>!!(G.p&&G.p.gy.some(x=>x.id==id));
const onBf=id=>!!(G.p&&G.p.bf.some(x=>x.id==id));
const hiHand=id=>()=>{const u=handU(id);return u?`.hand .cd[data-z="h:${u}"]`:''};
const hiBf=id=>()=>{const u=bfU(id);return u?`.fp .cd[data-z="p:${u}"]`:''};

/* v113: deeper lessons. Each one runs 3-4 turns and shows its idea two or three ways, still scripted to a win:
   every step names the one action the guide asks for (k), so the game can tell when it is done and tutAuto can
   follow the guide exactly. Tutorial opponents play one card a turn: their training cards cost 2. */
Object.assign(D,{
 tdum:['Training Dummy',2,'C',0,2,'n','A straw target. It can\'t attack or block.','🎯','N',1],
 tblk:['Shield Dummy',2,'C',0,3,'','A straw target that blocks.','🛡️','N',1],
 tbrute:['Straw Brute',2,'C',3,3,'nh','It charges in every turn and can\'t block.','🪓','N',1],
 tspear:['Straw Spearman',2,'C',3,1,'nh','It charges in every turn and can\'t block.','🗡️','N',1],
 tgiant:['Clay Giant',2,'C',2,6,'k','A Sentinel: it only blocks.','🗿','N',2]});
Object.assign(LORE,{tdum:'Training dummy',tblk:'Training dummy',tbrute:'Training dummy',tspear:'Training dummy',tgiant:'Training dummy'});
ENTD.tbrute=(s,c)=>{c.forced=1};ENTD.tspear=(s,c)=>{c.forced=1};
const tMatch=(c,id)=>id=='@ren'?!!c.ren:id=='@ba'?c.part=='ba':id=='@ka'?c.part=='ka':id=='@akh'?!!c.akh:c.id==id;
const handU2=id=>{const c=G.p&&G.p.hand.find(x=>tMatch(x,id));return c?c.u:0};
const hiHand2=id=>()=>{const u=handU2(id);return u?`.hand .cd[data-z="h:${u}"]`:''};
const bfAll=id=>G.p?G.p.bf.filter(x=>tMatch(x,id)):[];
const cntIn=(L,id)=>L.filter(x=>tMatch(x,id)).length;
const S={
 info:(m,hi)=>({k:'info',m,hi,next:1}),
 play:(id,m,tgt)=>({k:'play',id,tgt,m,noEnd:1}),
 /* ids: 'corsair', or ['spear','mraid:hurt'] to attack that tapped enemy */
 atk:(ids,m,x)=>({k:'atk',ids,m,noEnd:1,...x}),
 atkall:(m,x)=>({k:'atk',ids:[],all:1,m,noEnd:1,...x}),
 hover:(id,m,mt)=>({k:'hover',id,m,mt,next:1}),
 end:(m,blk,q,x)=>({k:'end',m,blk,q,...x}),
 offer:(id,m)=>({k:'offer',id,m,noEnd:1}),
 bp:m=>({k:'bp',m,noEnd:1}),
 stance:(id,want,m)=>({k:'stance',id,want,m,noEnd:1}),
 speak:m=>({k:'speak',m,noEnd:1}),
 equip:(id,tgt,m)=>({k:'equip',id,tgt,m,noEnd:1})};
function tutHi(s){if(s.hi)return typeof s.hi=='function'?s.hi():s.hi;
 if(s.k=='play'){const L=[hiHand2(s.id)()];if((G.mode||G.pend)&&s.tgt){if(s.tgt=='ef')L.push('.eh .hp');else if(s.tgt.startsWith('e:'))L.push('.fe .cd');else L.push('.fp .cd')}return L.filter(Boolean).join(',')}
 if(s.k=='atk'){const L=s.ids.map(id=>bfAll(id).map(c=>`.fp .cd[data-z="p:${c.u}"]`).join(',')).filter(Boolean);L.push('[data-b="atk"]','[data-b="res"]');return L.join(',')}
 if(s.k=='end')return G.phase=='blockP'?['.fp .cd','.fe .cd','[data-b="res"]',s.q?hiHand2(s.q)():''].filter(Boolean).join(','):'[data-b="end"]';
 if(s.k=='offer'){const u=bfU(s.id);return u?`.fp .ob[data-z="o:${u}"]`:''}
 if(s.k=='bp')return'[data-b="bp"]';
 if(s.k=='stance')return bfAll(s.id).filter(c=>!!c.def!=!!s.want).map(c=>`.fp .sb[data-z="s:${c.u}"]`).join(',');
 if(s.k=='speak')return'.fp .spk';
 if(s.k=='fin')return!G.atkd&&cr(G.p).some(canAtk)?'[data-b="atkall"],[data-b="res"]':'[data-b="end"]';
 if(s.k=='equip'){const a=G.p.bf.find(x=>tMatch(x,s.id)&&!x.on);if(!a)return'';if(G.mode)return bfAll(s.tgt).map(c=>`.fp .cd[data-z="p:${c.u}"]`).join(',');return`.fp .cd[data-z="p:${a.u}"]`}return''}
function tutSnap(){const p=G.p,t=G.tut;t.si=t.s;t.sn={t:G.turn,h:{},b:{},bp:p.bp||0,spk:p.spk||0,ren:p.bf.filter(c=>c.ren&&!c.on).length};p.hand.forEach(c=>{t.sn.h[c.id]=(t.sn.h[c.id]||0)+1});p.bf.forEach(c=>{t.sn.b[c.id]=(t.sn.b[c.id]||0)+1})}
function tutIsDone(s){const p=G.p,n=G.tut.sn;if(s.done)return s.done();if(s.k=='fin')return false;
 switch(s.k){case'play':return(s.id=='@ren'?cntIn(p.hand,'@ren')<n.ren:cntIn(p.hand,s.id)<(n.h[s.id]||0))&&!G.mode&&!G.pend;
  case'atk':return!!G.atkd&&!G.cmb&&G.phase=='main';
  case'end':return G.turn>n.t&&G.phase=='main';
  case'offer':return cntIn(p.bf,s.id)<(n.b[s.id]||0);
  case'bp':return(p.bp||0)>n.bp;
  case'stance':{const L=bfAll(s.id);return L.length>0&&L.every(c=>!!c.def==!!s.want)}
  case'speak':return(p.spk||0)>(n.spk||0);
  case'equip':return p.bf.some(x=>tMatch(x,s.id)&&x.on&&(!s.tgt||tMatch(p.bf.find(y=>y.u==x.on)||{},s.tgt)))}return false}
/* the guide, followed exactly (tests) */
function tutTarget(t){const e=G.e,p=G.p;if(!t)return;if(t=='ef')return hd0('ef');const [k,id]=t.split(':');const L=(k=='e'?e:p).bf.filter(x=>tMatch(x,id));const c=L.find(x=>!x.tap)||L[0];if(c)hd0(k+':'+c.u)}
function tutAuto(){const s=tutStep();if(!s||G.phase!='main')return;
 if(s.next)return bt('tutnext');
 if(s.k=='play'){const u=handU2(s.id);if(!u)return;hd0('h:'+u);if(G.mode||G.pend)tutTarget(s.tgt);return}
 if(s.k=='atk'){const used=new Set();G.sel=[];s.ids.forEach(id=>{const c=G.p.bf.find(x=>tMatch(x,id)&&!used.has(x.u)&&canAtk(x));if(c){used.add(c.u);G.sel.push(c.u)}});bt('atk');if(G.phase=='dmgP')bt('res');return}
 if(s.k=='end')return bt('end');
 if(s.k=='fin'){if(!G.atkd&&cr(G.p).some(canAtk)){bt('atkall');if(G.phase=='dmgP')bt('res')}else bt('end');return}
 if(s.k=='offer')return hd0('o:'+bfU(s.id));
 if(s.k=='bp')return bt('bp');
 if(s.k=='stance'){const c=bfAll(s.id).find(x=>!!x.def!=!!s.want);if(c)hd0('s:'+c.u);return}
 if(s.k=='speak'){const c=G.p.bf.find(x=>canSpeak(x));if(c)hd0('spk:'+c.u);return}
 if(s.k=='equip'){const a=G.p.bf.find(x=>tMatch(x,s.id)&&!x.on);if(a){hd0('p:'+a.u);if(G.mode)tutTarget('p:'+s.tgt)}}}
function tutAutoBlock(){const s=tutStep();if(G.phase!='blockP')return;const used=new Set();
 ((s&&s.blk)||[]).forEach(([mine,theirs])=>{const b=G.p.bf.find(x=>x.id==mine&&!used.has(x.u)&&!x.tap);const a=G.cmb.atk.map(u=>G.e.bf.find(x=>x.u==u)).find(x=>x&&x.id==theirs&&!Object.keys(G.cmb.blk).includes(String(x.u)));if(b&&a){used.add(b.u);hd0('p:'+b.u);hd0('e:'+a.u)}});
 if(s&&s.q){const u=handU2(s.q);if(u){hd0('h:'+u);if(G.mode)tutTarget(s.qt)}}bt('res')}
const DUMMIES=Array(10).fill('tdum');
const TUT=[
/* Three lessons for each hero (Ben, Dec 26 2026): two short ones, then one long fight that uses all three archetypes.
   Only Odysseus teaches the basics. Every enemy follows `foe`, turn by turn (tutguide.js), with cards the game already has.
   A step's extra texts: em while the enemy plays, bm while the player blocks, rm while blocks are set on the player's attack.
   'mraid:hurt' / ':fresh' = that card with / without damage on it; ':free' = an attacker that is going for the player's life. */
/* ---------------- Odysseus ---------------- */
{id:'ody1',h:'ody',t:'The basics',sub:'Mana, attacking, blocking and offerings.',ename:'Cicone Scouts',eic:'🎯',elife:20,ebg:['#0b1820','#1d4452'],
 deck:['spear','corsair','ox','pent','sailor','argus','sailor','sailor'],edeck:['mraid','mskirm','cherd','mraid','mskirm','mraid','cherd','mraid'],
 foe:{1:{play:['mraid'],atk:['mraid']},2:{play:['mskirm'],atk:['mskirm','mraid']}},
 steps:[
 S.info('Two armies fight. <b>Bring the enemy\'s life to 0</b> (top left) to win. You both have <b>20 life</b>.','.eh .hp,.me .hp'),
 S.info('Each turn you draw a card and get <b>2 mana</b>. A card\'s cost is in its top-right corner.','.me .orb'),
 S.hover('corsair','<b>Rest your mouse on a card</b> to see what its words mean. Try the Cicone Corsair.','<b>Tap a card</b> to see it up close and read what its words mean. Then tap the <b>big card</b> to play it or pick it.'),
 S.play('spear','This is an <b>army member</b>. <b>1/3</b> means 1 power and 3 health.'),
 S.play('corsair','New army members can\'t attack until your next turn. The Corsair has <b>Charge</b>, so it can attack right away.'),
 S.atk(['corsair'],'Nothing is there to block, so it hits the enemy\'s life. <b>Ruthless</b>: +1 power when it attacks.',{rm:'No blockers. The Corsair will deal 3.'}),
 S.info('Attacking <b>taps</b> an army member: it stays turned sideways until your next turn. While tapped it <b>can\'t block</b>.',hiBf('corsair')),
 S.end('You have no mana and no attackers left, so end your turn.',[['spear','mraid']],0,{em:'The Cicones send in a Raider. It has Charge too.',
  bm:'The Raider attacks you. Your Spearman is untapped, so it can <b>block</b>.'}),
 S.info('The Spearman took the hit instead of you. <b>Damage stays</b>: it has 1 health left, and it won\'t heal between turns.',hiBf('spear')),
 S.play('ox','You have 2 mana again. The <b>coin</b> on an army member is what the gods pay when you <b>offer</b> it. The Ox is worth 3. Keep it for next turn.'),
 S.play('sailor','Another attacker for next turn.'),
 S.atk(['corsair'],'Their Raider is tapped, so nothing can block the Corsair.',{rm:'No blockers. 3 more damage.'}),
 S.end('Let the enemy take their turn.',[],0,{em:'A Skirmisher joins the Raider: 3 power, and it has Charge.',bm:'You can block, but you don\'t have to. You have plenty of life, and your army is worth more alive. Let them hit you.'}),
 S.offer('ox','You took 5. Now hit back. <b>Penthesilea</b> costs 3 and you have 2 mana, so <b>offer</b> the Ox: it dies, and you get 3 mana.'),
 S.play('pent','5 mana! Penthesilea gives Charge and +1 power to your army members with <b>Ruthless</b>.'),
 S.atk(['pent','corsair','sailor'],'Both their army members attacked, so both are tapped. Nothing can stop you.',{rm:'6, 4 and 4: exactly the 14 life they have left.'})]},
{id:'ody2',h:'ody',t:'Winning fights',sub:'Tapped targets, defense form, quick spells and Flying.',ename:'Cicone Scouts',eic:'🎯',elife:7,ebg:['#1a1406','#6a5a2a'],
 deck:['spear','sailor','pegasus','aegis','sailor','fury','sailor','sailor','sailor'],edeck:['mraid','mraid','mskirm','cherd','mraid','cherd','mskirm','mraid'],
 foe:{1:{play:['mraid','mraid'],atk:['mraid','mraid']},2:{play:['mskirm','cherd'],atk:[['mskirm','sailor']]},3:{play:['cherd'],atk:['mskirm']}},
 steps:[
 S.info('You know the basics. This lesson shows how fights are really won, starting with how to kill their army without losing yours.'),
 S.play('spear','Set up your army first.'),
 S.play('sailor','A second one.'),
 S.end('Neither has Charge, so they can\'t attack yet.',[['spear','mraid']],0,{em:'Two Raiders charge in.',bm:'Block one Raider with the <b>Spearman</b>. The other one hits you for 2.'}),
 S.atk([['spear','mraid:hurt'],['sailor','mraid:fresh']],'Both Raiders attacked, so both are tapped. <b>You can attack tapped army members</b>, and they don\'t hit back. Your attackers deal 1 less damage to them (at least 1).',{rm:'The Spearman deals 1 and the Sailor deals 2: enough to kill both.'}),
 S.info('Both Raiders are dead. The Spearman\'s earlier hit helped, because <b>damage stays</b>. You get <b>one combat per turn</b>, so always pick every attacker first.'),
 S.play('pegasus','Pegasus is <b>Flying</b>: only flyers, and army members with Range, can block it.'),
 S.end('Now your own attackers are tapped, so the enemy can do the same to you.',[],0,{em:'A Skirmisher (3/3) charges in, and a Herdsman stays home to block.',bm:'The Skirmisher attacks your <b>tapped Sailor</b>. Pegasus could step in, but 3 damage would kill it.'}),
 S.stance('spear',1,'The Sailor is dead. Guard yourself: in <b>defense form</b> an army member can\'t attack, but it gets <b>+2 health</b>. The Spearman\'s <b>Phalanx</b> adds +2 power.'),
 S.atk(['pegasus'],'The Herdsman is ready to block, but he <b>can\'t reach a flyer</b>.',{rm:'No block. Pegasus deals 2.'}),
 S.end('Keep your mana. <b>Aegis Blessing</b> is a <b>quick spell</b>: you can cast it during their attack.',[['spear','mskirm']],'aegis',{qt:'p:spear',em:'The Skirmisher is coming back.',bm:'Block with the Spearman. The Skirmisher deals 3 and would kill it, so cast <b>Aegis Blessing</b> on it: +2/+2 this turn.'}),
 S.info('The Spearman lived and the Skirmisher died. Aegis Blessing also drew you a card.',hiBf('spear')),
 S.play('fury','They have 5 life left and only ground blockers. <b>Fury of Ares</b> gives +3 power this turn.','p:pegasus'),
 S.atk(['pegasus'],'Fly over them and finish it.',{rm:'No block. 5 damage.'})]},
{id:'ody3',h:'ody',t:'Raiders, Phalanx, Offerings',sub:'The long fight: all three of Odysseus\'s archetypes.',ename:'Cicone Raiders',eic:'🎯',elife:18,ebg:['#0b1820','#1d4452'],
 deck:['corsair','spear','thess','drill','argus','peltast','ox','achil','testudo','horde','sailor','sailor'],
 edeck:['mraid','mraid','mskirm','mraid','cherd','mskirm','mraid','mskirm','cherd','mraid','mskirm','mraid'],
 foe:{1:{play:['mraid','mraid'],atk:[['mraid','corsair'],'mraid']},
  2:{play:['mskirm'],atk:[['mskirm','thess']]},
  3:{play:['mraid'],atk:['mskirm','mraid']},
  4:{play:['mskirm','cherd'],atk:[]},
  5:{blk:{achil:'mskirm',peltast:'cherd'}}},
 steps:[
 S.info('Odysseus has three <b>archetypes</b>: groups of cards built to work together. <b>Raiders</b> strike fast, <b>Phalanx</b> holds the line, and <b>Offerings</b> pay for the big cards. Hover a card to see its archetype.'),
 S.play('corsair','<b>Raiders</b> first. They are cheap, with <b>Charge</b> (attack at once) and <b>Ruthless</b> (+1 power when they attack).'),
 S.play('spear','The Spearman stays back to guard you.'),
 S.atk(['corsair'],'Hit them before they have any blockers.',{rm:'No blockers. The Corsair will deal 3.'}),
 S.end('Your Corsair is tapped now. That is the price of attacking.',[['spear','mraid:free']],0,{em:'The Cicones send in two Raiders of their own.',
  bm:'One Raider attacks your <b>tapped Corsair</b>, the other attacks you. <b>Block</b> that one with the Spearman.'}),
 S.info('The Corsair is dead, but it did its job. The Spearman has 1 health left, because <b>damage stays</b>.',hiBf('spear')),
 S.play('thess','Both enemy Raiders are <b>tapped</b>. The Thessalian Rider has Charge, so strike back right away.'),
 S.atk([['spear','mraid:hurt'],['thess','mraid:fresh']],'<b>Attack the tapped Raiders.</b> They can\'t hit back.',{rm:'The Spearman deals 1 and the Rider deals 2: enough to kill both.'}),
 S.end('Both your attackers are tapped, so they are in danger too.',[],0,{em:'A Cicone Skirmisher joins them: 3/3 with Charge.',bm:'The Skirmisher attacks your <b>tapped Rider</b>. Your whole army is tapped, so nobody can block.'}),
 S.stance('spear',1,'The Rider is dead. Time for the <b>Phalanx</b>. In defense form an army member gets +2 health, and <b>Phalanx</b> adds <b>+2 power</b>.'),
 S.play('peltast','The Peltast is Phalanx too. Two shields are better than one.'),
 S.stance('peltast',1,'Put it in defense form as well.'),
 S.play('drill','Phalanx cards strengthen the whole line. <b>Phalanx Drill</b>: +1/+1 for good on each of them, and you draw a card.'),
 S.end('The line is ready. Let them come.',[['spear','mskirm'],['peltast','mraid']],0,{em:'Another Raider joins the Skirmisher.',bm:'Block both: the <b>Spearman</b> takes the Skirmisher and the <b>Peltast</b> takes the Raider.'}),
 S.info('Both attackers died on your shields, and you lost nobody. That is what Phalanx is for.'),
 S.play('argus','Now <b>Offerings</b>. You drew Achilles, but he costs 3 and you have 2 mana.'),
 S.offer('argus','Many Offering cards do something when they are offered or die. <b>Argus</b> gives 1 mana and draws you a card.'),
 S.play('ox','The <b>Ox</b> costs 1 and is worth 3.'),
 S.offer('ox','Small army members become big mana.'),
 S.play('achil','<b>Achilles</b>: 6 power, 5 health and <b>Bulldoze</b>. When he is blocked, the damage left over hits the enemy\'s life.'),
 S.end('He can attack next turn. Your Phalanx keeps you safe until then.',[],0,{em:'Nobody wants to run into Achilles. They stay home to block.'}),
 S.play('testudo','The best decks mix archetypes. <b>Testudo</b>: your Phalanx in defense form can <b>attack</b> this turn and keep the bonus.'),
 S.play('horde','And a Raider card on top. <b>Charge of the Amazons</b>: +3 power for everyone, +4 for those with Ruthless.'),
 S.atkall('Everyone attacks together. Finish it.',{rm:'A Skirmisher blocks Achilles, but he deals 11 and <b>Bulldoze</b> sends 8 through. The Spearman adds 7.'})]},
/* ---------------- Odin ---------------- */
{id:'odin1',h:'odin',t:'Blood and Rage',sub:'Pay life for mana, and hit harder the more you bleed.',ename:'Flame Raiders',eic:'🔥',elife:20,ebg:['#0a1220','#2a3a5a'],
 deck:['fjrd','hird','oath','bsrk','wulf','thrl','hird'],edeck:['ember','fraid','ember','ember','fraid','ember'],
 foe:{1:{play:['ember'],atk:['ember']},2:{play:['ember','fraid'],atk:[['ember','fjrd'],'ember','fraid']}},
 steps:[
 S.info('Odin\'s life is a resource. Each life you lose adds 1 <b>Rage</b>. At 3 Rage you are <b>Wounded</b>, and many of your cards get stronger.','.me .hp'),
 S.bp('<b>Blood price</b>: once a turn, pay 2 life for 1 more mana.'),
 S.play('fjrd','You have 3 mana now. The Fjord Raider has Charge.'),
 S.play('hird','The <b>Hirdman</b> gets +1/+1 while you are Wounded.'),
 S.atk(['fjrd'],'Hit them first.',{rm:'No blockers. 3 damage.'}),
 S.end('At the end of your turn your Rage drops by 3, so you have to keep bleeding.',[],0,{em:'An Ember Sprite charges in.',bm:'Don\'t block. For Odin, being hit is useful: it adds <b>Rage</b>.'}),
 S.bp('You took 2, so you have 2 Rage. Pay again to get past 3.'),
 S.info('<b>Wounded!</b> Look at the Hirdman: 3/2 now. Rage goes up to 9, and at 6 you are in a <b>Frenzy</b>.',hiBf('hird')),
 S.play('bsrk','The Bear-Shirt Berserker has <b>Battle-rage</b>: +2 power while you are Wounded, +3 in a Frenzy.'),
 S.play('oath','Some cards cost blood too. <b>Carve 2</b> means you also pay 2 life. Blood Oath gives +3/+3 this turn.','p:fjrd'),
 S.atk(['fjrd','hird'],'The Ember Sprite is tapped, so nothing can block.',{rm:'6 and 3: 9 damage.'}),
 S.end('You are at 12 life. That is fine for Odin, as long as the enemy falls first.',[],0,{em:'A Flame Raider and another Ember Sprite charge in.',bm:'One Sprite attacks your <b>tapped Fjord Raider</b>. The other two attack you. Let them through: more Rage.'}),
 S.info('You are at 7 life, and your Rage is 8: a <b>Frenzy</b>. The Berserker is 5/2 now. This is when Odin wins.',hiBf('bsrk')),
 S.atk(['bsrk','hird'],'They all attacked, so nobody is left to block. Finish it.',{rm:'5 and 3, straight at their life.'})]},
{id:'odin2',h:'odin',t:'Runes and the fallen',sub:'Runes stay all fight, and Valhalla\'s dead pay you back.',ename:'Flame Raiders',eic:'🔥',elife:16,ebg:['#0a1622','#3a5a6a'],
 deck:['huscl','fehu','thegn','hird','ruru','gunn','einw','hird','thrl'],edeck:['fraid','ember','ember','fraid','ember','ember'],
 foe:{1:{play:['fraid'],atk:['fraid']},2:{play:['ember'],atk:['ember']},3:{play:['ember'],atk:['ember']}},
 steps:[
 S.info('Odin\'s other two tools: <b>Runes</b>, which stay for the whole fight, and <b>Valhalla</b>, army members that pay you back when they die.'),
 S.bp('Pay the <b>Blood price</b> for a third mana.'),
 S.play('huscl','<b>Valhalla</b> army members do something when they die. The Housecarl deals 3 damage to the enemy, and you gain 2 life.'),
 S.end('Losing him is part of the plan.',[['huscl','fraid']],0,{em:'A Flame Raider (3/3) charges in.',bm:'Block with the <b>Housecarl</b>. Both will die.'}),
 S.info('The Raider is gone, the enemy took 3, and you gained 2 life. That is a good trade.'),
 S.bp('Pay again.'),
 S.play('fehu','<b>Runes</b> stay on the battlefield for the whole fight. <b>Fehu</b> gives you 1 more mana every turn. It has Carve 2.'),
 S.play('thegn','When the <b>Thegn</b> dies, you draw a card and gain 1 life.'),
 S.play('hird','Spend all your mana: with Fehu, any left over costs you 1 life.'),
 S.end('Let them attack.',[['thegn','ember']],0,{em:'An Ember Sprite charges in.',bm:'Block with the <b>Thegn</b>. He is worth more dead.'}),
 S.bp('Fehu gave you 3 mana. Pay for a fourth.'),
 S.play('ruru','<b>Uruz</b>: each time your army member deals combat damage and survives, it gets +1/+1 for good. Runes add up, so play them early.'),
 S.play('gunn','<b>Gunnar</b> brings a 3/3 Einherjar with him.'),
 S.atk(['hird'],'The Hirdman hits, and Uruz makes him grow.',{rm:'No blockers.'}),
 S.end('Gunnar and the Einherjar can attack next turn.',[['ein','ember']],0,{em:'One last Ember Sprite charges in.',bm:'Block with the <b>Einherjar</b>. He will survive, so Uruz makes him grow too.'}),
 S.atkall('Your runes, your Einherjar and everyone still standing. Finish it.',{rm:'No blockers: 4, 3 and 4.'})]},
{id:'odin3',h:'odin',t:'Berserkers, Valhalla, Runes',sub:'The long fight: all three of Odin\'s archetypes.',ename:'Host of Muspelheim',eic:'🔥',elife:50,ebg:['#0a1622','#2a3a4a'],
 deck:['fehu','fjrd','stdb','ygg','bsrk','skld','swan','rage','thrl','hird','thrl','hird'],edeck:['ember','fraid','ember','fraid','ember','fraid','lava','ember'],
 foe:{1:{play:['ember'],atk:[['ember','fjrd']]},2:{play:['fraid'],atk:['fraid']},3:{play:['ember'],atk:[]},4:{play:['ember'],atk:['ember','ember','ember']}},
 steps:[
 S.info('Odin\'s three archetypes: <b>Berserkers</b> get stronger as you bleed, <b>Valhalla</b> pays you when army members die, and <b>Runes</b> make every turn better than the last.'),
 S.bp('Start with the Blood price: 3 mana.'),
 S.play('fehu','<b>Runes</b> are best early. Fehu gives you 1 more mana every turn. Its <b>Carve 2</b> means it costs 2 life to play, which is also 2 Rage.'),
 S.play('fjrd','A <b>Berserker</b> with Charge.'),
 S.atk(['fjrd'],'Strike at once.',{rm:'No blockers. 3 damage.'}),
 S.end('The Fjord Raider is tapped and may die. Remember him: Valhalla brings back the fallen.',[],0,{em:'An Ember Sprite charges in.',bm:'It attacks your <b>tapped Fjord Raider</b>. Nobody can block.'}),
 S.bp('3 mana from Fehu, and a fourth from you.'),
 S.play('stdb','<b>Valhalla</b>: when the Standard-Bearer dies, your other army members get +1/+1 for good and you gain 2 life.'),
 S.play('bsrk','A <b>Berserker</b> next to him, to collect that bonus.'),
 S.end('Now invite the attack.',[['stdb','fraid']],0,{em:'A Flame Raider charges in.',bm:'Block with the <b>Standard-Bearer</b>. He is worth more dead.'}),
 S.info('The Berserker is 3/3 for good now, and you gained 2 life.',hiBf('bsrk')),
 S.bp('Pay again.'),
 S.play('ygg','Another <b>Rune</b>. With Fehu beside it, <b>Yggdrasil</b> gives your whole army <b>+2/+2</b>.'),
 S.play('skld','<b>Valhalla</b> again. The Skald gets +1/+1 for good each time another of your army members dies.'),
 S.atk(['bsrk'],'The Berserker has the fallen and the Runes behind him.',{rm:'The Ember Sprite won\'t block a 5/5.'}),
 S.end('You spent all your mana, as Fehu demands: any left over costs you 1 life.',[],0,{em:'Another Ember Sprite. This time they stay home to block.'}),
 S.play('swan','The dead come back. The <b>Swan-Maiden</b> returns your most expensive fallen army member to your hand. She costs 3, and Fehu already pays for that.'),
 S.end('Don\'t bleed this turn. Let them do it for you.',[],0,{em:'Three Ember Sprites charge in together.',bm:'You could block. But you want <b>Rage</b> for your last turn, and every hit builds it. Let them through.'}),
 S.info('That was 6 damage, so your Rage is 6: a <b>Frenzy</b>. The Berserker is 8/5.','.me .hp'),
 S.bp('The last Blood price, for the mana.'),
 S.play('fjrd','The Fjord Raider is back from the dead, with Charge.'),
 S.play('rage','<b>Berserkergang</b>: +3 power for everyone, +5 while you are Wounded, and <b>+7 in a Frenzy</b>.'),
 S.atkall('Blood, Runes and the dead, all at once.',{rm:'They are all tapped. Nobody can block this.'})]},
/* ---------------- Wukong ---------------- */
{id:'wk1',h:'wukong',t:'Momentum',sub:'Chain different kinds of cards.',ename:'Fire-Wheel Imps',eic:'🔥',elife:13,ebg:['#1a0806','#6a2a12'],
 deck:['wfeint','wmonk','wdart','wsent','wdart','wslip','wbear','wfeint','wdart','wsplit','wrod','wdart','wrod'],edeck:['rimp','rimp','rspr','rimp','rspr','rimp'],
 foe:{1:{play:['rimp','rimp'],atk:['rimp','rimp']},2:{play:['rspr'],atk:[]},3:{blk:{wbear:'rspr'}}},
 steps:[
 S.info('Every card of Wukong\'s is a <b>Strike</b>, a <b>Trick</b> or a <b>Leap</b>. Play a different type than the card before it and you gain 1 <b>Momentum</b>.','.me .cn'),
 S.play('wfeint','A <b>Trick</b>, and it is free. Momentum 1. It also makes your next card cost 1 less.'),
 S.play('wmonk','A <b>Leap</b>, so Momentum 2. It draws you a card too.'),
 S.play('wdart','A <b>Strike</b>: Momentum 3. The first time you reach 3 each turn, you draw a card.','ef'),
 S.play('wsent','Now a guard. The Sentry is a 1/4.'),
 S.end('Momentum goes back to 0 every turn, so use it while you have it.',[['wsent','rimp']],0,{em:'Two Fire-Wheel Imps charge in.',bm:'Block one Imp with the <b>Sentry</b>. The other one hits you for 2.'}),
 S.play('wdart','Build it again. A <b>Strike</b> at the Imp that is left.','e:rimp'),
 S.play('wslip','A <b>Leap</b> that draws a card. Momentum 2.'),
 S.play('wbear','A <b>Strike</b>: Momentum 3. When the Staff-Bearer enters, the enemy takes damage equal to your Momentum (at most 3).'),
 S.atk(['wmonk','wsent'],'Both Imps are dead, so nobody can block.',{rm:'No blockers. 2 damage.'}),
 S.end('One more chain next turn.',[],0,{em:'A Fire-Cloud Spearman arrives and stays home to block.'}),
 S.play('wdart','A <b>Strike</b>. Momentum 1.','ef'),
 S.play('wfeint','A <b>Trick</b>. Momentum 2, and your next card costs 1 less.'),
 S.play('wsplit','A <b>Strike</b>, and Momentum 3. <b>Heaven-Splitting Blow</b> deals your Momentum plus half the cards you played this turn. The longer the chain, the harder it hits.'),
 S.atkall('2 life left. Finish it.',{rm:'They can only block one of you.'})]},
{id:'wk2',h:'wukong',t:'Hairs and tricks',sub:'Fill your hand with free cards, and tap whoever is in the way.',ename:'Bone Soldiers',eic:'💀',elife:12,ebg:['#14140a','#5a5a2a'],
 deck:['wclone','wtroop','wfeint','wseal','wslip','wcloudh','wbreath','wpluck','wrod','wdart','wdart'],edeck:['rimp','bsk','bsk','bghl','bsk','rimp'],
 foe:{1:{play:['rimp','bsk'],atk:[['rimp','wclone']]},2:{play:['bsk'],atk:[]}},
 steps:[
 S.info('Wukong has two more tools. <b>Clones</b> fill your hand with small free cards. <b>Tricksters</b> tap blockers and cheat mana.'),
 S.play('wclone','The Clone has Charge.'),
 S.play('wtroop','The Hair-Born Troop adds a <b>Spare Hair</b> to your hand: a free card that deals 1 damage. Once played it <b>Disintegrates</b>, so it is gone for the fight.'),
 S.atk(['wclone'],'A small hit, but nobody is there to stop it.',{rm:'No blockers.'}),
 S.end('Keep the Spare Hair for next turn.',[],0,{em:'An Imp charges in, and a Bone Soldier stays home to block.',bm:'The Imp attacks your <b>tapped Clone</b>. Let it die: it leaves something behind.'}),
 S.info('The Clone died and added another <b>Spare Hair</b> to your hand.','.hand .cd[data-z]'),
 S.play('wfeint','Now a trick. Your next card costs 1 less.'),
 S.play('wseal','<b>Five-Finger Seal</b> taps the Bone Soldier, and it stays tapped on their next turn too. A <b>tapped</b> army member can\'t block.','e:bsk'),
 S.play('wslip','It draws a card, and right after a Trick it also gives you <b>1 mana</b>.'),
 S.play('wcloudh','<b>Hair Whirl</b>: a Spare Hair for every 2 cards you played this turn. This is the fourth card, so you get 2.'),
 S.play('wbreath','From now on each Spare Hair deals <b>1 more damage</b>. You have 4 of them.'),
 S.play('whair','Two damage, free.','ef'),
 S.play('whair','And again. Keep the other two.','ef'),
 S.atk(['wtroop'],'The Bone Soldier is sealed, so the way is clear.',{rm:'No blockers.'}),
 S.end('One more turn of this will do it.',[],0,{em:'Another Bone Soldier stays home to block. It won\'t matter.'}),
 S.play('wpluck','Two more Spare Hairs.'),
 S.play('whair','They can block your army, but not your hairs.','ef'),
 S.play('whair','4 life left.','ef'),
 S.play('whair','The last one.','ef')]},
{id:'wk3',h:'wukong',t:'Staff, Clones, Tricksters',sub:'The long fight: all three of Wukong\'s archetypes.',ename:'Demons of the Mountain',eic:'👹',elife:30,ebg:['#100c18','#4a3a6a'],
 deck:['wruyi','wfeint','wmonk','wclone','wpluck','wslip','wclone','wtroop','wwine','wdance','wking','wslip','wfeint','wdart','wrod','wdart'],edeck:['rimp','bghl','rimp','bghl','rimp'],
 foe:{1:{play:['rimp'],atk:[['rimp','wclone']]},2:{play:['bghl'],atk:[]},3:{play:['rimp'],atk:[['bghl','wclone'],'rimp']}},
 steps:[
 S.info('Wukong\'s three archetypes: <b>Staff</b> turns Momentum into damage, <b>Clones</b> give you plenty of cards to chain, and <b>Tricksters</b> clear the way.'),
 S.play('wruyi','Start with the <b>Staff</b> itself. It stays all fight, and strikes the enemy for your Momentum on your 3rd, 6th and 9th card each turn. Momentum 1.'),
 S.play('wfeint','Second card. Momentum 2.'),
 S.play('wmonk','Third card, Momentum 3: the Staff strikes for 3, and you draw.'),
 S.play('wclone','A <b>Clone</b> with Charge.'),
 S.atk(['wclone'],'Send the Clone in.',{rm:'No blockers.'}),
 S.end('The Clone may die, and that is fine.',[],0,{em:'A Fire-Wheel Imp charges in.',bm:'It attacks your <b>tapped Clone</b>. You will get a Spare Hair for it.'}),
 S.play('wpluck','Now the <b>Clones</b>. Two more Spare Hairs: that makes 3 free cards for the Staff to count.'),
 S.play('whair','Kill the Imp first.','e:rimp'),
 S.play('wslip','Third card: the Staff strikes. You draw as well.'),
 S.play('whair','Fourth.','ef'),
 S.play('whair','Fifth.','ef'),
 S.play('wtroop','Sixth card: the Staff strikes again, harder this time. The Troop brings one more Spare Hair.'),
 S.atk(['wmonk'],'The Imp is dead. Hit them.',{rm:'No blockers.'}),
 S.end('Look how far one turn of free cards went.',[],0,{em:'A Wandering Corpse (3/3) arrives to block.'}),
 S.play('wdance','Time for a <b>Trickster</b>. Dancing Away taps the Corpse, so it can\'t block.','e:bghl'),
 S.play('wclone','Another Clone with Charge.'),
 S.play('wwine','Third card: the Staff strikes, and you draw 2 cards in all.'),
 S.atk(['wmonk','wtroop','wclone'],'The way is clear. Everyone attacks.',{rm:'No blockers. 3 damage.'}),
 S.end('Your next turn is the big one.',[],0,{em:'They are getting desperate.',bm:'The Corpse attacks your <b>tapped Clone</b> and an Imp attacks you. Everyone on your side is tapped.'}),
 S.play('wfeint','They all attacked, so nobody is left to block. Start the last chain.'),
 S.play('wking','<b>Avatar of the Great Sage</b>, 1 mana cheaper. It has Charge, and gets +1/+1 this turn each time your Momentum rises.'),
 S.play('wslip','Third card: the Staff strikes, and the Avatar grows.'),
 S.atkall('Finish it.',{rm:'Nobody can block.'})]},
/* ---------------- Thoth ---------------- */
{id:'th1',h:'thoth',t:'Sunder and reunite',sub:'Split army members into Spirit and Body.',ename:'Tomb Robbers',eic:'🏺',elife:6,ebg:['#1a1206','#6a5222'],
 deck:['tmedj','tmedj','dcut','dakh','dpart','iink','tscr','tmedj','tmedj','tscr'],edeck:['croc','grob','grob','tdig','croc'],
 foe:{1:{play:['grob','croc'],atk:['grob']},2:{play:['grob'],atk:['grob']},3:{blk:{dakh:'@ka'}}},
 steps:[
 S.info('Thoth splits army members in two. <b>Sunder</b> one and it becomes a <b>Spirit</b> with all its power (1 health, can\'t block) and a <b>Body</b> with all its health (1 power, can\'t attack).'),
 S.play('tmedj','The Medjay is a guard: it gets +0/+2 when it blocks.'),
 S.play('tmedj','And a second one.'),
 S.end('Let them come.',[['tmedj','grob']],0,{em:'A Grave Robber charges in. A Nile Crocodile stays back.',bm:'Block the Grave Robber with a <b>Medjay</b>.'}),
 S.play('dcut','Sunder one of your own. <b>Ritual Knife</b> gives you its Spirit and its Body, and you draw a card.','p:tmedj:hurt'),
 S.speak('Its <b>Name</b>, which holds its abilities, is in your items. Once a turn Thoth can <b>speak</b> a Name: it is gone for good, and you get 2 mana.'),
 S.play('dakh','3 mana! When this one enters, your Body and Spirit pairs <b>reunite</b>. A reunited army member is an <b>Akh</b>: stronger than before.'),
 S.info('The Medjay came back as an Akh with +2/+2, and its wound is gone. It is Nameless, because you spoke its Name.',()=>bfAll('@akh').map(c=>`.fp .cd[data-z="p:${c.u}"]`).join(',')),
 S.end('They can all attack next turn.',[['tmedj','grob']],0,{em:'Another Grave Robber charges in.',bm:'Block with the <b>Medjay</b>.'}),
 S.play('dpart','Now use it on them. <b>Parting of Souls</b> Sunders the Crocodile and deals 1 damage to its Spirit. A Spirit has 1 health, so all its power is gone.','e:croc'),
 S.info('Only the Body is left: 1 power, and it can\'t attack. The Name goes to <b>their</b> items, because a Name always goes to its owner.',()=>tutSel('e','ka')),
 S.play('iink','<b>Ink of Seshat</b> writes +1/+1 and Ruthless onto your Akh.','p:@akh'),
 S.atk(['@akh','dakh','tmedj'],'One Body can\'t stop all of you.',{rm:'The Body blocks one of them. The rest go through.'})]},
{id:'th2',h:'thoth',t:'Names and glyphs',sub:'Write on your army members, and give them each other\'s Names.',ename:'Tomb Robbers',eic:'🏺',elife:7,ebg:['#1a1206','#4a3a1a'],
 deck:['yibis','tmedj','ycopy','iink','gfeather','tscr','tmedj','tmedj','tscr'],edeck:['grob','croc','grob','croc','grob'],
 foe:{1:{play:['grob'],atk:['grob']},2:{play:['croc'],atk:[]}},
 steps:[
 S.info('A <b>Name</b> holds everything an army member can do. Thoth can speak it for mana, or <b>attach</b> it to someone else.'),
 S.play('yibis','The Ibis has <b>Flying</b>, and it draws a card when it enters.'),
 S.play('tmedj','The Medjay is a guard.'),
 S.end('Neither can attack yet.',[['tmedj','grob']],0,{em:'A Grave Robber charges in.',bm:'Block with the <b>Medjay</b>.'}),
 S.play('ycopy','<b>Scribe\'s Copy</b> puts a copy of the Ibis\'s Name in your items, and draws a card.','p:yibis'),
 S.equip('@ren','tmedj','Attach the Name to the Medjay for 1 mana. Now the Medjay has <b>Flying</b> too.'),
 S.atk(['yibis','tmedj'],'Two flyers.',{rm:'No blockers. 2 damage.'}),
 S.end('An army member can wear one Name. If it dies, the Name is lost.',[],0,{em:'A Nile Crocodile arrives to block.'}),
 S.play('iink','<b>Glyphs</b> are written onto an army member and stay there, up to 3 on each. Ink of Seshat writes two: +1/+1 and Ruthless.','p:tmedj'),
 S.play('gfeather','An <b>amulet</b> is an item an army member wears. If the wearer dies, it goes back to your items. This one gives +1/+1.','p:tmedj'),
 S.atk(['yibis','tmedj'],'A name, two glyphs and an amulet: your guard flies and deals 4 now. The Crocodile can\'t reach it.',{rm:'No block: 1 and 4. That is all they had left.'})]},
{id:'th3',h:'thoth',t:'Sundered, Scribes, Names',sub:'The long fight: all three of Thoth\'s archetypes.',ename:'Servants of the Tomb',eic:'🏺',elife:17,ebg:['#1a1206','#5a4a2a'],
 deck:['yibis','tmedj','iink','tscr','dpart','ycopy','ywatch','ycopy','iwas','dpart','tmedj','tscr','tmedj'],edeck:['grob','croc','grob','croc','tdig'],
 foe:{1:{play:['grob'],atk:['grob']},2:{play:['croc'],atk:[]},3:{play:['grob'],atk:['grob']},4:{play:['croc','grob'],atk:['grob']},5:{blk:{ywatch:'@ka'}}},
 steps:[
 S.info('Thoth\'s three archetypes: <b>Scribes</b> write glyphs until one army member is great, <b>Sundered</b> takes the enemy apart, and <b>Names</b> passes abilities around.'),
 S.play('yibis','A flyer that draws a card.'),
 S.play('tmedj','This guard is the one you will make great.'),
 S.end('First, survive.',[['tmedj','grob']],0,{em:'A Grave Robber charges in.',bm:'Block with the <b>Medjay</b>.'}),
 S.play('iink','<b>Scribes</b>: two glyphs at once, +1/+1 and Ruthless.','p:tmedj'),
 S.play('tscr','The Temple Scribe writes a third: <b>Ward</b>. Three glyphs is the most one army member can hold.','p:tmedj'),
 S.atk(['yibis','tmedj'],'The road is open.',{rm:'No blockers. 4 damage.'}),
 S.end('The Medjay hits for 3 now, and Ward protects it.',[],0,{em:'A Nile Crocodile arrives to block.'}),
 S.play('dpart','<b>Sundered</b>: split the Crocodile. Its Spirit dies at once, and the Body that is left can\'t attack. You draw a card too.','e:croc'),
 S.play('ycopy','<b>Names</b>: copy the Ibis\'s Name now, while the Ibis is still alive.','p:yibis'),
 S.atk(['tmedj'],'Hit them again. Keep the Ibis home to block.',{rm:'They don\'t block. 3 damage.'}),
 S.end('You have a copy of its Name, so the Ibis can be spent.',[['yibis','grob']],0,{em:'Another Grave Robber charges in.',bm:'Block with the <b>Ibis</b>. They will kill each other, and you keep the Name.'}),
 S.equip('@ren','tmedj','The Ibis is gone, but its Name isn\'t. Attach it: your Medjay has <b>Flying</b> now.'),
 S.play('ycopy','Now copy a Name just to spend it. Every Name you gain, attach or speak writes 1 <b>Ink</b>. This is your third: at 3 Ink you draw a card and they lose 2 life.','p:tmedj'),
 S.speak('<b>Speak</b> the copy. It is gone for good, and you get 2 mana.'),
 S.play('ywatch','The mana from that Name pays for a Watcher.'),
 S.atk(['tmedj'],'Nothing they have can reach a flyer.',{rm:'No block. 3 damage.'}),
 S.end('Keep the Temple Scribe back to block.',[['tscr','grob']],0,{em:'Another Crocodile arrives, and one more Grave Robber charges in.',bm:'Block with the <b>Temple Scribe</b>. Its glyph is already written, so it can be lost.'}),
 S.play('dpart','<b>Sundered</b> again. The second Crocodile comes apart.','e:croc'),
 S.play('iwas','And the <b>Scribes</b> finish it. The Was-Sceptre gives +1/+0, and +1/+0 more for each glyph: <b>+4/+0</b>.','p:tmedj'),
 S.atk(['tmedj','ywatch'],'A flying guard that deals 7: glyphs, a borrowed Name and an amulet, all on one army member.',{rm:'A Body blocks the Watcher. Nobody can reach the Medjay.'})]}
];
const JOURNEY=[
 {t:'A run',m:'A run is a journey through your hero\'s home realm (<b>Act I</b>), then another hero\'s realm (<b>Act II</b>), then the War in Heaven (<b>Act III</b>). Win all three acts to win the run. If your life reaches 0, the run ends.'},
 {t:'Drafting your deck',m:C=>'You start with 4 <b>staple</b> cards and draft 11 more, choosing 1 of 3 each time. Rarer cards appear less often. Stick mostly to one or two <b>archetypes</b> (for '+C.n.split(',')[0]+': '+C.arch.map(a=>a[1]).join(', ').replace(/, ([^,]*)$/,' or $1')+'): their cards are built to work together.'},
 {t:'The map',m:'Each act is a web of places. Moving costs <b>action points</b> (⚡). Winning a fight earns a <b>victory point</b> (🏆) and more action points. Gold-starred fights are <b>elites</b>: harder, with better rewards. You can see how strong the next opponent will be before you go.'},
 {t:'Places to visit',m:'<b>Campfires</b> heal you. <b>Crafting tables</b> let you draft a new card or remove a weak one. <b>Altars</b> let you duplicate or upgrade a card. Each costs action points, so plan your route.'},
 {t:'Prestige',m:'After a win, every army member of yours that survived earns <b>Prestige</b>: a permanent upgrade, such as more power, health or a lower cost. Keeping your army alive makes your deck stronger.'},
 {t:'The guardian',m:'After 4 victory points, return to the centre of the map and make your offering at the altar. Two <b>guardians</b> answer: choose which boss to face. Each boss has a <b>trump</b>, a rule-bending card it casts on its first turn.'},
 {t:'Act II',m:'Beat the guardian and you travel to a random other hero\'s realm with your deck, healed by 10. Its enemies were built for another hero, so expect surprises.'},
 {t:'Ready',m:'That\'s the whole loop: draft, travel, fight, upgrade, defeat the guardian. Tips will appear the first time you reach each screen in a run. You can switch them off in How to play.'}
];
const TIPS={
 draft:'<b>Drafting.</b> Pick 1 of 3 cards for your deck, 11 times. Stay mostly within one or two archetypes so your cards support each other. Click your deck on the left to see what you have so far.',
 map:'<b>The map.</b> Click a neighbouring place to travel there. Moving costs action points (⚡). Fights give victory points (🏆). Get 4, then return to the centre to face the guardian. Hover a place to see what\'s there.',
 'loc:camp':'<b>Campfire.</b> Spend action points to heal. Healing twice is the limit at each campfire.',
 'loc:craft':'<b>Crafting table.</b> Draft a new card or remove a weak one. Removing cards makes your best ones show up more often.',
 'loc:altar':'<b>Altar.</b> Duplicate a card or upgrade one (once each). Legendary cards can\'t be duplicated or upgraded here.',
 'main:odin':'<b>Your first fight.</b> You get 2 mana a turn. Press <b>Blood price</b> to pay life for 1 more (once per turn). Life you lose builds Rage; at 3 Rage you are Wounded, and many of your cards get stronger. Damage stays on army members between turns.',
 'main:wukong':'<b>Your first fight.</b> You get 2 mana a turn. Play cards of different types (Strike, Trick, Leap) one after another to raise your Momentum, which powers many of your cards. It resets every turn.',
 'main:thoth':'<b>Your first fight.</b> You get 2 mana a turn. Sunder splits an army member into its Spirit (all its power) and Body (all its health); its Name goes to its owner\'s items. Click a Name or an amulet in your items to put it on an army member, or speak a spare Name (◆+2) once a turn for mana.',
 main:'<b>Your first fight.</b> You get 2 mana a turn. Offer army members (click 💀) for more. Click the swords or shield under a card to switch between attack and defense form. Damage stays on army members between turns.',
 kleos:'<b>Prestige.</b> Each of your surviving army members earns a permanent upgrade. Pick one for each.',
 bossp:'<b>The guardian.</b> Choose which boss to face. Each boss casts its trump on its first turn: a card that changes the rules of the fight.',
 a2:'<b>Act II.</b> You\'re in another hero\'s realm now. These enemies were built for a different hero, so read their trumps carefully.'
};
/* v108: the turn-start message names the hero's own mana source (every hero can still offer) */
const TURNM={ody:'offer army members (💀) for more.',odin:'press Blood price to pay life for 1 more, or offer army members (💀).',
 wukong:'play different card types in a row (Strike, Trick, Leap) to build Momentum.',thoth:'speak a spare Name (◆+2, once a turn) or offer army members (💀) for more.'};
function turnMsg(){return'Your turn. Mana refills to 2; '+(TURNM[(G&&G.ch)||'ody']||TURNM.ody)}
/* ---------- tutorial flow ---------- */
function tutStart(i){const L=TUT[i];if(!L)return;const h=L.h||'ody';setChar(h);UND=null;U=0;
 G={ch:h,th:h,fi:0,log:[],sel:[],tg:{},p:side([],20),rt:[],lanes:[],web:genWeb(),pos:0,act:2,trail:{},phase:'main',boss:0,elt:0,tut:{i,s:0,won:0}};
 G.p.recs=L.deck.map(id=>({id,a:0,d:0,c:0,s:0,k:0,fl:0}));
 EN.push({n:L.ename,l:L.elife,ic:L.eic,hint:'',bg:L.ebg,d:L.edeck.slice()});G.rt=[EN.length-1];
 fight();const p=G.p,e=G.e;
 p.deck=L.deck.map(id=>mk(id)).reverse();p.hand=[];p.gy=[];draw(p,4);
 e.deck=L.edeck.map(id=>mk(id)).reverse();e.hand=[];draw(e,4);e.life=e.max=L.elife;e.bf=[];if(L.plife){p.life=p.rl=L.plife;p.rage=p.lost=p.prev=p.rk=0}
 G.log=[];G.msg='';G.phase='main';G.tut={i,s:0,won:0};render()}
/* safety net: if the guide's steps are done and the enemy still stands, keep guiding until it falls */
const TFIN={k:'fin',m:'Finish the fight: press <b>Attack with all</b>, then <b>Resolve combat</b>. If nothing can attack, press <b>End turn</b>.'};
function tutStep(){if(!G||!G.tut)return null;const L=TUT[G.tut.i];if(!L)return null;return L.steps[G.tut.s]||(G.phase!='tutend'?TFIN:null)}
function tutNoEnd(){const s=tutStep();return s&&s.noEnd&&G.phase=='main'?'Finish this step first: '+s.m.replace(/<[^>]+>/g,'').split('.')[0]+'.':''}
function tutChk(){const p=G.p,e=G.e;if(e.life<=0||p.life<=0){G.tut.won=e.life<=0?1:0;G.phase='tutend';if(G.tut.won)tutMark(TUT[G.tut.i].id);return true}return false}
function tutTick(){if(!G||!G.tut||G.phase=='tutend')return;for(let k=0;k<20;k++){const s=tutStep();if(!s)return;if(G.tut.si!==G.tut.s)tutSnap();if(s.next)return;let ok=false;try{ok=tutIsDone(s)}catch(e){}if(!ok)return;G.tut.s++}}
/* ---------- screens ---------- */
function renderTutMenu(){try{const R=document.documentElement.style;R.setProperty('--b1','#0b1820');R.setProperty('--b2','#1d4452')}catch(e){}
 const done=tutDone(),tips=lsGet(TIPK,'1')=='1',h=TUTH.includes(G.th)?G.th:'ody',Ls=tutOf(h);
 const card=(n,i,L)=>`<button class="tutl${done.includes(L.id)?' dn':''}" data-b="tut:${i}"><span class="tutn">${n}</span><span class="tutt">${L.t}</span><span class="tuts">${L.sub}</span>${done.includes(L.id)?'<span class="tutok">✓</span>':''}</button>`;
 const tab=k=>{const C=CHARS[k],all=tutOf(k).every(([L])=>done.includes(L.id));return`<button class="b gh tuttab${k==h?' on':''}" data-b="tuth:${k}">${C.ic} ${C.n.split(',')[0]}${all?' ✓':''}</button>`};
 document.getElementById('app').innerHTML=`<div class="dft tutm"><div class="ovt" style="font-size:34px">How to play</div><div class="dsub" style="font-size:15px;max-width:600px;text-align:center">Three lessons for each hero: two short ones, then a long fight that shows everything they can do. A guide walks you through each one. New to the game? Start with Odysseus: his first lesson covers the basic rules.</div>
 <div class="tuttabs">${TUTH.filter(k=>CHARS[k]).map(tab).join('')}</div>
 <div class="tutls">${Ls.map(([L,i],n)=>card(n+1,i,L)).join('')}<button class="tutl${done.includes('journey')?' dn':''}" data-b="tutj"><span class="tutn">${Ls.length+1}</span><span class="tutt">The journey</span><span class="tuts">How a run works: the map, drafting, upgrades and bosses.</span>${done.includes('journey')?'<span class="tutok">✓</span>':''}</button></div>
 <div class="hbt" style="margin-top:6px"><button class="b gh" data-b="tiptog">Tips during runs: ${tips?'on':'off'}</button><button class="b gh" data-b="tutback">Back</button></div></div>`}
function renderTutEnd(){const L=TUT[G.tut.i],won=G.tut.won,Ls=tutOf(L.h||'ody').map(x=>x[1]),k=Ls.indexOf(G.tut.i),nx=k>=0&&k+1<Ls.length?Ls[k+1]:TUT.length;
 document.getElementById('app').innerHTML=`<div class="dft tutm"><div class="ovt" style="font-size:34px">${won?'Lesson complete':'Defeated'}</div><div class="dsub" style="font-size:16px;max-width:520px;text-align:center">${won?'You finished <b>'+L.t+'</b>.':'The enemy won this time. Try again: the deck and enemy are the same every time.'}</div>
 <div class="hbt" style="margin-top:12px">${won&&nx<TUT.length?`<button class="b" data-b="tut:${nx}">Next lesson: ${TUT[nx].t}</button>`:''}${won&&nx>=TUT.length?'<button class="b" data-b="tutj">Next: The journey</button>':''}<button class="b gh" data-b="tut:${G.tut.i}">${won?'Replay':'Try again'}</button><button class="b gh" data-b="tutmenu">Lessons</button></div></div>`}
function renderTutJourney(){const j=G.tj||0,S=JOURNEY[j],last=j>=JOURNEY.length-1,h=TUTH.includes(G.th)?G.th:'ody',C=CHARS[h];
 document.getElementById('app').innerHTML=`<div class="dft tutm"><div class="dsub" style="letter-spacing:.2em;text-transform:uppercase;opacity:.6">The journey · ${j+1} / ${JOURNEY.length}</div><div class="ovt" style="font-size:32px">${S.t}</div><div class="tutj">${typeof S.m=='function'?S.m(C):S.m}</div>
 <div class="hbt" style="margin-top:10px">${j>0?'<button class="b gh" data-b="tjprev">Back</button>':''}${last?`<button class="b" data-b="tjrun">Start a run with ${C.n.split(',')[0]}</button><button class="b gh" data-b="tutmenu">Lessons</button>`:'<button class="b" data-b="tjnext">Next</button>'}</div></div>`}
/* ---------- coach panel (lessons and run tips) ---------- */
function tipKey(){if(!G||G.tut)return'';const ph=G.phase;if(ph=='draft'&&G.dr&&G.dr.mode=='start')return'draft';if(ph=='map')return G.a2?'a2':'map';if(ph=='loc'&&G.web){const n=G.web.nodes[G.pos];return n?'loc:'+n.t:''}
 if(ph=='main'&&G.turn<=1&&!G.a2&&G.fi==0)return'main';if(ph=='kleos')return'kleos';if(ph=='bossp')return'bossp';return''}
function coachPost(){if(typeof document==='undefined'||!document.createElement||!document.body)return;let el=document.getElementById('tutc');
 const hide=()=>{if(el)el.style.display='none'};document.querySelectorAll('.tuthi').forEach(x=>x.classList.remove('tuthi'));
 if(G&&G.tut&&G.phase!=='tutend'){tutTick();const L=TUT[G.tut.i],s=tutStep();if(!s)return hide();
  if(!el){el=document.createElement('div');el.id='tutc';document.body.appendChild(el)}el.style.display='block';
  el.innerHTML=`<div class="tutch">${L.t}<span>${Math.min(G.tut.s+1,L.steps.length)} / ${L.steps.length}</span></div><div class="tutcm">${s.m}</div><div class="tutcb">${s.next?'<button class="b" data-b="tutnext">Next</button>':''}<button class="tutx" data-b="tutmenu">Leave lesson</button></div>`;
  const h=tutHi(s);if(h)try{document.querySelectorAll(h).forEach(x=>x.classList.add('tuthi'))}catch(e){}return}
 const k=tipKey();if(!k||lsGet(TIPK,'1')!='1'){return hide()}let seen=[];try{seen=JSON.parse(lsGet(TIPSEEN,'[]'))}catch(e){}const tx=TIPS[k+':'+G.ch]||TIPS[k];if(seen.includes(k)||!tx)return hide();
 if(!el){el=document.createElement('div');el.id='tutc';document.body.appendChild(el)}el.style.display='block';
 el.innerHTML=`<div class="tutch">Tip</div><div class="tutcm">${tx}</div><div class="tutcb"><button class="b" data-b="tipok:${k}">Got it</button><button class="tutx" data-b="tipoff">Turn tips off</button></div>`}
function tutBt(b){
 if(b=='tutmenu'){const th=G&&(G.th||G.cv);if(G&&G.tut)setChar('ody');G={phase:'tutmenu',th,log:[],sel:[],tg:{},p:side([],20)};render();return true}
 if(b.startsWith('tuth:')){G.th=b.slice(5);render();return true}
 if(b.startsWith('tut:')){tutStart(+b.slice(4));return true}
 if(b=='tutback'){showChars();return true}
 if(b=='tutnext'){if(G&&G.tut){G.tut.s++;render()}return true}
 if(b=='tiptog'){lsSet(TIPK,lsGet(TIPK,'1')=='1'?'0':'1');render();return true}
 if(b=='tipoff'){lsSet(TIPK,'0');render();return true}
 if(b.startsWith('tipok:')){let seen=[];try{seen=JSON.parse(lsGet(TIPSEEN,'[]'))}catch(e){}seen.push(b.slice(6));lsSet(TIPSEEN,JSON.stringify(seen));render();return true}
 if(b=='tutj'){G={phase:'tutjourney',th:G&&G.th,tj:0,log:[],sel:[],tg:{},p:side([],20)};render();return true}
 if(b=='tjnext'){G.tj=Math.min(JOURNEY.length-1,(G.tj||0)+1);if(G.tj==JOURNEY.length-1)tutMark('journey');render();return true}
 if(b=='tjprev'){G.tj=Math.max(0,(G.tj||0)-1);render();return true}
 if(b=='tjrun'){lsSet(TIPK,'1');lsSet(TIPSEEN,'[]');setChar(TUTH.includes(G.th)?G.th:'ody');newRun();return true}
 return false}
{const _R=render;render=function(){_R.apply(this,arguments);try{tutTick()}catch(e){}try{coachPost()}catch(e){}}}
