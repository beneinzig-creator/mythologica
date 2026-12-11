// In-page driver: Odysseus plays the Lotus-Eaters, then Polyphemus, at a watchable pace.
window.DRV=async function(opps){
 const W=ms=>new Promise(r=>setTimeout(r,ms));
 const log=m=>{(window.DLOG=window.DLOG||[]).push(((Date.now()-DSTART)/1000).toFixed(1)+' '+m)};
 window.DSTART=Date.now();
 for(let opp of opps){const win=opp>=300&&opp<400,lose=opp>=400;if(win)opp-=100;if(lose)opp-=200;  // 300+: that boss fight, but the hero wins it; 400+: the hero falls (to hear the act-victory fanfare / the loss sting)
  if(typeof opp=='string'){const N=G.web.nodes,adj=N[G.pos].adj;const i=adj.find(j=>N[j].t!='start')??adj[0];N[i].t=opp;N[i].cleared=0;try{render()}catch(e){}
   await W(1500);log('visit '+opp);bt('go'+i);await W(opp=="craft"?16000:9000);log('leave '+opp+' phase '+G.phase);try{bt('hdone')}catch(e){}let g=0;while(G.phase!=='map'&&g++<20){try{if(G.phase=='draft')botDraft();else bt('hdone')}catch(e){}await W(400)}continue}
  if(opp>=200){if(G.phase=='lost'||G.phase=='victory'){try{newRun()}catch(e){}let n=0;while(G.phase=='draft'&&n++<40)botDraft()}
   if(G.p)G.p.life=20;G.fi=FLOORS;G.bs=[0,1,2];G.phase='bossp';render();log('boss pick '+BOSS[opp-200].n);await W(3500);bossPick(opp-200)}
  else{
  const N=G.web.nodes,adj=N[G.pos].adj;let i=adj.find(j=>N[j].t=='fight'&&!N[j].cleared);if(i==null)i=adj[0];
  const el=opp>=100?opp-99:0;N[i].t='fight';N[i].o=el?0:opp;N[i].el=el;N[i].cleared=0;try{render()}catch(e){}
  if(opp!==opps[0]&&G.p&&G.p.life<20)G.p.life=20;  // showcase: start each fight fresh
  await W(1200);log('go '+i+' vs '+fo(opp).n);bt('go'+i);}
  let guard=0,lastTurn=-1;
  for(;;){if(++guard>2000){log('guard');break}
   const ph=G.phase;
   {const o=document.getElementById('fxin');if(o){if(!o.dataset.seen){o.dataset.seen=Date.now()}else if(Date.now()-o.dataset.seen>2600){log('intro click');o.click();await W(500);continue}await W(300);continue}}
   {const tp=document.querySelector('[data-b^="tipok"]');if(tp){bt(tp.dataset.b)}}
   if(ph=='map'&&guard>20){log('back on map');break}
   if(G.rv){await W(1300);if(G.rv){log('ok reveal');bt('ok')}continue}
   {const nb=document.querySelector('[data-b="next"]');if(nb&&ph!=='main'){await W(700);if(document.querySelector('[data-b="next"]')){log('next');bt('next')}continue}}
   if(ph=='kleos'||ph=='victory'||ph=='lost'){log('end '+ph);if(win||lose)await W(14000);break}
   if(lose&&ph=='main'&&G.turn>=3&&!G.cmb&&!G.rv){log('hero falls');G.p.life=0;chk();render();await W(300);continue}
   if(win&&ph=='main'&&G.turn>=3&&!G.cmb&&!G.rv){log('boss falls');G.e.life=0;chk();render();await W(300);continue}
   if(ph=='main'&&G.turn&&G.turn!==lastTurn&&!G.cmb){lastTurn=G.turn;log('turn '+G.turn+' life '+G.p.life+'/'+G.e.life);await myTurn();continue}
   if(ph=='blockP'){await W(600);try{botBlock()}catch(e){log('block err '+e.message)}await W(300);continue}
   if(ph=='main'&&G.turn===lastTurn&&!G.cmb){await W(400);if(G.phase=='main'&&G.turn===lastTurn&&!G.cmb){try{bt('end')}catch(e){}}}
   await W(300)}
  await W(2500);
  if(G.phase=='kleos'){try{botKleos()}catch(e){log('kleos err '+e.message)}await W(800)}
  {const tp=document.querySelector('[data-b^="tipok"]');if(tp)try{bt(tp.dataset.b)}catch(e){}}
  if(G.phase=='lost'){log('new run');try{newRun()}catch(e){}let n=0;while(G.phase=='draft'&&n++<40)botDraft();await W(800)}
  let g=0;while(G.phase!=='map'&&g++<30){const ph=G.phase;try{if(ph=='draft')botDraft();else if(ph=='remove')botRemove();else if(ph=='loc')botLoc()}catch(e){}await W(400)}
 }
 window.DONE=1;
 async function myTurn(){await W(800);
  {const p=G.p;log('  mana '+p.mana+' hand '+p.hand.map(c=>c.id+cost(c)+(plan(c)?'+':'-')).join(' ')+' ph '+G.phase+' cmb '+!!G.cmb+' rv '+!!G.rv)}
  try{botBarg()}catch(e){}try{botHades();botBow()}catch(e){}
  for(let k=0;k<10&&G.phase==='main'&&!G.cmb;k++){let played=0;const ex=window.exec;
   window.exec=function(c,pl){const r=ex(c,pl);played=c.id;throw 'PACE'};
   try{castLoop()}catch(e){if(e!=='PACE')log('cast err '+(e.message||e))}finally{window.exec=ex}
   if(!played)break;log('play '+played+' (mana '+G.p.mana+')');render();await W(900);while(G.rv){await W(1000);bt('ok');await W(300)}}
  // show off the Phalanx: a fresh Phalanx soldier takes defense form
  try{const c=cr(G.p).find(x=>has(x,'p')&&!x.def&&x.sick);if(c&&G.phase==='main'){const r=stance(G.p,c);if(!r){log('phalanx '+c.id);render();await W(800)}}}catch(e){}
  if(G.phase==='main'&&!G.cmb){try{botAttack()}catch(e){log('atk err '+e.message)}}
  let g=0;await W(400);while(G.cmb&&g++<40)await W(250);await W(700);
  if(G.phase==='main'&&!G.cmb){log('end turn');try{bt('end')}catch(e){}}
  await W(300)}
};
