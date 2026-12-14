// Smoke test: load the built game headless, start a run, report the sound system and any console errors.
import {launch} from './cdp.mjs';
const D=new URL('.',import.meta.url).pathname;
const b=await launch({url:'file://'+D+'../../../index.html',prof:D+'prof-smoke',port:9334});
await new Promise(r=>setTimeout(r,2500));
console.log(await b.ev(`JSON.stringify({aud:typeof AUD,files:Object.keys(AUD.buf||{}).length||(window.AUDM?Object.keys(AUDM).length:null),phase:(newRun(),G.phase)})`));
await new Promise(r=>setTimeout(r,1500));
const errs=b.evs.filter(e=>e.method=='Runtime.exceptionThrown'||(e.method=='Runtime.consoleAPICalled'&&e.params.type=='error')).map(e=>JSON.stringify(e.params).slice(0,200));
console.log('errors',errs.length,errs);b.close();process.exit(0);
