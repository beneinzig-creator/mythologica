// patch_loading (Dec 2026): the act loading screen, in a real Chrome on a slowed-down connection.
// node tooling/ut83_loading.js <part> [Mbps]   parts (run them side by side): ody odin wukong thoth visits misc
const {spawn}=require('child_process'),http=require('http'),fs=require('fs'),os=require('os'),path=require('path');
const ROOT=path.join(__dirname,'..'),PART=process.argv[2]||'ody',MB=+(process.argv[3]||50),SHOT=process.env.SHOT;
const CH=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const T={html:'text/html',js:'text/javascript',json:'application/json',png:'image/png',jpg:'image/jpeg',webp:'image/webp',svg:'image/svg+xml',mp3:'audio/mpeg'};
let log=[],f=0;const ok=(n,c,x='')=>{console.log(c?'ok  ':'FAIL',n,x);if(!c)f++},wait=ms=>new Promise(r=>setTimeout(r,ms));
let rate=MB*125000,free=0;const slow=(n,fn)=>{const t=Date.now();free=Math.max(free,t)+n/rate*1000;setTimeout(fn,free-t+30)};   // one shared line, 30 ms away; it also slows the service worker
let man=null;                                                     // set to change the served assets.json
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]).slice(1)||'index.html';const file=path.join(ROOT,p);
 if(p=='assets.json'&&man){r.writeHead(200,{'content-type':T.json});return r.end(JSON.stringify(man))}
 fs.readFile(file,(e,b)=>{log.push([p,e?404:200,b?b.length:0]);if(e){r.writeHead(404);return r.end()}slow(b.length,()=>{r.writeHead(200,{'content-type':T[p.split('.').pop()]||'application/octet-stream','cache-control':'public, max-age=0, must-revalidate'});r.end(b)})})});
