/* The opening draft, played on the table behind you (Ben, 2026-12-25). The game's own rules do the drafting (dealDraft, pickDraft, saving);
   this only stages it: the supply lies on the right, three cards are dealt from it, the one you take joins your deck on the left and the
   others go back. Clicking your deck spreads it out over the table. */
window.HallDraft=function(T,o){
 const A=T.A,SF=n=>{try{if(!SFX.muted)SFX.play(n)}catch(e){}},html=id=>card(mk(id),'v:0');let deck=[],sup=[],off=[],sig='',busy=0,view=0,g0=null,tag=null,gone=0;
 const total=()=>STAPLES.length+G.dr.rounds;
 function M(){const d=T.mid(),V=T.across(d),k=Math.min(1,V*.955/(1.95*A)),w=.37*A*k,gp=.06*A*k,pw=.2*A*k,px=1.5*w+gp+.075*A*k+pw/2;return {d,w,gp,pw,px,k}}
 const dk=(i,m)=>({x:-m.px+Math.sin(i*5.1)*.004,d:m.d+.03*A+Math.cos(i*3.7)*.004,h:i*.0045,a:Math.sin(i*4.3)*.045,f:0,w:m.pw});
 const sp=(i,m)=>({x:m.px+Math.sin(i*3.3)*.004,d:m.d+.03*A+Math.cos(i*2.9)*.004,h:i*.0045,a:Math.sin(i*6.1+1)*.04,f:0,w:m.pw});
 const slot=(i,m)=>({x:(i-1)*(m.w+m.gp),d:m.d,h:0,a:Math.sin(i*7.3+2)*.025,f:1,w:m.w});
 // the deck laid open: rows of up to eight
 function open_(i,n,m){const per=n>8?Math.max(6,Math.ceil(n/2)):n,rows=Math.ceil(n/per),r=Math.floor(i/per),inr=r<rows-1?per:n-per*(rows-1),V=T.across(m.d),w=Math.min(.2*A,V*.87/(per*1.09)),st=w*1.09;return {x:(i%per-(inr-1)/2)*st,d:m.d+((rows-1)/2-r)*w*1.52,h:0,a:Math.sin(i*7.3)*.02,f:1,w}}
 const lbl=()=>{const n=STAPLES.length+G.dr.picks.length;tag.firstChild.textContent=n+' / '+total();tag.classList.toggle('on',!view&&!gone)};
 const head=()=>{if(view){const L=deck.map(c=>mk(c.id)),t=(a,f)=>a.map(([k,n])=>[L.filter(c=>f(c)==k).length,n]).filter(x=>x[0]).map(([v,n])=>`${n} <b>${v}</b>`).join(' · '),av=(L.reduce((s,c)=>s+cost(c),0)/Math.max(1,L.length)).toFixed(1);
   T.info({title:`<b>Your deck so far</b><span>${t((CHARS[G.ch]||{}).arch||[],c=>TAG[c.id])||'No archetype yet'} · Average cost <b>${av}</b></span>`,back:'Back to the draft'})}
  else T.info({title:`<b>Draft your deck</b><span>Take 1 of 3 cards · Pick ${Math.min(G.dr.n+1,G.dr.rounds)} of ${G.dr.rounds}</span>`})};
 const art=id=>new Promise(r=>{try{const i=new Image();i.onload=i.onerror=r;i.src=artu(id)}catch(e){r()}});
 const ok=()=>G===g0&&G.dr&&G.phase=='draft';
 async function deal(){const mine=sig=key();busy=1;const L=G.dr.off.slice();await Promise.race([Promise.all(L.map(c=>art(c.id))),new Promise(r=>setTimeout(r,1500))]);if(!ok()||sig!=mine||gone)return;
  const m=M();off=L.map((c,i)=>{const k=T.add(card(c,'v:0'),{...sp(sup.length+2-i,m),z:20-i},3);k.id=c.id;k.j=i;k.el.tabIndex=0;k.el.setAttribute('role','button');k.el.setAttribute('aria-label','Take '+D[c.id][0]);return k});let n=0;
  off.forEach((c,i)=>{T.mv(c,slot(i,m),.05+i*.15,.62,.22,()=>{c.z=i;c.hot=1;if(++n==off.length)busy=0});c.A.start=()=>SF('slide')})}
 const key=()=>G.dr.n+':'+G.dr.off.map(c=>c.u+c.id).join();
 function take(c){if(busy||!ok()||G.dr.busy)return;busy=1;G.dr.busy=1;const m=M(),i=deck.length,rest=off.filter(k=>k!=c);off.forEach(k=>{k.hot=0});o.click();
  rest.forEach((k,q)=>{k.z=30+q;T.mv(k,sp(sup.length+q,m),.04+q*.07,.5,.13,()=>T.drop(k))});
  c.z=60;c.el.removeAttribute('role');c.el.tabIndex=-1;T.mv(c,{...dk(i,m)},.08,.80,.20,()=>{c.z=i;c.flat=1;SF('thud');deck.push(c);tops();
   if(!ok())return;const last=G.dr.n+1>=G.dr.rounds;tag.firstChild.textContent=(STAPLES.length+G.dr.n+1)+' / '+total();
   setTimeout(()=>{if(!ok())return;off=[];G.dr.busy=0;if(last){gone=1;tag.classList.remove('on')}busy=0;pickDraft(c.j);render()},T.still?0:last?650:120)})}
 // only the top of the deck answers the pointer
 const tops=()=>deck.forEach((c,i)=>{c.hot=!view&&i==deck.length-1?1:0;c.up1=.35;c.tap=1;c.big=0;c.flat=i>0;c.el.tabIndex=c.hot?0:-1;if(c.hot){c.el.setAttribute('role','button');c.el.setAttribute('aria-label','Look through your deck')}else c.el.removeAttribute('role')});
 function spread(on){if(busy||view==on||!ok())return;view=on;busy=1;o.settled(!on);o.click();const m=M();lbl();head();
  if(on){off.forEach((c,q)=>{c.hot=0;T.mv(c,{...sp(sup.length+q,m),x:m.px+1.1*A},.02*q,.45,.1)});sup.forEach(c=>T.mv(c,{x:m.px+1.1*A},.05,.5));
   deck.forEach(c=>{c.hot=0;c.flat=0;c.up1=1});const S=deck.map(c=>({c,m:mk(c.id)})).sort((a,b)=>rsort(a.m,b.m)).map(x=>x.c);let n=0;S.forEach((c,i)=>{const to=open_(i,S.length,m);T.mv(c,to,.12+i*.045,.55,.16,()=>{c.z=i;c.big=Math.max(to.w,.34*A*m.k);c.hot=1;if(++n==S.length)busy=0})});SF('slide')}
  else{let n=0;deck.forEach((c,i)=>{c.hot=0;c.big=0;c.z=i;T.mv(c,dk(i,m),(deck.length-i)*.02,.45,.12,()=>{if(++n==deck.length)tops()})});let q=0;sup.forEach((c,i)=>T.mv(c,sp(i,m),.1,.5));off.forEach((c,i)=>{c.z=i;T.mv(c,slot(i,m),(.35+i*.09),.55,.15,()=>{c.hot=1;if(++q==off.length)busy=0})});SF('slide')}}
 const S={draft:1,get view(){return view},get busy(){return busy},spread,
  begin(){if(!(G&&G.dr))return false;g0=G;const m=M();deck=[...STAPLES,...G.dr.picks].map((id,i)=>{const c=T.add(html(id),{...dk(i,m),z:i});c.id=id;return c});sup=[0,1,2,3,4,5].map(i=>T.add('',{...sp(i,m),z:i,flat:i>0}));off=[];
   tag=document.createElement('div');tag.className='tct';tag.innerHTML='<b></b><span>Your deck</span>';T.box.querySelector('.tui').appendChild(tag);tops();lbl();head()},
  arrive(){deal();o.settled&&o.settled()},
  // the game drew itself again: deal if there are new cards to choose from
  sync(){if(!ok()||T.busy)return;if(!view&&key()!=sig&&G.dr.off.length&&!G.dr.busy)deal();lbl();head()},
  click(c){if(view)return;if(deck.includes(c))spread(1);else take(c)},
  back(){if(view)spread(0)},
  layout(){const m=M(),set=(c,s)=>{if(c.A)Object.assign(c.A.to,s);else Object.assign(c,s)};if(view)return void(deck.length&&[...deck].map(c=>({c,m:mk(c.id)})).sort((a,b)=>rsort(a.m,b.m)).forEach((x,i)=>set(x.c,open_(i,deck.length,m))));deck.forEach((c,i)=>set(c,dk(i,m)));sup.forEach((c,i)=>set(c,sp(i,m)));off.forEach((c,i)=>set(c,slot(i,m)))},
  tick(){if(!tag)return;const m=M(),p=T.spot(-m.px,m.d+.03*A-m.pw*.80);if(p)tag.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,0)`},
  leave(){gone=1;cardsOff();if(tag)tag.classList.remove('on')},free(){if(tag)tag.remove();tag=null}};
 const cardsOff=()=>{deck.concat(off).forEach(c=>{c.hot=0})};
 return S};
