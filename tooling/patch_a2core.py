# patch_a2core (Ben, 2027-01-02): Act II in the hero's own realm. Odysseus faces the Wrath of Olympus, Odin faces Ragnarok.
# Wukong and Thoth still travel to another hero's realm. This file holds the frame: where an act's opponents come from, and the shared
# rules the new opponents use (surviving damage, kills, fights, army members that are held still, mana spells). The opponents themselves
# are in patch_a2ody.py, patch_a2odin.py and patch_odin1b.py.
# - A2O[hero] = {en:[...], el:[...], bo:[...]}; "own Act II" is simply G.a2 === G.ch, so old saves in another realm keep working
def _a2(a,b,n=1):
    global out
    assert out.count(a)==n,(a[:80],out.count(a))
    out=out.replace(a,b)
# map: which elites stand on it
_a2("((CHARS[A2R||CH]||CHARS.ody).el||[])","(a2C(A2R)||CHARS[A2R||CH]||CHARS.ody).el||[]")
_a2("function applyRealm(r){EN.length=0;EN.push(...CHARS[r].en)}","function applyRealm(r){EN.length=0;EN.push(...(a2C(r)||CHARS[r]).en)}\nvar A2O={};function a2C(r){try{return r&&r===((typeof G!='undefined'&&G&&G.ch)||CH)&&A2O[r]||null}catch(e){return null}}")
_a2("function a2Realm(){const me=G.ch||'ody',","function a2Realm(){const me=G.ch||'ody';if(A2O[me])return me;const ")
_a2("const r=G&&G.n2;return r&&r!=G.ch&&","const r=G&&G.n2;return r&&!A2O[G.ch]&&r!=G.ch&&")
_a2("if(!G.a2){if(!G.n2)G.n2=a2Realm();r=G.n2}","if(!G.a2){if(!G.n2||A2O[G.ch])G.n2=a2Realm();r=G.n2;if(A2O[G.ch])r='a2:'+r}")
_a2("function evBosses(){return (G.a3?A3:CHARS[G.a2||G.ch||'ody']).bo||[0,1,2]}","function evBosses(){return (G.a3?A3:a2C(G.a2)||CHARS[G.a2||G.ch||'ody']).bo||[0,1,2]}")
# army members that are held still (stone, run down, in the net, caught by the sun): they can't attack or block
_a2("const canAtk=c=>{if(c.coil)return false;","const canAtk=c=>{if(c.coil||c.stn)return false;")
_a2("const canBlock=(b,a)=>!(a.swp&&pwr(b)<=2)&&","const canBlock=(b,a)=>!(a.swp&&pwr(b)<=2)&&!b.stn&&!a2NoBlk(b)&&")
_a2("return msg(c.coil?'Crushed in the coils: it can\\'t attack this turn.':","return msg(c.stn?a2Why(c):c.coil?'Crushed in the coils: it can\\'t attack this turn.':")
_a2("if(has(c,'n'))return msg('Berserkers can only attack; they cannot block.');","if(has(c,'n'))return msg('Berserkers can only attack; they cannot block.');if(c.stn||a2NoBlk(c))return msg(c.stn?a2Why(c):'It can\\'t block right now.');")
# who can be attacked: tapped army members, and whoever holds the Golden Apple
_a2("const canHit=(a,T)=>isC(T)&&T.tap&&","const canHit=(a,T)=>isC(T)&&(T.tap||a2Bait(T))&&")
_a2("if(!T||!isC(T)||!T.tap)return msg('Only tapped army members can be targeted.');","if(!T||!isC(T)||!(T.tap||a2Bait(T)))return msg('Only tapped army members can be targeted.');")
_a2("if(T&&canHit(a,T))tgm[a.u]=T.u}G.cmb=launch(p,at,tgm);","if(T&&canHit(a,T))tgm[a.u]=T.u}a2Draw(at,G.e,tgm);G.cmb=launch(p,at,tgm);")
_a2("for(const tgm of S.length?[{},mkT(S)]:[{}]){const r=S.length?combatEval(S,Bp,p.life,tgm)","for(const tgm of a2Plans(S,p,S.length?[{},mkT(S)]:[{}])){const r=S.length?combatEval(S,Bp,p.life,tgm)")
_a2("if(all.length&&combatEval(all,B,p.life,{}).dmg>=p.life&&","if(all.length&&!cr(p).some(a2Bait)&&combatEval(all,B,p.life,{}).dmg>=p.life&&")
# the new guardians play by the same AI rules as regular opponents
_a2("function aiSty(e){try{if(!e||e!==G.e||G.boss)return AIDEF;","function aiSty(e){try{if(!e||e!==G.e||G.boss&&!a2Ai(e))return AIDEF;")
_a2("function aiRush(e){const t=aiTr(e);if(!t||G.boss||e!==G.e)return 0;","function aiRush(e){const t=aiTr(e);if(!t||G.boss&&!a2Ai(e)||e!==G.e)return 0;")
_a2("const e=G.e,t=aiTr(e);if(t&&!G.boss&&e.hand.includes(c)&&AIDK[t].want(e)","const e=G.e,t=aiTr(e);if(t&&(!G.boss||a2Ai(e))&&e.hand.includes(c)&&AIDK[t].want(e)")
# an army member put back into its owner's hand
_a2("else s.hand.push(mk(t.id,t.rec))}}};","else s.hand.push(mk(t.id,t.rec));if(typeof a2Tide=='function')a2Tide(s,t)}}};")
# sandbox: the new Act II lists
_a2("(C.bo||[]).forEach(i=>BOSS[i]&&L.push({k:'b:'+k+':'+i,f:BOSS[i],i,realm:k,t:'Guardian'}))});",
 "(C.bo||[]).forEach(i=>BOSS[i]&&L.push({k:'b:'+k+':'+i,f:BOSS[i],i,realm:k,t:'Guardian'}));\n  {const A=A2O[k];if(A){A.en.forEach((f,i)=>L.push({k:'r:2'+k+':'+i,f,i,realm:'2'+k,t:'Regular'}));A.el.forEach(i=>L.push({k:'e:2'+k+':'+i,f:ELITES[i],i,realm:'2'+k,t:'Elite'}));A.bo.forEach(i=>L.push({k:'b:2'+k+':'+i,f:BOSS[i],i,realm:'2'+k,t:'Guardian'}))}}});")
