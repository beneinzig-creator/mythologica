/* The table fight: you and the foe across a table, and everything on it is a thing.
   The game's own rules, brain and clicks stay as they are. #app is still drawn, but hidden; after every render() this file
   notes how the fight stands, compares it with what lies on the table, and moves the cards, dice and jars to match.
   Cards keep the game's data-z and props the game's data-b, so document.onclick does the rest. See TABLE.md. */
const TFT=(()=>{const none={on:false,want:()=>false};
if(typeof document=='undefined'||typeof gsap=='undefined'||typeof window=='undefined'||!document.body||!document.documentElement||typeof document.body.appendChild!='function'||typeof location=='undefined')return none;
const DIR='art/game/table/',// for each foe: the folder of its paintings, its card back, the card whose coming is an event, how the tablet speaks of it
 FOES={Polyphemus:{id:'poly',back:'polyphemus',big:'poly',a:'He attacks!',b:'He blocks.'},
 'Circe, Witch of Aeaea':{id:'circe',back:'circe',big:'circe',a:'She attacks!',b:'She blocks.'},
 'The Sirens':{id:'sirens',back:'sirens',big:'bonesir',a:'They attack!',b:'They block.'},
 'The Cicones':{id:'cicones',back:'cicones',big:'chief',a:'They attack!',b:'They block.'},
 'The Shades of Hades':{id:'shades',back:'shades',big:'shagam',a:'They attack!',b:'They block.'},
 'The Lotus-Eaters':{id:'lotus',back:'lotus',big:'titan',a:'They attack!',b:'They block.'},
 'The Suitors':{id:'suitors',back:'suitors',big:'santin',a:'They attack!',b:'They block.'},
 'Cattle of the Sun':{id:'cattle',back:'cattle',big:'helios',a:'They attack!',b:'They block.'},
 // his three guardians
 'Hector, Tamer of Horses':{id:'hector',back:'hector',big:'hector',a:'He attacks!',b:'He blocks.'},
 Scylla:{id:'scylla',back:'scylla',big:'scyl',a:'She attacks!',b:'She blocks.'},
 Charybdis:{id:'charybdis',back:'charybdis',big:'chary',a:'She attacks!',b:'She blocks.'},
 // Odin's realm (h: whose table it is; without it, Odysseus's)
 "Fenrir's Brood":{h:'odin',id:'fenrir',back:'fenrir',big:'fenr',a:'They attack!',b:'They block.'},
 "The Jotnar":{h:'odin',id:'jotnar',back:'jotnar',big:'fgnt',a:'They attack!',b:'They block.'},
 "The Dwarven Forge":{h:'odin',id:'forge',back:'forge',big:'brokk',a:'They attack!',b:'They block.'},
 "Muspelheim":{h:'odin',id:'muspelheim',back:'muspelheim',big:'surtr',a:'They attack!',b:'They block.'},
 "Hel's Legion":{h:'odin',id:'hel',back:'hel',big:'hel',a:'They attack!',b:'They block.'},
 "Loki's Court":{h:'odin',id:'loki',back:'loki',big:'lokis',a:'They attack!',b:'They block.'},
 "The Norns":{h:'odin',id:'norns',back:'norns',big:'skuld',a:'They attack!',b:'They block.'},
 "Fáfnir, the Hoard-Dragon":{h:'odin',id:'fafnir',back:'fafnir',big:'fafn',a:'He attacks!',b:'He blocks.'},
 "Jörmungandr, the World Serpent":{h:'odin',id:'jormungandr',back:'jormungandr',big:'jorm',a:'It attacks!',b:'It blocks.'},
 "The Wild Hunt":{h:'odin',id:'wildhunt',back:'wildhunt',big:'hmst',a:'They attack!',b:'They block.'},
 "Hrungnir, the Stone-Hearted":{h:'odin',id:'hrungnir',back:'hrungnir',big:'hrung',a:'He attacks!',b:'He blocks.'},
 // Sun Wukong's realm
 "The Spider Cave":{h:'wukong',id:'spider',back:'spider',big:'spdq',a:'She attacks!',b:'She blocks.'},
 "The White Bone Spirit":{h:'wukong',id:'whitebone',back:'whitebone',big:'bsp',a:'She attacks!',b:'She blocks.'},
 "The Yellow Wind Ridge":{h:'wukong',id:'yellowwind',back:'yellowwind',big:'ygen',a:'They attack!',b:'They block.'},
 "The Gold and Silver Horn Kings":{h:'wukong',id:'hornkings',back:'hornkings',big:'hgol',a:'They attack!',b:'They block.'},
 "The Heavenly Host":{h:'wukong',id:'heavenlyhost',back:'heavenlyhost',big:'hgn',a:'They attack!',b:'They block.'},
 "Red Boy":{h:'wukong',id:'redboy',back:'redboy',big:'rboy',a:'He attacks!',b:'He blocks.'},
 "Erlang Shen, the Three-Eyed":{h:'wukong',id:'erlang',back:'erlang',big:'eerl',a:'He attacks!',b:'He blocks.'},
 "Princess Iron Fan":{h:'wukong',id:'ironfan',back:'ironfan',big:'iprin',a:'She attacks!',b:'She blocks.'},
 "The Six-Eared Macaque":{h:'wukong',id:'macaque',back:'macaque',big:'mac6',a:'He attacks!',b:'He blocks.'},
 "The Bull Demon King":{h:'wukong',id:'bulldemon',back:'bulldemon',big:'bdk',a:'He attacks!',b:'He blocks.'},
 "The Buddha's Palm":{h:'wukong',id:'buddhapalm',back:'buddhapalm',big:'plm',a:'He attacks!',b:'He blocks.'}},
 // what lies on the table for the hero you play: the two sides of the turn stone, and the things only he has
 KIT={ody:{you:'ship',foe:'eye',own:[]},odin:{you:'raven',foe:'serp',own:['stave0','stave1','knife'],rod:['stave0','stave1']},wukong:{you:'monkey',foe:'demon',own:['staff0','staff1','seal_st','seal_tr','seal_lp'],rod:['staff0','staff1']}},FIGHT=['main','enemy','blockP','dmgP'],H=document.documentElement;
const D0=1000,Y0=232,TH=32*Math.PI/180,sin=Math.sin(TH),cos=Math.cos(TH),AR={horn:.7104,bell:1.6289,ship:1.0312,eye:1.0202};
const hero=()=>G&&G.ch||CH,fits=n=>FOES[n]&&(FOES[n].h||'ody')==hero();
const T={on:false,dead:false};let R=null,foe=null,cur=null,Q=[],run=0,tok=0,C=new Map(),last=null,EV=[],clock=0,liveTo=0,ts=1,opened=false,ending=false,gz=1;
const still=()=>typeof RMO=='function'&&RMO()||H.classList.contains('rmo');
const snd=(n,...a)=>{try{SFX.play(n,...a)}catch(e){}};
T.want=()=>{try{return !T.dead&&!!(G&&G.p&&G.e&&G.e.bf&&(G.hs?duel():KIT[hero()]&&fits(G.e.nm)&&!G.netw)&&!G.tut&&!H.classList.contains('ph')&&FIGHT.includes(G.phase))}catch(e){return false}};
/* ---------- pictures ---------- */
const im={};let mats=null,ready=null;const imgs=new Map();
// each painting is fetched once and that copy is used everywhere: a browser remembers a failed picture for as long as the page is open, so one lost request must never decide
const pic=u=>{if(!imgs.has(u))imgs.set(u,(async()=>{for(let n=0;;n++)try{const src=/^file/.test(location.protocol)?u:await fetch(u,n?{cache:'reload'}:{}).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b));
 const i=new Image();await new Promise((ok,no)=>{i.onload=ok;i.onerror=no;i.src=src});try{await i.decode()}catch(e){}return i}catch(e){if(n>5){imgs.delete(u);throw new Error(u)}await new Promise(k=>setTimeout(k,250*(n+1)))}})());return imgs.get(u)};
const put=(e,u)=>{e.dataset.pic=u;pic(u).then(i=>{if(e.dataset.pic==u)e.src=i.src}).catch(()=>{});return e},paper=(e,u)=>{e.dataset.pic=u;pic(u).then(i=>{if(e.dataset.pic==u)e.style.backgroundImage=`url(${i.src})`}).catch(()=>{})};
const list=f=>f===DU?duList():[...['bg','grin','roar','wince','dead'].map(n=>DIR+f.id+'/'+n+'.webp'),'art/game/back/back_'+(f.h||'ody')+'.jpg','art/game/back/en/'+f.back+'.jpg',...[KIT[f.h||'ody'].you,KIT[f.h||'ody'].foe,...KIT[f.h||'ody'].own,'horn','bell','win_'+(f.h||'ody'),'lost_'+(f.h||'ody'),'ledger','slab','slip','bead','jar0','jar1','m_bronze','m_bone'].map(n=>DIR+n+'.webp')];
T.near=()=>[...new Set(G.web.nodes.filter(n=>n.t=='fight'&&!n.cleared).map(n=>(n.o>=100?ELITES[n.o-100]:EN[n.o])||{}).map(o=>o.n).filter(fits))];
T.gods=()=>(G.bs||[]).map(i=>(BOSS[i]||{}).n).filter(n=>n&&fits(n));
T.load=nm=>{const f=nm=='duel'?DU:FOES[nm];if(!f)return null;return f.ready||(f.ready=Promise.all(list(f).map(pic)).then(async()=>{for(const n of['m_bronze','m_bone','jar0','jar1'])im[n]=await pic(DIR+n+'.webp');if(!mats)mats={p:DICE.make(im.m_bronze,'bronze'),e:DICE.make(im.m_bone,'bone')};return 1}))};
/* ---------- where things are ---------- */
const scr=(x,s,z=0)=>{const y=s*cos-z*sin,zz=s*sin+z*cos,k=D0/(D0-zz);return[800+x*k,450+(Y0-450+y)*k,k]};
const held=(X,Y,zw)=>{const k=D0/(D0-zw),yw=(Y-450)/k+450-Y0;return{x:(X-800)/k,s:yw*cos+zw*sin,z:-yw*sin+zw*cos}};
// every place on the table is named by where it is seen on the 1600 x 900 picture
const tab=(X,Y)=>{const v=((Y-Y0)*D0)/(cos*D0+(Y-450)*sin);return{x:(X-800)*(D0-v*sin)/D0,s:v,k:D0/(D0-v*sin)}};
/* left edge: dice and jars. right edge: the piles, the tablet between them, the horn and the bell. all between is for cards */
const DI={p:{x:72,y:642,r:52,k2:[176,626],ev:[],sd:1},e:{x:62,y:304,r:37,k2:[62,392],ev:[],sd:2}},JR={p:{x:104,y:886,w:128,ev:[]},e:{x:148,y:340,w:62,ev:[]}};
const DP={...tab(1364,654),z:22,w:74},GP=tab(1500,654),DE={...tab(1378,312),z:26,w:64},GE=tab(1484,312),GW={p:74,e:64},WX={x:1440,y:470,w:248},SV={x:226,y:778,h:214,r:3},KN={x:196,y:640,h:136,r:78},HOLD={...held(800,455,330),rx:-32,rz:-1.5,ry:0,w:197};
const LX=362,RX=1238,FY={e:350,p:546},fk={e:tab(800,FY.e),p:tab(800,FY.p)};
// cards held up to you must be nearer than anything lying on the table (up to about 260 at the front edge), or its shadows are painted across their tops
const HX=(i,n)=>{const a=i-(n-1)/2,w=Math.min(166,1040/Math.max(1,n)-6);return{...held(800+a*(w+6),778+a*a*.7,290+i*.5),rx:-32,ry:0,rz:a*.8,w:w*.71,so:0}};
const HE=(i,n)=>{const a=i-(n-1)/2;return{x:a*Math.min(22,120/n),s:13+Math.abs(a)*2,z:2+i*1.6,rx:0,ry:180,rz:180-a*7,w:47,so:.6}};
/* ---------- the things ---------- */
let $,plane,objs,low,g,cam,shake,dark,fx=[],moods={},stone,horn,bell,deckE,deckP,led,wr,stv,kni,sea,hot,zE,zP,felt,res=1;
// ---- life: a big d20 each (a second joins it above 20). mana: one jar each, the liquid sinks as it is spent
const JAR={y0:166,y1:512,row:y=>{const h=211*Math.sqrt(Math.max(.02,1-((y-324)/205)**2));return[231-h,231+h]},plate:[.497,.55,.2]};
const ez=u=>u<0?0:u>1?1:1-Math.pow(1-u,2.6);
function die(s,t){const d=DI[s];let from=0,to=0,at=-9,th=0,seen=0;for(const e of d.ev)if(e[0]<=t){from=seen?to:0;to=e[1];at=e[0];th=e[2]||0;seen=1}if(!seen)return;const u=t-at;
 for(let k=Math.max(Math.ceil(Math.max(from,to)/20),1)-1;k>=0;k--){const cv=v=>Math.max(0,Math.min(20,v-20*k)),a=cv(from),b=cv(to),px=k?d.k2[0]:d.x,py=k?d.k2[1]:d.y;let q,z=0,x=px,y=py,al=1,bu=0,D=.78;
  if(th||(!a&&b)){// thrown on to the table
   D=1.05;const e=ez(u/D),v=1-e;q=DICE.mul(DICE.axis(s=='p'?[1,.5,0]:[1,-.35,0],(s=='p'?-1:1)*v*15),DICE.Q[b]);z=u<D?Math.abs(Math.cos(Math.min(1,u/D)*7.85))*1.5*v*v:0;x+=(s=='p'?-240:210)*v;y+=(s=='p'?190:-70)*v;al=Math.min(1,u/.12)}
  else if(a!=b&&b){const n=Math.abs(a-b),D=n>2?.86:.5,e=ez(u/D);q=DICE.mul(DICE.axis([.9,.45*(n%2?1:-1),0],(n>2?2:1)*6.28318*(1-e)*(b<a?1:-1)),DICE.slerp(DICE.Q[a],DICE.Q[b],e));const w=Math.min(1,u/D);z=n>2?(w<.62?Math.sin(w/.62*3.1416)*.95:Math.abs(Math.sin((w-.62)/.38*3.1416))*.16):Math.sin(w*3.1416)*.35;x+=Math.sin(w*3.1416)*d.r*.18*(n%2?1:-1)}
  else if(a&&!b){if(k){const e=ez(u/.5);if(e>=1)continue;q=DICE.Q[a];x-=300*e;al=1-e}else{q=DICE.Q[1];bu=ez(u/.75)*.999;if(u<0)bu=0}}
  else{if(!b)continue;q=DICE.Q[b]}
  if(!bu)DICE.shadow(low,x,y,d.r,z,al);else{low.save();low.globalAlpha=.5;DICE.shadow(low,x,y+d.r*.2,d.r*1.25,0,.7);low.restore()}
  DICE.draw(low,mats[s],x,y-z*d.r,d.r*(1+z*.07),q,bu,al)}}

