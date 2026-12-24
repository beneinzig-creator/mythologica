// prints the log of Shades fights played by the sim bot. usage: node trace.js game.html HERO FIGHTS [fi]
const vm=require('vm'),fs=require('fs'),path=require('path');const[html,ch,N,fi]=process.argv.slice(2);
let src=fs.readFileSync(html,'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){},contains:()=>false},style:{setProperty(){}}}}});
vm.runInContext(src,ctx);const L=f=>vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),ctx);L('../../bot.js');const R=e=>vm.runInContext(e,ctx);
R('var FBIDS='+JSON.stringify(JSON.parse(fs.readFileSync(path.join(__dirname,'../audit_2026-11/fb_ids.json'),'utf8'))[ch]));L('../audit_2026-11/bot_fallback.js');R('var RATE2='+fs.readFileSync(path.join(__dirname,'../audit_2026-11/rate2_hf.json'),'utf8'));L('../audit_2026-11/bot2.js');
R(`var FOPP=-1;FOSET=0;var TL=[];var _b=s=>cr(s).map(x=>fNm(x)+' '+pwr(x)+'/'+(th(x)-x.dmg)+(x.tap?'t':'')+(x.sick?'z':'')+(x.drunk?'d':'')+(x.def?'D':'')).join(', ');{const _a=attackPlan;attackPlan=function(e,p){const r=_a.apply(this,arguments);if(e===G.e)TL.push('  [T'+G.turn+' them '+e.life+' vs you '+p.life+' | blood '+(e.blood??'-')+' mana '+e.mana+' hand '+e.hand.map(x=>x.id+(x.rt?'*':'')).join(',')+' | army: '+_b(e)+' | yours: '+_b(p)+' | attack: '+(r&&r.S.map(fNm).join(',')||'none')+']');return r}}`);
R(`var AU={},EX={};const au=(k,m)=>{AU[k]=(AU[k]||0)+1;(EX[k]=EX[k]||[]).length<4&&EX[k].push('f'+FOPP+' T'+G.turn+' '+m)};var TN=0,TF=0;
{const _o=offer;offer=function(s,c){if(G&&s===G.e){const h=th(c)-c.dmg,m=s.mana;au('offer '+c.id+(h<=1?' (1 health)':''),pwr(c)+'/'+h+' mana '+m+' hand '+s.hand.map(x=>x.id)+' | '+_b(s)+' blood '+shBlood(s))}return _o.apply(this,arguments)}}
{const _d=shDrink;shDrink=function(s,c,n){const L=s.hand.some(x=>x.id=='libation');const r=_d.apply(this,arguments);if(r){au('drink '+c.id,'n'+r);if(L)au('!drank with Libation in hand',c.id)}return r}}
{const _a=attackPlan;attackPlan=function(e,p){const r=_a.apply(this,arguments);if(e===G.e&&AU.t!==G.turn+'/'+FOPP){TN++;const bl=shBlood(e),H=e.hand.map(x=>x.id),st=H.join(',')+' mana '+e.mana+' blood '+bl+' | '+_b(e)+' vs '+_b(p);
 if(H.includes('libation')&&e.bf.some(x=>isId(x,'hdead')))au('!Libation left in hand',st);
 for(const c of cr(e))if(shCan(e,c)&&c.id!='mourner')au('!could drink, did not: '+c.id,st);
 const pl=e.hand.filter(c=>cost(c)<=e.mana&&(D[c.id][2]!='C'||cr(e).length<AM()));if(pl.length)au('!playable card left: '+pl[0].id,st);
 if(cr(e).length>=AM()&&e.mana>=2&&H.length)au('!army full, mana '+e.mana,st);
 const a=cr(e).find(x=>x.id=='shajax'&&canAtk(x));if(a){au('Ajax could attack','');if(r&&r.S.includes(a))au('Ajax attacked','')}
 const g=cr(e).filter(x=>canAtk(x)&&pwr(x)>0).length;TF+=0;if(g>=3&&!(r&&r.S.length)&&!cr(p).length)au('!no attack into an empty board',st)}return r}}`);
if(process.env.SHX)R('Object.assign(SHX,'+process.env.SHX+')');const tick=()=>new Promise(r=>setImmediate(r));
(async()=>{for(let i=0;i<+N;i++){R(`setChar('${ch}');resetCnt();G=null;newRun()`);while(R('G.phase')=='draft')R('botDraft()');
 R(`G.boss=0;G.elt=0;G.fi=${fi||2};G.rt=[0,0,0,0,0,0,0,0];EN.splice(0,EN.length,...Array(8).fill(CHARS.ody.en.find(x=>x.n=='The Shades of Hades')));TL.length=0;fight();{const p=G.log.push;G.log.push=function(m){TL.push(String(m).replace(/<[^>]+>/g,''));return Array.prototype.push.call(this,m)}}`);
 for(let g=0;g<4000;g++){const ph=R('G.phase');if(ph=='main'&&R('G.turn')<40)R('botMain()');else if(ph=='blockP')R('botBlock()');else if(ph=='dmgP')R("bt('res')");else if(ph!='enemy')break;await tick()}
 R('FOPP='+(i+1)+';if(G.phase!="lost")AU.W=(AU.W||0)+1;AU.F=(AU.F||0)+1;AU.HP=(AU.HP||0)+Math.max(0,G.e.life)');if(0)console.log('===== fight',i+1,R('G.phase'),'turn',R('G.turn'),'life you/them',R('G.p.life'),R('G.e.life'))}console.log(R('JSON.stringify({AU,EX,TN})'))})();