_a2("const sbxAct=(realm,hero)=>realm=='a3'?'Act III':","const sbxAct=(realm,hero)=>realm=='a3'?'Act III':realm[0]=='2'?'Act II':")
_a2("else if(F.realm!==h){G.a2=F.realm;A2R=F.realm;applyRealm(F.realm)}","else if(F.realm[0]=='2'){const r=F.realm.slice(1);G.a2=r;A2R=r;EN.length=0;EN.push(...A2O[r].en)}else if(F.realm!==h){G.a2=F.realm;A2R=F.realm;applyRealm(F.realm)}")
# duels: the new lists as their own groups
_a2(" grp('The War in Heaven','a3','ody',"," for(const r in A2O){const A=A2O[r];grp({ody:'The Wrath of Olympus',odin:'Ragnarök'}[r]||'Act II',r,r,[...A.en.map(f=>[f,'Opponent']),...A.el.map(i=>[ELITES[i],'Elite']),...A.bo.map(i=>[BOSS[i],'Boss',{bi:i}])])}\n grp('The War in Heaven','a3','ody',")
# loading the act
_a2("function realmFoes(r,web){const S=r=='act3'?A3:CHARS[r],F=[];","const a2k=r=>r.startsWith('a2:')||G&&G.a2&&G.a2===r&&G.ch===r&&A2O[r]?A2O[r.replace('a2:','')]:null;\n function realmFoes(r,web){const S=r=='act3'?A3:a2k(r)||CHARS[r],F=[];")
_a2("function list(r,h,web,recs){const L=[],C=CHARS[h];","function list(r,h,web,recs){const F0=realmFoes(r,web);r=r.replace('a2:','');const L=[],C=CHARS[h];")
_a2("Object.keys(AUDF):[],F=realmFoes(r,web),","Object.keys(AUDF):[],F=F0,")
_a2("function later(r,h,web,recs,L){const S=r=='act3'?A3:CHARS[r],","function later(r,h,web,recs,L){const S=r=='act3'?A3:a2k(r)||CHARS[r],")
# the guardians' music and voices are fetched by act
_a2("G.ch&&CHARS[G.ch]&&CHARS[G.ch].bo)CHARS[G.ch].bo.forEach(","G.ch&&CHARS[G.ch]&&CHARS[G.ch].bo)evBosses().forEach(")
# texts
_a2("+(G.a2?' in Act II (vs the '+G.a2+' realm)':'')+","+(G.a2?' in Act II ('+(G.a2==G.ch?{ody:'the Wrath of Olympus',odin:'Ragnarök'}[G.ch]||G.ch:'the '+G.a2+' realm')+')':'')+")
_a2("const RWORD=()=>(G&&G.a3)?'the War in Heaven':","const RWORD=()=>(G&&G.a3)?'the War in Heaven':(G&&G.a2&&G.a2==G.ch)?({ody:'Olympus',odin:'the burning world'})[G.ch]||'the realm':")
_a2("then another hero\\'s realm (<b>Act II</b>)","then a harder second act (<b>Act II</b>): Odysseus faces the gods of Olympus and Odin faces Ragnarök, while Wukong and Thoth cross into another hero\\'s realm")
_a2("m:'Beat the guardian and you travel to a random other hero\\'s realm with your deck, healed by 10. Its enemies were built for another hero, so expect surprises.'","m:'Beat the guardian and the next act begins with your deck, healed by 10. Act II opponents bend the rules more than Act I opponents do, and they always show what is coming.'")
_a2("a2:'<b>Act II.</b> You\\'re in another hero\\'s realm now. These enemies were built for a different hero, so read their trumps carefully.'","a2:'<b>Act II.</b> These opponents bend the rules. Each one shows what is coming on its opening trump, so read it carefully.'")
_a2("'Act I is complete. Another realm awaits: a longer road and stronger foes.'","({ody:'Act I is complete. Olympus has noticed you: the gods themselves wait ahead.',odin:'Act I is complete. The last winter begins: Ragnarök waits ahead.'})[G.ch]||'Act I is complete. Another realm awaits: a longer road and stronger foes.'")
_A2_JS=r"""
/* ---- patch_a2core ---- */
Object.assign(A2O,{ody:{en:[],el:[],bo:[]}});
/* ---- army members held still: c.stn = why ('stone','stop','net','sun'), lifted by whoever set it ---- */
const A2W={stone:'It is turned to stone: it can\'t attack or block.',stop:'It has run down: it can\'t attack or block until it is rewound.',net:'It is caught in the net: it can\'t attack or block.',sun:'Sunlight has turned it to stone: it can\'t attack or block until night.'};
function a2Why(c){return A2W[c.stn]||'It can\'t move right now.'}
const A2NB=[];/* rules that stop a blocker: (b)=>true */
function a2NoBlk(b){for(const f of A2NB){try{if(f(b))return true}catch(e){}}return false}
/* ---- bait: an army member that attackers must go for ---- */
const A2BT=[];function a2Bait(T){for(const f of A2BT){try{if(f(T))return true}catch(e){}}return false}
function a2Draw(S,o,tgm){const B=cr(o).find(a2Bait);if(B)for(const a of S)if(canHit(a,B))tgm[a.u]=B.u;return tgm}
function a2Plans(S,p,L){if(!S.length||!cr(p).some(a2Bait))return L;return[a2Draw(S,p,{})]}
function a2Ai(e){const t=aiTr(e);return !!(t&&AIDK[t].a2)}
/* ---- extra hooks for FOE: surv(s,o,c,n) this army member survived n damage; asurv(s,o,c,x,n) one of its side did;
   kill(s,o,c,k,v) k on its side killed v; slain(s,o,c,v,k) v on its side was killed by k; clash(s,o,c,m,x) m of its side fought x; killed(s,o,c,k) this army member itself was killed in a fight with k ---- */
let A2SW=0;
function a2Surv(){if(!G||!G.e||!G.p||A2SW)return 0;let any=0;A2SW=1;try{for(const s of[G.p,G.e])for(const c of cr(s)){const was=c.svd||0,rs=c.rs&&!c.svr;if(c.rs)c.svr=1;if(!s.bf.includes(c))continue;
   if(c.dmg>was||rs){const n=Math.max(1,c.dmg-was);c.svd=c.dmg;any=1;const o=oppOf(s),F0=foH(c);if(F0&&F0.surv)dfAs(s,()=>F0.surv(s,o,c,n));for(const x of fOn(s,'asurv'))if(s.bf.includes(x))dfAs(s,()=>foH(x).asurv(s,o,x,c,n))}
   c.svd=Math.min(c.svd||0,c.dmg)}}catch(e){try{console.warn('a2 surv',e)}catch(_){}}finally{A2SW=0}return any}
{const _s=sweep;sweep=function(){const r=_s.apply(this,arguments);try{if(!A2SW&&a2Surv())_s.apply(this,arguments)}catch(e){}return r}}
{const _r=resolve;resolve=function(){const P=[];try{const c=G.cmb;if(c){const A=c.side=='p'?G.p:G.e,N=c.side=='p'?G.e:G.p,f=(S,u)=>S.bf.find(x=>x.u==u);
   for(const u of c.atk){const a=f(A,u);if(!a)continue;for(const v of[c.blk[u],c.bx&&c.bx[u]]){const b=v&&f(N,v);if(b)P.push([A,a,N,b,1])}if(!c.blk[u]&&c.tg&&c.tg[u]){const b=f(N,c.tg[u]);if(b)P.push([A,a,N,b,0])}}}}catch(e){}
 const g=G,r=_r.apply(this,arguments);
 try{if(P.length&&g===G&&G.e&&!['victory','lost','kleos'].includes(G.phase)){let n=0;const on=(S,k,...a)=>{for(const x of fOn(S,k).slice())if(S.bf.includes(x)){n++;dfAs(S,()=>foH(x)[k](S,oppOf(S),x,...a))}};
   for(const[A,a,N,b]of P){const la=A.bf.includes(a),lb=N.bf.includes(b);on(A,'clash',a,b);on(N,'clash',b,a);const kl=(S,v,k)=>{const F0=foH(v);if(F0&&F0.killed){n++;dfAs(S,()=>F0.killed(S,oppOf(S),v,k))}};if(!lb){if(la){on(A,'kill',a,b);on(N,'slain',b,a)}kl(N,b,a)}if(!la){if(lb){on(N,'kill',b,a);on(A,'slain',a,b)}kl(A,a,b)}}
   if(n){sweep();chk();if(G.phase=='main')render()}}}catch(e){try{console.warn('a2 clash',e)}catch(_){}}
 return r}}
/* ---- making cards ---- */
function a2D(col,L){for(const id in L){const[n,c,t,a,h,k,em,v,ra,lo,ln]=L[id];if(D[id])try{console.warn('a2: card id taken',id)}catch(e){}
  D[id]=[n,c,t,a,h,k||'','',em,col];if(v!=null)D[id][9]=v;LORE[id]=lo;RAR[id]=ra;if(ln)LB.cards[id]=ln}}
function a2Foe(h,kind,o){const A=A2O[h]||(A2O[h]={en:[],el:[],bo:[]});o.d=ids(o.d);if(o.lore)LB.foes[o.n]=o.lore;
 if(kind=='en')A.en.push(o);else if(kind=='el'){ELITES.push(o);A.el.push(ELITES.length-1)}else{o.trump=o.trump||o.mt;delete o.mt;o.sc=o.sc||[0,0,0];BOSS.push(o);A.bo.push(BOSS.length-1)}
 const t=o.trump||o.mt;if(D[t])D[t][1]=0;
 try{SCN[o.n]=Object.assign({bg:o.bg||['#120d0a','#5a4022']},o.scn?{id:o.scn}:{})}catch(e){}if(o.fig)try{FIG[o.n]=o.fig}catch(e){}return o}
{const _f=fFoe;fFoe=function(n){const r=_f.apply(this,arguments);if(r)return r;for(const h in A2O){const x=A2O[h].en.find(e=>e.n==n);if(x)return x}}}
/* ---- AI helpers ---- */
/* what the hand could still buy with m mana (each card once) */
let A2RIT=0;
function a2Fill(s,m,skip){const C=s.hand.filter(x=>x!==skip&&cost(x)>0&&(()=>{try{const P=planScore(x);return P&&P.s>0}catch(e){return false}})()).map(cost),b=Array(m+1).fill(0);for(const k of C)for(let i=m;i>=k;i--)b[i]=Math.max(b[i],b[i-k]+k);return b[m]}
/* a mana spell: cast when the mana buys something more this turn. n(s,o) = how much it gives */
const a2Mana=(n,min)=>(s,o,c)=>{if(A2RIT)return null;A2RIT=1;try{const g=n(s,o);if(g<(min||1))return null;const m=s.mana;return a2Fill(s,m+g,c)>a2Fill(s,m,c)?{s:70}:null}finally{A2RIT=0}};
const a2Gain=(s,n,why)=>{if(n>0){s.mana+=n;log(why+': +'+n+' mana.')}};
/* an item: only when someone can wear it and none lies free */
const a2Item=v=>s=>s.bf.some(x=>AMU[x.id]&&!x.on&&!x.ren)||!cr(s).length?null:{s:v};
/* who wears a free item: w(x) = how good a wearer is */
const A2WEAR={};
{const _w=thEnemyWear;thEnemyWear=function(e,early){let n=0;try{for(const a of (e&&e.bf||[]).filter(x=>A2WEAR[x.id]&&!x.on)){const q=eqCost(a,e);if(e.mana<q)continue;if(early&&e.hand.some(c=>cost(c)<=e.mana&&cost(c)>e.mana-q))continue;
   const T=cr(e).filter(x=>!amOf(x).some(y=>y.id==a.id)).map(x=>[A2WEAR[a.id](x,e,oppOf(e)),x]).filter(z=>z[0]>0).sort((x,y)=>y[0]-x[0])[0];if(T&&!thWear(a,T[1],e))n++}}catch(x){}return n+(_w.apply(this,arguments)||0)}}
const a2Body=x=>(x.tap||x.sick?1:3)+Math.min(5,fHp(x))+pwr(x)*.5;
/* damage to one target: kill something worth it, or finish the player's best */
const a2Dmg=(n,min)=>(s,o)=>fAiKill(o,typeof n=='function'?n(s,o):n,min||2.4);
/* fliers the opponent has that this side can't block */
const a2Fly=(s,o)=>cr(o).filter(x=>has(x,'f')&&pwr(x)>0).length-cr(s).filter(x=>!x.stn&&(has(x,'a')||has(x,'f'))).length;
const a2Names=L=>L.length?L.map(fNm).join(', '):'';
"""
# everything goes in just before the duel roster is drawn up, so duels know the new decks
_A2MARK='/* ---- who can be played ---- */'
def _a2put(js):
    global out
    assert out.count(_A2MARK)==1
    i=out.index(_A2MARK);out=out[:i]+js.lstrip('\n')+out[i:]
_a2put(_A2_JS)
