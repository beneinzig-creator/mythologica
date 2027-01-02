var CNT=[{p:0,e:0},{p:0,e:0},{p:0,e:0},{p:0,e:0}];
function resetCnt(){FOSET=0;CNT=[{p:0,e:0},{p:0,e:0},{p:0,e:0},{p:0,e:0}]}
var _offer=offer;offer=function(s,c){(CNT[G.fi]||(CNT[G.fi]={p:0,e:0}))[s===G.p?'p':'e']++;return _offer(s,c)};
function val(x){return pw(x)+th(x)-x.dmg}
function cardVal(c){const d=D[c.id];if(d[2]=='C')return d[3]+d[4];return({horse:8,bow:(G.e.life<=10?14:6),altar:5,spearc:5,feast:4,gale:4,salve:3})[c.id]||4}
function plan(c){const p=G.p,e=G.e,id=c.id,E=cr(e),M=cr(p);
 if(id=='xlie')return {};
 if(id=='dint'||id=='karma'||id=='othala')return p.bf.some(x=>x.id==id)?null:{};
 if(id=='closer')return M.filter(x=>has(x,'p')&&!x.att).length>=2?{}:null;
 if(G.ch==='odin'){const r=planOdin(c,p,e,E,M);if(r!==undefined)return r}
 if(G.ch==='wukong'){const r=planWk(c,p,e,E,M);if(r!==undefined)return r}
 if(G.ch==='thoth'){const r=planThoth(c,p,e,E,M);if(r!==undefined)return r}
 if(D[id][2]=='C'){if(id=='sinon'&&M.length<2)return null;if(id=='sapper'&&!G.e.bf.some(x=>!isC(x)&&!has(x,'w'))&&M.length>=3)return null;return(M.length<5||cost(c)>G.p.mana)?{}:null}
 if(id=='altar'||id=='bow'||id=='zeus')return p.bf.some(x=>x.id==id)?null:{};
 if(id=='mist'){const t=E.filter(x=>!x.tap&&!has(x,'w')).sort((a,b)=>val(b)-val(a))[0];return t&&M.some(canAtk)?{t:'e:'+t.u}:null}
 const AURAB={wall:'p',ossuary:'o',banner:'r',ares:'r',shield:'p',doct:'p',thermo:'p'};
 if(AURAB[id]){if(p.bf.some(x=>x.id==id))return null;return M.filter(x=>has(x,AURAB[id])).length>=(id=='ares'||id=='shield'||id=='thermo'?1:2)?{}:null}
 if(id=='requiem'){const n=Math.min(8,p.gy.length);return(n>=e.life||(n>=6&&e.life<=n+6))?{}:null}
 if(id=='games'){const t=M.filter(x=>val(x)<=5||sv(x)>=3).sort((a,b)=>val(a)-val(b))[0];return t&&M.length>=2&&p.hand.length<=5?{t:'p:'+t.u}:null}
 if(id=='horde')return null;
 if(id=='karma')return p.bf.some(x=>x.id==id)||p.mana<3?null:{}
 if(id=='drill')return M.filter(x=>has(x,'p')).length>=2?{}:null;
 if(id=='spoils')return M.filter(x=>has(x,'r')).length>=1&&p.hand.length<=5?{}:null;
 if(id=='rally'||id=='hold'||id=='rampart'||id=='testudo'||id=='fury')return null;
 if(id=='pyre'||id=='net'||id=='hearth'||id=='doct'||id=='banner'||id=='skies'){if(p.bf.some(x=>x.id==id))return null;if(id=='skies'&&!M.some(x=>has(x,'f')))return null;if((id=='banner'||id=='doct'||id=='hearth')&&M.length<2)return null;return{}}
 if(id=='hammer'||id=='plunder'){const t=G.e.bf.filter(x=>!isC(x)&&!has(x,'w')).sort((a,b)=>(IV[b.id]||5)-(IV[a.id]||5))[0];return t?{t:'e:'+t.u}:null}
 if(id=='hecat'){const t=M.filter(x=>val(x)<=5||sv(x)>=2).sort((a,b)=>val(a)-val(b))[0];return t&&p.hand.length<=4?{t:'p:'+t.u}:null}
 if(id=='thunder'){const t=E.filter(x=>th(x)-x.dmg<=(has(x,'f')?6:4)&&!has(x,'w')).sort((a,b)=>val(b)-val(a))[0];return t?{t:'e:'+t.u}:null}
 if(id=='labyr'){const ub=E.filter(x=>!x.tap);const at=M.filter(canAtk);return ub.length>=2&&at.reduce((n,x)=>n+pwr(x),0)>=G.e.life*.7?{}:null}
 if(id=='horse')return{};
 if(id=='spearc'){const t=E.filter(x=>th(x)-x.dmg<=3&&!has(x,'w')).sort((a,b)=>val(b)-val(a))[0];return t?{t:'e:'+t.u}:null}
 if(id=='gale'){const t=E.filter(x=>cost(x)>=4&&!has(x,'w')).sort((a,b)=>val(b)-val(a))[0];return t?{t:'e:'+t.u}:null}
 if(id=='salve'){const t=M.filter(x=>x.dmg>=2).sort((a,b)=>b.dmg-a.dmg)[0];return t?{t:'p:'+t.u}:null}
 if(id=='feast'){const d=M.reduce((n,x)=>n+Math.min(x.dmg,1),0);return(p.life<=p.max-3||d>=2)?{}:null}
 return null}
function exec(c,pl){hd('h:'+c.u);if(pl.t)hd(pl.t);if(G.pend=='sinon'||G.pend=='dname'){const t=cr(G.p).filter(x=>x!==G.pc).sort((a,b)=>val(a)-val(b))[0];hd('p:'+t.u);return}if(G.pend=='sapper'||G.pend=='vlnd'){const t=G.e.bf.filter(x=>!isC(x)&&!has(x,'w')).sort((a,b)=>(IV[b.id]||5)-(IV[a.id]||5))[0];hd('e:'+t.u);return}if(G.pend&&PEND[G.pend]&&(PEND[G.pend].who=='p'||G.ch==='thoth')){const P=PEND[G.pend];const L=(P.who=='p'?cr(G.p):tg(G.e)).filter(x=>P.ok(x,G.pc)).sort((a,b)=>val(b)-val(a));if(L[0])hd((P.who=='p'?'p:':'e:')+L[0].u);else G.pend=0;return}if(G.pend){const E=tg(G.e).filter(x=>G.pend=='slinger'||!x.tap),k=E.filter(x=>th(x)-x.dmg<=1),t=(k.length?k:E).sort((a,b)=>val(b)-val(a))[0];if(t)hd('e:'+t.u);else G.pend=0}}
/* v108 pressure: as a fight drags on, the bot takes the risks a person would (0 = normal, 1 from turn 10, 2 from turn 16) */
var PRESS=1;const prs=()=>!PRESS||!G||!G.turn?0:G.turn>=16?2:G.turn>=10?1:0;
function botAtkPlan(e,p,lam,rk){const Bp=cr(p).filter(b=>!b.tap&&!has(b,'n')),ready=cr(e).filter(canAtk).filter(c=>pwr(c)>0);
 const must=ready.filter(c=>c.id=='poly'||c.forced),free=ready.filter(c=>!must.includes(c)).sort((a,b)=>pwr(b)-pwr(a)).slice(0,10);
 const pAtk=cr(p).filter(c=>!has(c,'k')&&pw(c)>0&&!(c.tap&&c.frz)).sort((a,b)=>pwr(b)-pwr(a)).slice(0,duelOn()?1:9);
 const counter=S=>combatEval(pAtk,cr(e).filter(b=>!b.tap&&!has(b,'n')&&(!S.includes(b)||has(b,'s'))),e.life,{}).dmg;
 let best=null,bs=-1e9;const n=free.length;
 for(let m=0;m<(1<<n);m++){const S=[...must,...free.filter((_,i)=>m>>i&1)];if(!S.length)continue;if(S.length>1&&duelOn())continue;
  const r=combatEval(S,Bp,p.life,{});let sc;if(r.dmg>=p.life)sc=5000;else{const c=counter(S);sc=1.5*r.dmg+r.gain-lam*r.loss-(c>=e.life?1000:rk*c)}
  if(sc>bs){bs=sc;best={S,tgm:{},sc}}}
 return best&&best.sc>0?best:null}
function sacPlan(c){const p=G.p,alt=p.bf.some(x=>x.id=='altar')?1:0,need=cost(c)-p.mana,S=[];let gn=0;
 for(const x of cr(p).sort((a,b)=>val(a)-val(b))){if(gn>=need)break;S.push(x);gn+=sv(x)+alt}
 const P=prs(),ok=gn>=need&&S.length<=(P?3:2)&&(S.every(x=>th(x)-x.dmg<=1)||cardVal(c)>=S.reduce((n,x)=>n+val(x),0)+(P==2?0:P==1?2:4));return ok?S:null}
function botBow(){const b=G.p.bf.find(x=>x.id=='bow'&&!x.tap);if(!b)return;const E=tg(G.e).filter(x=>th(x)-x.dmg<=1);hd('p:'+b.u);hd(E[0]?'e:'+E[0].u:'ef')}
function botHades(){const p=G.p;for(let k=0;k<6&&G.hq;k++){if(G.hdisc){const w=p.hand.slice().sort((a,b)=>((RATE[a.id]==null?5:RATE[a.id])+(cost(a)>p.mana+3?-2:0))-((RATE[b.id]==null?5:RATE[b.id])+(cost(b)>p.mana+3?-2:0)))[0];hqd(w.u)}else if(p.hand.length<=5)bt('hqy');else bt('hqn')}}
function castLoop(){const p=G.p;let ns=0;for(let n=0;n<40&&G.phase==='main';n++){let acted=false;botHades();if(botThoth())continue;
 const ip=p.bf.find(x=>x.id==='iph');if(ip&&(p.hand.length<=3||p.hand.some(c=>cost(c)>p.mana))){hd('o:'+ip.u);continue}
 if(ns<2){const big=p.hand.filter(c=>cost(c)>p.mana&&plan(c)).sort((a,b)=>cost(b)-cost(a));
  for(const c of big){const S=sacPlan(c);if(S){S.forEach(x=>hd('o:'+x.u));ns+=S.length;acted=true;break}}}
 if(acted)continue;
 if(typeof duelOn==='function'&&duelOn()&&cr(p).length>=2&&ns<3){const w=cr(p).slice().sort((a,b)=>val(a)-val(b))[0],cand=p.hand.filter(c=>D[c.id][2]==='C'&&cost(c)<=p.mana+sv(w)).sort((a,b)=>cardVal(b)-cardVal(a))[0];if(cand&&cardVal(cand)>=val(w)+3){hd('o:'+w.u);ns++;continue}}
 for(const c of orderHand(p)){if(cost(c)>p.mana)continue;const pl=plan(c);if(pl){exec(c,pl);acted=true;break}}
 if(!acted&&G.ch==='wukong'){WKLR=1;for(const c of orderHand(p)){if(cost(c)>p.mana)continue;const pl=plan(c);if(pl){WKLR=0;exec(c,pl);acted=true;break}}WKLR=0}
 if(!acted&&G.ch==='odin')acted=botBP();
 if(!acted)break}}
