// Balance audit analysis (read-only). Reads audit.js output (jsonl) and meta.json, writes results.json.
// usage: node analyze.js DATADIR meta.json results.json
// Card value model, per hero: ridge logistic regression of fight win on
//   stage (act x kind x fight slot) + opponent + batch + deck size + copies of each card (+ upgraded copies).
// The card coefficient is turned into percentage points (average marginal effect of one extra copy,
// holding deck size fixed, i.e. "this card instead of an average card").
const fs=require('fs'),path=require('path');
const [DIR,META,OUTF]=process.argv.slice(2);
const meta=JSON.parse(fs.readFileSync(META,'utf8'));
const F=[],P=[];
for(const f of fs.readdirSync(DIR).filter(f=>f.endsWith('.jsonl'))){const b=f[0];
 for(const l of fs.readFileSync(path.join(DIR,f),'utf8').split('\n')){if(!l)continue;let o;try{o=JSON.parse(l)}catch(e){continue}o.b=b;(o.t=='f'?F:P).push(o)}}
const sig=x=>1/(1+Math.exp(-x));
const stageKey=x=>x.act+(x.k)+(x.k=='R'||x.k=='E'?x.fi:'');
function ridge(rows,nf,lam,pen){ // rows: {x:[[i,v]..],y}; pen[i]=1 if penalised
 const w=new Float64Array(nf);
 for(let it=0;it<25;it++){const g=new Float64Array(nf),Hm=Array.from({length:nf},()=>new Float64Array(nf));
  for(const r of rows){let eta=0;for(const [i,v] of r.x)eta+=w[i]*v;const p=sig(eta),q=p*(1-p),e=r.y-p;
   for(const [i,v] of r.x){g[i]+=e*v;const Hi=Hm[i];for(const [j,u] of r.x)Hi[j]+=q*v*u}}
  for(let i=0;i<nf;i++){const l=lam*(pen[i]||0)+1e-6;g[i]-=l*w[i];Hm[i][i]+=l}
  const d=solve(Hm,g);let mx=0;for(let i=0;i<nf;i++){w[i]+=d[i];mx=Math.max(mx,Math.abs(d[i]))}
  if(mx<1e-6)break}
 // covariance = inverse Hessian
 const Hm=Array.from({length:nf},()=>new Float64Array(nf));
 for(const r of rows){let eta=0;for(const [i,v] of r.x)eta+=w[i]*v;const p=sig(eta),q=p*(1-p);for(const [i,v] of r.x){const Hi=Hm[i];for(const [j,u] of r.x)Hi[j]+=q*v*u}}
 for(let i=0;i<nf;i++)Hm[i][i]+=lam*(pen[i]||0)+1e-6;
 const inv=invert(Hm);return {w,se:[...w].map((_,i)=>Math.sqrt(Math.max(0,inv[i][i])))}}
function solve(A,b){const n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;[M[c],M[p]]=[M[p],M[c]];const d=M[c][c]||1e-12;for(let r=0;r<n;r++){if(r==c)continue;const f=M[r][c]/d;if(!f)continue;for(let k=c;k<=n;k++)M[r][k]-=f*M[c][k]}}return M.map((r,i)=>r[n]/(r[i]||1e-12))}
function invert(A){const n=A.length,M=A.map((r,i)=>{const e=new Float64Array(2*n);e.set(r);e[n+i]=1;return e});for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;[M[c],M[p]]=[M[p],M[c]];const d=M[c][c]||1e-12;for(let k=0;k<2*n;k++)M[c][k]/=d;for(let r=0;r<n;r++){if(r==c)continue;const f=M[r][c];if(!f)continue;for(let k=0;k<2*n;k++)M[r][k]-=f*M[c][k]}}return M.map(r=>[...r.slice(n)])}

