const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=h=>R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=30;G.p.deck=[mk('wmonk'),mk('wmonk'),mk('wmonk'),mk('wmonk')];G.e.bf=[];G.e.hand=[];G.e.life=30;G.atkd=0;G.mode=0`);
// patch_cardtext (Ben, Dec 28): plain card text and hover boxes for Odysseus, Odin and Wukong.
const T=k=>R(`String(TXT['${k}']||D['${k}'][6]||'')`);
const H=k=>R(`(()=>{const c=mk('${k}');return fxp(c,'p').replace(/<[^>]+>/g,'')})()`);
for(const h of ['ody','odin','wukong']){setup(h);
 const ids=JSON.parse(R(`JSON.stringify([...new Set([...CHARS.${h}.staples,...CHARS.${h}.pool])])`));
 const bad=(n,f)=>{const L=ids.filter(f);ok(h+': '+n+(L.length?' ('+L.join(' ')+')':''),!L.length)};
 bad('no "library", "opponent\'s army member" or "at most N" in card text',k=>/library|opponent's (army member|item)|\(at most \d/.test(T(k)));
 bad('every spell, item and modifier shows its type',k=>R(`D['${k}'][2]`)!='C'&&R(`LORE['${k}']`)&&!/spell|item|modifier|staff|^Rune of/i.test(R(`LORE['${k}']`)));
 bad('no Graveyard, Attack form or doubled Offer line',k=>/Graveyard: |Attack form: |Offering it gives[\s\S]*Offer: /.test(H(k)));
 bad('no word defined twice in a row',k=>/([A-Z][a-z-]+): \1: /.test(H(k)));
 if(h=='wukong')bad('every card says Strike, Trick, Leap or Any type',k=>R(`WT['${k}']`)&&!/^(Strike|Trick|Leap|Any type) · /.test(R(`LORE['${k}']`)));
}
setup('odin');for(const k of ['egil','ulfk','rage'])ok(k+': Frenzy is 6 Rage',/Frenzy: your Rage is 6 or more/.test(H(k)));
ok('Pyre Priestess keeps the offering Frenzy',!/Rage/.test(H('pyrep')));
ok('Permanently stays',/Permanently: for the rest of the fight/.test(H('skld')));
ok('Trojan Horse has no turn counter',!/Opens in/.test(H('horse')));
ok('Hearth of Ithaca offers no empty upgrade',!R('UPS.hearth'));
console.log(f?'FAILS '+f:'ALL OK');process.exit(f?1:0);