function botAttack(){const p=G.p,e=G.e;{const hz=p.hand.find(c=>c.id==='horde'&&cost(c)<=p.mana);if(hz&&cr(p).filter(x=>has(x,'r')&&canAtk(x)).length>=2)exec(hz,{})}let pl=attackPlan(p,e);{const P=prs();if(P&&(!pl||!pl.S.length)){const q=botAtkPlan(p,e,P==2?.35:.6,P==2?.2:.4);if(q)pl=q}}const forced=cr(p).filter(c=>c.forced&&canAtk(c));
 let at=pl&&pl.S.length?pl.S:[];forced.forEach(c=>{if(!at.includes(c))at=[...at,c]});
 if(wallTax(1)){at=at.slice().sort((a,b)=>(forced.includes(b)?99:pwr(b))-(forced.includes(a)?99:pwr(a)));while(at.length&&wallTax(at.length)>p.mana)at.pop()}
 if(at.length){G.sel=at.map(c=>c.u);G.tg=pl&&pl.tgm?{...pl.tgm}:{};bt('atk');if(G.phase==='dmgP'){const r=p.hand.find(c=>c.id==='rally'&&cost(c)<=p.mana);if(r&&G.cmb.atk.length>=2)exec(r,{});
  const hz=p.hand.find(c=>c.id==='horde'&&cost(c)<=p.mana);if(hz){const rr=G.cmb.atk.map(u=>p.bf.find(x=>x.u==u)).filter(x=>x&&has(x,'r'));if(rr.length>=2||(rr.length&&G.e.life<=rr.reduce((n,x)=>n+pwr(x),0)+4*rr.length))exec(hz,{})}
  const f=p.hand.find(c=>c.id==='fury'&&cost(c)<=p.mana);if(f){for(const u of G.cmb.atk){const a=p.bf.find(x=>x.u==u),bu=G.cmb.blk[u],b=bu&&G.e.bf.find(x=>x.u==bu);if(b&&!kills(a,b)&&pwr(a)+3>=th(b)-b.dmg&&th(a)-a.dmg>pwr(b)){exec(f,{t:'p:'+a.u});break}if(!b&&!(G.cmb.tg&&G.cmb.tg[u])&&G.e.life<=pwr(a)+3&&G.e.life>pwr(a)){exec(f,{t:'p:'+a.u});break}}}
  if(G.ch==='odin')odinTricks();
  spareTricks();
  bt('res')}}}
var MAXA=0;function trk(){MAXA=Math.max(MAXA,cr(G.p).length,cr(G.e).length)}
/* v111 Act III: accept Lucifer's Bargain when the extra mana casts something now and his army has room */
function botBarg(){if(typeof a3BargOk!='function'||!a3BargOk())return;const p=G.p;if(cr(G.e).length>=AM()-1)return;if(p.hand.some(c=>cost(c)==p.mana+1&&plan(c)))bt('a3barg')}
function botMain(){trk();if(G.pend=='dname'){/* an undo can land in the middle of this choice */const t=cr(G.p).filter(x=>x!==G.pc).sort((a,b)=>val(a)-val(b))[0];if(t)hd('p:'+t.u)}try{botBarg()}catch(e){}botHades();botBow();if(G.ch==='odin')botTaps();let rs=0;if(wallTax(1)){const pl=attackPlan(G.p,G.e);rs=Math.min(pl&&pl.S?pl.S.length:0,G.p.mana);G.p.mana-=rs}castLoop();G.p.mana+=rs;if(G.phase!=='main')return;botAttack();if(G.phase!=='main')return;castLoop();if(G.phase==='main')bt('end')}
function botBlock(){trk();botHades();const p=G.p,c=G.cmb,A=c.atk.map(u=>G.e.bf.find(x=>x.u==u)).filter(Boolean).sort((a,b)=>pwr(b)-pwr(a)),used=new Set();
 const tot=A.reduce((n,a)=>n+(c.tg&&c.tg[a.u]?0:pwr(a)),0);
 for(const a of A){const bl=cr(p).filter(x=>!used.has(x.u)&&canBlock(x,a)),ah=th(a)-a.dmg;
  let b=bl.filter(x=>pwr(x)>=ah&&th(x)-x.dmg>pwr(a)).sort((x,y)=>cost(x)-cost(y))[0]||bl.filter(x=>th(x)-x.dmg>pwr(a)).sort((x,y)=>cost(x)-cost(y))[0]||bl.filter(x=>pwr(x)>=ah&&val(x)<=val(a)).sort((x,y)=>val(x)-val(y))[0];
  const tg=c.tg&&c.tg[a.u]?p.bf.find(x=>x.u==c.tg[a.u]):null;
  if(!b&&(tot>=p.life-4||(tg&&th(tg)-tg.dmg<=cdmg(a)&&val(tg)>=6)))b=bl.sort((x,y)=>val(x)-val(y))[0];
  /* a monster hits every single turn: put the cheapest body in front once two more hits would be deadly */
  if(!b&&G.mon&&a===G.mon.c&&!tg&&p.life<=pwr(a)*3)b=bl.sort((x,y)=>val(x)-val(y))[0];
  if(b){used.add(b.u);hd('p:'+b.u);hd('e:'+a.u)}}
 if(G.ch==='odin')odinBlockTricks(used);
 if(G.ch==='wukong')wkBlockTricks(used);
 /* Testudo is an attacking card now (patch_odyflow): see the plan at the end */
 bt('res')}
var KOS=[3.2,3,3.4,1.5,3.6,2.5,3.3];for(let i=7;i<20;i++)KOS.push(3.1);
function koBest(c,opts){return opts.slice().sort((a,b)=>(KOS[b]+(b==2&&cost(c)>=3?.6:0))-(KOS[a]+(a==2&&cost(c)>=3?.6:0)))[0]}
function botKleos(){for(const x of G.kl){if(!x.o.length)continue;const o=koBest(x.c,x.o),j=x.o.indexOf(o);KO[o][1](x.c.rec);x.c.rec.k++;x.d=j+1}bt('next')}

var RATE={blot:5,hgod:7,bdrunk:6,hoff:5,tithe:6,kvas:5,sunch:7,dint:7,raidr:6,myrsh:7,closer:6,bodvar:8,vinit:6,freyja:8,othala:7,bragi:8,horse:7,wall:6,shield:7,drill:5,ares:7,spoils:5,ossuary:6,requiem:8,dream:0,garden:0,dirge:0,forge:0,thess:6,zerk:7,boar:7,diom:7,agam:7,nike:8,iris:6,helios:7,athena:6,pyrep:6,ox:5,sent:5,gate:7,hydra:6,sinon:5,tires:5,sapper:7,pyre:6,doct:5,banner:7,skies:6,net:6,hearth:5,hammer:4,plunder:5,hecat:5,fury:5,testudo:5,thunder:8,labyr:3,spear:5,sailor:5,goat:4,myrm:5,herm:5,camp:6,argus:7,pythia:5,slinger:7,healer:6,spartan:6,telem:5,bull:8,cass:7,nestor:6,pegasus:7,ajax:6,achil:9,eagle:8,hopl:7,owl:5,tela:6,spearc:8,salve:4,gale:4,feast:5,altar:7,horse:6,bow:8,aegis:4,hold:3,mist:6,rally:5,rampart:4,zeus:6};
var DMODE=(typeof process!=='undefined'&&process.env&&process.env.DMODE)||'rated';
function botDraft(){if(typeof FORCED!=='undefined'&&FORCED&&FORCED.length){while(G.phase==='draft'&&FORCED.length){const id=FORCED.shift();G.dr.off=[{id}];pickDraft(0)}return}
while(G.phase==='draft'){const dr=G.dr,off=dr.off,crN=(dr.mode==='reward'?G.p.recs.map(r=>r.id):STAPLES).concat(dr.picks).filter(id=>D[id][2]==='C').length,left=dr.rounds-dr.n,needC=Math.max(0,(G.ch==='wukong'?3:6)-crN);
 let idx=off.map((c,i)=>i);if(DMODE==='random'){pickDraft(idx[Math.random()*3|0]);continue}
 if(needC>=left){const cs=idx.filter(i=>D[off[i].id][2]==='C');if(cs.length)idx=cs}
 const have=(dr.mode==='reward'?G.p.recs.map(r=>r.id):[]).concat(dr.picks).filter(x=>!STAPLES.includes(x)),cn={};have.forEach(id=>(TAG[id]||'').split('').forEach(k=>cn[k]=(cn[k]||0)+1));
 const FS={P:'drill bastion testudo wall shield rampart doct hearth',R:'fury rally spoils sack banner ares',O:'hecat altar zeus pyre ossuary requiem'};
 const FO=(typeof FORCEX!=='undefined'&&FORCEX)||(typeof process!=='undefined'&&process.env&&process.env.FORCE)||'';
 const fb=id=>FO?(((TAG[id]||'').includes(FO)||(FS[FO]||'').split(' ').includes(id))?(typeof FORCEW!=='undefined'?FORCEW:4):-1.5):0;
 const dupp=id=>G.ch==='wukong'?1.3*have.filter(x=>x===id).length:0;
 const sc=i=>(RATE[off[i].id]==null?5:RATE[off[i].id])+fb(off[i].id)+.35*(TAG[off[i].id]||'').split('').reduce((n,k)=>n+(cn[k]||0),0)-dupp(off[i].id);
 idx.sort((a,b)=>sc(b)-sc(a));pickDraft(idx[0])}}

function botNo(r){return G.rmMode=='rem'?evBound(r):LORE[r.id]=='Curse'||RAR[r.id]=='L'||(typeof evOnly=='function'&&evOnly(r))||G.rmMode=='dup'&&RAR[r.id]=='R'&&G.act<2}
function botRemove(){let bi=-1,bv=99;G.p.recs.forEach((r,i)=>{if(botNo(r))return;const v=(RATE[r.id]==null?5:RATE[r.id])+r.k*.5;if(v<bv){bv=v;bi=i}});if(bi<0){G.rm=-1;return bt('hubback')}G.rm=bi;bt('rmyes');if(G.phase=='remove'){G.rm=-1;bt('hubback')}}

function recVal(r){const c=mk(r.id,r);return(RATE[r.id]==null?5:RATE[r.id])+(isC(c)?1:0)-r.k*1.5}
function botUpg(){bt('hupg');const idx=G.p.recs.map((r,i)=>i).sort((a,b)=>recVal(G.p.recs[b])-recVal(G.p.recs[a]));for(const i of idx){G.rm=i;G.uo=0;render();if(G.uo&&G.uo.length){const c=mk(G.p.recs[i].id,G.p.recs[i]),o=koBest(c,G.uo);return bt('upg'+G.uo.indexOf(o))}}G.rm=-1;bt('hubback')}
function botDup(){bt('hdup');if(G.phase!=='remove')return;const idx=G.p.recs.map((r,i)=>i).filter(i=>!botNo(G.p.recs[i])).sort((a,b)=>recVal(G.p.recs[b])-recVal(G.p.recs[a]));if(!idx.length){G.rm=-1;return bt('hubback')}G.rm=idx[0];bt('rmyes')}
function botCraft(){const p=G.p,w=p.recs.map((r,i)=>({i,v:(RATE[r.id]==null?5:RATE[r.id])+r.k*.5})).sort((a,b)=>a.v-b.v)[0];
 if(p.recs.length>9&&w&&w.v<=3.5){bt('hrem');if(G.phase==='remove'){G.rm=w.i;return bt('rmyes')}}
 bt('hdraft');botDraft()}
function botLoc(){const p=G.p,nd=G.web.nodes[G.pos],u=nd.used||(nd.used={});
 for(let g=0;g<14&&G.phase==='loc';g++){
  if(G.act>=1&&nd.t=='camp'&&(u.h||0)<2&&p.life<=p.max-4){bt('hheal');continue}
  if(G.act>=1&&nd.t=='altar'){if(!u.u){botUpg();continue}if(!u.d){botDup();continue}}
  if(G.act>=1&&nd.t=='craft'){botCraft();continue}
  break}
 if(G.phase==='loc')bt('hdone')}
var OPPD=[0,0,0,0,0,0];
function botScore(n){const p=G.p;if(n.t=='fight')return n.cleared||G.fi>=FLOORS?0:3;if(n.done||n.t=='start'||G.act<1)return 0;
 if(n.t=='altar')return 10;if(n.t=='craft')return 8;if(n.t=='camp')return p.life<=p.max-6?9:(p.life<=p.max-4?4:0);return 0}