(async()=>{
 if(!fs.existsSync(path.join(ROOT,'assets.json')))require('./assets.js');await new Promise(r=>srv.listen(0,r));const base='http://localhost:'+srv.address().port+'/';
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'myth-'));const cp=spawn(CH,['--headless=new','--remote-debugging-port=0','--user-data-dir='+dir,'--no-first-run','--window-size=1440,900','--autoplay-policy=no-user-gesture-required','--use-angle='+(process.env.ANGLE||(process.platform=='darwin'?'metal':'swiftshader')),'--enable-unsafe-swiftshader','about:blank'],{stdio:['ignore','ignore','pipe']});
 // however this test ends (done, error, Ctrl-C, cut off by a time limit), its hidden Chrome goes with it
 process.on('exit',()=>{try{cp.kill('SIGKILL')}catch(e){}try{fs.rmSync(dir,{recursive:true,force:true,maxRetries:5,retryDelay:50})}catch(e){}});for(const g of ['SIGINT','SIGTERM','SIGHUP','SIGALRM'])process.on(g,()=>process.exit(1));
 let e='';const ws0=await new Promise(r=>cp.stderr.on('data',d=>{e+=d;const m=e.match(/ws:\/\/\S+/);if(m)r(m[0])}));
 const port=ws0.match(/:(\d+)\//)[1],tab=(await(await fetch('http://127.0.0.1:'+port+'/json')).json()).find(t=>t.type=='page');
 const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const P=new Map(),errs=[];
 ws.onmessage=m=>{const o=JSON.parse(m.data);if(o.id&&P.has(o.id)){P.get(o.id)(o);P.delete(o.id)}else if(o.method=='Runtime.exceptionThrown')errs.push(o.params.exceptionDetails.exception?.description||o.params.exceptionDetails.text)};
 const S=(method,params={})=>new Promise(r=>{P.set(++id,r);ws.send(JSON.stringify({id,method,params}))});
 const R=async x=>{const o=await S('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});if(o.result.exceptionDetails)throw Error(x.slice(0,80)+': '+(o.result.exceptionDetails.exception?.description||''));return o.result.result.value};
 const shot=async n=>{if(!SHOT)return;const o=await S('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(SHOT,n+'.png'),Buffer.from(o.result.data,'base64'))};
 const net=v=>{rate=v*125000};
 const until=async(x,ms=120000)=>{const t=Date.now();while(Date.now()-t<ms){if(await R(x))return Date.now()-t;await wait(50)}return -1};
 // counts every time the loading screen turns on after this point
 const watch=()=>R(`window.__n=0;window.__mo&&__mo.disconnect();(()=>{const o=document.getElementById('ldov');let was=o.classList.contains('on');window.__mo=new MutationObserver(()=>{const v=o.classList.contains('on');if(v&&!was)__n++;was=v});__mo.observe(o,{attributes:true,attributeFilter:['class']})})();1`);
 await S('Runtime.enable');await S('Page.enable');await S('Network.enable');
 const play=async(h)=>{                                             // a whole act's screens, as fast as the game allows
  await R(`(()=>{for(let i=0;i<40&&G.phase=='draft';i++){G.dr.busy=0;G.dr.pause=0;pickDraft(0)}})()`);
  await wait(600);const seen=[];
  for(const o of await R(`[...new Set(G.web.nodes.filter(n=>n.t=='fight').map(n=>n.o))]`)){await R(`(()=>{G.elt=${o}>=100?${o}-99:0;G.boss=0;G.fi=0;G.rt[0]=${o};fight()})()`);await wait(700);seen.push(o)}
  await until('AL.list(RLM(),G.ch,G.web,G.p.recs).every(AL.has)',40000);       // a real player is at least four fights in by now
  for(const b of await R(`G.a3?A3.bo:CHARS[G.a2||G.ch].bo`)){await R(`(()=>{G.boss=1;G.elt=0;G.bi=${b};fight()})()`);await wait(700)}
  await R(`(()=>{document.querySelectorAll('#fxin').forEach(o=>o.remove());G.boss=0;G.e=null;G.phase='map';render()})()`);await wait(1200);return seen.length};
const idle=`typeof AL!='undefined'&&!!AL&&!document.getElementById('ldov').classList.contains('on')`;
 const open=async q=>{await S('Page.navigate',{url:base+'?notitle&sw=1&v='+q});await wait(1500);await until(idle);await R('navigator.serviceWorker.ready.then(()=>1)');await wait(300)};
 const start=async(h,n)=>{const t0=Date.now();await R(`setChar('${h}');newRun();1`);await wait(400);await shot((n||h)+'-load');let seen=0,hid=0;const t0b=Date.now();while(await R('AL.on')&&Date.now()-t0b<120000){seen++;if(!await R(`document.getElementById('ldov').classList.contains('on')`)&&await R('AL.on'))hid++;await wait(50)}if(hid)ok('the loading screen stays up while loading',false,hid+' of '+seen);const t=await until('!AL.on',100);return t<0?-1:Date.now()-t0};
 const art=()=>log.filter(x=>/^(art\/game|audio)/.test(x[0]));
 if(['ody','odin','wukong','thoth'].includes(PART)){const h=PART;await open(1);ok('the file list is there',await R('!!AL.man'));
  log=[];const t=await start(h),mb=art().reduce((a,x)=>a+x[2],0)/1048576;ok(h+': act I loads',t>=0,'in '+(t/1000).toFixed(1)+' s at '+MB+' Mbps, '+mb.toFixed(1)+' MB');
  {const g={},c={};for(const x of art()){const k=x[0].split('/').slice(1,3).join('/');g[k]=(g[k]||0)+x[2];c[x[0]]=(c[x[0]]||0)+1}const d=Object.keys(c).filter(k=>c[k]>1);
   if(process.env.V)console.log('     by folder:',Object.entries(g).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+(v/1048576).toFixed(1)).join(', '),'| fetched twice:',d.length,d.slice(0,8).join(' '))}
  await wait(300);await watch();log=[];const n=await play(h);ok(h+': no loading screen in '+n+' fights and 3 guardians',await R('__n')==0,'shown '+await R('__n'));
  const act=new Set(await R('(()=>{const L=AL.list(RLM(),G.ch,G.web,G.p.recs),l=AL.later(RLM(),G.ch,G.web,G.p.recs,L);return L.filter(u=>!l.has(u))})()')),nx=new Set(await R('G.n2?AL.list(G.n2,G.ch,null,[]):[]'));
  const late=[...new Set(art().map(x=>x[0]))].filter(u=>!nx.has(u));console.log('     fetched late:',late.length,late.slice(0,40).join(' '));ok('nothing in the act list was fetched late',!late.some(u=>act.has(u)));
  if(h=='ody'||h=='odin'){await shot(h+'-map');const n2=await R('G.n2');ok('the next realm is drawn early',!!n2&&n2!=h,n2);
   ok('act II downloads during act I',await until('AL.list(G.n2,G.ch,null,[]).every(AL.has)')>=0);
   await R('startAct2();1');const a=await until('!AL.on');ok('act II is in the realm that was drawn, with a short loading screen',await R('G.a2')==n2&&a>=0&&a<2500,a+' ms');
   await wait(300);await watch();await play(h);ok('no loading screen in act II',await R('__n')==0,'shown '+await R('__n'));
   ok('act III downloads during act II',await until("AL.list('act3',G.ch,null,[]).every(AL.has)")>=0);await R('startAct3();1');const c=await until('!AL.on');ok('act III: short loading screen',c>=0&&c<2500,c+' ms');
   await wait(300);await watch();await play(h);ok('no loading screen in act III',await R('__n')==0,'shown '+await R('__n'))}}
 if(PART=='visits'){await open(1);await start('ody');await wait(4000);
  log=[];await open(2);const s=await start('ody','again'),mine=new Set(await R('AL.list(RLM(),G.ch,G.web,G.p.recs)')),re=art().filter(x=>mine.has(x[0]));ok('a second visit downloads almost none of the act again',s>=0&&re.length<30,s+' ms, '+re.length+' files '+re.slice(0,12).map(x=>x[0]).join(' '));
  man=JSON.parse(fs.readFileSync(path.join(ROOT,'assets.json')));man.f['art/game/cards/achil.jpg'][0]='changed';log=[];await open(3);await start('ody','changed');
  const c=u=>log.filter(x=>x[0]==u).length;ok('changed art is downloaded again, unchanged art is not',c('art/game/cards/achil.jpg')>=1&&!c('art/game/cards/ajax.jpg'))}
 if(PART=='misc'){await open(1);await R('tutStart(0);1');await wait(500);ok('tutorials do not use the act loading screen',!(await R('AL.on')));
  net(4);await R(`setChar('thoth');newRun();1`);await wait(500);const o1=await R('AL.on');await R('showChars();1');await wait(300);ok('going back to the heroes while loading closes it',o1&&!(await R('AL.on')));
  await R(`setChar('wukong');newRun();1`);await wait(15800);ok('Play now appears after 15 s',await R(`!!document.querySelector('#ldov.on .alg:not([hidden])')`));await shot('playnow');
  await R(`document.querySelector('#ldov .alg').click();1`);await wait(300);ok('Play now closes the act loading screen',!(await R('AL.on')))}
 ok('no page errors',!errs.length,errs.slice(0,3).join(' | '));
 console.log(f?'FAILS '+f:'ALL OK');ws.close();cp.kill();srv.close();setTimeout(()=>process.exit(f?1:0),800)})().catch(e=>{console.log('FAIL',e);process.exit(1)});
