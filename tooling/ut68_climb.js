const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const ctx=vm.createContext({window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},document:{getElementById:()=>({}),querySelector:()=>null}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
// Dec 2026 climb pass (Acts I-II, regular fights and elites; bosses untouched)
ok('Act I ramp climbs -4/-2/+1/+3 life',JSON.stringify(R('SCL.slice(0,4)'))=='[[-4,0,0],[-2,0,0],[1,0,0],[3,0,0]]');
ok('Act II ramp climbs through army stats, life near printed',JSON.stringify(R('SCL.slice(4,8)'))=='[[-1,0,1],[3,0,1],[-2,1,1],[0,1,1]]');
ok('elite extra: Act I +2 life, Act II +1 life and +0/+1, Act III +2 life and +0/+1',JSON.stringify(R('ELX'))=='{"1":[2,0,0],"2":[1,0,1],"3":[2,0,1]}');
ok('Act III ramp climbs through army stats, life near printed',JSON.stringify(R('SCL.slice(8,12)'))=='[[1,1,1],[-1,1,2],[-1,1,2],[3,1,2]]');
const setupE=(ch,el)=>R(`setChar('${ch}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=${el+1};G.rt[0]=${100+el};G.fi=0;fight();G.phase='main';G.p.life=20;G.p.mana=9;G.p.bf=[]`);
setupE('ody',0);
ok('Act I elite life = base + ramp + 2',R('G.e.max')==R('ELITES[0].l+SCL[0][0]+2'));
// Circe: 2-cost army members get turned, and the original comes back at full cost
R(`G.e.bf.push(mk('cup'));(()=>{const id=Object.keys(D).find(k=>D[k][2]=='C'&&D[k][1]==2&&!TOKE.includes(k)&&!D[k][5].includes('w'));const c=mk(id);c.sick=0;G.p.bf=[c]})()`);const c2=R("D[G.p.bf[0].id][1]");R('circeStart()');
ok('Circe turns a 2-cost army member into a Swine (cost '+c2+')',c2==2&&R("G.p.bf[0].id")=='swine');
R(`(()=>{const sw=G.p.bf[0];swineBack(G.p,sw)})()`);ok('the original returns without a discount',R("(()=>{const o=G.p.hand[G.p.hand.length-1];return !o.disc})()"));
// Erlang: a spell grows his weakest army member
R(`setChar('wukong');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=1;G.rt[0]=${'CHARS.wukong.el[0]+100'};G.fi=0;fight();G.phase='main';G.p.mana=9;G.p.bf=[];G.e.bf=[mk('eye')];(()=>{const a=mk('eplum'),b=mk('eerl');G.e.bf.push(a,b)})()`);
const w0=R("pwr(G.e.bf.find(x=>x.id=='eplum'))");R(`(()=>{const s=G.p.hand.find(c=>'SI'.includes(D[c.id][2])&&TS[c.id]!=='x')||mk('hurl');if(!G.p.hand.includes(s))G.p.hand.push(s);try{fRun('oppCast',G.e,G.p,s)}catch(e){}})()`);
ok('Erlang: casting a spell gives his weakest army member +1/+1',R("pwr(G.e.bf.find(x=>x.id=='eplum'))")==w0+1);
// Fafnir: a full Hoard brings the Dragon
setupE('odin',3);R(`G.e.bf=[mk('hoard')];G.e.hand=G.e.hand.filter(x=>x.id!='fafn');if(!G.e.deck.some(x=>x.id=='fafn'))G.e.deck.push(mk('fafn'));for(let i=0;i<3;i++)hoardAdd(G.e,mk('fgrd'))`);
ok('Fáfnir: a full Hoard brings the Dragon into play and the gold is spent',R("G.e.bf.some(x=>x.id=='fafn')")&&R("G.e.bf.find(x=>x.id=='hoard').g")===0);
ok('scaling is silent: no "Next opponent" readout on the map',!/Next opponent/.test(src));
console.log(f?'FAILS '+f:'ALL OK');