function jar(s,t){const j=JR[s];let a=0,b=0,at=-9;for(const e of j.ev)if(e[0]<=t){a=b;b=e[1];at=e[0]}const u=t-at,e=ez(u/.55),n=a+(b-a)*e,W=im.jar0.width,H=im.jar0.height,k=j.w/W,h=H*k,x=j.x-j.w/2,y=j.y-h,sl=Math.exp(-u*2.6)*Math.sin(u*13)*(a!=b?1:0),fr=1-Math.exp(-n/3.2);
 low.save();low.translate(j.x,j.y-h*.05);low.scale(1,.3);const q=low.createRadialGradient(0,0,j.w*.1,0,0,j.w*.66);q.addColorStop(0,'rgba(0,0,0,.9)');q.addColorStop(.6,'rgba(0,0,0,.5)');q.addColorStop(1,'rgba(0,0,0,0)');low.fillStyle=q;low.beginPath();low.arc(0,0,j.w*.7,0,7);low.fill();low.restore();
 if(fr>.01){const gl=low.createRadialGradient(j.x,j.y-h*.35,0,j.x,j.y-h*.35,j.w*1.25);gl.addColorStop(0,`rgba(255,160,50,${.26*fr})`);gl.addColorStop(1,'rgba(255,120,30,0)');low.fillStyle=gl;low.fillRect(j.x-j.w*1.3,j.y-h*1.6,j.w*2.6,h*2.2)}
 low.drawImage(im.jar0,x,y,j.w,h);
 if(fr>.01){const yy=JAR.y1-(JAR.y1-JAR.y0)*(.07+.89*fr),row=JAR.row(yy),cx=x+(row[0]+row[1])/2*k,rx=(row[1]-row[0])/2*k,ry=rx*.2,cy=y+yy*k,tilt=sl*rx*.16;
  low.save();low.beginPath();low.moveTo(x-9,cy-tilt);low.lineTo(cx-rx,cy-tilt);low.bezierCurveTo(cx-rx*.6,cy+ry*1.25-tilt*.5,cx+rx*.6,cy+ry*1.25+tilt*.5,cx+rx,cy+tilt);low.lineTo(x+j.w+9,cy+tilt);low.lineTo(x+j.w+9,j.y+9);low.lineTo(x-9,j.y+9);low.closePath();low.clip();low.drawImage(im.jar1,x,y,j.w,h);low.restore();
  if(fr<.985){low.save();low.translate(cx,cy);low.transform(1,tilt/rx,0,1,0,0);low.beginPath();low.ellipse(0,0,rx*.985,ry,0,0,7);const f=low.createLinearGradient(-rx,0,rx,0);f.addColorStop(0,'rgba(120,62,12,.95)');f.addColorStop(.35,'rgba(235,160,60,.95)');f.addColorStop(1,'rgba(110,52,10,.95)');low.fillStyle=f;low.fill();low.lineWidth=1.1;low.strokeStyle='rgba(255,214,130,.55)';low.stroke();low.restore();
   // the plate hangs in front of the liquid
   const [px,py,pr]=JAR.plate;low.save();low.beginPath();low.arc(x+px*j.w,y+py*h,pr*j.w,0,7);low.clip();low.drawImage(im.jar1,x,y,j.w,h);low.restore()}}
 const [px,py,pr]=JAR.plate,v=String(Math.round(u<.18?a:b)),X=x+px*j.w,Y=y+py*h;low.textAlign='center';low.textBaseline='middle';low.font=`700 ${pr*j.w*1.35}px Palatino,"Times New Roman",serif`;const o=j.w/130;low.fillStyle='#ffe2a477';low.fillText(v,X+o,Y+o*1.4+1);low.fillStyle='#160a03';low.fillText(v,X,Y+1)}
function build(){if(R)return;R=document.createElement('div');R.id='tt';
 R.innerHTML='<div class="bgx"></div><div class="fit"><div class="cam"><div class="bg b0"></div>'+['grin','roar','wince','dead'].map(f=>'<div class="bg fc" data-f="'+f+'"></div>').join('')+'<div class="felt"></div><canvas class="low"></canvas><div class="objs"></div><div class="stage"><div class="plane"></div></div><canvas class="fx"></canvas><div class="hot"></div></div><div class="dk"></div><div class="vg"></div><div class="cv"></div></div>';
 document.body.appendChild(R);$=s=>R.querySelector(s);plane=$('.plane');objs=$('.objs');hot=$('.hot');felt=$('.felt');low=$('canvas.low').getContext('2d');g=$('canvas.fx').getContext('2d');cam={k:1,x:0,y:0};shake={v:0};dark={v:0};
 R.querySelectorAll('.fc').forEach(m=>moods[m.dataset.f]=m);
 for(const [d,w] of[[GE,GW.e],[GP,GW.p]]){const i=document.createElement('img'),W=w*1.36,h=w*1.74;put(i,DIR+'slab.webp');i.draggable=false;i.style.cssText=`position:absolute;max-width:none;left:${d.x-W/2}px;top:${d.s-h/2}px;width:${W}px;height:${h}px;filter:brightness(1.12) drop-shadow(3px 5px 5px #000c)`;plane.appendChild(i)}
 led=document.createElement('div');led.className='led';led.innerHTML='<img draggable="false"><div class="wr" role="log" aria-label="What has happened in this fight"></div>';put(led.firstChild,DIR+'ledger.webp');wr=led.lastChild;plane.appendChild(led);lift(0);
 {const d=document.createElement('div');d.className='zn lz';d.style.cssText=`left:${WX.x-112}px;top:${WX.y-92}px;width:224px;height:184px`;hot.appendChild(d);d.addEventListener('pointerenter',()=>lift(1));d.addEventListener('pointerleave',()=>lift(0));d.addEventListener('click',()=>{lift(!led.classList.contains('up'))})}
 stone=spr(1288,480,60,['ship','eye']);
 // Odin's own: the rune stave that burns with his Rage, and the knife of the Blood price
 {const a=tab(SV.x,SV.y);stv=document.createElement('div');stv.className='stv';stv.innerHTML='<img draggable="false"><img class="lit" draggable="false"><b></b>';stv.style.transform=`translate3d(${a.x}px,${a.s}px,1px) rotateZ(${SV.r}deg) scale(${SV.h/600/a.k})`;plane.appendChild(stv);
  const k=tab(KN.x,KN.y);kni=document.createElement('div');kni.className='kni';kni.innerHTML='<img draggable="false">';kni.style.transform=`translate3d(${k.x}px,${k.s}px,1px) rotateZ(${KN.r}deg) scale(${KN.h/600/k.k})`;plane.appendChild(kni);
  const z=(c,X,Y,W,Hh)=>{const d=document.createElement('div');d.className='zn '+c;d.style.cssText=`left:${X-W/2}px;top:${Y-Hh/2}px;width:${W}px;height:${Hh}px`;hot.appendChild(d);return d};
  sea=[['st',145],['tr',191],['lp',237]].map(([t,x])=>{const a=tab(x,640),e=document.createElement('div');e.className='sea';e.dataset.t=t;e.innerHTML='<img draggable="false">';e.style.transform=`translate3d(${a.x}px,${a.s}px,1px) rotateZ(4deg) scale(${42/200/a.k})`;plane.appendChild(e);return e});sea.z=z('own wk',191,640,142,50);z('rsc p',SV.x,SV.y,150,50);z('rsc e',150,366,150,30);
  stv.z=z('own',SV.x,SV.y,64,SV.h*.9);kni.z=z('own od',KN.x,KN.y,KN.h*.92,54);kni.z.addEventListener('pointerenter',()=>kni.classList.add('hov'));kni.z.addEventListener('pointerleave',()=>kni.classList.remove('hov'))}
 shades();horn=spr(1398,822,128,['horn']);bell=spr(1518,806,76,['bell']);horn.e.classList.add('prop');bell.e.classList.add('prop');
 deckE=pile(DE,'e');deckP=pile(DP,'p');
 zone('ef',DI.e.x,DI.e.y,96,92);zE=hot.lastChild;zone('pf',DI.p.x,DI.p.y,130,126);zP=hot.lastChild;zone('ef',800,128,470,238);T.zF=hot.lastChild;
 for(const [z,p] of[['lib',DP],['gyp',GP],['gye',GE]]){const q=scr(p.x,p.s,6);zone(z,q[0],q[1],(p.w||GW.p)*1.25*q[2],(p.w||GW.p)*1.5*q[2])}
 // while he holds up a card, a click anywhere lets him play it
 R.addEventListener('click',e=>{if(T.on&&G&&G.rv&&!e.target.closest('a')){e.stopPropagation();if(clock>(T.rvAt||0)+.35||still())bt('ok')}},true);
 R.addEventListener('pointerover',e=>{if(e.pointerType=='touch')return;const el=e.target.closest&&e.target.closest('.pc');over(el&&el.K||null)});R.addEventListener('pointerleave',()=>over(null));
 // the browser sometimes finds only the frame of a card that lies in space: hand the event on to the part under the pointer
 for(const n of['pointerover','mouseover','pointerdown','click'])R.addEventListener(n,e=>{const t=e.target,pc=t.closest&&t.closest('.pc');if(!pc||e.tfix||t.closest('.cd'))return;const cd=pc.querySelector('.cd');if(!cd)return;e.stopPropagation();
  const hit=[...cd.querySelectorAll('[data-z]')].find(b=>{const r=b.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom})||cd,E=n[0]=='p'?PointerEvent:MouseEvent,v=new E(n,{bubbles:true,cancelable:true,composed:true,clientX:e.clientX,clientY:e.clientY,button:e.button,buttons:e.buttons,detail:e.detail,pointerType:e.pointerType,pointerId:e.pointerId,isPrimary:e.isPrimary});v.tfix=1;hit.dispatchEvent(v)},true);
 R.addEventListener('click',e=>{if(T.on&&GL&&e.target.closest('[data-b="next"]')){e.stopPropagation();spNext()}},true);
 addEventListener('resize',size);size()}