var FOSET=0;
function botMap(){const W=G.web,N=W.nodes;if(typeof FOPP!=='undefined'&&FOPP>=200&&!FOSET){FOSET=1;G.boss=1;G.bi=FOPP-200;G.phase='main';fight();return}if(typeof FOPP!=='undefined'&&FOPP>=0&&!FOSET){FOSET=1;N.forEach(n=>{if(n.t=='fight'){n.o=FOPP;n.el=FOPP>=100?FOPP-99:0}})}
 const dist=N.map(()=>1e9),prev=N.map(()=>-1),done=N.map(()=>false);dist[G.pos]=0;
 for(let k=0;k<N.length;k++){let a=-1;N.forEach((n,i)=>{if(!done[i]&&(a<0||dist[i]<dist[a]))a=i});if(a<0||dist[a]>=1e9)break;done[a]=true;N[a].adj.forEach(b=>{const c=dist[a]+1+(N[b].t=='fight'&&!N[b].cleared?4:0);if(c<dist[b]){dist[b]=c;prev[b]=a}})}
 let best=-1,bs=-1e9;N.forEach((n,i)=>{const s=botScore(n);if(i==G.pos||s<=0||dist[i]>=1e9)return;const real=dist[i]-(n.t=='fight'&&!n.cleared?4:0),v=s-1.2*real+Math.random()*.5;if(v>bs){bs=v;best=i}});
 if(best<0&&G.fi>=FLOORS&&!G.spent&&dist[0]<1e9){if(G.pos==0)return bt('go0');best=0}/* enough wins: home to the altar, the fights left over stay open */
 if(best<0){const adj=N[G.pos].adj;best=adj[Math.random()*adj.length|0];return bt('go'+best)}
 let st=best;while(prev[st]!=G.pos&&prev[st]>=0)st=prev[st];bt('go'+st)}

Object.assign(RATE,{leon:9,thermo:8,brasidas:8,pent:9,horde:8,eury:8,iph:9,hades:9,thanat:8,games:7,karma:6});
Object.assign(RATE,{tbull:7,mino:7,sphinx:7,eagle:8});

/* ===== Odin bot ===== */
Object.assign(RATE,{roar:5,hguard:7,scrb:6,odn:9,mead:5,sprm:6,gash:4,hamr:7,lstd:6,scav:5,stdb:5,slst:6,gunn:8,bald:9,ansu:5,volv:6,hagl:6,ulf:5,bsrk:6,fjrd:5,skar:6,wulf:6,gslay:6,egil:7,blod:7,skul:7,ulfk:8,star:9,bldr:5,howl:4,rage:6,mhall:7,rend:7,thegn:5,shmd:5,einw:5,skld:6,valk:7,eir:6,huscl:6,jarl:7,brynh:9,sigur:8,ghall:6,vfea:7,host:7,ofr:5,vmar:4,hugi:6,muni:5,skal:5,rser:4,fylg:6,hrav:7,ruru:6,alg:5,fehu:6,reir:4,mimr:7,rfly:5,gald:3,seid:6,ygg:8,norn:7,tiwa:6,slei:8,mjol:8,thor:9,loki:3,tyr:7,idun:5,hela:6,vlnd:5,hird:5,thrl:5,gung:6,oath:5});
Object.assign(RATE,{rraid:5,rnaud:5,rkena:6,rgebo:5,rberk:5,risa:7,vout:6,swan:7,hugi:6,muni:6,hrav:8,scrb:6,volv:6,hgod:7,mimr:5,reir:5,tiwa:5});
function planOdin(c,p,e,E,M){const id=c.id,t=D[id][2];
 if(lcost(c)>0&&p.life<=lcost(c)+4)return null;
 const kill=n=>E.filter(x=>th(x)-x.dmg<=n&&!has(x,'w')).sort((a,b)=>val(b)-val(a))[0];
 const have=()=>p.bf.some(x=>x.id==id);
 if(id=='kvas')return (G.e.bpn||0)>=2?{}:null;
 if(id=='hoff')return M.filter(x=>canAtk(x)).length>=2&&G.phase==='main'?{}:null;
 if(t=='C')return undefined;
 if(t=='E'||t=='A'){if(have())return null;
  const n=(f)=>M.filter(f).length;
  if(id=='ghall')return M.length>=2?{}:null;
  if(id=='mhall')return n(x=>has(x,'u')||has(x,'i'))>=2?{}:null;
  /* Runes rework (Dec 13 2026) */
  if(id=='ruru')return M.length>=2&&p.life>8?{}:null;
  if(id=='ygg')return M.length>=2&&(typeof nRunes=='function'?nRunes(p):1)>=1?{}:null;
  if(id=='alg')return p.life>6?{}:null;
  if(id=='fehu')return p.life>9?{}:null;
  if(id=='reir')return M.length>=2?{}:null;
  if(id=='hagl')return cr(G.e).filter(x=>th(x)-x.dmg<=2).length>M.filter(x=>th(x)-x.dmg<=1).length?{}:null;
  if(id=='rberk')return M.length<=2?{}:null;
  if(id=='tiwa')return M.length>=2?{}:null;
  if(id=='rfly')return n(x=>has(x,'f'))>=2?{}:null;
  if(id=='idun')return M.length>=2?{}:null;
  if(id=='ansu')return M.length>=2?{}:null;
  return {}}
 switch(id){
 case'slst':{const n=Math.max(2,Math.min(6,p.fl||0));const x=kill(n);return x&&val(x)>=4?{t:'e:'+x.u}:null}
 case'hagl':{const k=E.filter(x=>th(x)-x.dmg<=2&&!has(x,'w')).length;return k>=2||(k>=1&&E.length>=3)?{}:null}
 case'mead':return p.hand.length<=4?{}:null;
 case'gung':{const x=kill(3);return x?{t:'e:'+x.u}:null}
 case'seid':{const x=kill(3)||E.filter(x=>!has(x,'w')).sort((a,b)=>val(b)-val(a))[0];return x&&val(x)>=6?{t:'e:'+x.u}:null}
 case'rend':{const x=kill(6);return x&&val(x)>=7&&p.life>6?{t:'e:'+x.u}:null}
 case'hela':{const x=E.filter(x=>x.dmg>0&&!has(x,'w')).sort((a,b)=>val(b)-val(a))[0];return x&&val(x)>=5?{t:'e:'+x.u}:null}
 case'bldr':return p.life>10&&p.hand.length<=4?{}:null;
 case'norn':return p.hand.length<=3?{}:null;
 case'ofr':{const w=M.slice().sort((a,b)=>val(a)-val(b))[0];return w&&M.length>=2&&p.hand.length<=5&&val(w)<=6?{t:'p:'+w.u}:null}
 case'vfea':return M.length<5&&p.gy.some(x=>isC(x)&&x.id!='sold'&&x.id!='ein'&&cost(x)>=3)?{}:null;
 case'host':return M.length<=3&&(p.fl||0)>=2?{}:null;
 default:return null}}
function botBP(){const p=G.p,fl=prs()?6:9;if(G.ch!=='odin'||(p.bp||0)>=bpMax()||p.life<=fl)return false;
 const need=c=>cost(c)-p.mana;
 const cs=p.hand.filter(c=>need(c)>0&&need(c)<=bpMax()-(p.bp||0)&&plan(c)).sort((a,b)=>cardVal(b)-cardVal(a));
 if(!cs.length){
  /* Dec 13 2026: pay for the payoffs too, not only to afford a card (Ben: the bot should be paying Blood price) */
  const own=id=>p.bf.some(x=>x.id==id),safe=p.life-bpc()>=10;
  const rage=(typeof rgSync=='function'?(rgSync(p),p.rage||0):0),brAtk=cr(p).some(x=>has(x,'i')&&canAtk(x));
  const pay=safe&&(own('bdrunk')||(own('rgebo')&&p.gbT!==(typeof hfTk=='function'?hfTk():G.turn))||(own('tithe')&&p.tth!==G.turn)||(own('rnaud')&&p.ndT!==G.turn&&rage+bpc()>=RAGE_W)||(brAtk&&rage<RAGE_W&&rage+bpc()>=RAGE_W)||(p.hand.some(x=>x.id=='hoff')&&!(p.bp>0)));
  if(pay){bt('bp');return true}return false}
 const c=cs[0];if(p.life-bpc()<fl)return false;
 for(let i=need(c);i>0;i--)bt('bp');return true}
function botTaps(){const p=G.p,E=tg(G.e);
 for(const it of p.bf.filter(x=>TAPA[x.id]&&!x.tap)){
  if(TAPA[it.id].dmg){const d=TAPA[it.id].dmg,k=E.filter(x=>th(x)-x.dmg<=d).sort((a,b)=>val(b)-val(a))[0]||E.sort((a,b)=>pwr(b)-pwr(a))[0];if(k){hd('p:'+it.u);hd('e:'+k.u)}}
  else if(p.life*2<p.max)hd('p:'+it.u)}}
function odinTricks(){const p=G.p,e=G.e;
 const atk=G.cmb.atk.map(u=>p.bf.find(x=>x.u==u)).filter(Boolean);
 const rg=p.hand.find(c=>c.id==='rage'&&cost(c)<=p.mana);if(rg&&atk.length>=2){exec(rg,{})}
 const ro=p.hand.find(c=>c.id==='roar'&&cost(c)<=p.mana);if(ro&&atk.length>=2&&e.bf.filter(x=>!x.tap&&isC(x)).length>=2){exec(ro,{})}
 const ls=p.hand.find(c=>c.id==='lstd'&&cost(c)<=p.mana);if(ls&&atk.length>=2){exec(ls,{})}
 const vm=p.hand.find(c=>c.id==='vmar'&&cost(c)<=p.mana);if(vm&&(p.fl||0)>=2&&atk.length>=2)exec(vm,{});
 for(const nm of['howl','oath']){const f=p.hand.find(c=>c.id===nm&&cost(c)<=p.mana&&(lcost(c)==0||p.life>lcost(c)+4));if(!f)continue;
  const b=nm==='howl'?(wnd(p)?3:2):3;
  for(const a of atk){const bu=G.cmb.blk[a.u],bl=bu&&e.bf.find(x=>x.u==bu);
   if(bl&&!kills(a,bl)&&(pwr(a)+b>=th(bl)-bl.dmg)&&th(a)-a.dmg+(nm==='oath'?3:0)>pwr(bl)){exec(f,{t:'p:'+a.u});break}
   if(!bl&&!(G.cmb.tg&&G.cmb.tg[a.u])&&e.life<=pwr(a)+b&&e.life>pwr(a)){exec(f,{t:'p:'+a.u});break}}}}
function odinBlockTricks(used){const p=G.p,c=G.cmb;
 const o=p.hand.find(x=>x.id==='oath'&&cost(x)<=p.mana&&p.life>6);
 if(o){for(const a of c.atk.map(u=>G.e.bf.find(x=>x.u==u)).filter(Boolean)){const bu=c.blk[a.u],b=bu&&p.bf.find(x=>x.u==bu);if(b&&!kills(a,b)===false&&pwr(b)+3>=th(a)-a.dmg){exec(o,{t:'p:'+b.u});break}}}}

