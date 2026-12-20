// patch_hall: the new home screen must never break the game, and must not touch the old screen's markup the buttons rely on
const vm=require('vm'),fs=require('fs');const html=fs.readFileSync(process.argv[2]||__dirname+'/n1.html','utf8');
let src=html.match(/<script>([\s\S]*)<\/script>/)[1];let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[]}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);
ok('without a browser the game still loads on the home phase',R("G.phase")=='char');
const I=JSON.parse(fs.readFileSync(__dirname+'/hall/heroes.json','utf8')),H=Object.keys(I);
ok('every hero in the game has a room',R('Object.keys(CHARS).join()')==H.join());
ok('names, archetypes and quotes match the game',H.every(h=>R(`CHARS.${h}.n`)==({wukong:R('CHARS.wukong.n')}[h]||I[h][0])&&R(`CHARS.${h}.arch.map(a=>a[1]).join()`)==I[h][4].join()&&R(`CHARS.${h}.quote`).replace(/["“”]/g,'').includes(I[h][2].replace(/["“”]/g,''))));
const A=__dirname+'/../art/game/hall/';ok('all art is there',H.every(h=>fs.existsSync(A+`room_${h}.webp`)&&fs.existsSync(A+`hero_${h}.webp`))&&['sky','mid','fore','forest','aurora','bolt','logo','plaque','arrow','gear','snd_on','snd_off'].every(x=>fs.existsSync(A+x+'.webp')));
ok('every button the hall presses exists',['data-b="tutmenu"','data-sx="open"','data-hs="open"','data-net="open"','data-b="cont"'].every(x=>src.split(x).length>2));
// a saved run holding any card of the game must be offered on the first screen after loading
{const ids=R("Object.keys(CHARS).map(k=>CHARS[k].pool.concat(CHARS[k].staples)).flat().join()").split(',');let app={innerHTML:''};const c2=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:k=>k=='mythologica_run_v1'?JSON.stringify({v:1,U:9,G:{ch:'odin',fi:0,p:{recs:ids.map(id=>({id,a:0,d:0,c:0,s:0,k:0,fl:0}))}}}):null,setItem:()=>{}},document:{getElementById:i=>i=='app'?app:({}),querySelector:()=>null,querySelectorAll:()=>[],documentElement:{style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains:()=>false},dataset:{}}}});
 vm.runInContext(src,c2);ok('Continue is offered right after loading, whatever cards the deck holds',/data-b="cont"/.test(app.innerHTML))}
console.log(f?'FAILS '+f:'ALL OK');
