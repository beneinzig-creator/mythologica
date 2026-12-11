// Record a gameplay run: screencast frames (JPEG + timestamps) and the game's own audio (MediaRecorder on SFX master).
import {launch} from './cdp.mjs';import fs from 'node:fs';
const D=new URL('.',import.meta.url).pathname;
const OUT=D+'take/';fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT+'f',{recursive:true});
const b=await launch({url:'file:///Users/beneinzig/Desktop/Mythologica-sound/index.html',prof:D+'prof',extra:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--enable-gpu-rasterization']});
await b.ev('(0,eval)('+JSON.stringify(fs.readFileSync('/Users/beneinzig/Desktop/Mythologica-sound/tooling/bot.js','utf8'))+');(0,eval)('+JSON.stringify(fs.readFileSync(D+'driver.js','utf8'))+');1');
console.log(await b.ev(`(setChar('${process.env.HERO||'ody'}'),newRun(),(()=>{let n=0;while(G.phase=='draft'&&n++<40)botDraft();SFX.setMuted(false);try{localStorage.setItem('myth_vol','80');SFX.vol()}catch(e){}return G.phase})())`));
await new Promise(r=>setTimeout(r,2500));
// audio tap
await b.ev(`(()=>{const c=SFX.ctx;const d=c.createMediaStreamDestination();SFX.out.connect(d);window.ACH=[];const r=new MediaRecorder(d.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:128000});r.ondataavailable=e=>{if(e.data.size)ACH.push(e.data)};window.AREC=r;r.start(1000);window.ASTART=Date.now()/1000;return 1})()`);
const frames=[];let n=0;
b.evs.length=0;
b.on['Page.screencastFrame']=p=>{b.send('Page.screencastFrameAck',{sessionId:p.sessionId});const f=OUT+'f/'+String(n++).padStart(5,'0')+'.jpg';fs.writeFile(f,Buffer.from(p.data,'base64'),()=>{});frames.push([p.metadata.timestamp,f])};
await b.send('Page.startScreencast',{format:'jpeg',quality:70,maxWidth:1280,maxHeight:800,everyNthFrame:1});
const t0=Date.now();
b.ev(`DRV([${process.env.OPPS||'0,2'}])`).catch(e=>console.log('drv',e.message));
for(;;){await new Promise(r=>setTimeout(r,3000));const d=await b.ev('window.DONE||0');if(d||Date.now()-t0>9*60e3)break}
await new Promise(r=>setTimeout(r,1500));
await b.send('Page.stopScreencast');delete b.on['Page.screencastFrame'];await new Promise(r=>setTimeout(r,800));
const a=await b.ev(`new Promise(res=>{AREC.onstop=()=>{const bl=new Blob(ACH,{type:'audio/webm'});const fr=new FileReader();fr.onload=()=>res(fr.result.split(',')[1]);fr.readAsDataURL(bl)};AREC.stop()})`);
fs.writeFileSync(OUT+'audio.webm',Buffer.from(a,'base64'));
const astart=await b.ev('ASTART');
fs.writeFileSync(OUT+'frames.json',JSON.stringify({astart,frames}));
const fps=frames.length/(frames.at(-1)[0]-frames[0][0]);console.log('fps',fps.toFixed(1),'frames',frames.length,'audio KB',Math.round(a.length*.75/1024),'secs',((frames.at(-1)[0]-frames[0][0])).toFixed(1));
console.log((await b.ev('(window.DLOG||[]).join("\\n")')));
b.close();
const {execFileSync}=await import('node:child_process');if(fps<10){console.log('TOO FEW FRAMES, not muxing');process.exit(1)}
if(process.argv[2])console.log(execFileSync('python3',[D+'mux_ff.py',OUT,process.argv[2]]).toString());
