/* Every card a hero can have, on the table (Ben, 2026-12-25). The whole deck stands on the left and deals itself out into piles; a pile
   opens into rows to be read. "Sort by" makes new piles: all the cards fly up, whirl round over the table and drop where they now belong. */
window.HallLibrary=function(T,h,o){
 const A=T.A,SF=n=>{try{if(!SFX.muted)SFX.play(n)}catch(e){}},C=CHARS[h],esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const RK=['C','U','R','L'],KD=[['C','Army members'],['I','Quick spells'],['S','Spells'],['E','Modifiers'],['A','Items']],ROM=['0','1','2','3','4','5','6','7','8','9'];
 // the ways to sort: which pile a card goes to, and what the piles are called
 const HOW={arch:['Archetype',c=>{const t=TAG[c.id]||'';return (C.arch.find(a=>t.includes(a[0]))||['~'])[0]},()=>[...C.arch,['~','No archetype']]],
  kind:['Kind',c=>D[c.id][2],()=>KD],mana:['Mana cost',c=>String(c.cost),()=>ROM.map(n=>[n,'<i class="md">◆</i>'+n])],rar:['Rarity',c=>RAR[c.id]||'C',()=>RK.map(k=>[k,RARN[k]])]};
 let how='arch',P=[],all=[],opened=null,busy=1,want=null,need=[],lab=null,dealt=false;
 const M=()=>{const d=T.mid(),V=T.across(d);return {d,V,k:Math.min(1,V/(1.7*A))}},byCost=(a,b)=>a.cost-b.cost||a.nm.localeCompare(b.nm);
 function sort(){const [,key,names]=HOW[how],g={};all.forEach(c=>(g[key(c)]=g[key(c)]||[]).push(c));P=names().filter(n=>g[n[0]]).map(([k,n])=>({k,n,L:g[k].sort((a,b)=>RK.indexOf(RAR[a.id]||'C')-RK.indexOf(RAR[b.id]||'C')||byCost(a,b))}))}
 // where pile i stands: in one row across the table, or, while a pile lies open, small along the far edge
 function spot(i){const m=M(),n=P.length;if(!opened){const w=Math.min(.27*A*m.k,m.V*.92/(n*1.32)),st=w*1.32;return {x:(i-(n-1)/2)*st,d:m.d+.02*A,w,s:.0021}}
  const d=T.pic(1536,455)[1],V=T.across(d),F=Math.min(V*.41,T.free(455)-.02*A)*2,w=Math.min(.105*A,F/(n*1.5)),st=Math.min(w*2.3,F/n);return {x:(i-(n-1)/2)*st,d,w,s:.0011}}
 const inPile=(i,j)=>{const s=spot(i),e=j*5.1+i*2.3;return {x:s.x+Math.sin(e)*.0045,d:s.d+Math.cos(e*1.7)*.0045,h:j*s.s,a:Math.sin(e*2.9)*.05,f:1,w:s.w}};
 // an open pile: up to four rows, the cards overlapping only when there are too many
 function inRow(j,n){const m=M(),top=T.pic(1536,640)[1],bot=T.pic(1536,1395)[1],H=top-bot,V=T.across(bot)*.93;let best=null;for(let r=1;r<=4;r++){const w=Math.min(.27*A*m.k,H/r/1.404/1.05),per=Math.ceil(n/r),st=per>1?Math.min(w*1.08,(V-w)/(per-1)):0,sc=Math.min(per>1?st:w,w)*Math.sqrt(w);if(!best||sc>best.sc)best={sc,r,w,per,st}}
  const {r,w,per,st}=best,q=Math.floor(j/per),inr=q<r-1?per:n-per*(r-1);return {x:(j%per-(inr-1)/2)*st,d:(top+bot)/2+((r-1)/2-q)*w*1.404*1.05,h:.0006*(j%per),a:Math.sin(j*7.3)*.012,f:1,w}}
 const rest=()=>{all.forEach(c=>{c.hot=0;c.cov=0;c.flat=0;c.big=0;c.up1=.4});P.forEach((p,i)=>{if(p==opened){p.L.slice().sort(byCost).forEach((c,j)=>{c.z=j;c.hot=1;c.up1=1;c.big=Math.max(c.w,.34*A*M().k);c.el.classList.remove('tpl')});return}
   p.L.forEach((c,j)=>{const top=j==p.L.length-1;c.z=j;c.hot=c.tap=top?1:0;c.flat=j>0;c.cov=!top&&j<p.L.length-2&&j%3>0;c.el.classList.add('tpl');key(c,top?'Open '+p.n.replace(/<[^>]*>/g,''):'')})});opened&&opened.L.forEach(c=>{c.tap=0;key(c,'')})};
 const key=(c,t)=>{if(t){c.el.tabIndex=0;c.el.setAttribute('role','button');c.el.setAttribute('aria-label',t)}else{c.el.removeAttribute('role');c.el.removeAttribute('aria-label');c.el.tabIndex=-1}};
 const loose=()=>all.forEach(c=>{c.hot=0;c.cov=0;c.flat=0;c.big=0;c.el.classList.add('tpl')});
 function done(){busy=0;rest();labels();if(want){const w=want;want=null;resort(w)}}
 const each=(jobs,fin)=>{let n=jobs.length;jobs.forEach(([c,to,wait,dur,lift,fn],i)=>{T.mv(c,to,wait,dur,lift,()=>{if(!--n)fin()});c.A.fn=T.still?null:fn;if(i%11==0)c.A.start=()=>SF('slide')})};
 function labels(){if(!lab)return;lab.innerHTML=P.map(p=>`<div class="tct lb${p==opened?' op':''}${opened?' sm':''}"><b>${p.n}</b><span>${p.L.length} card${p.L.length==1?'':'s'}</span></div>`).join('');put();requestAnimationFrame(()=>lab&&lab.classList.add('on'))}
 const hush=()=>lab&&lab.classList.remove('on');
 function put(){if(!lab)return;[...lab.children].forEach((e,i)=>{const s=spot(i),p=T.spot(s.x,s.d-s.w*(opened?.76:.80));if(!p)return;let k=1;if(P.length>1){const s2=spot(i?i-1:1),p2=T.spot(s2.x,s2.d-s2.w*(opened?.76:.80));if(p2)k=Math.min(1,Math.abs(p2[0]-p[0])*.93/(e._w||(e._w=e.offsetWidth)||1))}e.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,0) scale(${k.toFixed(3)})`})}
 function head(){T.info({title:`<b>${opened?opened.n:'Every '+esc(C.n.split(',')[0])+' card'}</b><div class="tsr" role="group" aria-label="Sort by"><i>Sort by</i>${Object.keys(HOW).map(k=>`<button class="tsb${k==how?' on':''}" data-how="${k}" aria-pressed="${k==how}">${HOW[k][0]}</button>`).join('')}</div>`,back:opened?'Back to the piles':'Back to the painting'})}
 function resort(k){if(k==how||!HOW[k])return;if(busy){want=k;return}busy=1;how=k;opened=null;hush();loose();sort();head();const m=M(),jobs=[];SF('swing');T.gust(1.15);
  P.forEach((p,i)=>p.L.forEach((c,j)=>{const r=(c.no*.618)%1,r2=(c.no*.377+.13)%1,ph=r*Math.PI*2,R=(.18+.22*r2)*A*m.k,up=(.04+.17*((c.no*.271)%1))*A,fl=1+Math.round(r2),turn=1.5+r*.5;   // one quick sweep, not a storm: well under a second
   jobs.push([c,inPile(i,j),r2*.06,.68+r*.08+Math.min(.06,j*.002),0,(q,s)=>{const w=ez(q/.30)*ez((1-q)/.34);if(w<=0)return;const an=ph+turn*Math.PI*.5*q*2,x=Math.cos(an)*R*1.55,d=m.d+.05*A+Math.sin(an)*R*.75,t=q*fl+r;s.x+=(x-s.x)*w;s.d+=(d-s.d)*w;s.h+=(up-s.h)*w;s.a+=((Math.sin(an*1.3+r*6)*.9)-s.a)*w;s.f+=(Math.abs(t%2-1)-s.f)*w;s.w+=(.17*A*m.k-s.w)*w}]);c.z=Math.floor(r*90)}));
  each(jobs,done)}
 const ez=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 function open_(p){if(busy||p==opened)return;busy=1;o.click();hush();loose();const was=opened;opened=p;head();const jobs=[];
  P.forEach((q,i)=>{if(q==p){const S=q.L.slice().sort(byCost),n=S.length;S.forEach((c,j)=>{c.z=j;jobs.push([c,inRow(j,n),.06+j*Math.min(.03,.6/n),.5,.13])})}else q.L.forEach((c,j)=>{c.z=j;jobs.push([c,inPile(i,j),q==was?j*.006:0,.5,q==was?.08:.02])})});each(jobs,done)}
 function shut(){if(busy||!opened)return;busy=1;o.click();hush();loose();opened=null;head();const jobs=[];P.forEach((q,i)=>q.L.forEach((c,j)=>{c.z=j;jobs.push([c,inPile(i,j),j*.006,.5,.08])}));each(jobs,done)}
 const onTab=e=>{const b=e.target.closest&&e.target.closest('.tsb');if(!b||T.busy||!T.on)return;e.stopPropagation();if(b.dataset.how!=how)o.click();resort(b.dataset.how)};
 // the faces are written a few at a time while the room turns, so nothing stutters
 function faces(n){while(n-->0&&need.length){const c=need.shift();T.face(c,card(c.mk,'v:0'))}}
 return {lib:1,get busy(){return busy},get opened(){return opened&&opened.n},get how(){return how},get piles(){return P.map(p=>[p.n,p.L.length])},
  begin(){const ids=[...new Set([...C.staples,...C.pool])],m=M(),w=.24*A*m.k;all=ids.map((id,i)=>{const k=mk(id),c=T.add('',{x:-m.V*.40+Math.sin(i*5.1)*.004,d:m.d+Math.cos(i*3.7)*.004,h:(ids.length-1-i)*.0026,a:Math.sin(i*4.3)*.03,f:0,w,z:ids.length-i,flat:i<ids.length-1,cov:i>1&&i%4>0});Object.assign(c,{id,mk:k,no:i+1,nm:D[id][0],cost:cost(k)});c.el.classList.add('tpl');return c});need=all.slice();
   ids.forEach(id=>{const i=new Image();i.src=artu(id)});sort();lab=document.createElement('div');lab.className='tlb';T.box.querySelector('.tui').appendChild(lab);T.box.addEventListener('click',onTab,true);head()},
  arrive(){faces(999);dealt=true;loose();const at={};P.forEach((p,i)=>p.L.forEach((c,j)=>{at[c.no]=[i,j]}));const jobs=all.map((c,i)=>{const [p,j]=at[c.no];return [c,inPile(p,j),.15+i*.021,.55,.20]});
   // later cards must land on earlier ones
   jobs.sort((a,b)=>at[a[0].no][1]-at[b[0].no][1]);jobs.forEach((x,i)=>{x[2]=.15+i*.021});each(jobs,done)},
  click(c){const p=P.find(p=>p.L.includes(c));if(p&&p!=opened)open_(p)},
  back(){if(busy)return true;if(opened){shut();return true}return false},
  layout(){if(!dealt)return;const S=(c,s)=>{Object.assign(c.A?c.A.to:c,s)};P.forEach((p,i)=>{if(p==opened){const L=p.L.slice().sort(byCost);L.forEach((c,j)=>S(c,inRow(j,L.length)))}else p.L.forEach((c,j)=>S(c,inPile(i,j)))})},
  tick(){if(need.length)faces(2);put()},
  leave(){all.forEach(c=>{c.hot=0});hush()},free(){T.box.removeEventListener('click',onTab,true);if(lab)lab.remove();lab=null}}};
