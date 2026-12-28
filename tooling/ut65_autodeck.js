// ut65: "Build me a deck" in the Sandbox (patch_autodeck). Hero detection (all four heroes), no-match message,
// deck size / copy limits / army-member minimum, theme roles (offerings: fodder, payoffs, draw on offer),
// upgrade points spent with legal altar upgrades, the UI bar, Undo, and that a built deck starts a fight.
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const store={};const localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]},key:i=>Object.keys(store)[i]||null,get length(){return Object.keys(store).length}};
const el=()=>({style:{setProperty(){},removeProperty(){}},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},querySelector:()=>null,querySelectorAll:()=>[],dataset:{},value:'',set innerHTML(v){this._h=v},get innerHTML(){return this._h||''}});
const app=el(),inp=el();
const ctx=vm.createContext({window:{},console,localStorage,setTimeout:()=>{},clearTimeout:()=>{},requestAnimationFrame:()=>{},MutationObserver:function(){this.observe=()=>{}},
 document:{getElementById:id=>id=='app'?app:id=='sbxadq'?inp:null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,body:el(),head:el(),documentElement:el()}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
store.myth_mute='1';
R(`SBX.on=1;sbxRestore();SBX.hero='ody';SBX.pool=10`);
// hero detection
ok('hero from text: Odin',R(`adPlan('a viking deck','ody').h`)=='odin');
ok('hero from text: Wukong',R(`adPlan('Monkey King combo','ody').h`)=='wukong');
ok('hero falls back to the selected tab',R(`adPlan('offerings','ody').h`)=='ody');
ok('hero from text: Thoth',R(`adPlan('thoth scribes','ody').h`)=='thoth');
ok('Thoth tab: sunder deck builds',R(`adBuild('sunder','thoth').recs.length`)==15);
ok('nonsense finds no theme',R(`!!adBuild('something cool','ody').none`));
ok('deck size from text',R(`adBuild('20 cards offerings deck','ody').recs.length`)==20);
// every prompt per hero gives a legal deck
const P={ody:['I want a deck for Odysseus that uses offerings and just builds on offerings','aggressive raiders with charge','defensive phalanx','spells','big legendaries','flying'],
 odin:['berserkers who get stronger when wounded','valhalla','runes and ravens','blood price','big legendary gods','aggro'],
 thoth:['sunder my own army and reunite them','glyphs: inscribe keywords onto my army','names deck that attaches and speaks Names','amulets','control deck that erases and sunders their army','aggressive'],
 wukong:['spare hair clones','momentum staff','peaches and tricks','cheap combo with lots of cards','defensive','spells']};
for(const h in P)for(const q of P[h]){
 const r=JSON.parse(R(`(()=>{const B=adBuild(${JSON.stringify(q)},'${h}');const pool=new Set(sbxPoolCards('${h}').map(c=>c.id)),cnt={};B.recs.forEach(x=>cnt[x.id]=(cnt[x.id]||0)+1);
  return JSON.stringify({h:B.h,n:B.recs.length,inPool:B.recs.every(x=>pool.has(x.id)),caps:Object.keys(cnt).every(id=>cnt[id]<=ADCAP[RAR[id]]),
   cr:B.recs.filter(x=>D[x.id][2]=='C').length,spent:sbxSpent(B.recs),legal:B.recs.every(x=>RAR[x.id]!='L'||!x.k),k2:B.recs.every(x=>(x.k|0)<=2),txt:adSummary(B)})})()`));
 ok(`${h} "${q}": 15 cards from the pool, copy limits, ${r.cr} army members, ${r.spent} points`,r.h==h&&r.n==15&&r.inPool&&r.caps&&r.cr>=3&&r.spent==10&&r.legal&&r.k2&&r.txt.length>20)}
// offering roles
const o=JSON.parse(R(`(()=>{const B=adBuild('Odysseus offerings deck','ody'),ids=B.recs.map(x=>x.id);return JSON.stringify({ids,parts:B.parts,up:B.recs.filter(x=>x.s>0).map(x=>x.id)})})()`));
ok('offering deck: fodder, payoffs and draw on offer in the summary',/fodder/.test(o.parts.join())&&/payoffs/.test(o.parts.join())&&/draw on offer/.test(o.parts.join()));
ok('offering deck holds Sacred Ox and an offer-draw card',o.ids.includes('ox')&&o.ids.some(i=>['zeus','hecat','games','iph','charon'].includes(i)));
ok('offering deck puts +1 offering value on fodder',o.up.length>=1);
ok('phalanx deck has no raider-only support',R(`adBuild('defensive phalanx','ody').recs.every(x=>!['banner','ares','sack','spoils','horde'].includes(x.id))`));
ok('0 points: nothing upgraded',R(`(()=>{SBX.pool=0;const B=adBuild('offerings','ody');SBX.pool=10;return sbxSpent(B.recs)==0})()`));
// UI
R(`sbxScreen();render()`);ok('the bar shows on the Odysseus tab',app.innerHTML.includes('Build me a deck')&&app.innerHTML.includes('data-sx="adbuild"'));
R(`sbxDo('hero:thoth')`);ok('the bar shows on the Thoth tab',app.innerHTML.includes('data-sx="adbuild"')&&!app.innerHTML.includes('not available'));
R(`sbxDo('hero:ody');CHARS.ody.staples.forEach(id=>sbxDeck().push(sbxNew(id)))`);
inp.value='odin berserkers';R(`sbxDo('adbuild')`);
ok('Build switches to the hero named in the text',R('SBX.hero')=='odin'&&R('sbxDeck().length')==15&&app.innerHTML.includes('Berserker deck for Odin'));
ok('the build is saved in the Sandbox store',JSON.parse(store.mythologica_sandbox_v1).cur.decks.odin.length==15);
R(`sbxDo('adundo')`);ok('Undo restores the previous Odin deck',R('sbxDeck().length')==0);
inp.value='xyzzy';R(`sbxDo('adbuild')`);ok('no match: example phrases are shown',app.innerHTML.includes('Try something like'));
inp.value='offerings';R(`sbxDo('hero:ody');sbxDo('adbuild')`);
R(`SBX.foe=sbxFoes().find(x=>x.realm=='ody'&&x.t=='Regular').k`);ok('a built deck starts a fight',R('sbxStartFight()')==1&&R('G.p.recs.length')==15&&R('!!G.sbx'));
console.log(f?`${f} FAILED of ${n} checks`:`ALL OK (${n} checks)`);process.exit(f?1:0);