/* ===== Wukong bot ===== */
Object.assign(RATE,{wpierce:8.0,wthou:8.0,wpig:7.5,wacro:7.5,wsmash:7.0,wcounter:7.0,wking:6.5,wmirror:6.0,wsplit:6.0,wspin:6.0,wpluck:6.0,wsix:6.0,wcycle:6.0,wruyi:5.5,wclone:5.5,wxform:5.5,wvolley:5.5,wwine:5.0,wfeint:5.0,wpeachc:5.0,wsent:5.0,wflurry:5.0,wfan:5.0,wslip:4.5,wdrink:4.5,wcloudr:4.5,whstorm:4.5,wdodge:4.5,wdance:4.0,wrout:4.0,wledger:4.0,wblock:3.5,wcloudh:3.5,wgrow:3.5,wfurn:3.0,wpocket:3.0,wchange:2.5,wstep:3,wmount:2.0,wtypes:4.5,wtroop:5,worchard:4,wfoot:3,wmyriad:6,wwind:5,wseal:3,waugury:6,wecho:2.5,wtang:4,wheist:1.5,wmonk:5,wdart:5,wrod:5,wsomer:5});
var WKLR=0;
var WKP={wpeach:9,wwine:8,wruyi:8.5,wmonk:6,wdrink:6,wcloudh:3,wpluck:6,wthou:6,whair:5,wdart:5,wrod:4,wvolley:3,wspin:3,wpierce:4,wsmash:4,whstorm:3,wcounter:4,wfeint:3,wslip:3,wmirror:7,wking:5,wclone:5,wacro:5,wsent:5,wpig:5,wsix:5,wheist:5,wpeachc:7,wmount:6,wpocket:2,wstep:2,wgrow:1.5,wcloudr:1.5,wblock:0,wdance:2.5,wfan:2,wsomer:2,wchange:2.5,wxform:3,wfurn:2,wledger:3,wrout:2,wflurry:1,wsplit:0,wcycle:1,wtypes:3,wtroop:5,worchard:4,wfoot:6,wmyriad:1,wwind:5,wseal:2.5,waugury:7,wecho:2,wtang:5.5};
Object.assign(RATE,{wpyre:8,wtree:8,wnull:5,wburn:6.5,wunravel:3.5,wskin:6,wchamel:5.5,wgate:3.5,wgreat:3,wbanq:3,wmist:3.5,wgust:3.5,wunward:3,wrally:3.5,wmillion:3,wqt:4,wnez:5.5,wsandy:6,wpeachg:3,wbigstaff:5,wdisc:7.0,wbreak:6.5,wjug:6.5,wbear:6.0,wlegion:6.0,wmirm:5.5,wvang:5.5,wpeachk:5.0,wcloudm:5.5,wdrum:6.0});Object.assign(WKP,{wskin:6,wpyre:5,wtree:8,wburn:3,wunravel:3,wchamel:5,wgate:3,wgreat:3,wbanq:2,wmist:2,wgust:2,wunward:1,wrally:3,wmillion:6,wqt:5,wnez:5,wsandy:5,wpeachg:5,wbigstaff:1,wnull:4,wdrum:6.5,wjug:5.5,wvang:4.5,wmirm:4,wlegion:5,wpeachk:4,wcloudm:4.5,wdisc:5,wbear:4,wbreak:5});
Object.assign(RATE,{wpig:8.5,wacro:8.5,wking:9,wjug:7.5,wbear:7.5,wvang:7.5,wpierce:5.5,wsmash:4.5,wspin:5,wmirror:4,wcounter:5.5,wheist:4,wnull:6,wpeachk:5.5,wmirm:5.5,wdrum:6});
function orderHand(p){const h=p.hand.slice();if(G.ch!=='wukong')return h.sort((a,b)=>cost(b)-cost(a));
 const pr=c=>{const id=c.id,t=WT[id];let s=WKP[id]==null?3:WKP[id];if(t&&t!==(p.lt||''))s+=1.5;
  if(id==='wfeint'&&p.lt==='st')s+=4;if(id==='wslip'&&p.lt==='tr')s+=4;if(id==='wcounter'&&p.lt==='lp')s+=4;
  if(id==='wcycle'&&p.tys&&p.tys.tr&&p.tys.lp)s+=6;return s};
 return h.sort((a,b)=>pr(b)-pr(a))}
function wkPay(p){return p.hand.some(x=>['wsplit','wflurry','wrout','wvolley','wspin','wgrow','wcloudh','wblock'].includes(x.id))||p.bf.some(x=>['wruyi','wacro','wking'].includes(x.id))}
function planWk(c,p,e,E,M){const id=c.id,k=D[id][2];if(k==='C'){if(id==='wsix'&&!E.some(x=>D[x.id][1]<=4)&&M.length>=1)return null;return undefined}
 const open=E.filter(x=>!has(x,'w')),pl=p.lt||'',mo2=(p.mo||0)+(WT[id]&&WT[id]!==pl?1:0),cp2=(p.cp||0)+1,dk=Math.floor(cp2/2);
 const T=x=>x?{t:'e:'+x.u}:null,P=x=>x?{t:'p:'+x.u}:null;
 const killer=n=>open.filter(x=>th(x)-x.dmg<=n).sort((a,b)=>val(b)-val(a))[0];
 const weakest=()=>open.slice().sort((a,b)=>(th(a)-a.dmg)-(th(b)-b.dmg)||val(b)-val(a))[0];
 const clog=p.hand.length>=4||WKLR,atk=M.filter(canAtk),blk=E.filter(x=>!x.tap),bestA=()=>atk.slice().sort((a,b)=>pwr(b)-pwr(a))[0];
 const MIR=['wrod','wpierce','wspin','wsmash','whstorm','wvolley','wrout','wthou','wpluck','wpeachc','wdrink','wcounter','wsplit','wflurry','wheist'];
 switch(id){
 case'wdart':case'whair':return killer(1)?T(killer(1)):{t:'ef'};
 case'wrod':return killer(2)?T(killer(2)):(p.hand.length>=3||WKLR||e.life<=4?{t:'ef'}:null);
 case'wvolley':return T(killer(Math.max(1,dk))||(dk>=2||clog?weakest():null));
 case'whstorm':{return open.length>=2||(clog&&open.length>=1)?{}:null}
 case'wpluck':return{};
 case'wthou':return{};
 case'wcloudh':return cp2>=3||p.hand.length<=2||WKLR?{}:null;
 case'wmirror':return p.hand.some(x=>x!==c&&MIR.includes(x.id)&&cost(x)<=p.mana-cost(c)&&plan(x))?{}:null;
 case'wspin':{const d=mo2+1;return T(killer(d)||(d>=2||clog?weakest():null))}
 case'wgrow':{const a=bestA();return a&&(blk.length>0||e.life<=pwr(a)+mo2)?P(a):null}
 case'wruyi':return p.bf.some(x=>x.id===id)?null:{};
 case'wsplit':{const d=mo2+Math.floor(cp2/2);return d>=e.life||d>=3||clog?{}:null}
 case'wsmash':return T(killer(2)||weakest());
 case'wcloudr':{const a=bestA();return a&&blk.length>0?P(a):null}
 case'wpierce':return T(killer(3)||(clog?weakest():null));
 case'wflurry':{const d=Math.max(1,dk);return d>=e.life||d>=2||WKLR?{}:null}
 case'wrout':{const n=1+Math.floor(cp2/3),kk=open.filter(x=>th(x)-x.dmg<=n).length;return kk>=1&&open.length>=2||kk>=2||(clog&&open.length>=1)?{}:null}
 case'wblock':return null;
 case'wpocket':case'wstep':{if(p.mana<(id==='wstep'?1:2))return null;const m=M.find(x=>x.id==='wmonk'||x.id==='wsix');return m&&p.hand.length<=4?P(m):null}
 case'wsomer':return p.gy.length>=4&&p.deck.length<=5?{}:null;
 case'wchange':return p.pid&&MIR.includes(p.pid)?{}:null;
 case'wxform':{const big=E.some(x=>D[x.id][1]>=4);const w=M.slice().sort((a,b)=>val(a)-val(b))[0];return big&&w&&val(w)<=4?P(w):null}
 case'wheist':return e.deck.length>0&&p.hand.length<=5?{}:null;
 case'wpeachc':return p.deck.length>=1?{}:null;
 case'wpeach':return{};
 case'wfurn':{const m=M.filter(x=>x.dmg>0&&th(x)-x.dmg<=2&&val(x)>=2)[0];return P(m)}
 case'wledger':{const m=M.filter(x=>!x.led&&val(x)>=2).sort((a,b)=>val(b)-val(a))[0];return P(m)}
 case'wmount':return e.deck.length>=3&&!e.deck.concat(e.hand,e.gy).some(x=>x.id==='wwt')?{}:null;
 case'wdrink':case'wwine':return p.hand.length<=6&&p.deck.length>0?{}:null;
 case'wdance':{const b=blk.filter(x=>!has(x,'w')).sort((a,b)=>val(b)-val(a))[0];return atk.length&&b?T(b):null}
 case'wfan':return E.length>=3||(E.length>=2&&atk.length>=2)?{}:null;
 case'wfeint':return p.hand.length<=6?{}:null;
 case'wslip':return p.hand.length<=6?{}:null;
 case'wcounter':return pl==='lp'||wkPay(p)?T(killer(3)||weakest()):null;
 case'wcycle':return p.tys&&p.tys.tr&&p.tys.lp?{}:null;
 case'wtypes':{const n=Object.keys(p.tys||{}).length+(p.tys&&p.tys[WT[id]]?0:1);return T(killer(n)||(n>=2||clog?weakest():null))}
 case'worchard':return p.deck.length>=2?{}:null;
 case'wfoot':return cp2>=3||(clog&&cp2>=2)?{}:null;
 case'wmyriad':{const d=Math.max(1,Math.ceil(mo2/2));return d>=e.life||open.length>=2&&d>=1||d>=2||clog?{}:null}
 case'wseal':{const b=blk.filter(x=>!has(x,'w')).sort((a,b)=>val(b)-val(a))[0];return b&&val(b)>=3?T(b):null}
 case'waugury':return p.hand.length<=6&&p.deck.length>0?{}:null;
 case'wecho':{const q=p.pid;return q&&D[q][2]==='S'&&D[q][1]<=1&&!TS[q]&&q!=='wmirror'&&q!=='wecho'&&p.hand.length<=6?{}:null}
 case'wpyre':case'wtree':return p.bf.some(x=>x.id===id)?null:{};
 case'wburn':return p.deck.length>3?{}:null;
 case'wunravel':return T(killer(Math.max(2,p.dsp||0))||(clog?weakest():null));
 case'wskin':return p.hand.length<=6?{}:null;
 case'wbanq':return p.life<=14&&cp2>=2||p.life<=8?{}:null;
 case'wmist':return atk.length>=2&&blk.length>=1?{}:null;
 case'wgust':{const b=blk.filter(x=>!has(x,'w')).sort((a,b)=>val(b)-val(a))[0];return b&&val(b)>=3?T(b):null}
 case'wunward':return E.some(x=>has(x,'w'))?{}:null;
 case'wrally':return atk.length>=2?{}:null;
 case'wmillion':return M.length<=3?{}:null;
 case'wpeachg':return p.life<=14||p.deck.length>=3?{}:null;
 case'wbigstaff':{const d=4+mo2;return d>=e.life||open.length>=2||d>=5?{}:null}
 case'wdodge':case'wwt':return null;
 default:return null}}
function wkBlockTricks(used){const p=G.p,c=G.cmb;const X=Math.max(1,p.mo||0);
 for(const a of c.atk.map(u=>G.e.bf.find(x=>x.u==u)).filter(Boolean)){const bu=c.blk[a.u],b=bu&&p.bf.find(x=>x.u==bu);if(!b)continue;
  const hp=th(b)-b.dmg,dies=pwr(a)>=hp;
  if(dies){const dg=p.hand.find(x=>x.id==='wdodge'&&cost(x)<=p.mana);if(dg&&pwr(a)<hp+3){exec(dg,{t:'p:'+b.u});continue}
   const bl=p.hand.find(x=>x.id==='wblock'&&cost(x)<=p.mana);if(bl&&pwr(a)<hp+X){exec(bl,{t:'p:'+b.u});continue}
   const st=p.hand.find(x=>x.id==='wstep'&&cost(x)<=p.mana&&val(b)>=3);if(st){exec(st,{t:'p:'+b.u});continue}}
  else if(pwr(b)<th(a)-a.dmg){const bl=p.hand.find(x=>x.id==='wblock'&&cost(x)<=p.mana);if(bl&&pwr(b)+X>=th(a)-a.dmg){exec(bl,{t:'p:'+b.u})}}}}