function size(){if(!R)return;const W=innerWidth,Hh=innerHeight,s=Math.min(W/1600,Hh/900);$('.fit').style.transform=`scale(${s})`;R.classList.toggle('bars',W/1600>s*1.002);R.classList.toggle('barsv',Hh/900>s*1.002);res=Math.min(2,Math.max(.75,s*(devicePixelRatio||1)));
 for(const c of[low,g]){c.canvas.width=Math.round(1600*res);c.canvas.height=Math.round(900*res);c.setTransform(res,0,0,res,0,0)}wake(.1)}
const zone=(z,x,y,w,h)=>{const d=document.createElement('div');d.className='zn';d.dataset.z=z;d.style.cssText=`left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px`;hot.appendChild(d)};
// the shadows of the horn and the bell lie on the table by themselves: they stay when the thing is lifted or lights up. The light comes from the upper left, as for the cards
function shades(){const d=document.createElement('div');d.className='shd';d.innerHTML='<u></u><img class="h2" draggable="false" alt=""><img class="h1" draggable="false" alt=""><svg viewBox="0 0 220 110" width="220" height="110"><defs><filter id="sb1" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="6"/></filter><filter id="sb2" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="2.6"/></filter></defs><path d="M32 42C44 20 84 18 100 34L128 50C146 48 154 56 150 66C146 75 130 76 118 72L86 74C58 80 26 66 32 42Z" filter="url(#sb1)" opacity=".92"/><ellipse cx="68" cy="48" rx="41" ry="15" filter="url(#sb2)"/></svg>';for(const i of d.querySelectorAll('img'))put(i,DIR+'horn.webp');objs.appendChild(d)}
const obl=[];function spr(X,Y,W,img){const e=document.createElement('div');e.className='o';const o={e,X,Y,W,a:AR[img[0]],r:0,q:1,sx:1,dy:0};e.style.width=W+'px';e.style.height=W*o.a+'px';o.im=img.map((n,i)=>{const m=document.createElement('img');m.draggable=false;put(m,DIR+n+'.webp');if(i)m.style.opacity=0;e.appendChild(m);return m});objs.appendChild(e);obl.push(o);return o}
function pile(d,s){const L=[];for(let i=0;i<14;i++){const l=document.createElement('div');l.className='ly1';l.style.transform=`translate3d(${d.x+Math.sin(i*7)*.8}px,${d.s+Math.cos(i*5)*.8}px,${i*1.7}px) rotateZ(${Math.sin(i*3)*1.1}deg) scale(${d.w/104})`;l.innerHTML=`<i style="filter:brightness(${.62+.3*(i%3)/3})"></i>`;plane.appendChild(l);L.push(l)}
 const q=document.createElement('div');q.style.cssText=`position:absolute;left:${d.x-d.w*.56}px;top:${d.s-d.w*.76}px;width:${d.w*1.2}px;height:${d.w*1.6}px;background:#000;filter:blur(9px);opacity:.7;transform:translateZ(-.5px)`;plane.prepend(q);L.sh=q;return L}
const thick=(L,n)=>{const k=n?Math.max(1,Math.min(14,Math.ceil(n*.8))):0;L.forEach((l,i)=>l.style.visibility=i<k?'':'hidden');L.sh.style.visibility=k?'':'hidden';L.top=k*1.7};
/* ---------- a card ---------- */
const OB=()=>duel()?backOf(G.p):'art/game/back/back_'+hero()+'.jpg',EB=()=>duel()?backOf(G.e):'art/game/back/en/'+foe.back+'.jpg';
function mkCard(u,side){const e=document.createElement('div');e.className='pc';e.innerHTML='<div class="fr"><div class="em"></div></div><div class="bak"></div>';paper(e.querySelector('.bak'),side=='p'?OB():EB());const s=document.createElement('div');s.className='sh';plane.append(s,e);
 e.style.display=s.style.display='none';const k={u,side,e,sh:s,vis:false,fr:e.firstChild,bk:e.lastChild,em:e.querySelector('.em'),bd:[],x:0,s:0,z:1,rx:0,ry:180,rz:0,w:80,o:1,so:.6,br:1,gl:0,html:'',home:''};e.K=k;C.set(u,k);return k}