const OUT={heroes:{},enemies:{},curves:{},meta:{fights:F.length,runs:P.length}};
for(const h of Object.keys(meta.H)){
 const H=meta.H[h],cards=[...H.staples,...H.pool],cid=cards.map(c=>c.id),isStaple=new Set(H.staples.map(c=>c.id));
 const rows=F.filter(x=>x.h==h);if(!rows.length)continue;
 // feature index
 const idx={},pen=[];let nf=0;const add=(k,p)=>{if(idx[k]==null){idx[k]=nf++;pen.push(p)}return idx[k]};
 add('b0',1);add('batchR',0);add('deck',0);
 const decks=rows.map(x=>{const c={},u={};for(const d of x.deck){const up=d.endsWith('+'),id=up?d.slice(0,-1):d;c[id]=(c[id]||0)+1;if(up)u[id]=(u[id]||0)+1}return {c,u}});
 const dm=rows.reduce((s,x)=>s+x.deck.length,0)/rows.length;
 const R=rows.map((x,n)=>{const X=[[idx.b0,1]];if(x.b=='R')X.push([idx.batchR,1]);X.push([idx.deck,(x.deck.length-dm)/5]);
  X.push([add('st:'+stageKey(x),0.0),1]);X.push([add('op:'+x.opp,1),1]);
  const {c,u}=decks[n];for(const id in c){if(!cid.includes(id))continue;X.push([add('c:'+id,1),Math.min(3,c[id])]);if(u[id])X.push([add('u:'+id,1),Math.min(3,u[id])])}
  return {x:X,y:x.w}});
 // stage FEs are unpenalised except we need a reference: drop the intercept's collinearity via tiny ridge (1e-6) — fine.
 const fit=ridge(R,nf,2.0,pen);
 const eta=R.map(r=>r.x.reduce((s,[i,v])=>s+fit.w[i]*v,0));
 const ame=b=>eta.reduce((s,e)=>s+sig(e+b)-sig(e),0)/eta.length*100;
 const base=rows.reduce((s,x)=>s+x.w,0)/rows.length;
 // descriptive per card
 const st={};for(const id of cid)st[id]={n:0,nN:0,w:0,cast:0,drawn:0,fightsDrawn:0,off:0,pick:0,offR:0,pickAny:0,actN:[0,0,0,0],up:0};
 rows.forEach((x,n)=>{const {c,u}=decks[n];for(const id in c){const s=st[id];if(!s)continue;s.n++;s.w+=x.w;if(x.b=='N')s.nN++;s.actN[x.act]++;if(u[id])s.up++}
  for(const id in x.drawn){const s=st[id];if(!s)continue;s.drawn+=x.drawn[id];if(x.drawn[id])s.fightsDrawn++;s.cast+=Math.min(x.cast[id]||0,x.drawn[id]+2)}});
 // stratified with/without difference (stage-matched)
 const strat={};rows.forEach((x,n)=>{const k=stageKey(x);(strat[k]||(strat[k]=[])).push(n)});
 const sdiff=id=>{let num=0,den=0;for(const k in strat){let a=0,an=0,b=0,bn=0;for(const n of strat[k]){if(decks[n].c[id]){a+=rows[n].w;an++}else{b+=rows[n].w;bn++}}if(an>=5&&bn>=5){const wt=an*bn/(an+bn);num+=wt*(a/an-b/bn);den+=wt}}return den?100*num/den:null};
 for(const p of P.filter(p=>p.h==h))for(const k of p.picks){if(k.m!='reward'&&k.m!='start')continue;for(const o of k.off){const s=st[o];if(!s)continue;if(k.rnd){s.offR++}else{s.off++;if(o==k.pick)s.pick++}}}
 const C=cards.map(c=>{const s=st[c.id],ci=idx['c:'+c.id],ui=idx['u:'+c.id];
  const beta=ci!=null?fit.w[ci]:0,se=ci!=null?fit.se[ci]:null;
  return {id:c.id,name:c.n,cost:c.c,type:c.ty,atk:c.a,hp:c.h,kw:c.kw,text:c.t,rar:c.r,arch:c.g,rate:c.rate,staple:isStaple.has(c.id)?1:0,
   n:s.n,winWith:s.n?s.w/s.n:null,effect:ame(beta),lo:se!=null?ame(beta-1.96*se):null,hi:se!=null?ame(beta+1.96*se):null,beta,se,
   strat:sdiff(c.id),pickRate:s.off?s.pick/s.off:null,offered:s.off,playRate:s.drawn?s.cast/s.drawn:null,drawn:s.drawn,
   castsPerFight:s.n?s.cast/s.n:null,upEffect:ui!=null?ame(fit.w[ui]):null,upSe:ui!=null?fit.se[ui]:null,upN:s.up,actN:s.actN}});
 const opp={};for(const k in idx)if(k.startsWith('op:'))opp[k.slice(3)]=fit.w[idx[k]];
 const stage={};for(const k in idx)if(k.startsWith('st:'))stage[k.slice(3)]=fit.w[idx[k]];
 OUT.heroes[h]={base,n:rows.length,nN:rows.filter(x=>x.b=='N').length,deckMean:dm,deckCoef:ame(fit.w[idx.deck]),cards:C,stage,opp};
 // curves (N batch): stage win rates, and true run survival (first loss ends the run)
 const N=rows.filter(x=>x.b=='N');const cur={};for(const x of N){const k=stageKey(x);const o=cur[k]||(cur[k]={n:0,w:0,turns:0});o.n++;o.w+=x.w;o.turns+=x.turns}
 const runs={};for(const x of N)(runs[x.run]||(runs[x.run]=[])).push(x);
 const reach={a1boss:0,beatA1:0,beatA2:0,beatGen:0,beatBeast:0,n:0};
 for(const r in runs){const L=runs[r];reach.n++;let alive=true;for(const x of L){if(!alive)break;if(x.act==1&&x.k=='B'){reach.a1boss++;if(x.w)reach.beatA1++}if(x.act==2&&x.k=='B'&&x.w)reach.beatA2++;if(x.k=='G'&&x.w)reach.beatGen++;if(x.k=='F'&&x.w)reach.beatBeast++;if(!x.w)alive=false}}
 OUT.curves[h]={stage:cur,reach};
}
// ---- enemies (N batch = normal drafting). Model: win ~ hero x stage + opponent.
{const rows=F.filter(x=>x.b=='N');const idx={},pen=[];let nf=0;const add=(k,p)=>{if(idx[k]==null){idx[k]=nf++;pen.push(p)}return idx[k]};add('b0',1);
 const R=rows.map(x=>({x:[[idx.b0,1],[add('hs:'+x.h+stageKey(x),0),1],[add('op:'+x.opp,0.05),1]],y:x.w}));
 const fit=ridge(R,nf,1,pen);const eta=R.map(r=>r.x.reduce((s,[i,v])=>s+fit.w[i]*v,0));
 const E={};rows.forEach((x,n)=>{const o=E[x.opp]||(E[x.opp]={n:0,w:0,turns:0,kinds:{},acts:{},realm:x.realm,byHero:{},strong:{n:0,w:0},life1:0,elife:0,long:0,ex:0});
  o.n++;o.w+=x.w;o.turns+=x.turns;o.kinds[x.k]=(o.kinds[x.k]||0)+1;o.acts[x.act]=(o.acts[x.act]||0)+1;o.long+=x.turns>20;
  const b=o.byHero[x.h]||(o.byHero[x.h]={n:0,w:0});b.n++;b.w+=x.w;if(x.w)o.life1+=x.life1;else o.elife+=Math.max(0,x.elife);
  // expected win for this row if the opponent were average (opp effect removed)
  o.ex+=sig(eta[n]-fit.w[idx['op:'+x.opp]]);
  if(x.ws>=(x.act==1?x.fi:x.act==2?4+x.fi:8+x.fi)*0.5){o.strong.n++;o.strong.w+=x.w}});
 for(const k in E){const o=E[k],b=fit.w[idx['op:'+k]];o.coef=b;o.se=fit.se[idx['op:'+k]];o.expected=o.ex/o.n;o.win=o.w/o.n;o.effect=100*(o.win-o.expected)}
 OUT.enemies=E;
 // Act III with decks that genuinely beat the Act II guardian
 const runs={};for(const x of rows)(runs[x.run]||(runs[x.run]=[])).push(x);const A3={};
 for(const r in runs){const L=runs[r];const ok=L.some(x=>x.act==2&&x.k=='B'&&x.w);if(!ok)continue;for(const x of L.filter(x=>x.act==3)){const o=A3[x.opp]||(A3[x.opp]={n:0,w:0,byHero:{}});o.n++;o.w+=x.w;const b=o.byHero[x.h]||(o.byHero[x.h]={n:0,w:0});b.n++;b.w+=x.w}}
 OUT.a3proven=A3}
fs.writeFileSync(OUTF,JSON.stringify(OUT));console.log('fights',F.length,'runs',P.length);