/* ===== v105: Thoth planner ===== */
function thBestOwn(M,need){const L=M.filter(x=>!need||need(x));return L.sort((a,b)=>val(b)-val(a))[0]}
function thBestFoe(E,need){E=E.filter(x=>!(typeof A3ONE!='undefined'&&A3ONE.includes(x.id)));const L=E.filter(x=>!has(x,'w')&&(!need||need(x)));return L.sort((a,b)=>val(b)-val(a))[0]}
function planThoth(c,p,e,E,M){const id=c.id,k=D[id][2];if(k==='C')return undefined;
 const room=x=>roomOf(x)>0,onbf=()=>p.bf.some(x=>x.id==id);
 if(AMU[id]){const t=thBestOwn(M,x=>!amOf(x).some(a=>a.id==id));return t?{t:'p:'+t.u}:null}
 switch(id){
 case'tpen':{const t=thBestOwn(M,x=>room(x)&&!has(x,'f'));return t?{t:'p:'+t.u}:null}
 case'iink':case'ihekau':case'isac':{const t=thBestOwn(M,room);return t?{t:'p:'+t.u}:null}
 case'ireed':{const t=thBestOwn(M,x=>room(x)&&x.sick&&!has(x,'h'))||(p.hand.length<=3?thBestOwn(M,room):null);return t?{t:'p:'+t.u}:null}
 case'gscroll':case'iunwr':return null;
 case'tsun':{const t=thBestFoe(E,x=>val(x)>=4&&sunRoom(x)&&(pwr(x)>=3||nameInfo(x).keys));return t?{t:'e:'+t.u}:null}
 case'dammit':{const t=thBestFoe(E,x=>val(x)>=3);return t?{t:'e:'+t.u}:null}
 case'ierase':case'iname':{const t=thBestFoe(E,x=>val(x)>=4);return t?{t:'e:'+t.u}:null}
 case'ichisel':{const t=thBestFoe(E,x=>x.f.split('').some(k2=>'fwvdzrxb'.includes(k2)));return t?{t:'e:'+t.u}:null}
 case'dpart':{const t=thBestFoe(E,x=>D[x.id][1]<=3&&val(x)>=3&&sunRoom(x));return t?{t:'e:'+t.u}:null}
 case'dcut':{const t=M.filter(x=>!x.part&&val(x)<=6).sort((a,b)=>(b.a+b.pa+b.d+b.pd)-(a.a+a.pa+a.d+a.pd))[0];return t&&M.length<AM()&&p.hand.length<=5?{t:'p:'+t.u}:null}
 case'dreun':return M.some(x=>x.part=='ka'&&M.some(y=>y.part=='ba'&&y.src===x.src))?{}:null;
 case'dsever':{const t=E.filter(x=>!has(x,'w')).sort((a,b)=>D[b.id][1]-D[a.id][1]||ev(b)-ev(a))[0];return t&&D[t.id][1]>=3&&E.length<AM()&&!(typeof A3ONE!='undefined'&&A3ONE.includes(t.id))?{}:null}
 case'dsplit':return E.length<AM()&&E.filter(x=>!has(x,'w')&&D[x.id][1]<=2).length>=2?{}:null;
 case'dkhep':return p.gy.some(x=>isC(x)&&!TOKE.includes(x.id))&&M.length<=3?{}:null;
 case'dren':return p.gy.filter(x=>isC(x)&&!TOKE.includes(x.id)).length>=1?{}:null;
 case'inarm':return M.length>=2?{}:null;
 case'ytrap':{const t=thBestFoe(E,x=>!x.tap);return t&&M.some(canAtk)?{t:'e:'+t.u}:null}
 case'ycopy':{const t=thBestOwn(M,x=>{const i=nameInfo(x);return i.keys||i.die.length||i.ab.length});return t?{t:'p:'+t.u}:null}
 case'yrecall':return M.some(x=>{const i=nameInfo(x);return i.keys||i.die.length||i.ab.length})?{}:null;
 case'yechoes':{const t=thBestOwn(M,x=>!TOKE.includes(x.id)&&!x.part);return t&&M.length<AM()?{t:'p:'+t.u}:null}
 case'yprep':{const t=thBestOwn(M,x=>!wearsN(x));return t&&nmFree(p).length?{t:'p:'+t.u}:null}
 case'yvizier':return M.filter(wearsAny).length>=1?{}:null;
 case'ywarn':return null;
 case'gnile':return p.life<=p.max-4?{}:null;
 case'gweigh':{const lose=x=>D[x.id][1]>glyphsOn(x)+amOf(x).length;const L=E.filter(lose);return(L.length>=2||L.reduce((n,x)=>n+val(x),0)>=5)?{}:null}
 case'yledger':return nmFree(p).length||M.some(x=>{const i=nameInfo(x);return i.keys||i.die.length||i.ab.length})?{}:null;
 case'yread':case'ysenet':return{};
 default:return (k==='E'||k==='A')?(onbf()?null:{}):null}}
function botThoth(){const p=G.p;if(G.phase!=='main'||typeof AMU=='undefined')return false;
 const nmW=a=>{const k=(AMU[a.id]||{}).k||'';return k.length*2+(a.die||[]).length*2+(a.nids||[]).length*3};
 const free=p.bf.filter(x=>x.ren&&!x.on);
 if(G.ch==='thoth'&&free.length&&typeof canSpeak=='function'&&canSpeak(free[0])){
  const want=p.hand.filter(x=>cost(x)>p.mana&&cost(x)<=p.mana+2&&plan(x));const cheap=free.slice().sort((a,b)=>nmW(a)-nmW(b))[0];
  const noWear=!cr(p).some(x=>!wearsN(x)||x.manyN);
  if(want.length||noWear||(nmW(cheap)<=2&&p.mana<1)){hd('spk:'+cheap.u);return true}}
 for(const a of p.bf.filter(x=>AMU[x.id]&&!x.on)){const q=eqCost(a,p);if(p.mana<q)continue;if(a.ren&&nmW(a)==0)continue;
  const t=a.ren?thBestOwn(cr(p),x=>!wearsN(x)||x.manyN):thBestOwn(cr(p),x=>!amOf(x).some(b=>b.id==a.id));if(t){hd('p:'+a.u);hd('p:'+t.u);return true}}
 return false}
Object.assign(RATE,{tscr:5,tsun:6,tscar:5,tpen:4,dsk:4,dbal:5,dcut:7,dpart:5,dembal:5,dheart:5,dwrap:5,dnomad:5,dreun:6,dsever:5,dshade:5,dcart:5,dtwof:5,dweigh:5,dkhep:6,
 dakh:6,dsplit:6,dren:5,dsoul:5,dduat:5,dmum:7,dosir:8,dammit:6,dbook:6,iink:5,iscribe:5,ichisel:4,iword:5,iglyph:5,iwas:5,ireed:5,itut:5,isac:6,iliv:6,ierase:7,ishen:4,idjed:5,
 ikhem:5,iunwr:4,iseshat:7,ihekau:7,ieye:6,iobel:6,ianx:7,inarm:6,ithoth:7,iweret:8,iname:7,yibis:5,yclerk:6,ywatch:5,ybab:6,ycopy:6,yledger:5,ywarn:3,yread:5,
 ysage:6,ystar:6,yrecall:5,ytrap:5,yprep:6,ysmith:5,ylapis:5,yhall:6,ykhon:7,yvizier:5,yechoes:6,yjudge:7,yushab:5,ysenet:8,ytruth:7,yall:8,gscroll:3,gfeather:5,gpriest:6,gnile:5,gcanop:5,gweigh:6});

/* ===== Wukong bot fixes (flow pass, Nov 2026): Breath of Transformation, Feint's discount, hair-counting Volley and Augury ===== */
{const _pw=planWk;planWk=function(c,p,e,E,M){const id=c.id;
 if(id==='wbreath')return p.bf.filter(x=>x.id==='wbreath').length<2?{}:null;
 if(id==='wfeint'){const ok=p.hand.some(x=>x!==c&&x.id!=='wfeint'&&cost(x)>=1&&cost(x)-1<=p.mana-cost(c)&&plan(x));return ok?{}:null}
 if(id==='wvolley'){const open=E.filter(x=>!has(x,'w')),d=Math.max(1,p.hp||0)+(WT[id]?0:0);const k=open.filter(x=>th(x)-x.dmg<=d).sort((a,b)=>val(b)-val(a))[0];const w=open.slice().sort((a,b)=>(th(a)-a.dmg)-(th(b)-b.dmg))[0];const t=k||((p.hand.length>=4||WKLR)?w:null);return t?{t:'e:'+t.u}:null}
 if(id==='waugury'){const n=p.hand.filter(x=>x!==c&&(x.id==='whair'||x.id==='wdart'||x.id==='wpeach')).length;return n>=1||WKLR?{}:null}
 return _pw.apply(this,arguments)}}
{const _oh=orderHand;orderHand=function(p){const h=_oh(p);if(G.ch!=='wukong')return h;if(p.fcp>=0&&(p.cp||0)===p.fcp){return h.slice().sort((a,b)=>cost(b)-cost(a))}return h}}
Object.assign(WKP,{wbreath:7,waugury:4.5});

/* ===== Dec 13 2026 bot pass (card performance report): the bot held tricks, never cast Shield-Push, held Weighing / Names of the Dead, and attacked through its own Aspis Wall ===== */
const TRK={aegis:{p:2,h:2,t:1},fury:{p:3,t:1},howl:{p:()=>wnd(G.p)?3:2,t:1},oath:{p:3,h:3,t:1},
 rally:{p:1,h:1},lstd:{p:()=>wnd(G.p)?3:2,h:()=>wnd(G.p)?3:2},rage:{p:()=>(typeof hfFrz=='function'&&hfFrz(G.p))?7:wnd(G.p)?5:3},hoff:{p:()=>(G.p.bp||0)>0?2:1},horde:{p:a=>has(a,'r')?4:3}};
const trkV=(v,a)=>typeof v=='function'?v(a):(v||0);
/* what one attacker gains from +P/+H: a blocker it now kills, its own life saved, or face damage */
function trkOne(a,P,H){const e=G.e,bu=G.cmb.blk[a.u],b=bu&&e.bf.find(x=>x.u==bu);
 if(b){const k0=kills(a,b),k1=pwr(a)+P>=th(b)-b.dmg&&!(kw(b,'z')&&!b.rs),d0=pwr(b)>=th(a)-a.dmg,d1=pwr(b)>=th(a)-a.dmg+H;
  return(!k0&&k1?val(b):0)+(d0&&!d1?val(a):0)+(kw(a,'b')&&k1?Math.max(0,pwr(a)+P-(th(b)-b.dmg))-Math.max(0,pwr(a)-(th(b)-b.dmg)):0)}
 if(G.cmb.tg&&G.cmb.tg[a.u])return 0;
 return P}
