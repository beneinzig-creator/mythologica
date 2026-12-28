// v127: Thoth rework. Even Sunder split, Names worn like amulets in the owner's items, full-army rule,
// enemy re-attaches its Names, Names lost with their wearer, Reunite restores the Name, speak once a turn, Ink, Names cards.
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[]}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e.replace(/\bconst /g,"var "),ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=()=>R("setChar('thoth');newRun();G.p.recs='tmedj,tmedj,tscr,tscr,tsun,tsun,dcut,dcut,iink,iink,tscar,tmedj'.split(',').map(id=>({id,a:0,d:0,c:0,s:0,k:0,fl:0}));G.fi=0;G.boss=0;G.elt=0;G.rt[0]=0;fight();G.phase='main';G.e.bf=[];G.p.bf=[];G.p.hand=[];G.p.mana=9;G.e.mana=0");
const big=(side,id)=>R(`(()=>{const c=mk('${id}');c.a=5;c.d=5;c.f='fr';c.sick=0;G.${side}.bf.push(c);return c.u})()`);
// 1. even split
setup();const u=big('e','tmedj');R(`thSunder(G.e.bf.find(x=>x.u==${u}),G.p)`);
const sp=R("JSON.stringify(G.e.bf.filter(isC).map(x=>[x.part,x.a+x.pa,x.d+x.pd,x.f]))");
ok('Sunder splits evenly: Spirit 5/1 Flying, can\'t block; Body 1/5 can\'t attack '+sp,sp==JSON.stringify([['ba',5,1,'fn'],['ka',1,5,'k']]));
ok('the halves keep none of the original keywords (the Spirit only flies)',!R("G.e.bf.filter(isC).some(x=>/r/.test(x.f)||(x.part!='ba'&&/f/.test(x.f)))"));
ok('the Name goes to the OWNER\'s items, not to the player',R("G.e.bf.filter(x=>x.ren).length")==1&&R("G.p.bf.filter(x=>x.ren).length+G.p.hand.filter(x=>x.ren).length")==0);
ok('the Name carries Flying and Ruthless',R("AMU[G.e.bf.find(x=>x.ren).id].k")=='fr');
// 2. enemy attaches it (1 mana), wearer gains the keywords; wearer dies -> Name lost
R("G.e.mana=2");const n=R("thEnemyWear(G.e,0)");const sp2=R("G.e.bf.find(x=>x.part=='ba')"),w=R("(()=>{const a=G.e.bf.find(x=>x.ren);return a&&a.on?G.e.bf.find(x=>x.u===a.on):null})()");
ok('enemy attaches its Name for 1 mana',n==1&&R("G.e.mana")==1&&!!w);
ok('the wearer gains Flying and Ruthless',R("(()=>{const a=G.e.bf.find(x=>x.ren);const t=G.e.bf.find(x=>x.u===a.on);return has(t,'f')&&has(t,'r')})()"));
R("(()=>{const a=G.e.bf.find(x=>x.ren);const t=G.e.bf.find(x=>x.u===a.on);t.dmg=99;sweep();chk()})()");
ok('when the wearer dies, its Name is lost',R("G.e.bf.filter(x=>x.ren).length")==0);
// 3. full army: no Sunder, popup, card and mana kept
setup();for(let i=0;i<5;i++)big('e','tmedj');R("G.p.hand=[mk('tsun')];G.p.mana=3");
R("(()=>{const c=G.p.hand[0];cast(c,G.e.bf[0])})()");
ok('full army: Sunder refused with the popup',R("G.msg")==R("SUNFULL"));
ok('full army: the card stays in hand and no mana is spent',R("G.p.hand.length")==1&&R("G.p.mana")==3&&R("cr(G.e).length")==5);
ok('full army: thSunder itself refuses',R("thSunder(G.e.bf[0],G.p)")==0);
// 4. own Sunder, speak once a turn, Ink
setup();const m=big('p','tmedj');R("G.p.hand=[mk('dcut')];G.p.mana=5;G.p.ink=0");R(`cast(G.p.hand[0],G.p.bf.find(x=>x.u==${m}))`);
ok('Ritual Knife on your own: Name in YOUR items',R("G.p.bf.filter(x=>x.ren).length")==1);
ok('gaining a Name writes 1 Ink',R("G.p.ink")==1);
const nm0=R("G.p.bf.find(x=>x.ren).u");const mana0=R("G.p.mana");
R(`speak(G.p.bf.find(x=>x.u==${nm0}))`);ok('speak from the items row: +2 mana, Name gone',R("G.p.mana")==mana0+2&&R("G.p.bf.filter(x=>x.ren).length")==0);
ok('speaking writes 1 more Ink',R("G.p.ink")==2);
R("(()=>{const c=mk('tmedj');c.f='w';G.p.bf.push(c);G.p.hand=[mk('ycopy')];G.p.mana=5;cast(G.p.hand[0],c)})()");
ok('Scribe\'s Copy copies a Name into your items',R("G.p.bf.filter(x=>x.ren).length")==1);
ok('a second speak in the same turn is refused',R("speak(G.p.bf.find(x=>x.ren))")==0);
R("G.p.spk=0");ok('next turn you can speak again',R("speak(G.p.bf.find(x=>x.ren))")==1);
ok('the enemy can never speak',R("(()=>{G.e.bf.push(mk('tmedj'));return 1})()")&&!R("(()=>{const sv=G.p;G.p=G.e;G.e=sv;G.ch='ody';const c={ren:1,on:0};const r=canSpeak(c);G.e=G.p;G.p=sv;G.ch='thoth';return r})()"));
// 5. Reunite: Name unattached -> back on; Name gone -> Nameless
setup();const r1=big('p','tmedj');R(`thSunder(G.p.bf.find(x=>x.u==${r1}),G.p)`);R("reunite(G.p)");
ok('Reunite with the Name still in your items: the original returns with its keywords',R(`(()=>{const c=G.p.bf.find(x=>x.u==${r1});return !!c&&has(c,'f')&&has(c,'r')})()`)&&R("G.p.bf.filter(x=>x.ren).length")==0);
setup();const r2=big('p','tmedj');R(`thSunder(G.p.bf.find(x=>x.u==${r2}),G.p)`);R("speak(G.p.bf.find(x=>x.ren))");R("reunite(G.p)");
ok('Reunite after the Name was spoken: it comes back Nameless',R(`(()=>{const c=G.p.bf.find(x=>x.u==${r2});return !!c&&/^nm/.test(c.id)&&!has(c,'f')})()`));
// 6. one Name per wearer; All-Seeing Scribe wears them all
setup();const a=big('p','tmedj'),b=big('p','tmedj');R(`thSunder(G.p.bf.find(x=>x.u==${a}),G.p)`);R(`(()=>{const c=G.p.bf.find(x=>x.u==${b});makeName(G.p,c,1);makeName(G.p,c,1)})()`);
const t=R("cr(G.p).find(x=>!x.part).u");R(`thWear(G.p.bf.filter(x=>x.ren)[0],G.p.bf.find(x=>x.u==${t}),G.p)`);
ok('a second Name on the same army member is refused',/already wears a Name/.test(R(`thWear(G.p.bf.filter(x=>x.ren&&!x.on)[0],G.p.bf.find(x=>x.u==${t}),G.p)`)));
R("G.p.bf=G.p.bf.filter(x=>!(x.ren&&x.on))");R("(()=>{const c=mk('yall');G.p.bf.push(c);ETB.yall(G.p,G.e)})()");
ok('The All-Seeing Scribe wears every unattached Name',R("G.p.bf.filter(x=>x.ren&&!x.on).length")==0&&R("(()=>{const y=G.p.bf.find(x=>x.id=='yall');return G.p.bf.filter(x=>x.ren&&x.on===y.u).length})()")>=2);
// 7. Names cards in the pool, Foresee gone
ok('Names archetype: 24 cards, no Foresee left',R("CHARS.thoth.pool.filter(x=>TAG[x]=='Y').length")==24&&!/foresee\(/i.test(src)&&R("ARCH.Y")=='Names');
ok('Judge of Words: attaching a Name hits each opposing army member',(()=>{setup();big('e','tmedj');R("G.p.bf.push(mk('yjudge'));(()=>{const c=mk('tmedj');c.f='w';G.p.bf.push(c);makeName(G.p,c,1);thWear(G.p.bf.find(x=>x.ren),c,G.p)})()");return R("G.e.bf.find(isC).dmg")==1})());
// 8. tuning: new amulets work, Book of Gates Spirit joins YOUR army, Parting wounds the Spirit
ok('Lapis Amulet and Ushabti are real amulets (equip 0, +1/+1)',R("AMU.ylapis.eq===0&&AMU.ylapis.p==1&&AMU.ylapis.h==1&&AMU.yushab.eq===0&&AMU.yushab.h==1"));
ok('Book of Gates: extra Spirit of a Sundered foe joins your army',(()=>{setup();const t=big('e','tmedj');R("G.p.bf.push(mk('dbook'))");R(`thSunder(G.e.bf.find(x=>x.u==${t}),G.p)`);return R("cr(G.p).filter(x=>x.part=='ba').length")==1&&R("cr(G.e).filter(x=>x.part=='ba').length")==1})());
ok('Parting of Souls: Sunder + 1 damage to the Spirit',(()=>{setup();const t=big('e','tmedj');R("G.p.hand=[mk('dpart')];G.p.mana=5");R(`cast(G.p.hand[0],G.e.bf.find(x=>x.u==${t}))`);R("try{sweep()}catch(e){}");return R("cr(G.e).filter(x=>x.part=='ba').length")==0&&R("cr(G.e).filter(x=>x.part=='ka').length")==1})());
// 9. own-army balance pass
ok('Spirit Keeper: your Spirits get +1/+2',(()=>{setup();const m=big('p','tmedj');R("G.p.bf.push(mk('dbal'))");R(`thSunder(G.p.bf.find(x=>x.u==${m}),G.p)`);return R("(()=>{const b=cr(G.p).find(x=>x.part=='ba');return thPx(b)==1&&thTx(b)==2})()")})());
ok('Sheut draws when you Sunder your own',(()=>{setup();const m=big('p','tmedj');R("G.p.bf.push(mk('dshade'));G.p.hand=[]");R(`thSunder(G.p.bf.find(x=>x.u==${m}),G.p)`);return R("G.p.hand.length")==1})());
ok("Ma'at's Ledger: attaching a Name costs the opponent 2",(()=>{setup();R("G.p.bf.push(mk('ytruth'));G.e.life=20;G.p.mana=5;(()=>{const c=mk('tmedj');c.f='w';G.p.bf.push(c);const n=makeName(G.p,c,1);thWear(n,c,G.p)})()");return R("G.e.life")<=18})());
ok('cost pass: Book of Gates 1, Osiris 3, Akh 3, Names of the Dead 1',R("D.dbook[1]==1&&D.dosir[1]==3&&D.dakh[1]==3&&D.dren[1]==1&&AMU.dheart.eq===0"));
// 10. Names carry EVERY ability (Ben, Dec 2026)
const wearName=(id)=>{setup();const m=big('p',id);R(`thSunder(G.p.bf.find(x=>x.u==${m}),G.p)`);const w=big('p','tmedj');R("G.p.mana=5");R(`thWear(G.p.bf.find(x=>x.ren),G.p.bf.find(x=>x.u==${w}),G.p)`);return w};
{const w=wearName('dsk');
ok('Body-Keeper\'s Name: the wearer counts as a Body-Keeper (Bodies get +1/+2)',R("nOn(G.p,'dsk')")==1&&R("(()=>{const b=cr(G.p).find(x=>x.part=='ka');return thPx(b)==1&&thTx(b)==2})()"));
ok('the Name\'s text shows the whole ability',/Your Bodies get \+1\/\+2/.test(R("D[G.p.bf.find(x=>x.ren).id][6]")));
R(`(()=>{const c=G.p.bf.find(x=>x.u==${w});c.dmg=99;sweep();chk()})()`);
ok('wearer dies: the borrowed ability goes with it',R("nOn(G.p,'dsk')")==0);}
{const w=wearName('dio2');
ok('hook abilities carry too (Diomedes\' attack trigger works from the wearer)',!!R(`(()=>{const h=foH(G.p.bf.find(x=>x.u==${w}));return h&&h.atk})()`));}
{const w=wearName('dsk');R(`eraseCore(G.p.bf.find(x=>x.u==${w}))`);
ok('Erase strips borrowed abilities and the worn Name',R("nOn(G.p,'dsk')")==0&&R("G.p.bf.filter(x=>x.ren).length")==0);}
ok('a "when it enters" Name says it doesn\'t happen again',(()=>{setup();const m=big('p','ysage');R(`thSunder(G.p.bf.find(x=>x.u==${m}),G.p)`);return /doesn.t happen again/.test(R("D[G.p.bf.find(x=>x.ren).id][6]"))})());
console.log(f?'FAILS '+f:'ALL OK');
