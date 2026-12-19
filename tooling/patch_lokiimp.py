# patch_lokiimp (Ben, Dec 19 2026): Loki's Court is too hard. Ben: the Sly Imp, "instead of it playing your card when it
# takes it, takes a card, holds it behind itself like an amulet would be, and then, when it dies, you get the card back."
# - When it enters, the Imp takes a random card from the opponent's hand and holds it (Loki never plays it).
# - The held card is drawn tucked behind the Imp, like a worn amulet (patch_amulettuck), and can be hovered.
# - When the Imp leaves the battlefield (dies, is offered, bounced...), the card goes back to its owner's hand
#   (to the graveyard if that hand is full).
# Runs after patch_amulettuck. Test: ut81_lokiimp.js.
out = out[:out.rindex("</script>")] + r"""
/* ===== patch_lokiimp: the Sly Imp holds the card it takes, and gives it back when it leaves ===== */
/* G.imh: [{iu: the Imp's u, c: the held card, own: 'p'|'e' (whose hand it goes back to)}] */
const imHeld=c=>(G&&G.imh||[]).filter(r=>c&&r.iu===c.u).map(r=>r.c);
function imBack(){if(!G||!G.imh||!G.imh.length||!G.p||!G.e)return;const on=u=>G.p.bf.some(x=>x.u===u)||G.e.bf.some(x=>x.u===u);
 G.imh=G.imh.filter(r=>{if(on(r.iu))return true;const s=r.own=='p'?G.p:G.e;const c=r.c;c.free=0;c.stolen=0;
  if(s.hand.length<10){s.hand.push(c);log('The Sly Imp is gone: '+fNm(c)+' goes back to '+(s===G.p?'your':'their')+' hand.')}
  else{(s.gy=s.gy||[]).push(c);log('The Sly Imp is gone, but '+(s===G.p?'your':'their')+' hand is full: '+fNm(c)+' goes to the graveyard.')}
  return false})}
const imAi0=FOE.imp&&FOE.imp.ai;
F('imp',{ai:imAi0,c:2,a:2,h:3,f:'',tag:'loki',t:"When it enters, take a random card from your opponent's hand and hold it behind this army member. When this army member leaves the battlefield, that card goes back to your opponent's hand.",
 etb:(s,o,c)=>{c=c||[...s.bf].reverse().find(x=>x.id=='imp');if(!o.hand.length||!c)return;const t=o.hand.splice(Math.random()*o.hand.length|0,1)[0];G.imh=G.imh||[];G.imh.push({iu:c.u,c:t,own:o===G.p?'p':'e'});
  log('A Sly Imp snatches '+fNm(t)+' from '+(o===G.p?'your':'their')+' hand and holds it. Defeat the Imp to get it back.')}});
/* the card comes back as soon as the Imp is gone: checked after deaths (sweep), with the amulets (chk) and at every turn's end */
{const _sw=sweep;sweep=function(){const r=_sw.apply(this,arguments);try{imBack()}catch(e){}return r}}
{const _af=amFall;amFall=function(){const r=_af.apply(this,arguments);try{imBack()}catch(e){}return r}}
{const _te=thEnd;thEnd=function(s){const r=_te.apply(this,arguments);try{imBack()}catch(e){}return r}}
/* a new fight starts with nothing held */
{const _f=fight;fight=function(){try{if(G)G.imh=[]}catch(e){}return _f.apply(this,arguments)}}
/* draw the held card tucked behind the Imp, like a worn amulet; it can be hovered, not clicked */
{const _cd=card;card=function(c,z,zi,yo){let h=_cd.apply(this,arguments);try{
 if(typeof h=='string'&&typeof z=='string'&&/^[pe]:/.test(z)&&arguments.length>=3&&c&&isC(c)){const H=imHeld(c);if(H.length){
  const slot=H.map((a,k)=>_cd(a,'x:'+a.u).replace(/ data-z="[^"]*"/g,'').replace('class="cd','class="cd amtk imh').replace(/style="/,'style="--k:'+k+';')).reverse().join('');
  h='<div class="amslot" style="z-index:'+Math.max(0,(zi||1)-1)+';top:'+(yo||0)+'px">'+slot+'</div>'+h}}}catch(e){}return h}}
/* hovering the Imp says what it holds */
{const _tf=thFxp;thFxp=function(c,L){const r=_tf.apply(this,arguments);try{imHeld(c).forEach(a=>L.push('<b>Holds '+D[a.id][0]+'</b>: it goes back to its owner\'s hand when this army member leaves.'))}catch(e){}return r}}
</script>""" + out[out.rindex("</script>")+9:]
