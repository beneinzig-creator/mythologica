/* Who goes first, on the fight table: the camera looks at the foe, tips over the table, a bronze roulette wheel is set down,
   and a marble decides. It only shows the result it is given (patch_firstturn.py decides). See ROULETTE.md. */
const RLT=(()=>{const DIR='art/game/roulette/',D0=1000,Y0=232,TH=32*Math.PI/180,MID=307,sin=Math.sin,cos=Math.cos,PI=Math.PI;
const SZ=1000,RAD=254,SC=RAD*2/SZ,ROT=.545;// the wheel is drawn SZ wide and lies on the table with radius RAD; ROT: the turning part
const SPEED=1.12,X={busy:false,ask:null};/* ask {may,img,name,on,go,no}: something beside the wheel that lets it turn once more (patch_prisoner.py) */
let im=null,imh='',el=null,skip=0;
const still=()=>typeof RMO=='function'&&RMO()||document.documentElement.classList.contains('rmo');
const snd=(n,...a)=>{try{SFX.play(n,...a)}catch(e){}};
const own={odin:['hub'],wukong:['hub']},who=()=>typeof G!='undefined'&&G&&G.ch||'ody';// what a hero has of his own; the rest is Odysseus's
const load=()=>im&&imh==who()?im:(imh=who(),im=Promise.all(['bowl','hub','ball','you','foe','bar'].map(async n=>{const i=new Image();i.src=DIR+((own[imh]||[]).includes(n)?imh:'ody')+'_'+n+'.webp';await i.decode();return[n,i]})).then(Object.fromEntries).catch(e=>{im=null;throw e}));
X.load=load;
/* ---- the camera: u=0 is the painting as it is, u=1 looks straight down on the table ---- */
const mul=(a,b)=>[0,1,2].map(r=>[0,1,2].map(c=>a[r][0]*b[0][c]+a[r][1]*b[1][c]+a[r][2]*b[2][c]));
const css=m=>{const k=m[2][2];const q=m.map(r=>r.map(v=>v/k));return`matrix3d(${q[0][0]},${q[1][0]},0,${q[2][0]},${q[0][1]},${q[1][1]},0,${q[2][1]},0,0,1,0,${q[0][2]},${q[1][2]},0,${q[2][2]})`};
const view=u=>({th:TH*(1-u),y:(Y0-450+MID*cos(TH))*(1-u),z:MID*sin(TH)*(1-u)+(1000-1000/1.5)*u});
// where a point (X, along, up) of the table goes: a homogeneous column for X, for `along` and for 1, given as a line p0 + s*(dy,dz)
const proj=(sy,sz,y0,z0)=>[[D0,-800*sz,800*(D0-z0)],[0,D0*sy-450*sz,D0*y0+450*(D0-z0)],[0,-sz,D0-z0]];
const UN=[[D0*cos(TH)+(Y0-450)*sin(TH),0,-800*(D0*cos(TH)+(Y0-450)*sin(TH))],[0,D0,-Y0*D0],[0,sin(TH),D0*cos(TH)-450*sin(TH)]];// picture -> table
function look(u,zoom){const v=view(u),s=sin(v.th),c=cos(v.th),y0=v.y-MID*c,z0=v.z-MID*s;
 const top=css(mul(proj(c,s,y0,z0),UN));
 // the foe and his room stand at the far edge and tip away with it
 const b=TH-v.th,h=proj(cos(b),-sin(b),y0,z0),foe=css(mul(h,[[1,0,-800],[0,1,-Y0],[0,0,1]]));
 for(const e of el.flat)e.style.transform=u?top:'';el.foe.style.transform=u?foe:'';
 const pl=`translate3d(0,${y0+450-Y0}px,${z0}px) rotateX(${v.th*180/PI}deg)`;el.plane.style.transform=u?pl:'';el.rp.style.transform=pl;
 el.cam.style.scale=zoom==1?'':zoom;el.cam.style.translate=zoom==1?'':`${-800*(zoom-1)}px ${-60*(zoom-1)}px`;
 // the wheel's own layer follows the table's frame and camera
 el.ov.style.transform=el.fit.style.transform;for(const p of['transform','scale','translate'])el.oc.style[p]=el.cam.style[p]}
/* ---- the wheel ---- */
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h||w;return c};
// the turning part: as many of the foe's pockets as the odds say, painted with the den wheel's own colours
function rotor(I,red){const S=Math.round(SZ*ROT*1.5),c=cv(S),g=c.getContext('2d'),R=S/2,q=R/ROT,ro=RSIM.RO*q,ri=RSIM.RI*q,N=RSIM.N;g.translate(R,R);
 g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();g.drawImage(I.hub,-R,-R,S,S);g.restore();
 for(let i=0;i<N;i++){g.save();g.rotate(i*RSIM.PW);g.beginPath();g.arc(0,0,ro,0,RSIM.PW);g.arc(0,0,ri,RSIM.PW,0,true);g.closePath();g.clip();g.rotate(RSIM.PW/2+PI/2);const p=red[i]?I.foe:I.you,w=ro*RSIM.PW*1.1,h=(ro-ri)*1.12;if(i%2)g.scale(-1,1);if(i%3==1){g.translate(0,-(ro+ri));g.scale(1,-1)}
  g.filter=red[i]?'brightness(1.35) saturate(1.15)':'brightness(1.6) saturate(1.35)';g.drawImage(p,i*3%20,i*7%50,110,125,-w/2,-ro*1.02,w,h);g.restore();
  // it is a hollow: dark along the partitions and at the ends
  g.save();g.rotate(i*RSIM.PW);g.beginPath();g.arc(0,0,ro,0,RSIM.PW);g.arc(0,0,ri,RSIM.PW,0,true);g.closePath();g.clip();g.lineWidth=q*.026;g.strokeStyle='#0009';g.filter=`blur(${q*.008}px)`;g.stroke();g.filter=`blur(${q*.012}px)`;g.lineWidth=q*.05;g.strokeStyle='#0008';g.beginPath();g.arc(0,0,ro,0,RSIM.PW);g.stroke();g.restore()}
 for(let i=0;i<N;i++){g.save();g.rotate(i*RSIM.PW+PI/2);const w=q*.0165;g.shadowColor='#000c';g.shadowBlur=q*.012;g.filter='brightness(1.35)';g.drawImage(I.bar,-w/2,-ro-q*.004,w,ro-ri+q*.008);g.restore()}
 const ring=(r,w)=>{const a=g.createRadialGradient(0,0,r-w/2,0,0,r+w/2);a.addColorStop(0,'#2a1707');a.addColorStop(.35,'#8a5c2a');a.addColorStop(.55,'#c08a48');a.addColorStop(1,'#241306');g.strokeStyle=a;g.lineWidth=w;g.beginPath();g.arc(0,0,r,0,7);g.stroke()};ring(ro+q*.004,q*.013);
 // the owl turret stands on the middle
 g.save();g.shadowColor='#000';g.shadowBlur=q*.05;g.fillStyle='#120a04';g.beginPath();g.arc(0,0,ri,0,7);g.fill();g.restore();g.save();g.beginPath();g.arc(0,0,ri,0,7);g.clip();g.filter='brightness(1.12)';g.drawImage(I.hub,-ri*1.008,-ri*1.008,ri*2.016,ri*2.016);g.restore();return c}
function build(I,odds,foe,red){const tt=document.getElementById('tt'),q=s=>tt.querySelector(s),cam=q('.cam');el={tt,cam,plane:q('.stage>.plane'),flat:['.b0','.felt','canvas.low','.objs'].map(q)};
 const mk=(c,p,h)=>{const d=document.createElement('div');d.className=c;if(h)d.innerHTML=h;p.appendChild(d);return d};
 el.foe=document.createElement('div');el.foe.className='rfoe';el.foe.style.backgroundImage=q('.b0').style.backgroundImage;q('.b0').after(el.foe);
 el.dk=mk('rdk',cam);el.fit=q('.fit');el.ov=document.createElement('div');el.ov.className='rfit';el.fit.after(el.ov);el.oc=mk('rcam',el.ov);el.st=mk('rstage',el.oc);el.rp=mk('rplane',el.st);el.w=mk('rw',el.rp);
 const lay=(e,z,s=1)=>{e.style.transform=`translate(-50%,-50%) translateZ(${z}px) scale(${SC*s})`;e.z=z;e.s=s;el.w.appendChild(e);return e};
 el.sh=mk('rsh',el.rp);for(let i=0;i<7;i++)lay(Object.assign(document.createElement('div'),{className:'red'}),i*4);
 el.floor=lay(Object.assign(document.createElement('div'),{className:'rfl'}),9);
 const rc=rotor(I,red);rc.className='rro';rc.style.width=rc.style.height=SZ*ROT+'px';el.ro=lay(rc,16);
 el.li=lay(Object.assign(document.createElement('div'),{className:'rli'}),16.5);
 el.bs=lay(Object.assign(document.createElement('div'),{className:'rbs'}),17);
 el.gh=[];for(let i=5;i>=0;i--){const b=I.ball.cloneNode();b.className='rba';b.style.opacity=i?.2-.028*i:1;lay(b,20);el.gh.unshift(b)}
 const b=I.bowl.cloneNode();b.className='rbo';el.bo=lay(b,28);
 // the marble on the running track lies above the bowl's picture, in a pocket below its edge
 const mods=(G.ftu||[]).filter(x=>x.t).slice(-3).map(x=>`<p><b class="${x.n<0?'dn':'up'}">${x.n<0?'\u2212':'+'}${Math.abs(x.n)}</b> ${String(x.t).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</p>`).join('');
 el.txt=mk('rtx',el.oc,`<div class="ry"><b>You</b><i>${odds}%</i><s></s>${mods}</div><div class="rf"><b>${foe.split(',')[0]}</b><i>${100-odds}%</i><s></s></div>`);
 if(X.ask&&X.ask.may()){el.bn=mk('rbn',el.rp,`<i></i><img src="${X.ask.img}" alt="" draggable="false">`);el.qa=mk('rqa',el.oc,`<b>${X.ask.name}</b><div><button class="rq1">Spin again</button><button class="rq0">Keep it</button></div>`);el.qa.inert=true}return el}
function unbuild(){if(!el)return;for(const e of[...el.flat,el.plane])e.style.transform='';for(const e of el.flat)e.style.opacity='';for(const e of[el.foe,el.dk,el.ov])e.remove();el.cam.style.scale=el.cam.style.translate='';el.tt.classList.remove('rl');el=null}
const io=x=>x<=0?0:x>=1?1:x<.5?4*x*x*x:1-Math.pow(2-2*x,3)/2,cl=x=>x<0?0:x>1?1:x;
/* ---- one spin: resolves when the table lies as it did ---- */
X.play=async(odds,win,foe,alive,rnd=Math.random)=>{if(X.busy)return;X.busy=true;skip=0;let off=()=>{};
 try{const I=await load();if(!alive())return;const N=RSIM.N;let k=Math.round((100-odds)/100*N);if(odds<100&&!k)k=1;if(odds>0&&k==N)k=N-1;if(win=='e'&&!k)k=1;if(win=='p'&&k==N)k=N-1;
  const many=/^The .*s$/.test(foe);let S=RSIM.good(rnd,3.5,4.1),off0=0,asked=0,ans=null,b0=null;const lay=RSIM.lay(k),mine=lay.map((r,i)=>[r,i]).filter(x=>x[0]==(win=='e')).map(x=>x[1]),pick=mine[Math.floor(rnd()*mine.length)%mine.length],red=lay.map((_,i)=>lay[RSIM.mod(i-S.pocket+pick,N)]);
  build(I,odds,foe,red);el.tt.classList.add('rl');X.last={odds,win,red,pocket:S.pocket,t:S.t};
  const click=e=>{if(asked==1){const q=e.target.closest&&e.target.closest('.rqa button');if(e.type=='keydown'){if(e.key=='Escape')ans='no';else if(q||e.key=='Tab')return;else return}else if(q)ans=q.className=='rq1'?'go':'no';e.preventDefault();e.stopImmediatePropagation();return}if(e.type=='keydown'&&!['Enter',' ','Escape'].includes(e.key))return;e.preventDefault();e.stopImmediatePropagation();skip++};
  for(const n of['click','keydown'])addEventListener(n,click,true);off=()=>{for(const n of['click','keydown'])removeEventListener(n,click,true)};
  let R=S.t/SPEED;const A={tilt:[.55,.95],down:[.95,.5],go:1.5};A.end=A.go+R;A.lift=A.end+1.55;A.back=[A.lift+.12,.75];A.done=A.lift+.87;const RM=still();
  let t=RM?A.end:0,was=performance.now(),land=0,said=0,hi=0,shown=0;
  const frame=()=>{const n=performance.now(),dt=Math.min(.05,(n-was)/1000);was=n;t+=dt;if(asked==1){skip=0;A.lift=t+1;/* the wheel waits for the answer */
    if(ans){asked=2;el.qa.classList.remove('on');el.qa.inert=true;if(ans=='no'){X.ask.no();A.lift=t+.2}else{const ra=el.ra;win=X.ask.go();snd('dice');b0=t;
     // the same wheel and the same colours: only the marble is thrown anew, until it rests in the winner's
     let n=0;do S=RSIM.good(rnd,3.5,4.1);while(red[S.pocket]!=(win=='e')&&++n<400);
     R=S.t/SPEED;A.go=RM?t-R:t+.95;A.end=A.go+R;A.lift=A.end+1.55;off0=ra-RSIM.rotor(RM?S.t:0)-(RM?0:1.55*.95*SPEED);said=hi=0;if(RM)hi=S.hits.length;for(const e of[...el.txt.children]){e.classList.remove('wins','lost');e.querySelector('s').textContent=''}}
     A.back[0]=A.lift+.12;A.done=A.lift+.87}
    else{A.back[0]=A.lift+.12;A.done=A.lift+.87}}
   if(skip==1&&t<A.end){t=A.end;hi=S.hits.length;land=1}else if(skip>1&&t<A.lift)t=A.lift;if(RM&&t>A.lift)t=A.done;
   const u=RM?1:io((t-A.tilt[0])/A.tilt[1])-io((t-A.back[0])/A.back[1]);look(u,RM?1:1+.34*(1-io(t/1.15)));
   // set down on the cloth, and taken up again
   const d=cl((t-A.down[0])/A.down[1]),up=cl((t-A.lift)/.42),h=RM?0:(1-d*d*d)*190+up*(2-up)*150,al=RM?0:Math.pow(1-d,2)*620+up*up*700,o=RM?1:cl(d*4)*(1-up);
   el.w.style.transform=`translate3d(0,${MID+al}px,${h}px)`;for(const e of el.w.children)e.style.opacity=e.classList.contains('rba')?e.style.opacity:o;el.sh.style.opacity=o*(1-h/700);el.sh.style.transform=`translate(-50%,-50%) translate3d(${14+h*.08}px,${MID+al+18+h*.2}px,1px) scale(${SC*(1+h*.0006)})`;
   el.dk.style.opacity=o;for(const e of el.flat)if(e.matches('.objs'))e.style.opacity=o?1-.8*o:'';el.txt.style.opacity=RM?1:cl((t-A.go+.15)/.3)*(1-cl((t-A.lift)/.2));
   if(!land&&t>=A.down[0]+A.down[1]){land=1;snd('impact');snd('crack');if(!RM)gsap.fromTo(el.st,{y:5},{y:0,duration:.25,ease:'elastic.out(1,.4)'})}
   const s=Math.max(0,(t-A.go)*SPEED),rs=Math.min(s,S.t)+(s>S.t?(s-S.t)*.45:0),rt=(t-A.go)*SPEED<0?(t-A.go)*SPEED:0,ra=RSIM.rotor(Math.min(s,S.t))+(s>S.t?RSIM.rotorV(S.t)*(1-Math.exp(-(s-S.t)*1.1))/1.1:0)-1.55*rt+off0;el.ra=ra;
   // the bone lies on the cloth; when it is used it is thrown, turns over twice and lies still
   if(el.bn){const w=b0==null?0:cl((t-b0)/.7),j=Math.abs(Math.sin(w*PI*2))*(1-w);el.bn.style.opacity=o;el.bn.style.transform=`translate(-50%,-50%) translate3d(${-398+w*34}px,${462+al-w*22}px,1px)`;el.bn.lastChild.style.transform=RM?'':`translateY(${-j*46}px) rotate(${w*700}deg) scale(${1+j*.22})`;el.bn.firstChild.style.opacity=1-j*.6}
   el.ro.style.transform=`translate(-50%,-50%) translateZ(${el.ro.z}px) rotate(${ra}rad) scale(${SC})`;
   const live=t>=A.go-.12;el.gh.forEach((b,i)=>{const at=Math.max(0,s-i*.011);let r,a,z;if(at>=S.t){const e=S.P[S.P.length-1];r=e[0];a=e[1]-RSIM.rotor(S.t)+ra;z=0}else{const f=at*RSIM.HZ,j=Math.min(S.P.length-1,f|0),p=S.P[j],m=S.P[Math.min(S.P.length-1,j+1)],w=f-j;r=p[0]+(m[0]-p[0])*w;a=p[1]+(m[1]-p[1])*w+off0;z=p[2]+(m[2]-p[2])*w}
    const drop=cl((A.go-t)/.12),slope=cl((r-RSIM.RO)/(RSIM.RT-RSIM.RO)),lz=r>RSIM.RO-.03?29+slope*3:19;
    b.style.transform=`translate(-50%,-50%) translate3d(${Math.cos(a)*r*RAD}px,${Math.sin(a)*r*RAD}px,${lz+z*90+drop*60}px) scale(${SC*(1+z*2.2)})`;b.style.opacity=!live||o<1?(i?0:live?o:0):i?(s<S.t?.24-.035*i:0):1;b.style.filter=i?'':`drop-shadow(${3+z*90}px ${5+z*150}px ${4+z*50}px #000d)`});
   while(hi<S.hits.length&&s>=S.hits[hi][0]){snd('click',S.hits[hi][1]);hi++}
   if(!said&&t>=A.end+.12){said=1;X.shown=G.e;const y=el.txt.firstChild,f=el.txt.lastChild,W=win=='p'?y:f,L=win=='p'?f:y;W.classList.add('wins');L.classList.add('lost');W.querySelector('s').textContent=win=='p'?'You go first'+ftBowT():many?'Go first':'Goes first';L.querySelector('s').textContent=win=='p'?(many?'Start ':'Starts ')+ftXt(win):'You start '+ftXt(win);snd('chime')}
   if(said&&!asked&&el.qa&&t>=A.end+(RM?.2:.75)&&X.ask.may()){asked=1;X.ask.on();el.qa.inert=false;el.qa.classList.add('on');el.qa.querySelector('button').focus({preventScroll:true})}
   X.t=t;return t<A.done};
  X.marks=A;
  await new Promise(ok=>{const f=()=>{let more=false;try{more=alive()&&frame()}catch(e){try{console.warn('roulette',e)}catch(_){}}if(!more){gsap.ticker.remove(f);ok()}};gsap.ticker.add(f);f()})}
 catch(e){try{console.warn('roulette',e)}catch(_){}}finally{off();if(X.ask&&X.ask.end)X.ask.end();unbuild();X.busy=false}};
return X})();
/* the rule asks for the wheel through ftSpin. On the table this wheel has its turn before the cards are dealt, so here it only waits for that.
   Fights on the old screen, and a table whose roulette pictures did not load, show the painted wheel of patch_firstwheel.py */
{const _old=typeof ftSpin=='function'?ftSpin:null;
window.ftSpin=async function(odds,win){const g=G,e=G.e,tab=()=>typeof TFT!='undefined'&&TFT.on&&!TFT.dead;
 if(tab()){while(g===G&&G.e===e&&tab()&&(!TFT.state().opened||TFT.busy))await wait(80);if(g!==G||G.e!==e||RLT.shown===e)return}
 if(_old)return _old(odds,win);if(win=='e')await wait(1500)}}