function spareTricks(){const p=G.p;
 for(let n=0;n<6;n++){
  const atk=G.cmb.atk.map(u=>p.bf.find(x=>x.u==u)).filter(Boolean);if(!atk.length)return;
  /* keep mana for a card the bot still wants to cast after combat */
  const want=p.hand.filter(c=>!TRK[c.id]&&cost(c)<=p.mana&&(()=>{try{return plan(c)}catch(e){return null}})()).map(cost);
  const reserve=want.length?Math.min(...want):0;
  let best=null,bv=0,bt0=null;
  for(const c of p.hand){const k=TRK[c.id];if(!k||cost(c)>p.mana)continue;if(c.id=='oath'&&lcost(c)>0&&p.life<=lcost(c)+4)continue;
   if(reserve&&p.mana-cost(c)<reserve)continue;
   let v=0,t=null;
   if(k.t){for(const a of atk){const g=trkOne(a,trkV(k.p,a),trkV(k.h,a));if(g>v){v=g;t=a}}}
   else v=atk.reduce((m,a)=>m+trkOne(a,trkV(k.p,a),trkV(k.h,a)),0);
   const face=atk.filter(a=>!G.cmb.blk[a.u]&&!(G.cmb.tg&&G.cmb.tg[a.u])).reduce((m,a)=>m+pwr(a),0);
   if(G.e.life>face&&G.e.life<=face+(k.t?trkV(k.p,t||atk[0]):atk.filter(a=>!G.cmb.blk[a.u]).reduce((m,a)=>m+trkV(k.p,a),0)))v+=20;
   if(v>bv){bv=v;best=c;bt0=t}}
  if(!best||bv<2)return;
  exec(best,bt0?{t:'p:'+bt0.u}:{})}}
/* defending: Testudo / Aegis / Blood Oath on a blocker when it turns the trade */
{const _bb=botBlock;botBlock=function(){const p=G.p,c=G.cmb;
 const _res=bt;let hooked=false;
 bt=function(x){if(x==='res'&&!hooked){hooked=true;try{for(const id of['aegis','oath','fury']){const tr=p.hand.find(q=>q.id==id&&cost(q)<=p.mana);if(!tr)continue;if(id=='oath'&&lcost(tr)>0&&p.life<=lcost(tr)+4)continue;const k=TRK[id];
   for(const a of c.atk.map(u=>G.e.bf.find(y=>y.u==u)).filter(Boolean)){const bu=c.blk[a.u],b=bu&&p.bf.find(y=>y.u==bu);if(!b)continue;
    const dies=pwr(a)>=th(b)-b.dmg,saved=pwr(a)<th(b)-b.dmg+trkV(k.h,b),kill0=pwr(b)>=th(a)-a.dmg,kill1=pwr(b)+trkV(k.p,b)>=th(a)-a.dmg;
    if((dies&&saved)||(!kill0&&kill1)){exec(tr,{t:'p:'+b.u});break}}}}catch(e){}}
  return _res.apply(this,arguments)};
 try{return _bb.apply(this,arguments)}finally{bt=_res}}}
/* Shield-Push: cast before attacking when two or more Phalanx members can swing */
{const _pl=plan;plan=function(c){if(c.id=='push'){const M=cr(G.p).filter(x=>has(x,'p')&&!x.tap&&!x.sick);return M.length>=2?{}:null}return _pl.apply(this,arguments)}}
/* Aspis Wall: don't attack when the wall pays more than the attack would */
{const _ba=botAttack;botAttack=function(){const p=G.p;try{const w=[];if(w.length){const m=1+Math.max(...w.map(x=>(x.rec&&x.rec.m)||0));
  const pay=cr(p).filter(c=>has(c,'p')&&c.def).length*m;const pl=attackPlan(p,G.e);const S=pl&&pl.S||[];
  const exp=S.reduce((n,a)=>n+pwr(a),0)-cr(G.e).filter(b=>!b.tap).reduce((n,b)=>n+Math.min(pwr(b),3),0);
  if(pay>=2&&pay>=exp&&G.e.life>S.reduce((n,a)=>n+pwr(a),0))return}}catch(e){}return _ba.apply(this,arguments)}}
/* Sack of Ismarus got cheap (2) and the bot fired it with one Raider out: wait for 3+ Raiders or lethal */
{const _pl2=plan;plan=function(c){if(c.id=='sack'){const r=cr(G.p).filter(x=>has(x,'r')).length;return(r>=3||2*r>=G.e.life)?{}:null}return _pl2.apply(this,arguments)}}
/* Dec 14 2026 (Ben): Blood price is worth paying below the life floor when not paying costs more life.
   The floor (9, or 6 under pressure) only guards against bleeding out for value; it must not stop the bot
   paying 1-2 life to cast the blocker or removal that stops a bigger hit, or the trick that saves a blocker. */
const bpRoom=()=>{const p=G.p,c=bpc();return Math.max(0,Math.min(bpMax()-(p.bp||0),Math.floor((p.life-1)/c)))};
/* face damage the opponent's army could deal next turn into the blockers we have (estimate) */
function bpThreat(add,drop){const p=G.p,A=cr(G.e).filter(x=>!(drop&&drop.has(x.u))&&pw(x)>0&&!has(x,'k')).map(x=>Object.assign({},x,{tap:0,sick:0,def:0}));
 const B=cr(p).filter(x=>!x.tap&&!has(x,'n'));if(add)B.push(add);
 try{return combatEval(A,B,p.life,{}).dmg}catch(e){return A.reduce((n,x)=>n+pwr(x),0)}}
function bpDefend(){const p=G.p;if(G.ch!=='odin'||G.phase!=='main')return false;const room=bpRoom();if(!room)return false;
 const t0=bpThreat(),c1=bpc();if(t0<=0)return false;let best=null,bg=0,bn=0;
 for(const c of p.hand){const need=cost(c)-p.mana;if(need<=0||need>room)continue;let pl;try{pl=plan(c)}catch(e){pl=null}if(!pl)continue;
  let t1=t0;
  if(D[c.id][2]=='C'){const x=mk(c.id);x.sick=0;t1=bpThreat(x)}
  else if(pl.t&&pl.t.startsWith('e:')){const u=+pl.t.slice(2);t1=bpThreat(null,new Set([u]))}
  else continue;
  const paid=need*c1,saved=t0-t1;
  /* pay when it saves more life than it costs, or when it turns a lethal hit into one we survive */
  const ok=(saved>paid)||(t0>=p.life&&t1<p.life-paid);
  if(ok&&saved-paid>bg-bn){best=c;bg=saved;bn=paid}}
 if(!best)return false;for(let i=cost(best)-p.mana;i>0;i--)bt('bp');return true}
{const _bp=botBP;botBP=function(){if(_bp.apply(this,arguments))return true;try{return bpDefend()}catch(e){return false}}}
/* defending: pay Blood price to fund Aegis / Blood Oath / Fury on a blocker when the blocker it saves (or the attacker it kills) is worth more than the life */
{const _bb2=botBlock;botBlock=function(){const p=G.p,c=G.cmb;
 if(G.ch==='odin'){const _r=bt;let hk=false;
  bt=function(x){if(x==='res'&&!hk){hk=true;try{const room=bpRoom();if(room){for(const id of['aegis','oath','fury']){const tr=p.hand.find(q=>q.id==id&&cost(q)>p.mana&&cost(q)-p.mana<=room);if(!tr)continue;if(id=='oath'&&lcost(tr)>0)continue;const k=TRK[id],paid=(cost(tr)-p.mana)*bpc();
    for(const a of c.atk.map(u=>G.e.bf.find(y=>y.u==u)).filter(Boolean)){const bu=c.blk[a.u],b=bu&&p.bf.find(y=>y.u==bu);if(!b)continue;
     const dies=pwr(a)>=th(b)-b.dmg,saved=pwr(a)<th(b)-b.dmg+trkV(k.h,b),kill0=pwr(b)>=th(a)-a.dmg,kill1=pwr(b)+trkV(k.p,b)>=th(a)-a.dmg;
     const g=(dies&&saved?val(b):0)+(!kill0&&kill1?val(a):0);
     if(g>=paid+3&&p.life-paid>Math.max(2,bpThreat()/2)){for(let i=cost(tr)-p.mana;i>0;i--)_r('bp');if(cost(tr)<=p.mana)exec(tr,{t:'p:'+b.u});break}}}}}catch(e){}}
   return _r.apply(this,arguments)};
  try{return _bb2.apply(this,arguments)}finally{bt=_r}}
 return _bb2.apply(this,arguments)}}
/* ===== market bot (patch_market): a greedy but sensible trader, used by the sims ===== */
function botMkVal(id){return RATE[id]==null?5:RATE[id]}
function botRv(r){return botMkVal(r.id)+r.k}
function botMkPick(d){const p=G.p;return p.recs.map((r,i)=>i).filter(i=>mkOkGive(d,p.recs[i])).sort((a,b)=>botRv(p.recs[a])-botRv(p.recs[b])).slice(0,d.give)}
// The bot takes a deal when it looks worth it, preferring the ones higher in MKORD. BOTMK limits it to one deal (sims).
const MKORD=['legend','parcel','hunt','bounty','double','transmute','foreign','mastery','path','clear','eye','vital','tyrian','credit','tradeup','bulk','stall','two','smith','trojan','swap','shell','crate','heart','clean','restore','sell','hands'];
function botMarket(){const p=G.p,nd=G.web.nodes[G.pos],ds=mkDeals(nd),ok=d=>!mkWhy(d),wk=p.recs.map(botRv).sort((a,b)=>a-b);
 const nC=p.recs.filter(r=>RAR[r.id]=='C').length,minR=Math.min(99,...p.recs.filter(r=>RAR[r.id]=='R').map(botRv)),bestCU=Math.max(0,...p.recs.filter(r=>['C','U'].includes(RAR[r.id])).map(botRv));
 const gd=p.recs.filter(mkGood).map(botRv).sort((a,b)=>a-b);
 let want=d=>({parcel:true,hunt:true,eye:gd[1]<=6,vital:gd[0]<=5.5,tyrian:wk[0]<=4.5,credit:true,tradeup:minR<=5.5,bulk:nC>=3&&p.recs.length>=10,stall:wk[0]<=4.5,
  two:p.recs.length>=12&&wk[1]<=4,smith:wk[0]<=4.5&&p.recs.length>=8,trojan:nC>=1,swap:wk[0]<=4.5,shell:wk[0]<=4.5,crate:wk[0]<=4.5,
  heart:wk[0]<=4.5,clean:p.recs.length>=10&&wk[1]<=4,restore:G.act>=3,legend:gd[2]<=6.5,bounty:G.web.nodes.some(n=>n.t=='fight'&&n.el&&!n.cleared),double:minR<=6,transmute:nC>=3,foreign:wk[1]<=4.5,mastery:mkMastIds().length>0,path:G.act>=1,clear:p.life<p.max*.6,sell:p.life<=p.max-8&&p.recs.length>=9&&wk[0]<=4.5,hands:p.recs.length>=12&&wk[1]<=3.5})[d.k];
 if(typeof BOTMK!='undefined'){const w0=want;want=d=>d.k==BOTMK&&(typeof BOTALW!='undefined'||w0(d))}
 const d=ds.filter(x=>ok(x)&&want(x)).sort((a,b)=>MKORD.indexOf(a.k)-MKORD.indexOf(b.k))[0];
 if(!d||(nd.used&&nd.used.t))return bt('hdone');bt('mkd'+ds.indexOf(d));
 for(let g=0;g<8&&G.phase=='mkt'&&G.mk;g++){const M=G.mk,st=M.step+(M.rm>=0?'o':'');
  if(M.step=='give'){botMkPick(d).forEach(i=>bt('mkg'+i));bt('mkc')}
  else if(M.step=='pick'){const j=M.off.map((id,j)=>j).sort((a,b)=>botMkVal(M.off[b])-botMkVal(M.off[a]))[0];bt('mkp'+j)}
  else if(M.step=='upg'){if(M.rm>=0){const r=p.recs[M.rm],c=mk(r.id,r),o=koBest(c,M.uo);bt('mku'+M.uo.indexOf(o))}
   else{const idx=p.recs.map((r,i)=>i).filter(i=>mkUpgable(p.recs[i])&&!(M.done||[]).includes(i)).sort((a,b)=>botMkVal(p.recs[b].id)-botMkVal(p.recs[a].id));for(const i of idx){bt('mkr'+i);if(G.mk&&G.mk.rm>=0)break}}}
  else if(M.step=='dup'){const i=p.recs.map((r,i)=>i).filter(i=>['C','U'].includes(RAR[p.recs[i].id])).sort((a,b)=>botRv(p.recs[b])-botRv(p.recs[a]))[0];bt('mkx'+i)}
  else if(M.step=='rem'){const mx=Math.min(d.n,p.recs.length-6);p.recs.map((r,i)=>i).sort((a,b)=>botRv(p.recs[a])-botRv(p.recs[b])).slice(0,mx).forEach(i=>{if(botRv(p.recs[i])<=4.5||!M.sel.length)bt('mkx'+i)});bt('mkc')}
  else if(M.step=='shell')bt('mks'+(Math.random()*3|0));
  else if(M.step=='mast'){if(M.rm>=0){const r=p.recs[M.rm],o=koBest(mk(r.id,r),M.uo);bt('mku'+M.uo.indexOf(o))}else{const id=mkMastIds().sort((a,b)=>botMkVal(b)-botMkVal(a))[0];bt('mkr'+p.recs.findIndex(r=>r.id==id))}}
  else if(M.step=='tm'){p.recs.map((r,i)=>i).filter(i=>RAR[p.recs[i].id]=='C').sort((a,b)=>botRv(p.recs[a])-botRv(p.recs[b])).slice(0,d.n).forEach(i=>bt('mkx'+i));bt('mkc')}
  else if(M.step=='show')bt('mkok');
  else if(M.step=='clear'){const n=mkClearable()[0];if(n)bt('mkx'+n.id)}
  else if(M.step=='show')bt('mkok');
  if(G.mk&&G.mk.step+(G.mk.rm>=0?'o':'')==st&&G.mk.step!='upg')break}
 if(G.phase=='mkt'){G.mk=0;G.phase='loc'}if(G.phase=='loc')bt('hdone')}
{const _bl=botLoc;botLoc=function(){const nd=G.web.nodes[G.pos];if(nd&&nd.t=='market')return botMarket();return _bl.apply(this,arguments)}}
{const _bs=botScore;botScore=function(n){if(G.mkBounty&&n.t=='fight'&&n.el&&!n.cleared)return 20;if(n.t=='market')return !n.done&&G.act>=1&&typeof MKTN!='undefined'&&MKTN?9:0;return _bs.apply(this,arguments)}}
/* ===== Dec 14 2026: Odysseus offers for value, not only to afford a card =====
   The old bot offered only to pay for a card it couldn't afford (0.29 offers a turn), so the Offering payoffs
   (Hades, Eternal Pyre, Altar of Zeus, Telemachus) and the "when offered" bodies were rarely used.
   Now, after casting, it offers an army member when what the offer pays beats the body it gives up, plus the
   blocking it loses. Before attacking it only offers bodies that can't attack this turn, or for lethal. */