const face=(k,html,cls)=>{if(k.html!==html){k.html=html;const old=k.fr.querySelector('.cd');const t=document.createElement('template');t.innerHTML=html;const n=t.content.querySelector('.cd');if(n){n.style.visibility='';if(old)old.replaceWith(n);else k.fr.prepend(n)}}if(k.cls!==cls){k.cls=cls;for(const c of['can','pick','mark','dim'])k.e.classList.toggle('t-'+c,cls==c)}};
// every word of a card can be read: the game's own fitter (names, type lines, rules text round the stats box) has to be asked again once the card is on show, before that nothing can be measured
const fitTx=k=>{if(!k.vis||k.fit===k.html||!k.html)return;k.fit=k.html;const go=()=>{const c=k.fr.querySelector('.cd');if(c&&k.e.isConnected&&k.vis&&typeof fitCard1=='function')fitCard1(c)};go();setTimeout(go,400)};
const kill=k=>{gsap.killTweensOf(k);k.e.remove();k.sh.remove();C.delete(k.u);if(hov===k)hov=null};
const beads=(k,d)=>{d=Math.max(0,Math.min(12,d));while(k.bd.length<d){const i=k.bd.length,b=document.createElement('img');put(b,DIR+'bead.webp');b.className='bd';b.style.cssText=`left:${-14+(i/5|0)*40+(i%2)*7}px;top:${64+(i%5)*46}px;transform:rotate(${(i*73)%360}deg)`;k.fr.appendChild(b);k.bd.push(b);if(!still())gsap.from(b,{y:-90,scale:1.7,opacity:0,duration:.2,ease:'power2.in',delay:Math.min(i,8)*.05})}while(k.bd.length>d){const b=k.bd.pop();gsap.to(b,{opacity:0,duration:.25,onComplete:()=>b.remove()})}};
/* ---------- drawing: only while something moves ---------- */
const wake=s=>{liveTo=Math.max(liveTo,clock+s)};let was=0,stop=true;
function tick(t){const n=performance.now()/1000,dt=Math.min(.1,Math.max(0,n-was));was=n;if(!T.on)return;clock+=dt*ts;const up=air(dt);if(clock<liveTo){stop=false;paint(clock)}else if(!stop){stop=true;paint(clock)}else if(up)for(const k of C.values())if(k.vis&&(k.fv||k.fa))pose(k,clock)}
let ticking=0;const tickOn=()=>{if(!ticking){ticking=1;was=performance.now()/1000;gsap.ticker.add(tick)}},tickOff=()=>{if(ticking){ticking=0;gsap.ticker.remove(tick)}};
function sparks(t){fx=fx.filter(p=>t-p.t<p.d);for(const p of fx){const d=t-p.t;if(d<0)continue;const u=d/p.d;for(let j=0;j<p.n;j++){const a=(j*2.399+p.t*7)%6.283,v=(.35+((j*37)%17)/17)*p.v,x=p.x+Math.cos(a)*v*Math.sqrt(u)*1.25,y=p.y+Math.sin(a)*v*.62*Math.sqrt(u)-(p.up||0)*u+60*u*u*(p.up?0:1),r=(1+((j*13)%5)/2.4)*(1-u);g.fillStyle=`rgba(255,${(200-120*u)|0},${(110-90*u)|0},${(1-u)*.95})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  if(p.f){const q=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.f),l=Math.max(0,1-d/.22)*.75;q.addColorStop(0,`rgba(255,214,140,${l})`);q.addColorStop(1,'rgba(255,120,30,0)');g.globalCompositeOperation='lighter';g.fillStyle=q;g.beginPath();g.arc(p.x,p.y,p.f,0,7);g.fill();g.globalCompositeOperation='source-over'}}}
function pose(k,t){const f=k.fv>.004?drift(k,t):null,x=k.x+(f?f.x:0),y=k.s+(f?f.s:0),h=k.z+(f?f.z:0),z=Math.max(0,h),a=k.fa||0;
 k.e.style.transform=`translate3d(${x}px,${y}px,${h}px) rotateX(${k.rx+(f?f.rx:0)}deg) rotateZ(${k.rz+(f?f.rz:0)}deg) rotateY(${k.ry+(f?f.ry:0)}deg) scale(${k.w/270.4})`;
 k.sh.style.transform=`translate3d(${x+4+z*(.10+.22*a)}px,${y+6+z*(.28+.42*a)}px,.4px) rotateZ(${k.rz}deg) scale(${k.w/270.4*(1.02-.07*a)})`;k.sh.style.opacity=k.o*k.so*Math.max(.14,.75-z*.004)}
// how far each card is given over to the air: it stops drifting under the pointer, so it can be read
function air(dt){let n=0;const e=Math.min(1,dt*5);for(const k of C.values()){const on=aloft(k),v=on&&!(hov===k&&!(last&&last.cmb))?1:0,a=on?1:0;k.fv=(k.fv||0)+(v-(k.fv||0))*e;k.fa=(k.fa||0)+(a-(k.fa||0))*e;if(k.fv<.004&&!v)k.fv=0;if(k.fa<.004&&!a)k.fa=0;if(k.vis&&(k.fv||k.fa))n++}return n}
let lowSig='';function paint(t){const zq=cam.k*(1+shake.v*.0030);$('.cam').style.transform=`translate(${cam.x-800*(zq-cam.k)+shake.v*Math.sin(t*61)}px,${cam.y-450*(zq-cam.k)+shake.v*Math.cos(t*47)}px) scale(${zq})`;$('.dk').style.opacity=dark.v;
 for(const k of C.values()){const vis=k.o>.01;if(k.vis!==vis){k.vis=vis;k.e.style.display=k.sh.style.display=vis?'':'none';k.fit=0}if(!vis)continue;if(k.fit!==k.html)fitTx(k);
  pose(k,t);k.e.style.opacity=k.o;const f=k.br>.97?'':`grayscale(${Math.min(.45,(1-k.br)*1.3).toFixed(2)}) brightness(${k.br.toFixed(2)})`;if(k.f!==f){k.f=f;k.fr.style.filter=k.bk.style.filter=f}k.em.style.opacity=k.gl;}
 for(const o of obl)o.e.style.transform=`translate(${o.X-o.W/2}px,${o.Y-o.W*o.a/2+o.dy}px) rotate(${o.r}deg) scale(${o.q*o.sx},${o.q})`;
 for(const n in moods){const m=moods[n],v=+m.style.opacity>.002?'visible':'hidden';if(m.style.visibility!=v)m.style.visibility=v}
 if(mats){const mv=[DI.p,DI.e,JR.p,JR.e].some(d=>d.ev.length&&t-d.ev[d.ev.length-1][0]<2.6),sg=[DI.p,DI.e,JR.p,JR.e].map(d=>d.ev.map(e=>e.join()).join(';')).join('|')+res;if(mv||sg!==lowSig){lowSig=mv?'':sg;low.clearRect(0,0,1600,900);jar('e',t);die('e',t);die('p',t);jar('p',t)}}
 if(fx.length||g.dirty){g.clearRect(0,0,1600,900);g.dirty=fx.length;sparks(t)}}
/* ---------- flyers hang in the air ---------- */
// a flyer rests above the table (lower when it is tired) and drifts there; its shadow stays below on the cloth. Whatever it wears goes with it
const LIFT={up:46,tap:24,bob:9,sway:5,tilt:1.5,sec:3.6};
const flier=(c,zone)=>{try{return (zone=='pb'||zone=='eb')&&isC(c)&&!!has(c,'f')}catch(e){return false}};
const drift=(k,t)=>{const a=k.fv,p=(k.ph||k.u)*2.4,w=6.2832/LIFT.sec,q=k.low?.45:1;return{z:a*q*LIFT.bob*Math.sin(t*w+p),x:a*q*LIFT.sway*Math.sin(t*w*.5+p),s:a*q*LIFT.sway*.6*Math.sin(t*w*.71+p*1.7),rx:a*q*LIFT.tilt*Math.sin(t*w*.71+p),ry:a*q*LIFT.tilt*1.5*Math.cos(t*w*.5+p),rz:a*q*LIFT.tilt*.5*Math.sin(t*w*.5+p+1)}};
const aloft=k=>k.fl&&(k.zone=='pb'||k.zone=='eb')&&!still();
/* ---------- how the fight stands ---------- */
const txt=h=>{const d=document.createElement('div');d.innerHTML=h||'';d.querySelectorAll('img').forEach(i=>i.replaceWith(i.alt||''));return d.textContent.replace(/\s+/g,' ').trim()};
function note(ph){const p=G.p,e=G.e,cu=G.cmb,s={ph,turn:G.turn,pl:p.life,el:e.life,mn:p.mana,emn:e.mana,d:p.deck.length,ed:e.deck.length,z:new Map(),order:{ph:[],eh:[],pb:[],eb:[]},ev:EV,rv:G.rv&&G.rv.c?G.rv.c.u:0,mode:G.mode&&G.mode.tgt?{t:G.mode.tgt,u:(G.mode.c||G.mode.am||G.mode.b||{}).u}:0,sel:(G.sel||[]).slice(),blk:G.blk,qp:!!(G.qp&&G.qk),foes:!cu||cu.side=='p'?0:1};EV=[];const du=duel();
 s.cmb=cu?{by:cu.side,atk:cu.atk.slice(),blk:{...cu.blk},bx:{...(cu.bx||{})},tg:{...(cu.tg||{})}}:null;
 const put=(zone,c,side,z,shown,id_)=>{const it={zone,c,side,id:c.id,cr:isC(c),st:cu&&cu.atk.includes(c.u)||!cu&&side=='p'&&zone=='pb'&&s.sel.includes(c.u)?'atk':cu&&Object.values({...cu.blk,...(cu.bx||{})}).some(q=>q==c.u)?'blk':isC(c)&&c.def&&zone!='ph'?'def':'',tap:!!c.tap,def:!!c.def,fl:flier(c,zone),on:c.on||0,dmg:isC(c)?c.dmg||0:0,pw:0};if(shown){try{it.html=card(c,z).replace(/--ld:[^;"]*/g,'--ld:-'+c.u%9+'s')}catch(x){it.html=''}if(it.cr)try{it.pw=pwr(c)}catch(x){}const m=/class="cd ([^"]*)"/.exec(it.html),q=' '+(m?m[1]:'')+' ',has=n=>q.includes(' '+n+' ');it.cls=has('tgt')||has('flash')?'mark':has('tok')||has('sel')||has('bsel')?'pick':has('aok')||has('bok')?'can':zone=='ph'&&has('dim')?'dim':''}const u=id_||c.u;s.z.set(u,it);if(s.order[zone])s.order[zone].push(u)};
 p.gy.forEach(c=>put('pg',c,'p','v:0',1));e.gy.forEach(c=>put('eg',c,'e','v:0',1));e.hand.forEach((c,i)=>put('eh',c,'e','',0,du?slot(i):0));p.hand.forEach(c=>put('ph',c,'p','h:'+c.u,1));
 p.bf.forEach(c=>put('pb',c,'p','p:'+c.u,1));e.bf.forEach(c=>put('eb',c,'e','e:'+c.u,1));if(s.rv)put('rv',G.rv.c,'e','v:0',1);
 if(s.qp)for(const u of s.order.ph){const i=s.z.get(u);i.cls=D[i.id][2]=='I'&&cost(i.c)<=p.mana?'pick':'dim'}
 s.bt=[...document.querySelectorAll('#app .ctl [data-b],#app .ov [data-b="qx"]')].map(b=>({b:b.dataset.b,off:b.disabled,t:(du&&b.closest('.dfdr')?txt(b.closest('.dfdr').firstChild.innerHTML)+': ':'')+txt(b.innerHTML)}));s.msg=txt(G.msg);s.log=(G.log||[]).map(txt);s.ln=(G.ln||[]).slice();s.nm=e.nm;s.rvn=s.rv?D[G.rv.c.id][0]:'';s.rvt=G.rvt;
 if(hero()=='odin'){s.rage=p.rage||0;s.bp=p.bp||0;try{s.bpc=bpc();s.bpl=bpMax()-s.bp}catch(e){}}
 if(hero()=='wukong'){s.mo=p.mo||0;s.flw=!!p.flw;s.lt=p.lt||'';s.cp=p.cp||0}if(du)duNote(s);return s}
/* ---------- the ledger: a papyrus on the table ---------- */
// every deed is one short line, the newest lowest; what you are asked to do now stands under them. Pointed at, it is held up and shows the whole fight
const LOG=[];let ask='',askB=[];
function lift(on){if(!led)return;const a=tab(WX.x,WX.y),h=held(1330,440,330);led.classList.toggle('up',!!on);led.style.transform=on?`translate3d(${h.x}px,${h.s}px,${h.z}px) rotateX(-32deg) scale(${490/560/scr(h.x,h.s,h.z)[2]})`:`translate3d(${a.x}px,${a.s}px,1px) rotateZ(1.6deg) scale(${WX.w/560/a.k})`;write()}
const foeNm=n=>n.split(',')[0],nmOf=it=>it&&it.id&&D[it.id]?D[it.id][0]:'';
const and=L=>{const M=new Map();L.forEach(n=>M.set(n,(M.get(n)||0)+1));const A=[...M].map(([n,k])=>k>1?n+' ×'+k:n);return A.length<2?A[0]||'':A.length<4?A.slice(0,-1).join(', ')+' and '+A[A.length-1]:L.length+' of the army'};
const theirs=s=>s.ph=='enemy'||s.ph=='blockP';
// the one you play is named, never "you" (Ben, 28 Dec 2026)
const heroNm=()=>{const c=CHARS[G&&G.ch||CH];return c&&c.n?foeNm(c.n):'You'};
function record(P,S){const me_=S.me||heroNm(),du=!!S.du,TH=du?S.th:'They',v3=du?'s ':' ',add=(c,t)=>{if(t)LOG.push([c,t])},own=s=>theirs(s)?'e':'p',tab_=z=>z=='pb'||z=='eb',gy=z=>z=='pg'||z=='eg',head=()=>{if(!S.end&&(!P||own(P)!=own(S)))add('h '+own(S),theirs(S)?(du?S.nm:foeNm(S.nm)):du?S.mnm:me_)};
 // a rule can write its own line (ledNote, patch_occult): what no change on the table would explain
 const notes=()=>{const old=new Set((P&&P.ln||[]).map(n=>n[0]));for(const n of S.ln||[])if(!old.has(n[0]))add(n[1],n[2])};
 if(!P){LOG.length=0;head();notes();return}
 const hurt=()=>{const a=S.el-P.el,pay=S.bp>P.bp?P.bpc||0:0,b=S.pl-P.pl+pay;if(pay)add('p',me_+' pays '+pay+' life for mana');const by=P.cmb&&!S.cmb?P.cmb.by:'';if(a)add(a<0?'p':'e',a>0?TH+' gain'+v3+a+' life':by=='p'?me_+' strikes for '+-a:TH+' lose'+v3+-a+' life');if(b)add(b<0?'e':'p',b>0?me_+' gains '+b+' life':by=='e'?TH+' strike'+v3+'for '+-b:me_+' loses '+-b+' life')};
 const dead=()=>{for(const sd of['p','e']){const L=[];for(const [u,it] of S.z){const w=P.z.get(u);if(gy(it.zone)&&it.side==sd&&w&&tab_(w.zone)&&!S.ev.some(e=>e[0]=='offer'&&e[1]==u))L.push(nmOf(it))}if(L.length)add('x',and(L)+(L.length>1?' are lost':' is lost'))}};
 const blow=P.cmb&&!S.cmb;if(blow){hurt();dead()}head();
 for(const e of S.ev)if(e[0]=='offer'){const it=S.z.get(e[1])||P.z.get(e[1]);if(it)add(it.side,(it.side=='p'?me_+' offers ':TH+' offer'+v3)+nmOf(it))}
 const came={p:[],e:[]};
 for(const [u,it] of S.z){const w=P.z.get(u),z=w&&w.zone,me=it.side=='p',who=me?me_+' ':TH+' ',vs=me?'s ':v3,held_=z=='ph'||z=='eh'||z=='rv'||record.rv==u;
  if(tab_(it.zone)&&!tab_(z)){if(held_)add(it.side,who+'play'+vs+nmOf(it));else came[it.side].push(nmOf(it))}
  else if(gy(it.zone)&&!gy(z)&&!tab_(z)&&held_&&!S.ev.some(e=>e[0]=='offer'&&e[1]==u))add(it.side,who+('SI'.includes(D[it.id][2])?'cast':'discard')+vs+nmOf(it))}
 for(const sd of['p','e'])if(came[sd].length)add(sd,and(came[sd])+(came[sd].length>1?' join ':' joins ')+(sd=='p'?me_:du?TH:'them'));
 if(S.cmb&&!P.cmb){const A=S.cmb.atk.map(u=>nmOf(S.z.get(u))),me=S.cmb.by=='p';add(me?'p':'e',(me?me_+' attacks with ':TH+' attack'+v3+'with ')+and(A))}
 if(!blow){dead();hurt()}
 notes();
 if(S.rv)record.rv=S.rv;if(LOG.length>120)LOG.splice(0,LOG.length-120)}
function write(){if(!wr)return;const up=led.classList.contains('up'),L=LOG.slice(up?-60:-9);wr.innerHTML='';const past=document.createElement('div');past.className='past';
 L.forEach(([c,t],i)=>{const d=document.createElement('div');d.className='l '+c;d.textContent=t;if(!up)d.style.opacity=Math.max(.62,1-(L.length-1-i)*.07);past.appendChild(d)});wr.appendChild(past);
 if(ask||askB.length){const n=ask.length+askB.reduce((a,b)=>a+b.t.length+8,0),k=document.createElement('div');k.className='ask';k.style.fontSize=(up?25:n<50?40:n<85?35:n<120?31:27)+'px';if(ask){const d=document.createElement('div');d.textContent=ask;k.appendChild(d)}for(const b of askB){const a=document.createElement('a');a.dataset.b=b.b;a.setAttribute('role','button');a.textContent=b.t;k.appendChild(a)}wr.appendChild(k)}
 const z=hot&&hot.querySelector('.lz');if(z)z.style.pointerEvents=askB.length?'none':''}
function say(s){const q=s.bt.filter(b=>!s.end&&!s.rv&&!b.off&&!['atk','atkall','res','end','ok','bp'].includes(b.b));let m=s.msg;
 if(s.end)m='';else if(s.rv)m=(s.rvt?s.rvt+(/pass$/.test(s.rvt)?': ':' '):s.nm+(/^The (Cicones|Sirens|Shades|Lotus|Suitors|Jotnar|Norns)|^Cattle/.test(s.nm)?' play ':' plays '))+s.rvn+'. Click to go on.';
 else if(s.du&&!/^Blocks are set/.test(m))m=duSay(m);
 else if(s.qp&&!s.mode)m=s.nm+' waits. Cast a quick spell.';
 else if(/^They attack!/.test(m))m=foe.a+' Click your defender, then its attacker. Blow the horn when you are ready.';
 else if(/^Blocks are set/.test(m))m=Object.keys(s.cmb&&s.cmb.blk||{}).length?foe.b+' Blow the horn to strike.':'Nobody blocks. Blow the horn to strike.';
 else if(/Mana refills/.test(m))m='';
 else if(s.ph=='enemy')m='';
 ask=m;askB=q;if(q.length)led.classList.contains('up')&&lift(0);write()}
function props(s){duRsc(s);R.classList.toggle('holds',!!s.rv||!!s.end);if(s.rv||s.end)noScroll();const B=n=>s.bt.find(b=>b.b==n&&!b.off),h=B('res')||B('atk')||B('atkall'),n=B('end'),set=(o,b,t)=>{o.e.classList.toggle('use',!!b);o.e.classList.toggle('off',!b);if(b){o.e.dataset.b=b.b;o.e.dataset.stip=t;o.e.setAttribute('role','button');o.e.setAttribute('aria-label',t)}else{delete o.e.dataset.b;delete o.e.dataset.stip}};
 set(horn,h,h&&(h.b=='res'?'Resolve combat':h.b=='atk'?h.t:'Attack with all'));set(bell,n,'End turn');
 if(hero()=='odin'){const k=B('bp'),z=kni.z;kni.classList.toggle('use',!!k);z.style.pointerEvents=k?'auto':'none';if(k){z.dataset.b='bp';z.dataset.stip=`Blood price: pay ${s.bpc} life to gain 1 mana. ${s.bpl==1?'Once more':s.bpl+' more times'} this turn.`;z.setAttribute('role','button');z.setAttribute('aria-label','Blood price')}else{delete z.dataset.b;delete z.dataset.stip}}
 const xf=s.mode&&(s.mode.t=='xf'||s.mode.t===2),aim=s.ph=='main'&&s.sel.length;zE.classList.toggle('aim',!!xf);zP.classList.toggle('aim',s.mode&&s.mode.t===2);for(const z of[zE,T.zF,zP])z.style.pointerEvents=xf||aim&&z!==zP?'auto':'none';
 for(const z of['lib','gyp','gye']){const e=hot.querySelector('[data-z='+z+']'),x=document.querySelector('#app .decks [data-z="'+z+'"] .tip');if(e&&x)e.dataset.stip=txt(x.innerHTML)}
 if(s.mode)felt.dataset.b='cancel';else delete felt.dataset.b}
/* ---------- where a card rests ---------- */
const rows={p:fk.p.s,e:fk.e.s},IW={p:78,e:72};
function rest(u,s){const it=s.z.get(u);if(!it)return null;const zn=it.zone;if(s.gl&&zn=='pb')return spRest(u,s);
 if(zn=='ph'){const L=s.order.ph,i=L.indexOf(u),r=HX(i,L.length),h=hov&&hov.zone=='ph'&&s.z.get(hov.u)?L.indexOf(hov.u):-1,m=s.mode&&s.mode.u==u;if(h==i)return{...held(Math.max(150,Math.min(1450,scr(r.x,r.s,r.z)[0])),716,330),rx:-32,ry:0,rz:0,w:170,so:0};if(m)return{...held(scr(r.x,r.s,r.z)[0],750,312),rx:-32,ry:0,rz:0,w:r.w,so:0};if(h>=0){const d=i-h,p=held(scr(r.x,r.s,r.z)[0]+Math.sign(d)*Math.max(0,62-Math.abs(d)*14),785,290+i*.5);return{...r,x:p.x}}return r}
 if(zn=='eh'){const L=s.order.eh;return HE(L.indexOf(u),L.length)}
 if(zn=='pg'||zn=='eg'){const p=zn=='pg'?GP:GE;return{x:p.x,s:p.s,z:4,ry:0,rx:0,rz:((u*53)%9)-4,w:GW[zn=='pg'?'p':'e'],so:.7}}
 if(zn=='rv')return{...HOLD,so:0};
 const side=it.side,L=s.order[zn];
 if(it.on&&s.z.get(it.on)&&s.z.get(it.on).zone==zn){const w=s.z.get(it.on),r=rest(it.on,s),n=L.filter(q=>s.z.get(q).on==it.on).indexOf(u);const a=w.tap&&r.rz>45;return{...r,x:r.x+(a?22+n*14:-24-n*10),s:r.s+(a?-26-n*8:-24-n*14),z:Math.max(1.2,r.z-1.6-n*.4),rz:r.rz-5-n*2,w:104}}
 if(!it.cr){const M=L.filter(q=>{const x=s.z.get(q);return !x.cr&&!(x.on&&s.z.get(x.on))}),i=M.indexOf(u),n=M.length;const q=tab(side=='e'?304-i*Math.min(78,96/Math.max(1,n-1)):302-i*Math.min(102,206/Math.max(1,n-1)),FY[side]);if(hov&&hov.u==u)return{...held(Math.max(130,scr(q.x,q.s)[0]),FY[side],330),rx:-32,ry:0,rz:0,w:131,so:.4,br:1};return{x:q.x,s:q.s,z:2+i*1.2,rx:0,ry:0,rz:(it.tap?90:0)+1.5,w:IW[side],so:.7,br:it.tap?.66:1}}
 const cs=L.filter(q=>s.z.get(q).cr),n=cs.length,i=cs.indexOf(u),room=(RX-LX)/fk[side].k,
  // a card on its side is as wide as it is tall: every place is broad enough for that, so nobody ever lies on a neighbour
  wd=Math.min(side=='e'?110:106,(room/n-9)/1.404),sp=Math.min(room/n,wd*1.404+16),cx=0;let x=cx+(i-(n-1)/2)*sp,y=rows[side],z=3,tap=it.tap;const f=side=='p'?-1:1;
 const cu=s.cmb;if(cu&&cu.atk.includes(u)){y+=f*34;z=20;tap=false}else if(cu&&side!=cu.by){for(const a in cu.blk)if(cu.blk[a]==u||cu.bx[a]==u){const r=rest(+a,s);if(r){const two=cu.bx[a];x=r.x+(two?(cu.bx[a]==u?40:-40):0);y=rows[side]+f*30;z=6+(cu.bx[a]==u?2:0)}}}
 else if(side=='p'&&s.sel.includes(u)&&!cu){y-=34;z=16}else if(it.def){y-=f*13}
 if(it.fl)z+=tap?LIFT.tap:LIFT.up;
 let w=wd;// under the hand it comes up to be read; it grows away from its counter, so that stays under the pointer
 const up=hov&&hov.u==u&&!cu;if(up){tap=false;const b=scr(x,y+wd*.702,z)[1];z=Math.max(22,z);w=Math.max(150/fk[side].k*1.12,wd*1.2);for(let i=0;i<4;i++)y-=(scr(x,y+w*.702,z)[1]-b)/fk[side].k}
 return{x,s:y,z,rx:0,ry:0,rz:(tap?90:0)+((u*37)%5-2)*(tap?.5:.7),w,so:.9,br:tap?.66:1}}
let hov=null;function over(k){if(k&&(!k.zone||!['ph','pb','eb'].includes(k.zone)))k=null;if(hov===k)return;const a=hov;hov=k;if(a)a.e.classList.remove('up');if(k&&!(last&&last.cmb))k.e.classList.add('up');
 if(!last||run&&!(k&&k.zone=='ph')&&!(a&&a.zone=='ph'))return;settle(last,.17,1);
 // the scroll is placed by where the card is: ask for it again once the card has come up
 if(k)gsap.delayedCall(.2,()=>{if(hov===k&&T.on&&!last.rv){const c=k.fr.querySelector('.cd');if(c){const v=new MouseEvent('mouseover',{bubbles:true});v.tfix=1;c.dispatchEvent(v)}}})}
const noScroll=()=>{try{const v=new MouseEvent('mouseover',{bubbles:true});v.tfix=1;$('.vg').dispatchEvent(v)}catch(e){}};
/* ---------- moving ---------- */
const to=(k,at,d,v,ez)=>{const q={...v,duration:d,ease:ez||'power2.inOut',overwrite:'auto'};if(still()){q.duration=.001;at=0}(TL||gsap.timeline()).to(k,q,at);wake(at+d+.15)};let TL=null;
const mv=(k,at,d,v,h,ez)=>{const {z,...r}=v;to(k,at,d,r,ez);to(k,at,d*.5,{z:h},'power2.out');to(k,at+d*.5,d*.5,{z},'power2.in')};
const call=(at,f)=>{if(still())at=0;(TL||gsap.timeline()).call(f,null,at);wake(at+.2)};
const boom=(at,v,x,y,f,n)=>{call(at,()=>{if(still())return;gsap.fromTo(shake,{v},{v:0,duration:.5,ease:'power3.out'});if(x!=null)fx.push({t:clock,d:.75,n:n||26,x,y,v:120,f:f||110});wake(.9);snd(v>9?'hit':'thud')})};
const mood=(n,at,hold,d=.13)=>{const m=moods[n];to(m,at,d,{opacity:1},'none');if(hold)to(m,at+hold,.45,{opacity:0},'power1.inOut')};
const life=(sd,n,at,th)=>call(at,()=>{const d=DI[sd],o=d.v||0;n=Math.max(0,n);if(n===o)return;d.v=n;d.ev=[...d.ev.slice(-1),[clock,n,th?1:0]];wake(1.6);if(!n)fx.push({t:clock,d:.8,n:24,x:d.x,y:d.y,v:130,f:120});if(sd=='p')gsap.to(dark,{v:Math.max(0,(10-n)/10)*.45,duration:.8});if(!still()&&n&&!th)gsap.delayedCall((Math.abs(o-n)>2?.5:.42)/ts,()=>{gsap.fromTo(shake,{v:Math.abs(o-n)>2?5:2},{v:0,duration:.4});snd('thud')});if(still())d.ev=[[clock-9,n]]});
const mana=(sd,n,at)=>call(at,()=>{const d=JR[sd];if(n===d.v)return;const up=n>(d.v||0);d.v=n;d.ev=[...d.ev.slice(-1),[still()?clock-9:clock,n]];wake(2.6);if(up&&sd=='p'&&opened)snd('coin',0)});
// one rune burns for each point of Rage; the third and the sixth are the great ones (Wounded, Frenzy). Past six the plate still counts
const rage=(n,at)=>{if(n==null)return;call(at,()=>{const o=stv.n;if(o===n)return;stv.n=n;const k=Math.min(6,n);stv.children[1].style.clipPath=`inset(${n?STV[k]:100}% 0 0 0)`;stv.lastChild.textContent=n;stv.classList.toggle('w',n>=3);stv.classList.toggle('f',n>=6);
 stv.z.dataset.stip=`Rage: +1 for each life you lose (up to 9), −3 at the end of each of your turns. At 3 you are Wounded, at 6 in a Frenzy: Battle-rage gives +3 power.`;
 if(o!=null&&n>o){if(!still()){gsap.fromTo(stv.children[1],{filter:'brightness(2.4)'},{filter:'brightness(1)',duration:.7,clearProps:'filter'});const g=n>=3&&o<3||n>=6&&o<6;if(g){const c=[SV.x,SV.y];fx.push({t:clock,d:.9,n:26,x:c[0],y:c[1],v:70,up:50,f:110});wake(1.1)}}snd('smoke')}})};
// how far down from the top of the stave the fire of 1..6 runes reaches (percent)
const STV=[100,62.4,55,41.8,33.2,23.8,2];
// Wukong's staff: a golden ring burns for each point of Momentum (three = Flow, a card is drawn); the seal of the type he played last glows
const chain=(S,at)=>{if(S.mo==null)return;call(at,()=>{const n=S.mo,o=stv.n,k=S.flw?3:Math.min(3,n);if(o!==n||stv.k!==k){stv.children[1].style.clipPath=`inset(${[100,64,42,20][k]}% 0 0 0)`;stv.lastChild.textContent=n;stv.classList.toggle('w',k>0);stv.classList.toggle('f',S.flw);
  if(o!=null&&n>o){if(!still()){gsap.fromTo(stv.children[1],{filter:'brightness(2.2)'},{filter:'brightness(1)',duration:.6,clearProps:'filter'});if(k==3&&stv.k<3){fx.push({t:clock,d:.9,n:26,x:SV.x,y:SV.y,v:70,up:50,f:110});wake(1.1)}}snd('smoke')}stv.n=n;stv.k=k}
 const W={st:'Strike',tr:'Trick',lp:'Leap'},L=S.lt;for(const e of sea){const on=e.dataset.t===L;if(on&&!e.classList.contains('on')&&!still())gsap.fromTo(e.firstChild,{y:-26},{y:0,duration:.22,ease:'power3.in',clearProps:'transform'});e.classList.toggle('on',on)}
 stv.z.dataset.stip=`Momentum: +1 each time you play a card of a different type than the card before it. The first time each turn it reaches ${WKFLOW}, you draw a card${S.flw?' (drawn this turn)':''}. It resets every turn. Cards played this turn: ${S.cp}.`;
 sea.z.dataset.stip=L?`Last played: ${W[L]}. Play a ${Object.keys(W).filter(x=>x!=L).map(x=>W[x]).join(' or a ')} next for +1 Momentum.`:'Strike, Trick, Leap: the seal of the card type you played last glows here.'})};
const cut=at=>{if(still())return;call(at,()=>{gsap.fromTo(kni.firstChild,{y:0,rotation:0},{y:-70,rotation:-10,duration:.13,yoyo:true,repeat:1,ease:'power2.out',clearProps:'transform'});snd('swing')})};
const dress=(k,it)=>{k.zone=it.zone;const ho=it.on&&C.get(it.on);k.fl=it.fl||!!(ho&&ho.fl);k.ph=it.on||k.u;k.low=ho?ho.low:it.tap;if(k.st!==it.st){k.st=it.st;for(const c of['atk','blk','def'])k.e.classList.toggle('s-'+c,it.st==c)}if(it.html)face(k,it.html,it.cls);const h=!!it.html&&(it.zone=='ph'||it.zone=='pb'||it.zone=='eb');if(k.hot!==h){k.hot=h;k.e.classList.toggle('hot',h)}if(it.cr&&it.zone!='ph')beads(k,it.zone=='pg'||it.zone=='eg'?0:it.dmg)};
const goto_=(k,r,at,d)=>{const h=[r.x,r.s,r.z,r.rx,r.ry,r.rz,r.w,(r.br||1)*9].map(v=>(v||0).toFixed(1)).join();if(k.home===h)return 0;const f=!k.home;k.home=h;to(k,at,f?.001:d,{x:r.x,s:r.s,z:r.z,rx:r.rx||0,ry:r.ry||0,rz:r.rz||0,w:r.w,so:r.so==null?.7:r.so,o:1,br:r.br||1});return 1};
const setHome=(k,r)=>{k.home=[r.x,r.s,r.z,r.rx,r.ry,r.rz,r.w,(r.br||1)*9].map(v=>(v||0).toFixed(1)).join()};
/* everything lies where it should: whatever the story above did or missed, this puts it right */
function settle(s,d,quick){if(!quick)for(const [u,it] of s.z){const k=C.get(u);if(k)dress(k,it)}for(const [u,it] of s.z){const k=C.get(u);if(!k||it.zone=='pg'||it.zone=='eg')continue;const r=rest(u,s);if(r)goto_(k,r,0,d)}
 // whatever came to a graveyard without crossing the table still lies on top of it
 for(const zn of['pg','eg']){let u=0;for(const [q,it] of s.z)if(it.zone==zn)u=q;if(u&&!C.get(u)){const it=s.z.get(u),k=mkCard(u,it.side),r=rest(u,s);dress(k,it);Object.assign(k,{x:r.x,s:r.s,z:4+(gz%60)*.5,rx:0,ry:0,rz:r.rz,w:r.w,so:.7,br:.85,o:0});setHome(k,r);to(k,0,.25,{o:1})}}}
const toGy=(k,it,at,d=.5)=>{gz+=1.2;const side=it.zone=='pg'?'p':'e',p=side=='p'?GP:GE,r={x:p.x,s:p.s,z:4+(gz%60)*.5,rx:0,ry:0,rz:((k.u*53)%9)-4,w:GW[side],so:.7,br:.85};k.zone=it.zone;setHome(k,r);k.e.classList.remove('hot');k.hot=false;mv(k,at,d,r,70);k.br=Math.min(k.br,.95);call(at+d*.5,()=>{dress(k,it);const L=[...C.values()].filter(q=>q.zone==k.zone&&q!==k);while(L.length>3)kill(L.shift())})};
const xy=k=>scr(k.x,k.s,k.z);
/* ---------- one step: from how it stood (P) to how it stands (S) ---------- */
function step(P,S,t=0){seat(P,S);const cards=()=>[...C.values()];
 const ev=S.ev,has=(n,u)=>ev.find(e=>e[0]==n&&e[1]==u),isNew=u=>!P||!P.z.get(u);
 call(0,()=>{thick(deckP,S.d);thick(deckE,S.ed)});
 // a blow that hung in the air falls first
 if(P&&P.cmb&&!S.cmb)t=strike(P,S,t);
 // whose turn it is
 const mineNow=S.ph!='enemy'&&S.ph!='blockP',minWas=P?P.ph!='enemy'&&P.ph!='blockP':mineNow;
 if(P&&mineNow!=minWas&&!S.end){const eye=!mineNow;if(eye){[[-16,.09],[13,.15],[-8,.15],[4,.14],[0,.14]].reduce((x,[r,d])=>{to(bell,x,d,{r},'sine.inOut');return x+d},t);t+=.35}to(stone,t,.17,{sx:0,dy:-24},'power1.in');call(t+.17,()=>{stone.im[eye?1:0].style.opacity=1;stone.im[eye?0:1].style.opacity=0});to(stone,t+.17,.2,{sx:1,dy:0},'power1.out');t+=.4}
 // the horn sounds
 if(S.cmb&&!(P&&P.cmb)){const me=S.cmb.by=='p';if(me){to(horn,t,.16,{r:-16,dy:-26,q:1.12},'power2.out');call(t+.1,()=>{gsap.fromTo(shake,{v:3},{v:0,duration:.6});snd('swing')});to(horn,t+.5,.28,{r:0,dy:0,q:1});t+=.3}else{mood('grin',t,1.3,.2);t+=.15}}
 // offered: a card burns and its fire fills the jar
 for(const e of ev)if(e[0]=='offer'){const k=C.get(e[1]),it=S.z.get(e[1]);if(!k)continue;const p=xy(k);to(k,t,.26,{z:74,rx:-14,rz:0},'power2.out');to(k,t+.08,.32,{gl:.95},'power2.in');call(t+.3,()=>{fx.push({t:clock,d:1.1,n:30,x:p[0],y:p[1]-20,v:46,up:120,f:90});wake(1.3);snd('smoke')});to(k,t+.55,.35,{gl:0});mana(k.side,S[k.side=='p'?'mn':'emn'],t+.6);if(it&&(it.zone=='pg'||it.zone=='eg'))toGy(k,it,t+.5);else gone(k,t+.5);k.busy=1;t+=.62}
 // spells: yours from the hand, his from the card he held up
 const put=[];for(const [u,it] of S.z){const k=C.get(u),was=P&&P.z.get(u);if(!k||k.busy)continue;
  if((it.zone=='pg'||it.zone=='eg')&&(k.limbo||was&&(was.zone=='ph'||was.zone=='rv'||was.zone=='eh'))&&'SI'.includes(D[it.id][2])){const e=has('spell',u);let q=e&&e[2]?C.get(e[2]):null;if(!q)for(const [w,x] of S.z){const y=P.z.get(w);if(y&&w!==u&&(x.dmg>y.dmg||(y.zone=='pb'||y.zone=='eb')&&(x.zone=='pg'||x.zone=='eg'))){q=C.get(w);break}}
   const r=q&&q!==k?{x:q.x+10,s:q.s+20}:{x:-20,s:270};dress(k,{...it,zone:'spell'});if(S.du&&it.side=='e'){const h=HOLD;to(k,t,.4,{x:h.x,s:h.s,z:h.z,rx:h.rx,ry:0,rz:h.rz,w:h.w,so:0,o:1,br:1});t+=1.5}to(k,t,.4,{...r,z:130,rx:-20,ry:0,rz:3,w:116,so:1,br:1});to(k,t+.42,.26,{gl:.9});const c=scr(r.x,r.s);call(t+.62,()=>{fx.push({t:clock,d:1,n:34,x:c[0],y:c[1],v:90,up:60,f:120});wake(1.2);snd('chime')});if(q&&q!==k){to(q,t+.6,.16,{gl:.55});to(q,t+.8,.5,{gl:0});call(t+.66,()=>{const x=S.z.get(q.u);if(x&&x.zone!='pg'&&x.zone!='eg')dress(q,x)})}to(k,t+.78,.25,{gl:0});toGy(k,it,t+.8);k.busy=1;t+=.95}
  else if((it.zone=='pb'||it.zone=='eb')&&!(was&&(was.zone=='pb'||was.zone=='eb')))put.push([k,it,was])}
 // laid on the table
 for(const [u,it] of S.z)if((it.zone=='pb'||it.zone=='eb')&&!C.get(u)){const k=mkCard(u,it.side),r=rest(u,S);Object.assign(k,{x:r.x,s:r.s+(it.side=='p'?60:-60),z:150,ry:0,w:r.w,o:0,so:.3});put.push([k,it,null])}
 for(const [k,it] of put){const r=rest(k.u,S),big=it.id==foe.big&&it.cr,m=it.side=='p';setHome(k,r);dress(k,it);k.busy=1;to(k,t,big?.5:.36,{x:r.x,s:r.s,rx:m?-12:-10,ry:0,rz:m?-3:4,w:r.w*(big?1.25:1),z:big?170:96,o:1,so:.9,br:r.br||1});const a=t+(big?.92:.42);if(it.fl&&!big)to(k,a,.34,{z:r.z,rx:0,rz:r.rz,w:r.w},'power2.out');else to(k,a,.14,{z:r.z,rx:0,rz:r.rz,w:r.w},'power3.in');const p=scr(r.x,r.s);if(big){mood('grin',t,1.7,.2);boom(a+.12,17,p[0],p[1],150)}else if(it.fl)call(a,()=>snd('swing'));else boom(a+.12,it.cr?5:3);mana(it.side,S[m?'mn':'emn'],t+.1);t+=big?1.2:.5}
 // the dead, and whatever left the table some other way
 for(const k of cards()){if(k.busy||k.gone)continue;const it=S.z.get(k.u),was=P&&P.z.get(k.u);if(!it){
  // between his OK and its place on the table the card he held up belongs to no pile: it waits in the air
  if((k.zone=='rv'||k.limbo)&&S.ph=='enemy'&&(k.limbo=(k.limbo||0)+1)<3)continue;gone(k,t);continue}if((it.zone=='pg'||it.zone=='eg')&&k.zone!=it.zone){const onT=was&&(was.zone=='pb'||was.zone=='eb');if(onT){to(k,t,.28,{br:.35,z:12});call(t+.05,()=>snd('crack'));toGy(k,it,t+.22);t+=.3}else toGy(k,it,t)}}
 // drawn
 for(const zn of['ph','eh'])for(const u of S.order[zn]){const it=S.z.get(u);if(C.get(u))continue;const m=zn=='ph',k=mkCard(u,it.side),was=P&&P.z.get(u),d=m?DP:DE;Object.assign(k,{x:d.x,s:d.s,z:(m?deckP:deckE).top||20,w:d.w,ry:180,rz:0,o:0});dress(k,it);const r=rest(u,S);setHome(k,r);to(k,t,.02,{o:1});if(m)to(k,t+.02,.46,{...r});else mv(k,t+.02,.44,r,60);call(t,()=>snd('slide'));t+=m?.15:.12}
 // the rest: marks of damage, stances, taps, blocks, life and mana
 call(t,()=>{for(const [u,it] of S.z){const k=C.get(u);if(k&&it.zone!='pg'&&it.zone!='eg')dress(k,it)}});
 for(const [u,it] of S.z){const k=C.get(u);if(!k||k.busy||it.zone=='pg'||it.zone=='eg')continue;const r=rest(u,S);if(it.zone=='rv'&&k.zone!='rv'){k.zone='rv';dress(k,it);setHome(k,r);const f=S.z.get(u);to(k,t,.42,{...r,o:1,br:1});call(t,()=>{T.rvAt=clock;snd('slide');noScroll()});t+=.2;continue}goto_(k,r,t,.32)}
 for(const k of cards()){k.busy=0;if(S.z.get(k.u))k.limbo=0}
 if(P&&S.bp>P.bp)cut(t);life('p',S.pl,t);life('e',S.el,t);mana('p',S.mn,t);mana('e',S.emn,t);rage(S.rage,t);chain(S,t);
 if(P&&S.el<P.el&&!(P.cmb&&!S.cmb))mood(P.el-S.el>4?'roar':'wince',t,1.1,.1);
 return t}
const gone=(k,at)=>{if(k.gone)return;k.gone=k.busy=1;k.zone='';k.e.classList.remove('hot');C.delete(k.u);const z={e:k.e,sh:k.sh};C.set('x'+k.u+'_'+(gz+=.01),k);const key=[...C.entries()].find(x=>x[1]===k)[0];to(k,at,.32,{gl:.8,z:50});to(k,at+.3,.3,{o:0});call(at+.65,()=>{gsap.killTweensOf(k);z.e.remove();z.sh.remove();C.delete(key)})};
/* the blows of a fight, one after another */
function strike(P,S,t){const cb=P.cmb,by=cb.by,dir=by=='p'?-1:1,A=cb.atk.map(u=>C.get(u)).filter(Boolean);let you=P.pl,him=P.el;const lossP=P.pl-S.pl,lossE=P.el-S.el;
 A.forEach(k=>{const r=rest(k.u,P);if(!r)return;const bs=[cb.blk[k.u],cb.bx[k.u]].filter(Boolean).map(u=>C.get(u)).filter(Boolean),tg=!bs.length&&cb.tg[k.u]&&C.get(cb.tg[k.u]),B=tg?[tg]:bs,pw=(P.z.get(k.u)||{}).pw||0;let a=t;call(a,()=>snd('swing'));to(k,a,.24,{z:110,rx:dir*-10,s:r.s-dir*24,rz:0},'power2.out');
  if(B.length){const q=rest(B[0].u,P)||B[0],qx=B.length>1?r.x:q.x;to(k,a+.24,.13,{x:qx,s:q.s-dir*46,z:34,rx:dir*14},'power4.in');const p=scr(qx,q.s-dir*30);boom(a+.36,15,p[0],p[1],140);call(a+.4,()=>{for(const c of[k,...B]){const n=S.z.get(c.u),o=P.z.get(c.u);if(n&&n.zone!='pg'&&n.zone!='eg')dress(c,{...n,zone:o.zone,cls:''});else beads(c,Math.min(9,(c===k?B.reduce((x,b)=>x+((P.z.get(b.u)||{}).pw||0),0):pw)+o.dmg))}});B.forEach(b=>{const w=rest(b.u,P)||b;to(b,a+.37,.1,{s:w.s+dir*24,rz:(w.rz||0)+8,z:14},'power3.out');to(b,a+.49,.24,{s:w.s,z:w.z,rz:w.rz||0},'power2.in')});a+=.5}
  const loss=by=='p'?lossE:lossP,left=by=='p'?him-S.el:you-S.pl,over=B.length&&loss>0&&left>0&&cb.atk.length==1;
  if(!B.length||over){const ex=by=='p'?{x:-40,s:36}:{x:-40,s:455};to(k,a+(B.length?.02:.26),.16,{...ex,z:46,rx:dir*16},'power4.in');const h=a+(B.length?.17:.41),p=scr(ex.x,ex.s);boom(h,by=='p'?15:22,p[0],p[1]+(by=='p'?-40:60),170);const n=k===A[A.length-1]||over?left:Math.min(left,pw);
   if(n>0){if(by=='p'){him-=n;mood(n>=5?'roar':'wince',h-.04,1.3,.09);life('e',him,h)}else{you-=n;mood('grin',h-.2,1.6,.18);life('p',you,h);call(h,()=>snd('hurt'))}}a=h-.06}
  to(k,a+.1,.34,{x:r.x,s:r.s,rx:0,rz:r.rz,z:60});to(k,a+.44,.13,{z:r.z},'power2.in');k.home='';t=a+.5});
 return t+.08}
/* ---------- the beginning and the end ---------- */
function open(S){opened=false;const cv=$('.cv');for(const d of[DI.p,DI.e,JR.p,JR.e]){d.ev=[];d.v=0}lowSig='';gsap.set(cv,{opacity:0});Object.values(moods).forEach(m=>gsap.set(m,{opacity:0}));stone.im[0].style.opacity=1;stone.im[1].style.opacity=0;thick(deckP,S.d+S.order.ph.length);thick(deckE,S.ed+S.order.eh.length);
 if(!still()){Object.assign(cam,{k:1.9,x:-720,y:0});dark.v=.7;to(cam,.35,1.25,{k:1,x:0,y:0},'power3.inOut');to(dark,.5,1,{v:0});T.sl=1}
 life('e',S.el,.95,1);life('p',S.pl,1.15,1);boom(1.2,4);boom(1.42,5);let t=1.55;
 for(const zn of['eh','ph'])S.order[zn].forEach((u,i)=>{const it=S.z.get(u),m=zn=='ph',d=m?DP:DE,k=mkCard(u,it.side);Object.assign(k,{x:d.x,s:d.s,z:20,w:d.w,o:0});dress(k,it);const r=rest(u,S),a=t+i*.1+(m?.12:0);setHome(k,r);to(k,a,.02,{o:1});if(m)to(k,a+.02,.48,r);else mv(k,a+.02,.44,r,60);call(a,()=>snd('slide'))});
 t+=.12+S.order.ph.length*.1+.3;for(const u of[...S.order.pb,...S.order.eb]){const it=S.z.get(u),k=mkCard(u,it.side),r=rest(u,S);Object.assign(k,{x:r.x,s:r.s,z:150,ry:0,w:r.w,o:0});dress(k,it);setHome(k,r);to(k,t,.05,{o:1});to(k,t,.3,{...r},'power3.in');if(!it.fl)boom(t+.28,3)}
 mana('p',S.mn,t);mana('e',S.emn,t);rage(S.rage,t);chain(S,t);call(t+.05,()=>{opened=true;thick(deckP,S.d);thick(deckE,S.ed)});return t+.1}
function finish(P,S){let t=.1;const mood=(n,at,h,d)=>call(at,()=>{for(const m in moods){gsap.killTweensOf(moods[m]);if(m!=n)gsap.to(moods[m],{opacity:0,duration:.5})}gsap.to(moods[n],{opacity:1,duration:d})});const h=[...C.values()];
 if(S.end=='won'){for(const k of h)if(k.zone=='eh')to(k,t+.1,.5,{o:0});// his cards go with him: nothing hides the fallen face
  mood('wince',t,0,.2);life('e',0,t);t+=.75;mood('dead',t,0,.45);boom(t+.42,20);t+=.75;for(const k of h)if(k.side=='e'&&k.zone!='eg')to(k,t-.2,.9,{br:.35});to(dark,t,1,{v:.2});t+=S.ph=='kleos'||S.fin?.7:1.15;if(S.ph=='kleos'||S.fin)return t}
 else{mood('grin',t,0,.25);life('p',0,t+.1);if(S.du&&S.el<=0)life('e',0,t+.1);to(dark,t+.4,1.3,{v:S.fin?.28:1});for(const k of h)if(k.side=='p')to(k,t+.3,1.1,{br:.3});if(S.fin)return t+1.5;t+=1.9}
 to($('.cv'),t,.45,{opacity:1},'power1.in');return t+.5}
/* ---------- the runner: steps play one after another, faster if several are waiting ---------- */
const waitT=(s,my)=>new Promise(r=>{if(s<=0||still())return r();const end=clock+s,lim=performance.now()+s*1000/ts+1500,f=()=>{if(my!==tok||clock>=end||performance.now()>lim){gsap.ticker.remove(f);r()}};gsap.ticker.add(f)});
async function go(){if(run)return;run=1;const my=tok;try{while(Q.length&&my===tok){const S=Q.shift();ts=Q.length>2?2.2:Q.length?1.35:1;
  if(!last){if(typeof ldReady!='undefined')await ldReady;while(my===tok&&(FXH.on||!mats))await new Promise(r=>setTimeout(r,60));if(my!==tok)return;clock+=.01}
  TL=gsap.timeline();TL.timeScale(ts);let t=0,P=last;
  if(!P&&base&&!S.end){const B=base;base=null;lay(B);P=B;t=step(B,S,.4)}else if(!P)t=S.end?reopen(S):open(S);else if(S.end){if(P.cmb)t=strike(P,S,0);const t1=t;const o=TL;TL=gsap.timeline({delay:t1/ts});TL.timeScale(ts);wake(t1+4);t=t1+finish(P,S)}else t=step(P,S);
  last=S;TL=null;
  // the ledger, horn and bell speak only once the blow or the shown card has landed
  const blow=P&&!S.end&&t>.3&&(P.cmb&&!S.cmb||P.rv&&!S.rv);if(blow&&!still()){ask='';askB=[];write();for(const o of[horn,bell]){o.e.classList.remove('use');o.e.classList.add('off');delete o.e.dataset.b}gsap.delayedCall(Math.max(0,t-.2)/ts,()=>{if(my===tok){record(P,S);if(last===S){say(S);props(S)}else write()}})}else{record(P,S);say(S);props(S)}
  wake(t+.8);await waitT(t,my);if(my!==tok)return;if(S.end){if(S.end=='won'&&S.ph=='kleos'&&G.phase=='kleos'&&G.e===cur){run=0;ts=1;spoils(S)}else if(S.fin&&endOk()&&G.e===cur){run=0;ts=1;ends(S)}else leave(1);return}}}catch(e){fail(e)}finally{if(my===tok){run=0;ts=1;if(last&&T.on&&!Q.length)try{if(hov&&!C.has(hov.u))hov=null;settle(last,.2)}catch(e){}}}}
const fail=e=>{try{console.warn('table',e)}catch(_){}T.dead=true;leave(1)};
/* ---------- in and out ---------- */
T.enter=()=>{const du=duel(),nm=du?'duel':G.e.nm;foe=du?DU:FOES[nm];T.load(nm).catch(fail);build();clear();cur=online()?'net':G.e;T.on=true;duRsc();if(du){duSeen=G.tfn||0;if(!base)duReady()}{const K=kit();put(stone.im[0],DIR+K.you+'.webp');put(stone.im[1],DIR+K.foe+'.webp');R.dataset.h=KIT[hero()]?hero():'ody';if(K.rod){put(stv.children[0],DIR+K.rod[0]+'.webp');put(stv.children[1],DIR+K.rod[1]+'.webp')}if(K.own.includes('knife'))put(kni.firstChild,DIR+'knife.webp');if(K.own.includes('seal_st'))for(const e of sea){put(e.firstChild,DIR+'seal_'+e.dataset.t+'.webp');e.classList.remove('on')}stv.n=null;stv.k=0;stv.children[1].style.clipPath='inset(100% 0 0 0)';stv.lastChild.textContent='0';stv.classList.remove('w','f')}H.classList.add('tfon');R.style.display='';for(const q of['.b0','.bgx'])paper($(q),DIR+foe.id+'/bg.webp');for(const n in moods)if(du){moods[n].dataset.pic='';moods[n].style.backgroundImage=''}else paper(moods[n],DIR+foe.id+'/'+n+'.webp');
 deckP.forEach(l=>paper(l.firstChild,OB()));deckE.forEach(l=>paper(l.firstChild,EB()));gsap.set($('.cv'),{opacity:0});size();tickOn()};
function clear(){endClear();spClear();tok++;run=0;Q=[];last=null;EV=[];ending=false;hov=null;for(const k of[...C.values()]){gsap.killTweensOf(k);k.e.remove();k.sh.remove()}C.clear();fx=[];if(!base)LOG.length=0;ask='';askB=[];record.rv=0;if(wr)wr.innerHTML='';for(const o of obl){gsap.killTweensOf(o);Object.assign(o,{r:0,q:1,sx:1,dy:0})}for(const o of[cam,shake,dark,...Object.values(moods)])if(o)gsap.killTweensOf(o);if(shake){shake.v=0;dark.v=0;Object.assign(cam,{k:1,x:0,y:0})}}
function leave(again){if(!T.on)return;T.on=false;clear();tickOff();cur=null;H.classList.remove('tfon');if(R)R.style.display='none';
 try{FXS.ph='main';FXS.field=null;AN.eRef=null;if(G&&G.e&&typeof JU!='undefined'){JU.e=null}}catch(e){}if(again)try{render()}catch(e){}}
T.leave=leave;
T.before=()=>{if(hold())return;if(G&&G.hs){if(G.phase=='hsPass'){if(T.on)handoff();else if(!G.hs.pass||G.hs.pass.kind=='start')base=null}else if(!FIGHT.includes(G.phase))base=null}else base=null;
 if(T.on){if(T.want()&&!same()){leave();T.enter()}else if(!T.want()&&!(same()&&['kleos','lost','victory','hsEnd'].includes(G.phase)&&!T.dead))leave()}else if(T.want()||G&&G.phase=='victory'&&endOk())T.enter()};
T.after=()=>{if(hold())return;if(T.on&&GL)return spAfter();if(!T.on||ending)return;const ph=G.phase;if(!FIGHT.includes(ph)){ending=true;const s=note(ph);s.end=ph=='lost'||ph=='hsEnd'&&G.hs.win!==G.p.seat?'lost':'won';s.fin=endOk();if(s.end=='won'){const L=Q[Q.length-1]||last;if(L)for(const [u,it] of L.z)if(!s.z.has(u)&&it.zone=='eb'){s.z.set(u,it);s.order.eb.push(u)}}else s.pl=0;if(!last&&!Q.length&&!(s.fin&&ph=='victory')){leave(1);return}Q.push(s)}else Q.push(note(ph));go()};
// some foes answer your spell only after the game has drawn (Erlang, the Mimic Ape: +1/+1): look once more, and show it if anything changed
T.again=()=>{if(!T.on||ending||GL||hold()||!FIGHT.includes(G.phase))return;const L=Q[Q.length-1]||last;if(!L)return;const s=note(G.phase);let d=s.z.size!=L.z.size||s.pl!=L.pl||s.el!=L.el;for(const [u,it] of s.z){const o=L.z.get(u);if(!o||o.html!==it.html||o.zone!==it.zone||o.dmg!==it.dmg){d=true;break}}if(d){Q.push(s);go()}};
T.ev=(...a)=>{duEv(a);if(T.on)EV.push(a)};
/* ---------- the hover scroll ---------- */
// it lies right beside the card that is pointed at (where that card will come to rest), never on it, and on as little of the others as possible
const seen=r=>{const a=Math.abs(r.rz)*Math.PI/180,c=Math.abs(Math.cos(a)),q=Math.abs(Math.sin(a)),w=(c+q*1.404)*r.w/2,h=(q+c*1.404)*r.w/2,m=scr(r.x,r.s,r.z);if(r.rx)return[m[0]-w*m[2],m[1]-h*m[2],m[0]+w*m[2],m[1]+h*m[2]];const t=scr(r.x,r.s-h,r.z),b=scr(r.x,r.s+h,r.z),x=Math.max(t[2],b[2])*w;return[m[0]-x,t[1],m[0]+x,b[1]]};
T.dock=(cd,dk)=>{const k=cd.closest('.pc').K;if(!k||!last)return false;const F=$('.fit').getBoundingClientRect(),q=F.width/1600,px=a=>[F.left+a[0]*q,F.top+a[1]*q,F.left+a[2]*q,F.top+a[3]*q],me=rest(k.u,last);if(!me)return false;const R0=px(seen(me)),g=10,m=8,W=innerWidth,Hh=innerHeight,O=[];if(k.zone=='pb')R0[3]+=16*q;
 for(const u of[...last.order.ph,...last.order.pb,...last.order.eb])if(u!=k.u){const r=rest(u,last);if(r)O.push([...px(seen(r)),1])}if(GL)for(const l of GL.box.querySelectorAll('.slp')){const r=l.getBoundingClientRect();O.push([r.left,r.top,r.right,r.bottom,2])}O.push([...px([WX.x-WX.w/2,WX.y-106,WX.x+WX.w/2,WX.y+106]),.6]);
 const ov=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));let best=null;
 for(const wide of[0,1]){dk.classList.toggle('kdw',!!wide);const w=dk.offsetWidth,h=dk.offsetHeight,cx=(R0[0]+R0[2])/2,cy=(R0[1]+R0[3])/2,L=R0[0]-g-w,Rr=R0[2]+g,c=[];
  for(const [x,n] of[[Rr,0],[L,8]])for(const [y,p] of[[R0[1],0],[cy-h/2,6],[R0[3]-h,12]])c.push([x,y,n+p]);
  for(const [y,n] of[[R0[1]-g-h,20],[R0[3]+g,34]])for(const [x,p] of[[cx-w/2,0],[R0[0],4],[R0[2]-w,5]])c.push([x,y,n+p]);
  for(const [x0,y0,n] of c){const x=Math.min(Math.max(m,x0),W-w-m),y=Math.min(Math.max(m,y0),Hh-h-m),a=[x,y,x+w,y+h],v=(ov(a,R0)>1?1e7+ov(a,R0):0)+O.reduce((s,r)=>s+ov(a,r)*r[4],0)/(q*q)/40+n+wide*900+(Math.abs(x-x0)+Math.abs(y-y0))*.2;if(!best||v<best[0])best=[v,x,y,wide]}}
 dk.classList.toggle('kdw',!!best[3]);dk.style.left=Math.round(best[1])+'px';dk.style.top=Math.round(best[2])+'px';dk.classList.add('vis');return true};
/*SPOILS*/
Object.defineProperty(T,'busy',{get:()=>!!run});T.state=()=>({last,Q:Q.length,run,C,clock,opened,hov:hov&&hov.u,ts});
return T})();
if(TFT.want&&TFT.load){
 // the table shows these its own way: the flat ones stay quiet while it is up
 const Z=f=>function(){if(!TFT.on)return f.apply(this,arguments)};
 fxDust=Z(fxDust);fxSmoke=Z(fxSmoke);fxCoins=Z(fxCoins);fxRune=Z(fxRune);fxCrack=Z(fxCrack);fxImpact=Z(fxImpact);floatTxt=Z(floatTxt);gyFly=Z(gyFly);flyIn=Z(flyIn);animPost=Z(animPost);fxPost=Z(fxPost);juPost=Z(juPost);
 {const _l=fxLunge;fxLunge=function(done){return TFT.on?done():_l.apply(this,arguments)}}
 {const _e=enter;enter=function(s,c){TFT.ev('enter',c&&c.u);return _e.apply(this,arguments)}}
 {const _o=offer;offer=function(s,c){TFT.ev('offer',c&&c.u);return _o.apply(this,arguments)}}
 {const _f=fxRun;fxRun=function(p,c,t){TFT.ev('spell',c&&c.u,t&&typeof t=='object'?t.u:0);return _f.apply(this,arguments)}}
 {const _c=cast;cast=function(){const r=_c.apply(this,arguments);try{TFT.again()}catch(e){}return r}}
 {const _r=render;render=function(){try{TFT.before()}catch(e){TFT.dead=true;TFT.on=false;document.documentElement.classList.remove('tfon')}const r=_r.apply(this,arguments);try{TFT.after()}catch(e){try{console.warn('table',e)}catch(_){}TFT.dead=true;TFT.leave(1)}
  // a duel's table is fetched while the decks are being chosen
  try{if(!TFT.du&&G&&(G.hs||typeof NET!='undefined'&&NET.on)){TFT.du=1;TFT.load('duel').catch(()=>{TFT.du=0})}document.documentElement.classList.toggle('tfdu',!!(!TFT.dead&&G&&(G.hs&&/^hs/.test(G.phase)||G.phase=='net')))}catch(e){}
  // the paintings come quietly while you walk the map, for whoever waits next on it
  try{if(!TFT.on&&G&&(G.phase=='map'&&!G.a2&&!G.a3&&G.web||G.phase=='bossp')){const L=G.phase=='bossp'?TFT.gods():TFT.near(),k=L.join();if(L.length&&TFT.pre!==k){TFT.pre=k;setTimeout(async()=>{for(const n of L)try{await TFT.load(n)}catch(e){}},1500)}}}catch(e){}return r}}
}
