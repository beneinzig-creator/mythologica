// Plays a tutorial lesson with real mouse events, following tutWant().
//   node tutplay.mjs <lesson id> shots <folder>    a picture per step; reports anything the guide panel covers
//   node tutplay.mjs <lesson id> video <out.mp4>   paced for reading, recorded with sound (about 4 minutes, run it alone)
// Serve the repo first: python3 -m http.server 8791 --bind 127.0.0.1
// PORT=debug port, W/H=window, PH=1 phone, WRONG='4>[data-b="end"]' = also click this during step 4 (shows "Not now")
import {launch} from './cdp.mjs';import fs from 'node:fs';import os from 'node:os';
const id=process.argv[2],mode=process.argv[3]||'shots',out=process.argv[4],port=+(process.env.PORT||9410),W=+(process.env.W||1440),H=+(process.env.H||860);
const HERE=new URL('.',import.meta.url).pathname,D=os.tmpdir()+'/tutplay/';fs.mkdirSync(D,{recursive:true});const V=mode=='video';const w=ms=>new Promise(r=>setTimeout(r,ms));
const b=await launch({url:'http://127.0.0.1:8791/index.html?oldhome&notitle',port,prof:D+'prof'+port,w:W,h:H,extra:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist',...(V?[]:['--mute-audio'])]});
if(process.env.PH)await b.send('Emulation.setTouchEmulationEnabled',{enabled:true});
await b.send('Page.reload');await w(3500);
let cx=W/2,cy=H*.6;const errs=[];b.on['Runtime.exceptionThrown']=p=>errs.push(p.exceptionDetails.exception?.description?.slice(0,200)||p.exceptionDetails.text);
await b.ev(`(()=>{const c=document.createElement('div');c.id='botcur';c.style.cssText='position:fixed;left:0;top:0;z-index:9999;width:34px;height:34px;pointer-events:none;background:url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 2l15 11-7 1-4 7z" fill="#fff" stroke="#000" stroke-width="1.6"/></svg>')+'") 0 0/contain no-repeat;transition:none';document.body.appendChild(c);window.BC=(x,y,d)=>{c.style.transform='translate('+(x-5)+'px,'+(y-3)+'px)'+(d?' scale(.8)':'')};document.documentElement.style.cursor='none'})()`);
const mv=async(x,y)=>{const n=V?22:3,x0=cx,y0=cy;for(let i=1;i<=n;i++){const t=i/n,e=t<.5?2*t*t:1-2*(1-t)*(1-t);cx=x0+(x-x0)*e;cy=y0+(y-y0)*e;await b.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:cx,y:cy});b.ev(`BC(${cx},${cy})`);await w(V?16:5)}};
const click=async()=>{b.ev(`BC(${cx},${cy},1)`);await b.send('Input.dispatchMouseEvent',{type:'mousePressed',x:cx,y:cy,button:'left',clickCount:1});await w(70);await b.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:cx,y:cy,button:'left',clickCount:1});b.ev(`BC(${cx},${cy})`)};
const at=sel=>b.ev(`(()=>{const L=[...document.querySelectorAll(${JSON.stringify(sel)})];for(const c of L){const r=c.getBoundingClientRect();if(!r.width)continue;let x=r.left+r.width/2,y=r.top+r.height/2,ok=0;for(const [fx,fy] of [[.5,.5],[.25,.5],[.5,.25],[.5,.75],[.15,.4]]){const X=r.left+r.width*fx,Y=r.top+r.height*fy,t=document.elementFromPoint(X,Y);if(t&&(t===c||c.contains(t))){x=X;y=Y;ok=1;break}}return{x,y,ok,over:ok?'':(e=>e?(e.id||e.className||e.tagName):'none')(document.elementFromPoint(x,y))}}return null})()`);
const shot=async n=>{const r=await b.send('Page.captureScreenshot',{format:'jpeg',quality:78});fs.writeFileSync(out+'/'+n+'.jpg',Buffer.from(r.result.data,'base64'))};
if(!V){fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true})}
let frames=[],TK=D+'take'+port+'/';
if(V){fs.rmSync(TK,{recursive:true,force:true});fs.mkdirSync(TK+'f',{recursive:true});await b.ev(`(()=>{try{SFX.setMuted(false);localStorage.setItem('myth_vol','80');SFX.vol()}catch(e){}tutBt('tutmenu');return 1})()`);await w(1200);
 await b.ev(`(()=>{const c=SFX.ctx;c.resume();const d=c.createMediaStreamDestination();SFX.out.connect(d);window.ACH=[];const r=new MediaRecorder(d.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:128000});r.ondataavailable=e=>{if(e.data.size)ACH.push(e.data)};window.AREC=r;r.start(1000);window.ASTART=Date.now()/1000;return 1})()`);
 let n=0;b.on['Page.screencastFrame']=p=>{b.send('Page.screencastFrameAck',{sessionId:p.sessionId});const f=TK+'f/'+String(n++).padStart(5,'0')+'.jpg';fs.writeFile(f,Buffer.from(p.data,'base64'),()=>{});frames.push([p.metadata.timestamp,f])};
 await b.send('Page.startScreencast',{format:'jpeg',quality:82,maxWidth:W,maxHeight:H,everyNthFrame:1});await w(1200);
 const i=await b.ev(`TUT.findIndex(L=>L.id=='${id}')`);const p=await at(`[data-b="tut:${i}"]`);if(p){await mv(p.x,p.y);await w(300);await click()}else await b.ev(`tutStart(${i})`)}