const OFV={argus:2.5,augur:1.5,tbull:4,cass:3,mino:3,sphinx:2.5,cerb:5,thanat:4,myrsh:2};
const ofN=(p,id,skip)=>p.bf.filter(x=>x.id===id&&x!==skip).length;
function ofFace(c){const p=G.p;return 3*ofN(p,'hades',c)+2*ofN(p,'pyre',c)+(c.id==='mino'?3:0)}
function ofPay(c){const p=G.p,E=cr(G.e).length,k=p.ofn||0;let v=ofFace(c)+2.5*ofN(p,'zeus',c)+2*ofN(p,'telem',c);
 /* patch_odyflow scalers: Temple Acolyte (+1/+0) and Thanatos (+1/+1) up to 3 offers, Ossuary (+1/+0 army-wide every 2 offers, up to 3) */
 if(k<3)v+=1*ofN(p,'acol',c)+2*ofN(p,'thanat',c);
 if(ofN(p,'ossuary')&&k<6&&k%2==1)v+=0.8*(cr(p).length-1);
 /* Votive Altar: +1/+0 to the rest of the army this turn, worth it before attacking */
 if(ofN(p,'altar')&&!G.atkd)v+=0.8*cr(p).filter(x=>x!==c&&canAtk(x)&&pwr(x)>0).length;
 const t=OFV[c.id]||0;if(['cass','thanat','cerb','tbull'].includes(c.id)&&!E)v+=c.id==='tbull'?2.5:0;else v+=t;
 /* the mana only counts when it lets us cast something we can't afford now */
 if(v>0){const m=p.mana+sv(c)+(p.bf.some(x=>x.id=='altar')?1:0);if(p.hand.some(h=>cost(h)>p.mana&&cost(h)<=m))v+=1.5}return v}
function ofThreat(skip){const p=G.p;const A=cr(G.e).filter(x=>pw(x)>0&&!has(x,'k')).map(x=>Object.assign({},x,{tap:0,sick:0,def:0}));
 const B=cr(p).filter(x=>x!==skip&&!x.tap&&!has(x,'n'));if(!A.length)return 0;try{return combatEval(A,B,p.life,{}).dmg}catch(e){return 0}}
function botOfferValue(){const p=G.p;if(G.ch!=='ody'||G.phase!=='main')return false;botHades();if(G.hq)return false;const M=cr(p);if(!M.length)return false;
 /* lethal from offers alone */
 const face=M.map(c=>[c,ofFace(c)]).filter(x=>x[1]>0);
 if(face.length&&face.reduce((n,x)=>n+x[1],0)>=G.e.life){const c=face.sort((a,b)=>b[1]-a[1])[0][0];hd('o:'+c.u);return !p.bf.includes(c)}
 const post=!!G.atkd,t0=ofThreat();let best=null,bg=-0.01;
 for(const c of M){if(c.id==='iph'||c.id==='hades')continue;
  if(!post&&canAtk(c)&&pwr(c)>0)continue;
  const pay=ofPay(c);if(pay<=0)continue;
  const lose=val(c)+Math.max(0,ofThreat(c)-t0)*(p.life<=10?1.5:1);
  const g=pay-lose;if(g>bg){bg=g;best=c}}
 if(!best)return false;hd('o:'+best.u);return !p.bf.includes(best)}
{const _cl=castLoop;castLoop=function(){_cl.apply(this,arguments);if(G.ch!=='ody')return;
 for(let k=0;k<8&&G.phase==='main';k++){let ok=false;try{ok=botOfferValue()}catch(e){}if(!ok)break;_cl.apply(this,arguments)}}}

/* ===== patch_odyflow (Dec 14 2026): plans for Odysseus's reworked cards ===== */
{const _pl=plan;plan=function(c){const p=G.p,e=G.e,id=c.id;
 if(G.ch==='ody'){const M=cr(p),E=cr(e);
  /* Testudo: before attacking, when the defense-form Phalanx can hit something */
  if(id=='testudo'){if(G.atkd)return null;const D0=M.filter(x=>has(x,'p')&&!x.tap&&!x.sick&&!has(x,'k')&&(x.def||!x.sw));return D0.length>=2||(D0.length>=1&&p.hand.length<=3)?{}:null}
  /* Bastion of Sparta: draw per defense-form Phalanx */
  if(id=='bastion'){const n=M.filter(x=>has(x,'p')&&x.def).length;return n>=1?{}:null}
  /* Temple Plunder: break gear if there is any, otherwise kill something with 2 damage */
  if(id=='plunder'){const it=e.bf.filter(x=>!isC(x)&&!has(x,'w'));if(it.length)return _pl.apply(this,arguments);const t=E.filter(x=>!has(x,'w')&&th(x)-x.dmg<=2).sort((a,b)=>val(b)-val(a))[0];return t?{t:'e:'+t.u}:null}
  /* Ossuary of Heroes is army-wide now */
  if(id=='ossuary')return p.bf.some(x=>x.id==id)||M.length<2?null:{};
  /* Phalanx Doctrine: 2+ Phalanx members */
  if(id=='doct')return p.bf.some(x=>x.id==id)?null:(M.filter(x=>has(x,'p')).length>=1?{}:null);
  /* Aspis Wall: 2+ Phalanx members */
  if(id=='wall')return p.bf.some(x=>x.id==id)?null:(M.filter(x=>has(x,'p')).length>=1?{}:null);
  /* Hearth of Ithaca: a Camp Follower a turn while a Phalanx member holds */
  if(id=='hearth')return p.bf.some(x=>x.id==id)?null:(M.filter(x=>has(x,'p')).length>=1?{}:null);
  /* Shield of Achilles brings a body: play it when there is room */
  if(id=='shield')return p.bf.some(x=>x.id==id)||M.length>=AM()?null:{};
 }
 return _pl.apply(this,arguments)}}
/* the sim's generic fallback plan (bot_fallback.js, FBSET) must not override these plans when they say "not now" */
{const _bm=botMain;botMain=function(){try{if(typeof FBSET!=='undefined')['testudo','bastion','plunder','ossuary','doct','wall','shield','hearth'].forEach(i=>FBSET.delete(i))}catch(e){}return _bm.apply(this,arguments)}}
/* Testudo: first put the ready Phalanx into defense form, so the whole line advances under the shield-roof */
{const _ex=exec;exec=function(c,pl){try{if(c&&c.id=='testudo'&&G.ch==='ody'&&!G.atkd)cr(G.p).filter(x=>has(x,'p')&&!x.def&&!x.sw&&!x.tap&&!x.sick&&!has(x,'k')).forEach(x=>hd('s:'+x.u))}catch(e){}return _ex.apply(this,arguments)}}

/* ===== special spots (patch_events) ===== */
/* the two curses that never leave the deck are rated high only so the bot never wastes a removal on them */
Object.assign(RATE,{fleece:9,skglove:9,pgrelic:9,gcurse:-2,gweight:-3,gwhisp:0,gbones:-3,gdebt:7,ggrudge:7,bspell:7,bmap:7,bjar:7,bcrown:7,bknife:7,bshield:6,bharp:8,bbell:7,bcoins:6,gsword:8,gmask:8,gshade:8,glast:8,bidol:7,bchest:7,bcloak:7,banchor:7,bsailor:6,bbottle:7,garmor:8,ghorse:8,grise:7,gpyre:8,grobd:8,goath:6,lknow:8,lburn:7,lnames:7,lsil:7,lword:8,llast:9,ddemon:8,dfam:8,dhung:9,dcred:9,dname:8,dgrin:9});
const EVBAD={gcurse:1,gwhisp:1,gweight:2,gbones:1.5,gdebt:1,ggrudge:2.5};
{const _pl=plan;plan=function(c){const p=G.p,id=c.id,n=cr(p).length;
 if(id=='gweight'||id=='ggrudge'||id=='gdebt'||id=='gbones')return null;if(id=='bmap')return p.deck.length?{}:null;if(id=='bjar'||id=='bspell'||id=='bcoins')return{};
 if(c.rec&&c.rec.bl&&p.life<=5)return null;
 if(id=='lword')return null;if(id=='lknow')return p.deck.length?{}:null;if(id=='lburn')return p.hand.length<=3?{}:null;if(id=='lnames')return p.gy.length>=2?{}:null;if(id=='llast')return p.xlU?null:{};
 if(id=='dname')return n<AM()&&(n||p.life>10)?{}:null;if(EVD.includes(id))return n<AM()?{}:null;if(id=='lsil'){const t=thBestFoe(cr(G.e),x=>!x.id.startsWith('nm'));return t?{t:'e:'+t.u}:null}
 if(id=='gcurse')return p.life>10&&p.hand.length<5?{}:null;if(id=='gwhisp')return p.hand.length<=2?{}:null;
 if(id=='glast')return n<AM()&&p.gy.some(x=>isC(x)&&!TOKE.includes(x.id)&&x.a+x.d>=4)?{}:null;if(id=='gshade'||id=='ghorse'||id=='bsailor')return n<AM()?{}:null;if(id=='bidol'||id=='bbell')return p.bf.some(x=>x.id==id)?null:{};if(id=='bchest'||id=='bbottle')return{};
 if(id=='bharp'){const t=thBestFoe(cr(G.e),x=>!has(x,'w')&&th(x)-x.dmg<=4)||thBestFoe(cr(G.e),x=>!has(x,'w'));return t?{t:'e:'+t.u}:null}
 if(id=='banchor'){const t=thBestFoe(cr(G.e),x=>!x.tap)||thBestFoe(cr(G.e));return t?{t:'e:'+t.u}:null}
 if(id=='grise')return p.gy.filter(isC).length>=2&&AM()-n>=2?{}:null;if(id=='gpyre')return cr(G.e).length?{}:null;if(id=='grobd')return p.life>8&&p.hand.length<=5?{}:null;
 if(id=='goath')return n>=2&&cr(G.e).length>=2?{}:null;
 if(EVX.includes(id)||EVG.includes(id)){const t=thBestOwn(cr(p),x=>!amOf(x).some(a=>a.id==id));return t?{t:'p:'+t.u}:null}
 return _pl.apply(this,arguments)}}
