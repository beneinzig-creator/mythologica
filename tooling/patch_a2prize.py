# patch_a2prize (Ben, 2027-01-02): what a beaten Act II guardian leaves behind. One card joins the deck for Act III.
# Like all event cards it can't be upgraded or copied.
_A2P_JS=r"""
/* ---- patch_a2prize ---- */
a2D('U',{
 pzwave:["Poseidon's Great Wave",3,'S',0,0,'','🌊',null,'L','Prize of Olympus',"He was so angry when he lost that he threw it at you. You kept it in a jar."],
 pzwar:['The Joy of War',2,'S',0,0,'','🪖',null,'L','Prize of Olympus',"Ares left his helmet behind when he ran. It's still warm, and it makes people shout."],
 pzbolt:['A Spark of the Thunderbolt',2,'S',0,0,'','⚡',null,'L','Prize of Olympus',"It broke off when it hit the ground. Don't put it in your pocket."],
 pzgleip:['A Link of Gleipnir',1,'S',0,0,'','🔗',null,'L','Prize of Ragnarök',"A cat's footfall, a woman's beard, a fish's breath. You can't hear it, and you can't feel it, and you can't get out."],
 pzsword:["Surtr's Sword",2,'A',0,0,'','🗡️',null,'L','Prize of Ragnarök',"It is brighter than the sun, and there is no safe way to hold it."],
 pzvial:['A Vial of Serpent Venom',1,'S',0,0,'','🧪',null,'L','Prize of Ragnarök',"Thor got nine steps. That was Thor."]});
const A2PL=['pzwave','pzwar','pzbolt','pzgleip','pzsword','pzvial'],A2PZ={Poseidon:'pzwave',Ares:'pzwar',Zeus:'pzbolt',Fenrir:'pzgleip',Surtr:'pzsword','Jörmungandr':'pzvial'};
F('pzwave',{c:3,t:"Return each opposing army member with 3 or less health left to your opponent's hand. Tap the rest.",fx:(s,o)=>{for(const x of cr(o).slice()){if(has(x,'w'))continue;if(fHp(x)<=3)bounce(x);else x.tap=1}log('The great wave washes over them.')}});
F('pzwar',{c:2,t:'Untap your army members and give them +1/+0 this turn. If you have already attacked this turn, you can attack again.',fx:s=>{cr(s).forEach(x=>{x.tap=0;x.att=0;x.ta+=1});if(s===G.p)G.atkd=0;log('The joy of war: everyone is on their feet again.')}});
F('pzbolt',{c:2,t:'Destroy target opposing army member. Your opponent loses 2 life.',fx:(s,o,t)=>{fDestroy(t);fHurt(o,2,'A spark of the Thunderbolt. ')}});
F('pzgleip',{c:1,t:"Tap target opposing army member. It doesn't untap for its next 2 turns. Draw a card.",fx:(s,o,t)=>{t.tap=1;t.frz=Math.max(t.frz||0,2);draw(s,1);log(fNm(t)+' is bound.')}});
F('pzsword',{c:2,t:'Equip ◆1: the army member wearing it gets +4/+0 and has Ruthless. It takes 1 damage each time it attacks.'});AMU.pzsword={eq:1,p:4,h:0,k:'r'};
F('pzvial',{c:1,t:'Deal 4 damage to target army member.',fx:(s,o,t)=>{t.dmg+=4}});
Object.assign(TS,{pzbolt:'x',pzgleip:'x',pzvial:'c'});
{const _l=launch;launch=function(s,S){const r=_l.apply(this,arguments);try{for(const a of S)if(s.bf.includes(a)&&s.bf.some(x=>isId(x,'pzsword')&&x.on===a.u)){a.dmg+=1;log("Surtr's Sword burns "+fNm(a)+': 1 damage.')}}catch(e){}return r}}
function a2Prize(){try{const b=G&&G.a2&&G.a2===G.ch&&A2O[G.ch]&&G.boss&&A2O[G.ch].bo.includes(G.bi)&&BOSS[G.bi];return b?A2PZ[b.n.split(',')[0]]||null:null}catch(e){return null}}
{const _s=startAct3;startAct3=function(){const z=a2Prize();if(z)G.p.recs.push(nrMk(z));const r=_s.apply(this,arguments);if(z){G.hubMsg='<b>'+D[z][0]+'</b> joins your deck. '+(G.hubMsg||'');render()}return r}}
"""
_a2put(_A2P_JS)
_a2("PRALL.forEach(k=>{EVO.add(k)","A2PL.forEach(k=>EVO.add(k));PRALL.forEach(k=>{EVO.add(k)")
_a2("Act II is complete.</div><div style=\"opacity:.8\">Act III awaits","Act II is complete.</div>'+(a2Prize()?'<div>You take your prize: <b>'+D[a2Prize()][0]+'</b>. '+D[a2Prize()][6]+'</div>':'')+'<div style=\"opacity:.8\">Act III awaits")
# until their own places are painted, the new opponents fight in front of a fitting one that exists
_a2("url(art/game/scenes/${SC.id}.jpg)","url(art/game/scenes/${SC.id||SC.sub||'s_otg'}.jpg)")
_a2("SCN[n].id)L.push('art/game/scenes/'+SCN[n].id+'.jpg')","(SCN[n].id||SCN[n].sub))L.push('art/game/scenes/'+(SCN[n].id||SCN[n].sub)+'.jpg')")
_a2put(r"""
const A2SUB={'The Furies':'shades','Heracles, Driven Mad':'cattle','The Automatons of Hephaestus':'forge','Hermes, God of Thieves':'circe','Medusa and the Gorgons':'cicones','The Court of Nemesis':'s_bossp','Artemis and Apollo':'lotus','Hera, Queen of the Gods':'suitors','Poseidon, Shaker of the Earth':'charybdis','Ares, Butcher of Men':'hector','Zeus, Father of Gods and Men':'s_bossp',
 'The Drowned of Rán':'jormungandr','The Mountain Trolls':'jotnar','Thjazi, the Eagle-Giant':'hrungnir','The Axe-Age':'wildhunt','The Valkyrie Rebellion':'norns',"Hrym's Longships":'jormungandr',"Angrboda's Children":'fenrir','Níðhöggr, the Corpse-Gnawer':'fafnir','Loki Unbound':'loki','Fenrir, Who Swallows the Sun':'fenrir','Surtr, Who Burns the World':'muspelheim'};
for(const n in A2SUB)if(SCN[n]&&!SCN[n].id)SCN[n].sub=A2SUB[n];else if(!SCN[n])console.warn('a2: no scene entry',n);
""")
# the pre-fight screen also opens for an opponent whose figure isn't painted yet (emblem instead of figure)
_a2("if(G.boss||G.elt||(G.e&&FIG[G.e.nm])){fxIntro()","if(G.boss||G.elt||(G.e&&(FIG[G.e.nm]||(SCN[G.e.nm]||{}).sub))){fxIntro()")
