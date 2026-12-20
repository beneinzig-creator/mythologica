// Which recorded sounds really start in a fight? usage: node foeaudio.mjs <port> <hero> <opp> [a2realm] [seconds] [pre: JS run before the fight]   (URL env: page to test)
import {launch} from './cdp.mjs';import fs from 'node:fs';
const D=new URL('.',import.meta.url).pathname,[port,H,opp,a2='',secs='50',pre='']=process.argv.slice(2);
const prof='/private/tmp/claude-501/s/229874184102/scratchpad/prof/'+port;fs.rmSync(prof,{recursive:true,force:true});
const b=await launch({url:process.env.URL||'file://'+D+'../../../index.html',prof,port:+port});
await b.ev('(0,eval)('+JSON.stringify(fs.readFileSync(D+'../../bot.js','utf8'))+');(0,eval)('+JSON.stringify(fs.readFileSync(D+'driver.js','utf8'))+');1');
await b.ev(`(()=>{window.PL=[];window.T0=Date.now();const o=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(){const n=Object.keys(AUD.buf).find(k=>AUD.buf[k]===this.buffer);if(n)PL.push(((Date.now()-T0)/1000).toFixed(1)+' '+n);return o.apply(this,arguments)};
 setChar('${H}');newRun();let n=0;while(G.phase=='draft'&&n++<40)botDraft();if('${a2}'){window.a2Realm=()=>'${a2}';startAct2();render()}SFX.setMuted(false);return G.phase})()`);
if(pre)await b.ev(pre);
await b.ev('new Promise(r=>setTimeout(r,1500))');
await b.ev(`PL.length=0;T0=Date.now();DRV([${opp}]).catch(e=>window.DRVERR=String(e&&e.stack||e));1`).catch(()=>{});
let nm='',lg=[];for(let i=0;i<+secs;i++){await new Promise(r=>setTimeout(r,1000));const x=JSON.parse(await b.ev('JSON.stringify({n:G.e&&G.e.nm,p:G.phase,l:G.log||[],d:window.DONE||0})'));nm=x.n||nm;for(const m of x.l)if(!lg.includes(m))lg.push(m);if(process.env.EARLY&&i>4&&await b.ev(`PL.some(p=>/ foe\\/.*sting/.test(p))&&PL.some(p=>/ music\\/foe/.test(p))`))break;
 if(x.d||['lost','kleos'].includes(x.p)&&i>20)break}
const r=JSON.parse(await b.ev('JSON.stringify({PL,st:SFX.ctx.state,mus:AUD.musName,fail:Object.keys(AUD.buf).filter(k=>AUD.buf[k]=="fail")})'));
const dl=await b.ev(`JSON.stringify({dlog:window.DLOG||[],drv:window.DRVERR||0,ph:G.phase,bs:G.bs,boss:G.boss,fi:G.fi,e:!!G.e,txt:document.body.innerText.slice(0,300)})`);
if(!nm)console.log('NO FIGHT',dl);
console.log(`== ${H}${a2?' act2':''} vs ${nm} | ctx ${r.st} | music now ${r.mus} | failed: ${r.fail}\n   foe+music: ${r.PL.filter(x=>/foe|music/.test(x)).join(', ')||'NONE'}`);
if(process.env.LOG)console.log('   log:',lg.join(' / '));
b.close();process.exit(0);
