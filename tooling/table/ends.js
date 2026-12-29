/* ---------- the last page of a journey, still at the table ----------
   Put into TFT by patch_table.py after spoils.js. Two ends that used to have a page of their own (Ben, 28 Dec 2026):
   - a guardian of Act I is beaten: he lies slumped, your cards go home, and the hero's trophy drops on to the cloth;
   - the hero has fallen: the foe grins, his army goes home, yours burns, and the hero's broken things lie there.
   What you can do lies on strips of papyrus (data-fin), the bell goes on after a victory.
   Act II, Act III, the sandbox, duels, the tutorial and upright phones keep their own pages (endOk). */
const endOk=()=>{try{const ph=G.phase;return !T.dead&&!!(G.p&&G.e&&G.e.bf&&KIT[hero()]&&fits(G.e.nm))&&!G.tut&&!G.hs&&!G.netw&&!G.sbx&&!H.classList.contains('ph')&&(ph=='lost'||ph=='victory'&&!G.a2&&!G.a3&&!G.fin)}catch(e){return false}};
const homeTo=(k,a,d)=>{const key=k.u;k.e.classList.remove('hot','t-can','t-dim','t-pick');to(k,a,.42,{x:d.x,s:d.s,z:26,rx:0,ry:180,rz:0,w:d.w,br:1});call(a+.46,()=>{if(C.get(key)===k)kill(k)})};
function ends(S){const won=S.end=='won',z=new Map(),nm=G.e.nm||'the guardian',my=heroNm();hov=null;R.classList.add('glory');R.classList.toggle('fell',!won);R.classList.remove('holds');gsap.to(stone.e,{opacity:0,duration:.4});
 GL={S:0,box:document.createElement('div'),sl:[[]],k:[],fin:1};GL.box.className='ko slps';plane.appendChild(GL.box);
 // the cards: the winner's go home, the loser's burn. A foe who has won keeps his hand
 let q=0;for(const k of[...C.values()]){if(k.gone||k.zone=='pg'||k.zone=='eg'||!won&&k.zone=='eh')continue;const a=.05*q++;if((k.side=='p')==won)homeTo(k,a,k.side=='p'?DP:DE);else gone(k,a)}
 if(q)snd('slide');for(const [u,it] of S.z)if(it.zone=='pg'||it.zone=='eg'||!won&&it.zone=='eh')z.set(u,it);
 const s2=GL.S={...S,z,cmb:null,mode:0,sel:[],rv:0,end:'',order:{ph:[],eh:won?[]:S.order.eh,eb:[],pb:[]}};last=s2;
 // the words, woven into the cloth
 const h=GL.hd=document.createElement('div'),p=tab(SPX,356);h.className='won end';h.innerHTML='<div></div><p></p><p class="sm"></p>';h.children[0].textContent=won?'Victory':'Fallen';
 h.children[1].textContent=won?`${RWC()}${RFS()} silent and the way onward opens.`:`${my} has fallen.`;h.children[2].textContent=won?'Act I is complete. Another realm awaits: a longer road and stronger foes.':(G.a3?'Act III · ':G.a2?'Act II · ':'')+(G.boss?'Against the guardian':'Fight '+(G.fi+1)+' of '+FLOORS)+': '+nm;
 h.style.transform=`translate3d(${p.x}px,${p.s}px,.6px) scale(${1/p.k})`;GL.box.appendChild(h);if(!still())gsap.from(h,{opacity:0,duration:.6,delay:.35});
 // the trophy, or what is left of him
 const m=GL.th=document.createElement('div');m.className='endth';m.innerHTML='<u></u><img draggable="false" alt="">';put(m.lastChild,DIR+(won?'win_':'lost_')+hero()+'.webp');objs.appendChild(m);
 if(!still()){gsap.from(m.lastChild,{y:-190,opacity:0,duration:.42,delay:.75,ease:'power3.in'});gsap.from(m.firstChild,{opacity:0,scale:.6,duration:.42,delay:.75,ease:'power3.in'});call(1.17,()=>{boomEnd(won)})}
 try{SFX.play(won?'fanfare':'dirge')}catch(e){}
 const lay=(t,x,y,w,f,d)=>{const l=slip(t,x,y,w,{'data-fin':f});spLay(l,d);GL.sl[0].push(l);return l};
 if(won)lay('Continue to Act II',SPX,712,250,'a2',1.25);const y=won?788:732;lay('New run',SPX-108,y,196,'new',1.33);lay('Copy run report',SPX+108,y,196,'rep',1.4);
 say(s2);ask='';askB=[];write();props(s2);if(won){const b=bell.e;b.classList.add('use');b.classList.remove('off');b.dataset.fin='a2';b.dataset.stip='Continue to Act II';b.setAttribute('role','button');b.setAttribute('aria-label','Continue to Act II')}wake(3.4)}
const boomEnd=won=>{gsap.fromTo(shake,{v:won?7:5},{v:0,duration:.5,ease:'power3.out'});fx.push({t:clock,d:.9,n:won?34:16,x:SPX,y:560,v:110,up:won?60:20,f:won?120:60});wake(1.1);snd('thud')};
function endClear(){if(GL&&GL.th){gsap.killTweensOf([...GL.th.children]);GL.th.remove()}if(R)R.classList.remove('fell');if(bell)delete bell.e.dataset.fin}
// a run that was closed on its victory opens on it again
function reopen(S){opened=true;const cv=$('.cv');for(const d of[DI.p,DI.e,JR.p,JR.e]){d.ev=[];d.v=0}lowSig='';gsap.set(cv,{opacity:1});for(const m in moods)gsap.set(moods[m],{opacity:m=='dead'?1:0});thick(deckP,S.d+S.order.ph.length);thick(deckE,S.ed);life('p',S.pl,0,1);mana('p',S.mn,0);dark.v=.2;to(cv,.1,.6,{opacity:0},'power1.out');return .5}
function endGo(f,b){if(GL.out)return;if(f=='rep'){const t=runText(G.phase=='victory'?'won':'lost');copyTxt(t).then(k=>{if(!GL||!GL.fin)return;if(k){const s=b.querySelector('span');if(s)s.textContent='Copied'}else copyRep()});return}
 GL.out=1;snd('thud');R.classList.add('holds');noScroll();const go=()=>{if(!T.on||!GL)return;leave();if(f=='a2')startAct2();else showChars()};if(still())return go();to($('.cv'),0,.34,{opacity:1},'power1.in');gsap.delayedCall(.36,go)}
addEventListener('click',e=>{const b=T.on&&GL&&GL.fin&&e.target.closest&&e.target.closest('#tt [data-fin]');if(b){e.stopPropagation();e.preventDefault();endGo(b.dataset.fin,b)}},true);
