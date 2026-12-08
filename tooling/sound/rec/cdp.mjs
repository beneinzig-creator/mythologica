// tiny CDP helper: launch Chrome, open a page, evaluate
import {spawn} from 'node:child_process';
const CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export async function launch({url,port=9333,headless=true,w=1280,h=800,prof,extra=[]}){
 const args=[`--remote-debugging-port=${port}`,`--user-data-dir=${prof}`,'--no-first-run','--no-default-browser-check','--autoplay-policy=no-user-gesture-required','--allow-file-access-from-files','--auto-accept-this-tab-capture','--use-fake-ui-for-media-stream',`--window-size=${w},${h}`,'--hide-scrollbars','--mute-audio=false'];
 if(headless)args.push('--headless=new');args.push(...extra);
 const p=spawn(CH,[...args,'about:blank'],{stdio:'ignore'});
 let list;for(let i=0;i<50;i++){try{list=await (await fetch(`http://127.0.0.1:${port}/json`)).json();if(list.length)break}catch(e){}await new Promise(r=>setTimeout(r,200))}
 const t=list.find(x=>x.type=='page');const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={},evs=[],on={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&pend[d.id]){pend[d.id](d);delete pend[d.id]}else if(on[d.method])on[d.method](d.params);else evs.push(d)};
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ev=async(expr)=>{const r=await send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true,userGesture:true});if(r.result&&r.result.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,500));return r.result&&r.result.result&&r.result.result.value};
 await send('Runtime.enable');await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:false});
 await send('Page.navigate',{url});await new Promise(r=>setTimeout(r,2500));
 return {send,ev,evs,on,close:()=>{try{ws.close()}catch(e){}p.kill()}};
}
