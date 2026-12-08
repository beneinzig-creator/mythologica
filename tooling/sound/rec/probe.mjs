import {launch} from './cdp.mjs';import fs from 'node:fs';
const D=new URL('.',import.meta.url).pathname,R=D+'../../../';
const b=await launch({url:'file://'+R+'index.html',prof:D+'prof'});
await b.ev('(0,eval)('+JSON.stringify(fs.readFileSync(R+'tooling/bot.js','utf8'))+');(0,eval)('+JSON.stringify(fs.readFileSync(D+'driver.js','utf8'))+');1');
await b.ev(`(setChar('ody'),newRun(),(()=>{let n=0;while(G.phase=='draft'&&n++<40)botDraft();SFX.setMuted(false);
 window.SL=[];const _=SFX.play;SFX.play=function(n){let r=false;try{r=AUD.route(n)}catch(e){}SL.push((r?'rec ':'OLD ')+n+' | '+G.phase+' | '+(G.log||[]).slice(-1)[0]);};return 1})())`);
b.ev(`DRV([0])`).catch(e=>{});
const t0=Date.now();for(;;){await new Promise(r=>setTimeout(r,3000));if(await b.ev('window.DONE||0')||Date.now()-t0>4*60e3)break}
const sl=JSON.parse(await b.ev('JSON.stringify(SL)'));fs.writeFileSync(D+'probe.log',sl.join('\n'));
console.log(sl.filter(x=>x.startsWith('OLD')).join('\n'));b.close();