/* one-use cards (patch_events2): kept until they are worth it */
Object.assign(RATE,{arsand:7,arshld:7,arplat:8,arspr:7.5,arblad:8,arveno:7,dvbolt:9,dvamb:7,dvins:9,dvfury:8,dvwave:8,dvhorn:8});
{const _pl=plan;plan=function(c){const p=G.p,id=c.id;if(typeof GODS=='undefined'||!GODS.includes(id))return _pl.apply(this,arguments);const E=cr(G.e),hard=G.boss||G.elt||p.life<=p.max/2;
 if(id=='dvbolt'){const t=thBestFoe(E,x=>!has(x,'w'));return t&&(hard?t.a+t.d>=5:t.a+t.d>=8)?{t:'e:'+t.u}:null}
 if(id=='dvamb')return p.life<=p.max-12&&p.life<=p.max/2?{}:null;if(id=='dvins'||id=='dvhorn')return hard&&p.hand.length<=4&&p.deck.length>=3?{}:null;
 if(id=='dvfury')return hard&&cr(p).filter(x=>!x.tap&&!x.sick).length>=2?{}:null;return hard&&E.length>=3?{}:null}}
function botTorn(){for(let k=0;k<3&&evAsks();k++){const v=G.tpk.map(u=>evZone().find(x=>x.u==u)),j=v.map((x,j)=>j).sort((a,b)=>(RATE[v[b].id]==null?5:RATE[v[b].id])-(RATE[v[a].id]==null?5:RATE[v[a].id]))[0];bt('tpk'+j)}}
{const _ex=exec;exec=function(){const r=_ex.apply(this,arguments);botTorn();return r}}
{const _bm=botMain;botMain=function(){botTorn();return _bm.apply(this,arguments)}}
{const _bm=botMain;botMain=function(){try{G.p.bf.filter(x=>x.id=='dfam'&&!x.tap).forEach(x=>{hd('p:'+x.u);if(G.tpw=='fam'&&G.tpk)bt('fam0')});if(G.phase!='main')return}catch(e){}return _bm.apply(this,arguments)}}
{const _bm=botMain;botMain=function(){try{G.p.bf.filter(x=>x.id=='bcoins'&&!x.tap&&(x.n3||0)<3).forEach(x=>hd('p:'+x.u))}catch(e){}return _bm.apply(this,arguments)}}
function botRit(nd){const p=G.p,u=nd.used;for(const k of ritInit(nd).slice()){if(G.phase!='loc'||ritWhy(nd,k))continue;if(p.max-ritCost(k)<14||k=='burn'&&!p.recs.some(r=>RIT.burn.ok(r)&&botRv(r)<5))continue;
  const L=p.recs.map((r,i)=>i).filter(i=>RIT[k].ok(p.recs[i])),v=i=>botRv(p.recs[i]);L.sort((a,b)=>v(a)-v(b));if(k=='unb'&&!p.recs.some(r=>LORE[r.id]=='Curse'))continue;bt('evs'+k);
  if(k=='dem')bt('evp0');else if(k=='vein')bt('evk');else if(k=='burn'||k=='poss')bt('evc'+L[0]);else if(k=='unb'){const c=p.recs.map((r,i)=>i).filter(i=>LORE[p.recs[i].id]=='Curse').slice(0,2);c.forEach(i=>bt('evc'+i));bt('evk')}
  else if(k=='soul'){bt('evc'+L[0]);bt('evc'+L[L.length-1])}else{bt('evc'+(k=='pact'?L.slice().sort((a,b)=>cost(mk(p.recs[b].id,p.recs[b]))-cost(mk(p.recs[a].id,p.recs[a])))[0]:L[L.length-1]));for(let q=0;q<2&&G.phase=='evt';q++)bt('evu0')}
  if(G.phase=='evt')bt('evb')}}
function botLoot(nd){evLoot(nd).forEach((x,i)=>{if(x.tk)return;const v=(RATE[x.r.id]==null?5:RATE[x.r.id])+(RAR[x.r.id]=='L'?2:0)+x.r.k*.5;if(v-(x.cu?EVBAD[x.cu]:0)>=5)bt('evst'+i)})}
/* the six events of patch_events3 */
function botE3(nd){const p=G.p,worst=n=>p.recs.map((r,i)=>i).sort((a,b)=>botRv(p.recs[a])-botRv(p.recs[b])).slice(0,n);
 if(nd.t=='star'){bt('evspower');bt('evp'+[0,1,2].sort((a,b)=>botMkVal(E3ST[b])-botMkVal(E3ST[a]))[0])}
 else if(nd.t=='feast')bt('evswine');else if(nd.t=='comp')bt(G.cmp?'evsagain':'evsnfierce');else if(nd.t=='winds'){const g=p.life<9&&wdFoes().length?'north':wdUsed().length?'east':'west';bt('evsg'+g);if(g!='west')bt('evp0')}
 else if(nd.t=='river'){bt('evsdrink3');if(G.phase=='evt'){worst(Math.min(5,G.evs.max)).forEach(i=>bt('evc'+i));bt('evk')}}
 else{const o=evOpts(nd).filter(x=>!x[4]);if(o.length)bt('evs'+(o.find(x=>x[0]=='ofew'||x[0]=='oglory')||o[0])[0])}}
/* a reward of an oath that asks something on the map */
function botE3Pick(){const p=G.p,S=G.evs;if(S.e3=='cp'){const i=p.recs.map((r,i)=>i).filter(i=>e3Cp(p.recs[i])).sort((a,b)=>botRv(p.recs[b])-botRv(p.recs[a]))[0];return bt(i==null?'evb':'evc'+i)}p.recs.map((r,i)=>i).filter(i=>!evBound(p.recs[i])).sort((a,b)=>botRv(p.recs[a])-botRv(p.recs[b])).slice(0,S.max).forEach(i=>bt('evc'+i));bt(S.sel.length?'evk':'evb')}
function botEvent(){if(G.phase=='evt'&&G.evs&&G.evs.e3)return botE3Pick();const p=G.p,nd=G.web.nodes[G.pos],u=nd.used||(nd.used={});
 for(let g=0;g<4&&!u.t&&G.phase=='loc';g++){
  if(nd.t=='host'){const best=evArmy().sort((a,b)=>b.c.a-a.c.a)[0];if(p.life<=p.max-8&&p.life<p.max*.6)bt('evsrest');else if(best&&best.c.a>=4){bt('evsgames');bt('evc'+best.i)}else bt('evsgift')}
  else if(nd.t=='fount')bt(p.life<=p.max-12?'evsbathe':'evsdrink');
  else if(nd.t=='captive'){if(p.life>5)bt('evsfree');else break;/* his gift: take it; be rid of the three worst cards */if(G.phase=='evt'&&G.evs.k=='cap'){if(u.out.k=='trim'){p.recs.map((r,i)=>i).filter(i=>!evBound(p.recs[i])).sort((a,b)=>botRv(p.recs[a])-botRv(p.recs[b])).slice(0,capCut()).forEach(i=>bt('evc'+i));bt('evk')}else bt('evp1')}}
  else if(nd.t=='library'){for(let k=0;k<6&&!u.t;k++){const r=evPages(nd)[u.pg||0];bt((RATE[r.id]==null?5:RATE[r.id])+(RAR[r.id]=='L'?2:0)>=8?'evstake':(u.pg||0)>=4?'evstake':'evsturn')}}
  else if(nd.t=='occult'){botRit(nd);break}
  else if(nd.t=='fates')bt('evsweave');
  else if(nd.t=='godsend'||nd.t=='armory'){const L=evThree(nd),j=L.map((x,j)=>j).sort((a,b)=>botMkVal(L[b])-botMkVal(L[a]))[0];bt('evst'+j);if(G.phase=='evt'){const w=evArmy().sort((a,b)=>b.c.a+b.c.d-a.c.a-a.c.d)[0];if(w)bt('evc'+w.i)}if(!u.t)break}
  else if(nd.t=='sleep'){if((u.st||0)>1)break;bt('evscreep');if(u.t)break}
  else if(typeof E3T!='undefined'&&E3T.includes(nd.t)){botE3(nd);break}
  else if(nd.t=='oracle')break;else if(nd.t=='cache'||nd.t=='grave'){botLoot(nd);break}
  else{botDen(nd);break}
  for(let k=0;k<3&&G.phase=='evt';k++){const S=G.evs;if(S.k=='show')bt('evk');else if(S.k=='pick'){const o=evOff(nd,S.w),j=o.map((x,j)=>j).sort((a,b)=>botMkVal(o[b])-botMkVal(o[a]))[0];bt('evp'+j)}else break}}
 nd.skip=1;if(G.phase=='evt'){G.evs=0;G.phase='loc'}if(G.phase=='loc')bt('hdone')}
{const _bl=botLoc;botLoc=function(){const nd=G.web.nodes[G.pos];return nd&&typeof EV!='undefined'&&EV[nd.t]?botEvent():_bl.apply(this,arguments)}}
{const _bs=botScore;botScore=function(n){if(typeof EV!='undefined'&&EV[n.t])return n.done||n.skip?0:n.t=='den'?(G.act>=1?6:0):n.t=='oracle'?3:10;return _bs.apply(this,arguments)}}
{const _bs=botScore;botScore=function(n){if(G.mkParcel&&n.id==G.mkParcel.to)return 14;return _bs.apply(this,arguments)}}
function botDen(nd){const p=G.p,u=nd.used;denInit(nd);for(let g=0;g<30&&!u.t;g++){if(G.phase=='loc'){const k=['pot','hilo','mask','anvil','cut','dice','wheel','shot','cups'].find(k=>u.gm.includes(k)&&!denWhy(k)&&(k!='dice'||p.life>p.max*.4));if(!k)return;bt('evs'+k);if(G.phase=='loc')return;continue}
 const S=G.evs;if(S.k=='dr')bt('evk');else if(S.k=='du')bt('evu0');else if(S.k=='cups')bt('evt0');else if(S.k=='bn')bt(S.t<11?'evt0':'evt1');else if(S.k=='sh')bt('evt0');else if(S.k=='mk'){const R=S.see>=0&&RAR[S.q[S.see].id];bt(!S.st?'evt0':S.pk?'evt0':R=='R'||R=='U'?'evt'+S.see:S.see<0&&p.life>p.max*.6?'evt4':'evt1')}
 else if(S.k=='pot')bt(S.n<2?'evt1':'evt0');else if(S.k=='hilo')bt(S.n>1?'evt2':denCost(S.q[S.n])<=2?'evt0':'evt1');
 else{const i=p.recs.map((r,i)=>i).filter(i=>denOk(S.g,p.recs[i])).sort((a,b)=>botRv(p.recs[a])-botRv(p.recs[b]))[0];bt('evc'+i)}}}

/* a place that is not a fight asks first (patch_passby): stop where there is something to gain, otherwise pass and leave it for later */
{const _bm=botMap;botMap=function(){if(G.ask)return bt(botScore(G.web.nodes[G.pos])>0?'askin':'askby');return _bm.apply(this,arguments)}}
