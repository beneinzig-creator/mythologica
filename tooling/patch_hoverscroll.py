# patch_hoverscroll (Ben, 2026-12-26): one scroll for every hover menu, and hovers that only define things.
# 1. Every hover box (cards, piles, map stops, upgrades, the inspect box, the phone's enlarged card, and what used to be
#    the browser's own grey tooltips) is the painted scroll the 3D map already uses (art/game/map3d/ui/tip.webp).
# 2. The card hover no longer repeats what the card says: a spell's own text, "Can only defend", what an army member is.
#    Rarity and archetype share one line, definitions are shorter (FXD), and each word is defined once.
# 3. The offering line and the Fatigue line are bold.
# 4. An army member on the battlefield shows keywords something else is giving it (a trump, an item, a glyph, a spell) in
#    italics, for as long as it has them, and the hover defines them. kw() is the source (the test combat itself uses), so every trump is covered.
# 5. Phalanx prints as its keyword like the others ("Phalanx."); the hover says what it does.
def _hs(a,b,n=1):
    global out
    assert out.count(a)==n,(a[:70],out.count(a))
    out=out.replace(a,b)

# --- the hover text
_hs("L=['<b>'+x[0]+'</b>: '+x[1]];if(RAR[c.id])L.push('<b>Rarity</b>: <span class=\"rrh r'+RAR[c.id]+'\">'+RARN[RAR[c.id]]+'</span>');L.push(...atkLines(c,t));if(TAG[c.id])L.push('<b>Archetype</b>: '+ARCH[TAG[c.id]]+'.');",
    "L=fxHead(c,d,x);L.push(...atkLines(c,t));")
_hs("L.push('Offering it gives '+ofv(c)+' mana. Offering counts as dying.');if(has(c,'f'))L.push('Flying: only flying army members can block it.');",
    "L.push('<b class=\"fxo\">Offering it gives '+ofv(c)+' mana. Counts as dying.</b>');")
_hs("for(const k of c.f)if(KWL[k])L.push(KWL[k]+(k=='z'&&c.rs?' (already used)':''));if(has(c,'w')&&!c.f.includes('w'))L.push(KWL.w+' (from The Black Ship)');if(SELF[c.id])L.push(SELF[c.id]);",
    "L.push(...fxKeys(c,t));")
_hs("L.push('Fatigue: cannot attack yet.');","L.push('<b class=\"fxf\">Fatigue: cannot attack yet.</b>');")
_hs("'Wounded: '+c.dmg+' damage. Only healing cards restore it.'","'<b>Damaged</b>: '+c.dmg+'. It stays until a card heals it.'")
_hs("else{L.push((TXT[c.id]||d[6])+(c.dis&&!WDIS.includes(c.id)?' Disintegrate.':'')+(c.disc&&c.dis?' (Costs '+c.disc+' less.)':''));",
    "else{if(c.on)L.push(TXT[c.id]||d[6]);if(c.disc&&c.dis)L.push('Costs '+c.disc+' less.');")
_hs("if(c.dis&&isC(c))L.push('Disintegrate.');thFxp(c,L);stFxp(c,L);GL(c,L);return`",
    "thFxp(c,L);stFxp(c,L);GL(c,L);fxTidy(c,L);return`")
# --- the card face
_hs("(has(c,'p')?' +2 power while in defense form.':'')+","")
_hs("${tx.length>105?' s':tx.length>62?' m':''}","${(z=>z>105?' s':z>62?' m':'')(tx.replace(/<[^>]*>/g,'').length)}")