else await b.ev(`tutStart(TUT.findIndex(L=>L.id=='${id}'))`);
await w(5500);let last='',k=0;const cover=[],t0=Date.now(),WR=(process.env.WRONG||'').split(',').filter(Boolean),done=new Set();
while(Date.now()-t0<(V?420e3:110e3)){const s=await b.ev(`JSON.stringify({ph:G.phase,s:G.tut?G.tut.s+1:0,t:G.turn,k:(tutStep()||{}).k,w:tutWant(),lock:!!(window.FXS&&FXS.lunging),tx:(document.querySelector('#tutc .tutcm')||{}).textContent||''})`).then(JSON.parse);
 if(s.ph=='tutend')break;if(s.ph=='enemy'||!s.w||!s.w.length){await w(150);continue}
 const key=s.s+s.ph+s.w.join(),tkey=s.tx;const fresh=tkey!=last;last=tkey;
 if(fresh&&V)await w(Math.max(1900,s.tx.split(/\s+/).length*215));else if(!V)await w(450);else await w(350);
 if(!V){const o=await b.ev(`(()=>{const k=document.getElementById('kdock'),t=document.getElementById('tutc');if(!k||!t||!k.classList.contains('vis'))return 0;const a=k.getBoundingClientRect(),c=t.getBoundingClientRect();return a.left<c.right&&a.right>c.left&&a.top<c.bottom&&a.bottom>c.top?1:0})()`);if(o)cover.push(s.s+' hoverbox under panel')}
 if(!V)await shot(String(++k).padStart(2,'0')+'_s'+s.s+'_'+s.ph);
 if(V&&WR.length)for(const r of WR){const [st,sel]=r.split('>');if(+st==s.s&&!done.has(r)&&s.ph=='main'){done.add(r);const p=await at(sel);if(p){await mv(p.x,p.y);await w(250);await click();await w(1500)}}}
 if(s.k=='hover'&&s.ph=='main'){const u=await b.ev(`handU(tutStep().id)`);const p=await at(`.hand .cd[data-z="h:${u}"]`);await mv(p.x,p.y);await w(1500);if(!V)await shot(String(k).padStart(2,'0')+'_hover');await w(2600);continue}
 const sels=await b.ev(`JSON.stringify((tutWant()||[]).map(tutWantSel))`).then(JSON.parse);
 for(const q of sels){const p=await at(q);if(!p||!p.ok)cover.push(s.s+' '+s.ph+' '+q+' '+(p?p.over:'MISSING'))}
 const p=sels.length?await at(sels[0]):null;if(!p){await w(300);continue}await mv(p.x,p.y);await w(V?260:40);
 const now=await b.ev('JSON.stringify(tutWant())');if(now!=JSON.stringify(s.w))continue;await click();await w(V?700:250);if(process.env.PH){const l=await b.ev(`(()=>{const L=document.getElementById('loupe');if(!L||!L.offsetWidth||getComputedStyle(L).visibility=='hidden'||getComputedStyle(L).opacity=='0')return null;const c=L.querySelector('.cd');if(!c)return null;const r=c.getBoundingClientRect();return r.width?{x:r.left+r.width/2,y:r.top+r.height*.5}:null})()`);if(l){await mv(l.x,l.y);await click();await w(300)}}}
await w(V?3500:800);const fin=await b.ev(`JSON.stringify([G.phase,G.tut&&G.tut.won,G.turn])`);if(!V)await shot('99_end');
console.log(id,fin,'secs',((Date.now()-t0)/1000).toFixed(0),'COVERED:',cover.length?[...new Set(cover)].join(' | '):'none','ERRORS:',errs.length?[...new Set(errs)].join(' | '):'none');
if(V){await b.send('Page.stopScreencast');delete b.on['Page.screencastFrame'];await w(600);
 const a=await b.ev(`new Promise(res=>{AREC.onstop=()=>{const bl=new Blob(ACH,{type:'audio/webm'});const fr=new FileReader();fr.onload=()=>res(fr.result.split(',')[1]);fr.readAsDataURL(bl)};AREC.stop()})`);
 fs.writeFileSync(TK+'audio.webm',Buffer.from(a,'base64'));fs.writeFileSync(TK+'frames.json',JSON.stringify({astart:await b.ev('ASTART'),frames}));console.log('fps',(frames.length/(frames.at(-1)[0]-frames[0][0])).toFixed(1));}
b.close();if(V){const {execFileSync}=await import('node:child_process');console.log(execFileSync('python3',[HERE+'mux_ff.py',TK,out]).toString())}process.exit(0)
