# patch_hellegion (Ben, 2026-12-10): Hel's Legion rebuilt around Naglfar, the Ship of the Dead, and Hel herself.
# - Trump Naglfar replaces Corpse-Cold: every army member that dies (not offered) adds a corpse; at 4 the army member
#   with the most health in either graveyard rises on Hel's side ("Risen": pale tint, back to its owner's graveyard when
#   it dies again), then the count starts over.
# - Hel (4, 3/5): army members her side offers count as corpses.  Garm (2, 3/3): when it fights, both die.
# - Nidhogg: Flying, +1/+1 per corpse.  Barrow-Wight: 1 mana 1/2 that offers for 3.  Draugr: a Draugr returns to hand.

_oc("if(c.qy)cl.push('qry');", "if(c.qy)cl.push('qry');if(c.risen)cl.push('risen');")

_JSHL = r"""
/* ===== patch_hellegion (2026-12-10) ===== */
/* offering marks the army member while its death triggers run, so Naglfar can skip it */
{const _o=offer;offer=function(s,c){const was=G&&G.offd;if(G)G.offd=c;try{return _o.apply(this,arguments)}finally{if(G)G.offd=was}}}
D.naglf=['Naglfar, Ship of the Dead',1,'E',0,0,'w','Ward. Whenever an army member dies (not offered), add a corpse. At 3 corpses, the army member with the most health in either graveyard rises under your control, then the corpses reset.','⛵','H'];
MT.push('naglf');LORE.naglf='Naglfar is built from the untrimmed nails of the dead. When the flood of the last days lifts it, it carries Hel\'s host against the gods.';IV.naglf=40;
const nagMax=3;
function nagRaise(s){const o=oppOf(s);if(!fRoom(s))return false;
 const P=[];for(const side of[s,o])for(const x of side.gy)if(D[x.id]&&D[x.id][2]=='C')P.push([side,x]);
 if(!P.length)return true;
 P.sort((a,b)=>(D[b[1].id][4]-D[a[1].id][4])||(D[b[1].id][1]-D[a[1].id][1]));
 const[from,x]=P[0];from.gy.splice(from.gy.indexOf(x),1);
 Object.assign(x,{tap:0,dmg:0,def:0,att:0,sw:0,sick:1,frz:0,pa:0,pd:0,risen:1});x.rOwn=from===s?null:from;
 s.bf.push(x);log('Naglfar lands: '+D[x.id][0]+' rises for Hel'+(from===s?'.':' from your graveyard.'));return true}
function nagAdd(s,x){if(!s||!s.bf.some(y=>y.id=='naglf'))return;
 if(G.offd===x&&!s.bf.some(y=>y.id=='hel'))return;
 s.corpses=(s.corpses||0)+1;
 for(const n of s.bf)if(n.id=='nidh'){n.pa++;n.pd++}
 log('A corpse comes aboard Naglfar ('+Math.min(s.corpses,nagMax)+' of '+nagMax+').');
 if(s.corpses>=nagMax&&nagRaise(s))s.corpses=0}
/* AI: Draugr are free to offer (+1 mana and they come back to hand). The Legion offers them to unclog a full army,
   to reach Hel or Nidhogg, and (with Hel out) up to twice a turn to feed the ship. Wights go out early and are cashed
   for 3 mana when that reaches Hel or Nidhogg. */
function nagAI(s){if(s!==G.e)return;let loops=0;
 const want=()=>s.hand.filter(x=>x.id!='draug'&&D[x.id][2]=='C').sort((a,b)=>cost(b)-cost(a))[0];
 for(let g=0;g<6;g++){const dr=cr(s).find(x=>x.id=='draug'),hel=s.bf.some(x=>x.id=='hel'),w=want();
  const full=cr(s).length>=AM();
  if(dr&&full&&w){offer(s,dr);continue}
  if(dr&&hel&&loops<2){loops++;offer(s,dr);continue}
  const big=s.hand.find(x=>(x.id=='hel'||x.id=='nidh')&&cost(x)>s.mana);
  if(big){const wt=cr(s).find(x=>x.id=='wight');if(wt&&s.mana+3>=cost(big)){offer(s,wt);continue}
   if(dr&&s.mana+1>=cost(big)){offer(s,dr);continue}}
  break}}
F('naglf',{t:D.naglf[6],allyDie:(s,o,c,x)=>nagAdd(s,x),oppDie:(s,o,c,x)=>{if(G.offd===x)return;nagAdd(s,x)},up:(s,o)=>{try{nagAI(s)}catch(e){}}});
TRC.naglf=s=>'Corpses: '+Math.min(s.corpses||0,nagMax)+' of '+nagMax+'.';
try{TRCN.naglf='nails'}catch(e){}
for(const k in CHARS)for(const e of CHARS[k].en||[])if(e.n=="Hel's Legion"){e.mt='naglf';e.l=15}
/* a Risen army member that dies goes back to its owner's graveyard */
{const _d=egDie;egDie=function(s,c){_d.apply(this,arguments);try{if(c&&c.risen){delete c.risen;const ow=c.rOwn;delete c.rOwn;if(ow&&ow!==s){const i=s.gy.indexOf(c);if(i>=0){s.gy.splice(i,1);ow.gy.push(c)}}}}catch(e){}}}
try{if(typeof document!='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='prisen';st.textContent='.cd.risen .ar{filter:grayscale(.55) hue-rotate(180deg) saturate(.8) brightness(.8)}.cd.risen{box-shadow:0 0 10px 2px rgba(120,170,210,.55)}.cd.risen .ar::after{content:"Risen";position:absolute;left:4%;top:4%;padding:1px 5px;font-size:.62em;background:rgba(20,30,40,.85);color:#bfe0f0;border-radius:3px;letter-spacing:.05em;z-index:7}';document.head.appendChild(st)}}catch(e){}
/* the cards */
F('draug',{c:1,a:1,h:3,f:'',tag:'hel',t:'When it dies, a Draugr goes into your hand.',die:s=>{s.hand.push(mk('draug'));log('The Draugr crawls back from its barrow.')}});
D.wight[1]=1;D.wight[3]=1;D.wight[4]=2;D.wight[5]='';D.wight[6]='';D.wight[9]=3;F('wight',{c:1,a:1,h:2,f:'',tag:'hel',t:'',ai:s=>fRoom(s)?{s:8}:null});
F('hgrasp',{c:2,t:D.hgrasp[6],ai:(s,o)=>{const T=fTop(cr(o).filter(x=>x.dmg>0&&!has(x,'w')));return T?{s:4+ev(T),t:T}:null},fx:(s,o,t)=>{if(t&&t.dmg>0){fDestroy(t);log('The grave takes '+fNm(t)+'.')}}});
LORE.wight='Barrow-wights sleep on their grave-gold. Dig one up and the gold comes with it.';
F('nidh',{c:4,a:4,h:5,f:'f',tag:'hel',t:'Whenever a corpse is added to Naglfar, it gets +1/+1 permanently.'});
D.hel=['Hel, Queen of the Dead',4,'C',3,5,'','Army members you offer count as corpses.','👑','H',3];
LORE.hel='Loki\'s daughter, half a living woman and half blue-black like a corpse. Odin gave her everyone who does not die in battle.';
F('hel',{c:4,a:3,h:5,f:'',tag:'hel',t:D.hel[6],ai:s=>fRoom(s)?{s:45}:null});
D.garm=['Garm, Hound of Hel',2,'C',3,3,'','When it fights an army member, both die.','🐕','H',1];
LORE.garm='Garm bays before the cave at Hel\'s gate. On the last day he breaks his chain, and he and Tyr kill each other.';
F('garm',{c:2,a:3,h:3,f:'',tag:'hel',t:D.garm[6]});
/* Garm: after combat, Garm and whatever it fought both die */
{const _r=resolve;resolve=function(){const P=[];try{const c=G.cmb;if(c&&c.blk){const A=c.side=='p'?G.p:G.e,N=c.side=='p'?G.e:G.p;
  for(const u in c.blk){const a=A.bf.find(x=>x.u==u),b=N.bf.find(x=>x.u==c.blk[u]);if(a&&b&&(a.id=='garm'||b.id=='garm'))P.push([A,a,N,b])}}}catch(e){}
 const r=_r.apply(this,arguments);
 try{if(P.length&&G&&!['victory','lost','kleos'].includes(G.phase)){for(const[A,a,N,b]of P){if(A.bf.includes(a))fDestroy(a);if(N.bf.includes(b))fDestroy(b)}log('Garm and its foe kill each other.');sweep();chk()}}catch(e){}
 return r}}
/* AI: the enemy has no main phase after combat, and your army members' damage is gone by its next turn, so the Legion
   casts Grasp of the Grave right after its own attack, on a blocker that survived with damage */
{const _r=resolve;resolve=function(){const side=G&&G.cmb&&G.cmb.side;const r=_r.apply(this,arguments);
 try{const e=G.e,p=G.p;if(side=='e'&&e&&!['victory','lost','kleos'].includes(G.phase)){const gc=e.hand.find(x=>x.id=='hgrasp');
  if(gc&&cost(gc)<=e.mana){const T=fTop(cr(p).filter(x=>x.dmg>0&&!has(x,'w')));if(T){e.mana-=cost(gc);e.hand.splice(e.hand.indexOf(gc),1);e.cpt=(e.cpt||0)+1;log(e.nm+' plays Grasp of the Grave.');FX.hgrasp(e,p,T);bury(e,gc);sweep();chk()}}}}catch(x){}
 return r}}
DK("Hel's Legion",{d:'draug:3,wight:6,garm:2,nidh,hel,hgrasp:2',hint:'Every death is a corpse for Naglfar; at three, the ship of the dead raises the strongest of the fallen for Hel'});
"""
i = out.rindex("\n</script>")
out = out[:i] + "\n" + _JSHL + out[i:]
