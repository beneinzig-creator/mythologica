/* How to play, on the table behind you (Ben, 2026-12-25). Every lesson is a painted card: the basics and the journey lie on each hero's
   table, that hero's own lessons between them. A finished lesson gets a wax seal. Another hero: a draught takes the cards and puts the
   candles out, and they light again over that hero's table. "The journey" is a small deck you turn over page by page.
   The game's own tutorial code (tutorial.js) still decides everything; this only stages it. */
window.HallLessons=function(T,o){
 const A=T.A,SF=n=>{try{if(!SFX.muted)SFX.play(n)}catch(e){}},U=HALLDIR+'les_',FR={ody:'c',odin:'oc',wukong:'wc',thoth:'tc'},nm=h=>CHARS[h].n.split(',')[0];
 let L=[],pg=[],h='',busy=1,mode='list',j=0,fresh='',lab=null,gone=0,res=null;   // res: how the last lesson ended
 const M=()=>{const d=T.mid(),V=T.across(d);return {d,V,k:Math.min(1,V/(1.95*A))}},face=(id,t,s,fh)=>`<div class="lsn" style="border-image-source:url(art/game/frames/${FR[fh]}.jpg)"><img src="${U+id}.webp" alt="" draggable="false" onerror="this.onerror=null;setTimeout(()=>{this.src=this.src+'?2'},400)"><b>${t}</b><span>${s}</span><i class="seal"></i></div>`;
 const list=()=>{const own=tutOf(h).map(x=>x[1]),b=tutOf('ody')[0][1];return [...(own.includes(b)?own:[b,...own]),'j']},id=i=>i=='j'?'journey':TUT[i].id;
 const slot=(q,n)=>{const m=M(),st=Math.min(.345*A*m.k,m.V*.93/n),w=st*.9;return {x:(q-(n-1)/2)*st,d:m.d-.045*A+Math.sin(q*3.1)*.008,h:0,a:Math.sin(q*7.3+2)*.022,f:1,w,l:0}};
 const heap=(q,n)=>({x:0,d:M().d,h:(n-1-q)*.005,a:Math.sin(q*4.1)*.05,f:0,w:slot(0,n).w,l:0});
 // the journey: what is still to come on the left, the page you read stands up towards you, what you have read on the right
 const P=()=>{const m=M(),w=.475*A*m.k,s=.2*A*m.k;return {m,w,s,x:w*.5+.09*A*m.k+s*.5}},left=q=>{const p=P();return {x:-p.x+Math.sin(q*5.1)*.004,d:p.m.d+Math.cos(q*3.7)*.004,h:(JOURNEY.length-1-q)*.0045,a:Math.sin(q*4.3)*.04,f:0,w:p.s,l:0}};
 const read=()=>{const p=P();return {x:0,d:p.m.d-.05*A,h:.012,a:0,f:1,w:p.w,l:.50}},right=q=>{const p=P();return {x:p.x+Math.sin(q*3.3)*.004,d:p.m.d+Math.cos(q*2.9)*.004,h:q*.0045,a:Math.sin(q*6.1+1)*.04,f:1,w:p.s,l:0}};
 const where=q=>q<j?right(q):q==j?read():left(q);
 const key=(c,t)=>{if(t){c.hot=1;c.tap=1;c.el.tabIndex=0;c.el.setAttribute('role','button');c.el.setAttribute('aria-label',t)}else{c.hot=0;c.el.removeAttribute('role');c.el.tabIndex=-1}};
 const all=(jobs,fin)=>{let n=jobs.length;if(!n)return fin();jobs.forEach(([c,to,wait,dur,lift,fn],i)=>{T.mv(c,to,wait,dur,lift,()=>{if(!--n)fin()});c.A.fn=T.still?null:fn;if(i%2==0)c.A.start=()=>SF('slide')})};
 function head(){if(gone)return;const D=tutDone(),tab=k=>`<button class="tsb${k==h?' on':''}${tutOf(k).every(([l])=>D.includes(l.id))?' dn':''}" data-tb="h:${k}" aria-pressed="${k==h}">${nm(k)}</button>`,row=`<div class="tsr" role="group" aria-label="Lessons for">${TUTH.filter(k=>CHARS[k]).map(tab).join('')}</div>`;
  if(mode=='page'){const last=j==JOURNEY.length-1;T.info({title:`<b>The journey</b><span>Page ${j+1} of ${JOURNEY.length}</span>`,btn:[j?['Previous','prev']:0,last?['Start a run with '+nm(h),'run',1]:['Next','next',1]],back:'Back to the lessons'});return}
  const nx=res&&next();T.info({title:res?`<b>${res.won?'Lesson complete':'Defeated'}</b><span>${res.won?'<b>'+TUT[res.i].t+'</b> mastered':'Try again: the deck and the enemy are the same every time'}</span>${row}`:`<b>How to play</b>${row}`,
   btn:[res&&(res.won?nx!=null&&['Next lesson: '+(nx=='j'?'The journey':TUT[nx].t),'next',1]:['Try again','again',1]),['Tips during runs: '+(lsGet(TIPK,'1')=='1'?'on':'off'),'tips']],back:'Back to the painting'})}
 // the lesson after the one just played, on this table; what is already sealed is passed over
 function next(){const S=list(),q=S.indexOf(res.i),D=tutDone(),R=[...S.slice(q+1),...S.slice(0,Math.max(0,q))];return R.find(i=>!D.includes(id(i)))??(S[q+1]??null)}
 function label(){if(!lab)return;const q=mode=='list'&&!busy&&!gone&&!tutDone().length?0:-1;lab.classList.toggle('on',q>=0)}
 function rest(){busy=0;if(gone)return;if(mode=='list')L.forEach((c,q)=>{c.z=q;c.big=Math.max(c.w,.36*A*M().k);key(c,'Lesson: '+c.t+(tutDone().includes(c.id)?' (completed)':''))});
  else pg.forEach((c,q)=>{c.z=q<j?q:q==j?60:40-q;c.big=0;c.up1=.25;c.flat=q<j&&q>0||q>j&&q<JOURNEY.length-1;key(c,q==j?(j<JOURNEY.length-1?'Next page':''):q==j+1?'Next page':q==j-1?'Previous page':'')});label()}
 function lay(st){L=list().map((i,q,S)=>{const x=i=='j'?null:TUT[i],c=T.add(face(x?x.id:'j1',x?x.t:'The journey',x?x.sub:'How a run works: the map, drafting, upgrades and bosses.',x?x.h||'ody':h),{l:0,...st(q,S.length),z:S.length-q},3);c.i=i;c.id=id(i);c.t=x?x.t:'The journey';if(tutDone().includes(c.id)&&c.id!=fresh)c.el.classList.add('sld');return c})}
 function deal(){busy=1;const n=L.length;all(L.map((c,q)=>[c,slot(q,n),.10+q*.12,.56,.18]),()=>{rest();if(fresh)stamp()})}
 // hot wax and a hard press: the card feels it
 function stamp(){const c=L.find(k=>k.id==fresh);fresh='';if(!c)return;c.el.classList.add('sld','new');setTimeout(()=>{if(!gone)SF('thud');if(!T.still&&!c.A&&!busy){const y=c.d,a=c.a;T.mv(c,{d:y-.006,a:a+.012},0,.07,0,()=>{T.mv(c,{d:y,a},0,.16,0,()=>rest())})}},T.still?0:230)}
 function start(i){if(busy||gone)return;const c=L.find(k=>k.i==i);if(!c)return;if(i=='j')return pages(c);busy=1;gone=1;o.click();label();const m=M();L.forEach((k,q)=>{key(k,'');if(k!=c)T.mv(k,{x:(k.x<c.x?-1:1)*(m.V*.5+.4*A),a:k.a+(k.x<c.x?-.5:.5)},Math.abs(q-L.indexOf(c))*.03,.42,.03)});c.z=80;SF('slide');
  T.mv(c,{x:0,d:m.d,h:.30,a:0,w:.36*A*m.k,l:.35},.04,.60,.04);setTimeout(()=>o.start(i,h),T.still?0:430)}
 // the journey card turns over, and the pages lie under it
 function pages(c){busy=1;mode='page';j=0;res=null;o.click();o.phase('tutj',h);label();const m=M(),N=JOURNEY.length;const go=[];L.forEach((k,q)=>{key(k,'');k.big=0;if(k!=c)go.push([k,{x:-(m.V*.5+.4*A),a:k.a-.6},q*.035,.42,.03])});c.z=90;go.push([c,{...left(0),h:N*.0045+.002},.02,.52,.16]);
  all(go,()=>{L.forEach(T.drop);L=[];pg=JOURNEY.map((s,q)=>T.add(`<div class="lsn pge" style="border-image-source:url(art/game/frames/${FR[h]}.jpg)"><img src="${U}j${q+1}.webp" alt="" draggable="false" onerror="this.onerror=null;setTimeout(()=>{this.src=this.src+'?2'},400)"><b${s.t.length>15?' class="lg"':''}>${s.t}</b><p>${typeof s.m=='function'?s.m(CHARS[h]):s.m}</p></div>`,{...left(q),z:40-q,flat:q<N-1},4));turn(0,1)});head()}
 function turn(to,first){if(busy&&!first||to<0||to>=JOURNEY.length)return;busy=1;const was=j;j=to;if(!first)o.page(to>was?'tjnext':'tjprev');pg.forEach(c=>{key(c,'');c.flat=0});const a=pg[was],b=pg[to],J=[];if(a!=b){a.z=to>was?50:90;J.push([a,where(was),0,.50,.10])}b.z=to>=was?91:51;J.push([b,read(),first?.05:.08,.58,.15]);head();all(J,rest)}
 function shut(){if(busy)return true;busy=1;o.click();const N=JOURNEY.length;pg.forEach(c=>key(c,''));o.phase('tutmenu',h);
  all(pg.map((c,q)=>[c,left(q),(N-1-q)*.018,.42,.10]),()=>{pg.forEach(T.drop);pg=[];mode='list';head();lay(q=>({...left(0),h:(list().length-1-q)*.005,w:slot(0,5).w*.8}));deal()});return true}
 // another hero's table
 async function other(k){if(k==h||busy||gone||T.busy)return;busy=1;res=null;fresh='';o.click();label();const m=M(),old=L;L=[];SF('swing');
  old.forEach((c,q)=>{key(c,'');c.big=0;c.z=q;T.mv(c,{x:m.V*.5+.55*A+q*.05,d:c.d+(q%2?.10:-.06)*A,a:c.a+1.1+(q%3)*.5,f:q%2?0:1},(old.length-1-q)*.035,.46,.16)});
  const ok=await T.swap(k,()=>{old.forEach(T.drop);h=k;o.hero(k);o.phase('tutmenu',k);head();lay(heap)});if(gone)return;if(!ok){old.forEach(T.drop);lay(heap)}deal();head()}
 const S={les:1,get busy(){return busy},get mode(){return mode},get page(){return j},get hero(){return h},get cards(){return L.map(c=>c.id)},
  begin(){h=T.hero;const e=o.ended();res=e;if(e&&e.won)fresh=TUT[e.i].id;if(G.phase=='tutjourney')o.phase('tutmenu',h);mode='list';lay(heap);lab=document.createElement('div');lab.className='tct';lab.innerHTML='<b>Start here</b>';T.box.querySelector('.tui').appendChild(lab);head()},
  arrive(){deal();for(let i=1;i<=JOURNEY.length;i++)new Image().src=U+'j'+i+'.webp';TUT.forEach(x=>{new Image().src=U+x.id+'.webp'});TUTH.forEach(T.warm)},
  // the game drew itself again (a setting changed, a page was turned)
  sync(){if(!gone)head()},
  click(c){if(busy||gone)return;if(mode=='list')return start(c.i);const q=pg.indexOf(c);o.click();turn(q<j?j-1:j+1)},
  press(k){if(busy&&k!='tips'||gone)return;if(k.startsWith('h:'))return other(k.slice(2));if(k=='tips'){o.click();o.phase('tiptog',h);return head()}
   if(mode=='page'){if(k=='run'){gone=1;busy=1;o.click();pg.forEach((c,q)=>{key(c,'');T.mv(c,{x:M().V*.5+.5*A,a:c.a+.5,l:0},q*.02,.40,.04)});setTimeout(()=>o.run(h),T.still?0:560);return}o.click();return turn(j+(k=='next'?1:-1))}
   if(k=='again')return start(res.i);if(k=='next')return start(next())},
  back(){if(busy)return true;if(mode=='page')return shut();return false},
  layout(){const S=(c,s)=>Object.assign(c.A?c.A.to:c,s);if(gone)return;if(mode=='list')L.forEach((c,q)=>S(c,slot(q,L.length)));else pg.forEach((c,q)=>S(c,where(q)))},
  tick(){if(!lab||mode!='list'||!L[0])return;const c=L[0],p=T.spot(c.x,c.d-c.w*.80);if(p)lab.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,0)`},
  leave(){gone=1;L.concat(pg).forEach(c=>{c.hot=0});label()},free(){gone=1;if(lab)lab.remove();lab=null}};
 return S};