_JSHS = r"""
/* ===== patch_hoverscroll ===== */
KWT.p='Phalanx.';
/* Agamemnon's text only spelled out the keywords printed under it */
D.agam[6]='';delete TXT.agam;
/* short definitions, by the word they define */
const FXD={
 Bulldoze:'when it is blocked, leftover damage hits the defending player.',
 Charge:'can attack the turn it arrives.',
 Steadfast:'doesn\'t tap when it attacks, so it can still block.',
 Ward:'opposing spells and abilities can\'t target it. Attackers still can.',
 Siege:'deals its full power to army members it attacks (normally 1 less).',
 Resilient:'the first time it would be destroyed, it survives with 1 health.',
 Ruthless:'+1 power when it attacks.',
 Range:'can block flyers.',
 Phalanx:'+2 power in defense form.',
 Flying:'only flyers can block it, or attack it while it is tapped.',
 Raider:'an army member with Ruthless (+1 power when it attacks).',
 'Defense form':'+2 health, but can\'t attack. Switch once a turn, before you attack.',
 'Attack form':'the normal stance; it can attack.',
 Tapped:'can\'t attack or block until it untaps, and attackers can target it.',
 Offer:'sacrifice an army member of yours for its offering value in mana.',
 Permanently:'for the rest of the fight.',
 Strongest:'most power and health added together. Ties go to more power.',
 Weakest:'least power and health added together. Ties go to less power.',
 Graveyard:'where dead and used cards go.',
 Fallen:'your army members that died or were offered this fight.',
 Rune:'one of Odin\'s Rune modifiers. "Runes you control" counts yours on the battlefield.',
 Momentum:'+1 each time you play a different type (Strike, Trick, Leap) than your last card. At '+WKFLOW+' (first time each turn), draw a card. Resets each turn.',
 Wounded:'your Rage is '+RAGE_W+' or more. Rage goes up 1 for each life you lose (at most 9) and down '+RAGE_DECAY+' at the end of your turn; healing doesn\'t lower it. At '+RAGE_F+' it is a Frenzy: Battle-rage gives +3. Enemies have Rage too.',
 Carve:'pay that much life as well. Not if it would kill you.',
 'Blood price':'Odin\'s hero power: pay life for 1 mana (normally once a turn).',
 Sunder:'split it in two: a Spirit with its power (1 health, Flying, can\'t block) and a Body with its health (1 power, can\'t attack). Its keywords and abilities go into its Name. Not on a Body or Spirit, or if its owner\'s army is full.',
 Body:'half of a Sundered army member: all its health, 1 power, can\'t attack.',
 Spirit:'half of a Sundered army member: all its power, 1 health, can\'t block.',
 Name:'an item with all of a Sundered army member\'s keywords and abilities. Attach it (◆1) to give them to an army member ("when it enters" doesn\'t repeat); it is lost if the wearer leaves. Or Thoth can speak it for 2 mana, once a turn.',
 Attach:'put a Name on one of your army members (◆1). One Name each.',
 Speak:'Thoth only: remove an unattached Name to gain 2 mana. Once each turn.',
 Reunite:'when a Body and its Spirit are both in your army, they rejoin as an Akh. Its Name goes back on if it is unattached; if the Name is gone, the Akh is Nameless.',
 Akh:'a reunited army member: +1/+1 and the glyphs of both halves.',
 Inscribe:'add a glyph: a keyword or +1/+1. At most 3 on each army member.',
 Glyph:'a keyword or +1/+1 added by Inscribe. At most 3 on each army member.',
 Possessed:'it fights for the demons until the Herd of Swine dies. If it dies, it goes to its owner\'s graveyard.',
 Called:'if it attacks or blocks before their next turn, it is swallowed (gone for good).',
 Cocooned:'3 silk: it stays tapped.',
 Silk:'-1 power each. At 3 silk it is Cocooned (stays tapped).',
 Disintegrate:'once played, it is gone for the rest of the fight. It never reaches your graveyard, so nothing can bring it back.',
 'Card types':'Strikes, Tricks and Leaps. Playing a different type than the card before builds Momentum.'};
const FXTY={C:0,I:'cast it on your turn or during combat.',S:'cast it on your turn, outside combat.',E:'stays on the battlefield.',A:'stays on the battlefield.'};
function fxHead(c,d,x){const r=RAR[c.id],a=TAG[c.id]&&ARCH[TAG[c.id]],L=[],h=[r?'<span class="rrh r'+r+'">'+RARN[r]+'</span>':'',a?'<span class="fxa">'+a+'</span>':''].filter(Boolean).join(' · ');
 if(h)L.push(h);if(FXTY[d[2]])L.push('<b>'+x[0]+'</b>: '+FXTY[d[2]]);return L}
/* keywords something else is giving this army member right now; only on the battlefield */
/* Penthesilea's Charge is applied as a card enters, so kw() doesn't know about it */
const fxPent=c=>!isId(c,'pent')&&has(c,'r')&&sideOf(c).bf.some(x=>isId(x,'pent'));
const FXKO='fpbvdhswxzyrqaluijt';
function fxGained(c){if(!c||!c.u||!isC(c)||!G)return'';let s;try{s=sideOf(c)}catch(e){}if(!s||!s.bf||!s.bf.includes(c))return'';
 const r=c.rec||{},own=(D[c.id][5]||'')+(r.ab||'')+(r.fl?'f':'');return[...FXKO].filter(k=>KWT[k]&&!own.includes(k)&&(kw(c,k)||(k=='h'&&fxPent(c)))).join('')}
/* "Can only defend." and "Can only attack." are already the whole rule on the card */
function fxKeys(c,t){const K=[...new Set((c.f+fxGained(c)).split(''))].filter(k=>KWL[k]&&k!='k'&&k!='n');if(has(c,'f'))K.unshift('f');
 return[...new Set(K)].map(k=>k=='f'?'Flying: '+FXD.Flying:KWL[k]+(k=='z'&&c.rs?' (already used)':''))}
/* one line per word, the word in colour, the short definition */
function fxTidy(c,L){const S=new Set();if(c.dis&&!L.some(y=>/^<b>Disintegrate</.test(y)))L.push('Disintegrate: ');
 for(let i=0;i<L.length;i++){let y=L[i],m=/^(?:<b>)?([A-Z][A-Za-z' -]{1,26}?)(?:<\/b>)?: ([\s\S]*)$/.exec(y);if(!m)continue;const n=m[1];
  if(S.has(n)){L.splice(i--,1);continue}S.add(n);
  const live=/^<b>/.test(y)&&/(Blinded|Marked|Burning|Sealed|Cursed|Quarry)/.test(n);let df=m[2];if(n=='Disintegrate'&&isC(c)){L[i]='<b>Disintegrate</b>: when it leaves play it is gone for the rest of the fight, and nothing can bring it back.';continue}
  if(FXD[n]&&!live&&!(n=='Defense form'&&c.def))df=FXD[n]+(/\(already used\)$/.test(df)?' (already used)':'');
  L[i]='<b>'+n+'</b>: '+df}}
/* the card face: gained keywords in italics */
{const _k=kwTx2;kwTx2=function(c,b){let g='';try{g=fxGained(c)}catch(e){}if(!g)return _k.apply(this,arguments);const f=c.f;c.f=[...f].filter(k=>!g.includes(k)).join('');let r;try{r=_k.call(this,c,b)}finally{c.f=f}
 const T=[...g].filter(k=>!new RegExp('(^|[.!?]\\s+)'+KWT[k].replace(/\.$/,'')+'[.,]').test(b)).map(k=>KWT[k]);return r+(T.length?' <i class="kwg">'+T.join(' ')+'</i>':'')}}
/* what used to be the browser's grey tooltips: the same scroll. Cards and map stops have their own hover. */
(function(){try{if(typeof matchMedia!='function'||!matchMedia('(hover:hover)').matches)return;
 const T=document.createElement('div');T.id='stip';T.setAttribute('role','tooltip');document.body.appendChild(T);let cur=null,tm=0;
 const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),hide=()=>{cur=null;clearTimeout(tm);T.classList.remove('on')};
 const show=()=>{const el=cur;if(!el||!document.contains(el))return hide();const tx=el.dataset.stip;T.innerHTML=esc(tx).replace(/^([A-Z][A-Za-z' ]{1,24}): /,'<b>$1</b>: ');T.classList.add('on');
  const r=el.getBoundingClientRect(),w=T.offsetWidth,h=T.offsetHeight,m=8;let y=r.top-h-8;if(y<m)y=Math.min(innerHeight-h-m,r.bottom+8);
  T.style.left=Math.round(Math.min(Math.max(m,r.left+r.width/2-w/2),innerWidth-w-m))+'px';T.style.top=Math.round(Math.max(m,y))+'px'};
 addEventListener('pointerover',e=>{if(e.pointerType=='touch')return;let el=e.target&&e.target.closest&&e.target.closest('[title],[data-stip]');if(el&&(el.closest('.cd,.wn')||el.closest('iframe')))el=null;
  if(!el){if(cur)hide();return}
  if(el.getAttribute('title')){const t=el.getAttribute('title');el.dataset.stip=t;el.removeAttribute('title');if(!el.getAttribute('aria-label')&&!el.textContent.trim())el.setAttribute('aria-label',t)}
  if(el===cur)return;hide();const t=(el.dataset.stip||'').trim();if(!t||t==el.textContent.trim())return;cur=el;tm=setTimeout(show,140)},true);
 addEventListener('pointerdown',hide,true);addEventListener('scroll',hide,true);document.documentElement.addEventListener('pointerleave',hide);
 new MutationObserver(()=>{if(cur&&!document.contains(cur))hide()}).observe(document.body,{childList:true,subtree:true});
 }catch(e){}})();
/* the scroll unrolls when a hover opens and rolls up when it closes (Ben, Dec 26). The bottom roller travels with the edge
   of the paper. Closing is played by a copy, so the next hover never waits for the last one. */
const HSV={open:220,close:110};
(function(){try{if(typeof document.body.animate!='function'||typeof MutationObserver=='undefined')return;
 const off=()=>document.documentElement.classList.contains('rmo')||(typeof matchMedia=='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches);
 const run=(el,p0,p1,ms,ease)=>{const H=el.offsetHeight,rod=parseFloat(getComputedStyle(el).borderBottomWidth)||0;if(!H)return null;el.classList.add('hsm');
  const cut=p=>Math.max(0,(H-2*rod)*(1-p)),clip=p=>'inset(-12px -12px '+cut(p)+'px -12px)',tr=p=>'translateY('+-cut(p)+'px) scaleY('+(1+.4*(1-p))+')',o={duration:ms,easing:ease,fill:'both'};
  const a=el.animate([{clipPath:clip(p0)},{clipPath:clip(p1)}],o),b=el.animate([{transform:tr(p0)},{transform:tr(p1)}],{...o,pseudoElement:'::after'});
  a.at=()=>{const q=a.effect.getComputedTiming().progress;return p0+(p1-p0)*(q==null?1:q)};a.end=()=>{a.cancel();b.cancel();el.classList.remove('hsm')};return a};
 const open=(el,p0)=>{if(el.hsa)el.hsa.end();el.hsa=null;if(off())return;const a=el.hsa=run(el,p0||0,1,HSV.open*(1-(p0||0)*.6),'cubic-bezier(.3,.55,.25,1)');if(a)a.onfinish=()=>{a.end();if(el.hsa===a)el.hsa=null}};
 const close=(el,ghost,par)=>{const p=el.hsa?el.hsa.at():1;if(el.hsa){el.hsa.end();el.hsa=null}if(off()||p<.08||!par||!par.isConnected)return;
  ghost.classList.remove('hsm');ghost.classList.add('hsg');ghost.setAttribute('aria-hidden','true');ghost.style.setProperty('display','block','important');par.appendChild(ghost);
  const ms=HSV.close*Math.max(.4,p),a=run(ghost,p,0,ms,'cubic-bezier(.4,0,.8,.6)'),bye=()=>ghost.remove();if(!a)return bye();el.hsl={g:ghost,at:a.at,h:ghost.offsetHeight,css:ghost.style.cssText};
  ghost.animate([{opacity:1},{opacity:1,offset:.7},{opacity:0}],{duration:ms,fill:'both'});a.onfinish=bye;setTimeout(bye,ms*4+400)};
 window.HSC={open};   // the tutorial's guide is the same scroll (tutguide.js)
 /* the boxes that float over the page */
 const watch=(id,cls)=>{const el=document.getElementById(id);if(!el)return setTimeout(()=>watch(id,cls),300);let was=false,snap=null,html='';
  new MutationObserver(()=>{const now=el.classList.contains(cls);if(now&&id=='kdock'&&window.kdFit)try{kdFit(el)}catch(e){}if(now==!!was&&!(now&&el.innerHTML!==html))return;
   let p0=0;const same=a=>['left','top'].every(k=>Math.abs(parseFloat(new RegExp('(?:^|[; ])'+k+': *(-?[0-9.]+)').exec(a)?.[1])-parseFloat(el.style[k]))<30);
   if(was&&snap){const a=was.css;
    /* new words in the same place: the scroll stays open and only changes its length */
    if(now&&same(a))p0=Math.min(1,(el.hsa?el.hsa.at():1)*was.h/(el.offsetHeight||1));
    else{snap.style.cssText=a;close(el,snap,document.body)}snap=null}
   /* reopening where the last one is still rolling up: carry on from there */
   else if(now&&el.hsl&&el.hsl.g.isConnected&&same(el.hsl.css)){p0=Math.min(1,el.hsl.at()*el.hsl.h/(el.offsetHeight||1));el.hsl.g.remove()}
   was=now?{css:el.style.cssText,h:el.offsetHeight}:false;if(now){html=el.innerHTML;snap=el.cloneNode(true);if(p0>=.98){if(el.hsa){el.hsa.end();el.hsa=null}}else open(el,p0)}
  }).observe(el,{attributes:true,attributeFilter:['class'],childList:true});
  new MutationObserver(()=>{if(was&&el.classList.contains(cls))was.css=el.style.cssText}).observe(el,{attributes:true,attributeFilter:['style']})};
 watch('kdock','vis');watch('stip','on');watch('kotip','on');
 /* the scroll beside a phone's enlarged card. Tapping from one card to the next keeps it open */
 if(typeof showLoupe=='function'&&typeof hideLoupe=='function'){const L=document.getElementById('loupe'),_s=showLoupe,_h=hideLoupe,box=()=>L.classList.contains('on')?L.querySelector('.lx'):null;let sw=0;
  window.showLoupe=function(){const o=box(),oh=o?(o.hsa?o.hsa.at():1)*o.offsetHeight:0;let rv;sw++;try{rv=_s.apply(this,arguments)}finally{sw--}
   const x=box();if(x){const p=Math.min(1,oh/(x.offsetHeight||1));if(p<.98)open(x,p)}return rv};
  window.hideLoupe=function(){const x=sw?null:box(),b=x&&x.getBoundingClientRect(),g=x&&x.cloneNode(true),rv=_h.apply(this,arguments);
   if(x&&b.height){const w=document.createElement('div');w.id='loupe';w.style.cssText='display:block;transform:none;max-width:none;pointer-events:none;left:'+b.left+'px;top:'+b.top+'px;width:'+b.width+'px';g.style.width=b.width+'px';document.body.appendChild(w);
    close(x,g,w);if(!g.isConnected)w.remove();else new MutationObserver(()=>{if(!w.firstChild)w.remove()}).observe(w,{childList:true})}return rv}}
 /* the boxes that belong to a pile or a map stop, which CSS shows on hover */
 let cur=null;const tip=h=>h.querySelector('.tipx:not(.hsg),.tip:not(.hsg)');
 addEventListener('pointerover',e=>{const h=e.target&&e.target.closest&&e.target.closest('.pile,.wn');if(h===cur)return;
  if(cur){const t=tip(cur);if(t&&cur.isConnected)close(t,t.cloneNode(true),cur)}
  cur=h;if(h){const t=tip(h);if(t&&getComputedStyle(t).display!='none')open(t)}},true);
 }catch(e){}})();
try{if(typeof Image!='undefined'){const im=new Image();im.src='art/game/map3d/ui/tip.webp'}}catch(e){}
try{const st=document.createElement('style');st.id='phsc';const B='html body ',Q=['#kdock','#kotip','#stip','#tip','.tip','.wn .tipx','#insp .iinfo','#loupe .lx'],all=(p,s)=>Q.map(q=>p+q+(s||'')).join(',');st.textContent=`
${all('html:root:root:root body ')}{box-sizing:border-box;color:#241307!important;text-shadow:none!important;background:none!important;box-shadow:none!important;border-radius:0!important;border-style:solid!important;border-color:transparent!important;border-width:19px 34px!important;border-image:url(art/game/map3d/ui/tip.webp) 104 186 104 186 fill/19px 34px stretch!important;padding:7px 9px 8px!important;filter:brightness(.95) drop-shadow(0 6px 6px #000c)}
${all('html.ph:root:root:root body ')}{border-width:12px 20px!important;border-image-width:12px 20px!important;padding:4px 6px 5px!important}
${all('html:root:root body ',' b')}{color:#5a1206;-webkit-text-stroke:.18px currentColor}
html body #kdock{width:236px;font-size:13px}html body #kdock.cbt{width:304px}html.ph body #kdock,html.ph body #kdock.cbt{width:220px}
html body #kotip{width:290px}html.ph body #kotip{width:230px}
html body #insp .iinfo{width:min(340px,32vw)}html.ph body #insp .iinfo{width:min(240px,40vw)}
#stip{position:fixed;left:0;top:0;z-index:520;display:none;pointer-events:none;width:max-content;max-width:310px;font:14px/1.35 var(--fb);text-align:left}
#stip.on{display:block}
html body .pile.empty:hover,html body .wn:hover{opacity:1!important}
html body .wn .tipx{width:250px}
/* opening and closing: ::after is the bottom roller on its own, riding on the edge of the paper */
${all('html body ')}{--hsh:19px;--hsw:34px}${all('html.ph body ')}{--hsh:12px;--hsw:20px}
${all('html:root:root:root:root body ','.hsm')}{overflow:visible!important;animation:none!important}
.hsm::after{content:'';position:absolute;box-sizing:border-box;top:calc(-1*var(--hsh));bottom:calc(-1*var(--hsh));left:calc(-1*var(--hsw));right:calc(-1*var(--hsw));border-style:solid;border-color:transparent;border-width:var(--hsh) var(--hsw);border-image:url(art/game/map3d/ui/tip.webp) 104 186 104 186/var(--hsh) var(--hsw) stretch;clip-path:inset(calc(100% - var(--hsh)) 0 0 0);transform-origin:50% 100%;pointer-events:none}
.hsg{pointer-events:none!important}#loupe .lx{position:relative}
html:root:root:root body .wn .tipx{animation:none!important}
html:root:root:root body #kdock b.fxo,html:root:root:root body #insp b.fxo,html:root:root:root body #loupe b.fxo{color:#3d1f00;-webkit-text-stroke:.38px currentColor;letter-spacing:.015em}
html:root:root:root body #kdock b.fxf,html:root:root:root body #insp b.fxf,html:root:root:root body #loupe b.fxf{color:#7a0d05;-webkit-text-stroke:.38px currentColor;letter-spacing:.015em}
/* the game's font has no bold cut, so the bold lines are drawn with a thicker stroke */
.fxa{font-style:italic;color:#4a3018}
#loupe .rrh.rC{color:#4d4434}#loupe .rrh.rU{color:#1d5a8c}#loupe .rrh.rR{color:#8a5a00}#loupe .rrh.rL{color:#86208f}
.cd .tx i.kwg{font-style:italic;font-weight:inherit}
`;document.head.appendChild(st)}catch(e){}
"""
_i=out.rindex('</script>')
out=out[:_i]+_JSHS+out[_i:]
