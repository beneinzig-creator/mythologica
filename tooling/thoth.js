/* ===== v105: Thoth engine (Sunder, Name, glyphs, Erase, Reunite, amulets, Names worn like amulets) ===== */
let THN=0;const THSRC={};
const KWG='fwhzsrvdxbyqp';
const GLN={f:'Flying',w:'Ward',h:'Charge',z:'Resilient',s:'Steadfast',r:'Ruthless',v:'Venomous',d:'Draining',x:'Siege',b:'Bulldoze',y:'Rally',q:'Opportunist',p:'Phalanx','+':'+1/+1'};
const glName=g=>GLN[g]||(g&&g[0]=='n'&&D[g.slice(2)]?'the name of '+D[g.slice(2)][0]:String(g));
/* ---------- amulets ---------- */
const AMU={tscar:{eq:1},dheart:{eq:0,h:2},dwrap:{eq:1,k:'z'},dcart:{eq:0,p:1,h:1},dtwof:{eq:0,p:1,h:1},iword:{eq:1},iwas:{eq:1,p:1},ishen:{eq:1,h:1},
 idjed:{eq:1,h:3,k:'p'},ieye:{eq:1,p:1,h:1,k:'w'},ianx:{eq:2,p:1,h:1,k:'d'},gfeather:{eq:0,p:1,h:1},ylapis:{eq:0,p:1,h:1},yushab:{eq:0,p:1,h:1}};
const amOf=c=>{const s=c&&sideOf(c);return s?s.bf.filter(a=>a.on===c.u&&AMU[a.id]):[]};
const glyphsOn=c=>(c.gl||[]).length+amOf(c).filter(a=>a.id=='iword').reduce((n,a)=>n+(a.gl||[]).length,0);
function amP(c){if(!isC(c))return 0;let n=0;for(const a of amOf(c)){const A=AMU[a.id];n+=A.p||0;if(a.id=='iwas')n+=glyphsOn(c);if(a.id=='dtwof'&&c.part=='ba')n+=1;if(a.id=='iword')n+=(a.gl||[]).filter(g=>g=='+').length}return n}
function amH(c){if(!isC(c))return 0;let n=0;for(const a of amOf(c)){const A=AMU[a.id];n+=A.h||0;if(a.id=='dtwof'&&c.part=='ba')n+=1;if(a.id=='iword')n+=(a.gl||[]).filter(g=>g=='+').length}return n}
function amK(c,x){if(!c||!c.u||!G||!G.p)return false;const s=sideOf(c);if(!s)return false;for(const a of s.bf){if(a.on!==c.u||!AMU[a.id])continue;if((AMU[a.id].k||'').includes(x))return true;if(a.id=='iword'&&(a.gl||[]).includes(x))return true}return false}
function amFall(){for(const s of [G&&G.p,G&&G.e]){if(!s||!s.bf)continue;for(const a of s.bf.slice())if(a.on&&!s.bf.some(x=>x.u===a.on)){if(a.ren){s.bf.splice(s.bf.indexOf(a),1);log(D[a.id][0]+' is lost with its wearer.');continue}a.on=0;if(s===G.p)log(D[a.id][0]+' falls and lies ready to be equipped again.')}}}
function scarabSave(s,c){const a=s.bf.find(x=>x.on===c.u&&x.id=='tscar');if(!a)return false;s.bf.splice(s.bf.indexOf(c),1);a.on=0;
 Object.assign(c,{dmg:0,tap:0,def:0,att:0,sw:0,sick:1,frz:0,ta:0,td:0,vn:0,rs:0,forced:0});s.hand.push(c);log('The Scarab carries '+D[c.id][0]+' back to '+(s===G.p?'your':'their')+' hand.');return true}
/* ---------- glyphs ---------- */
function inscribe(c,k){if(!c||!isC(c))return 0;const w=amOf(c).find(a=>a.id=='iword'&&(a.gl||[]).length<3);const T=w||c;T.gl=T.gl||[];if(!w&&T.gl.length>=3)return 0;
 T.gl.push(k);if(T===c){if(k=='+'){c.pa++;c.pd++}else if(k[0]=='n'){c.wr=c.wr||[];c.wr.push(k.slice(2))}else{if(!c.f.includes(k))c.f+=k;if(k=='h')c.sick=0}}
 const s=sideOf(c);if(s===G.p)thHook('insc',c);return 1}
const roomOf=c=>c?3-((c.gl||[]).length):0;
/* ---------- Sunder, Body and Spirit, Name (v127 rework) ----------
   Sunder splits an army member evenly: its Spirit gets all its power (1 health, Flying, can't block), its Body all its health
   (1 power, can't attack). The halves have no keywords or abilities: those go into its Name, an item that lands in its
   OWNER's items row. A Name is worn like an amulet (attach ◆1): the wearer gains its keywords and "when it dies"
   abilities. If the wearer leaves the battlefield, the Name is lost. Nobody takes the opponent's Name.
   You can't Sunder an army member if its owner's army is full. Only Thoth can speak a Name (+2 mana, once per turn). */
const SUNFULL="You can't Sunder an army member if its owner's army is full.";
const sunRoom=c=>{const s=c&&sideOf(c);return !!s&&cr(s).length<AM()};
const NMK={f:'Flying',w:'Ward',h:'Charge',z:'Resilient',s:'Steadfast',r:'Ruthless',v:'Venomous',d:'Draining',x:'Siege',b:'Bulldoze',y:'Rally',q:'Opportunist',p:'Phalanx',a:'Range'};
function nameInfo(src){const d=D[src.id];const keys=[...new Set((src.f||'').split('').filter(k=>NMK[k]))].join('');
 const die=[...new Set([...(DEATH[src.id]?[src.id]:[]),...(src.wr||[])])];const txt=TOKE.includes(src.id)?'':((typeof TXT!='undefined'&&TXT[src.id])||(d&&d[6])||'');
 const ab=[...new Set([...(txt?[src.id]:[]),...(src.al||[])])];
 return {keys,die,ab,txt,other:false}}
function nameText(info){const P=[];if(info.keys)P.push(info.keys.split('').map(k=>NMK[k]).join(', '));if(info.txt)P.push('this: “'+info.txt.replace(/<[^>]+>/g,'')+'”');else if(info.die.length||info.ab.length)P.push('its abilities');
 return 'Attach (◆1) to one of your army members: it gains '+(P.join(', and ')||'nothing')+(/when it enters/i.test(info.txt||'')?' (“When it enters” doesn\'t happen again.)':'')+' If the wearer leaves the battlefield, the Name is lost.'}
function makeName(s,src,copy){const info=nameInfo(src);if(!info.keys&&!info.die.length&&!info.ab.length)return null;
 const d=D[src.id],nm=d[0].split(',')[0],id='ren'+(++THN);
 D[id]=[(copy?'Copied Name of ':'Name of ')+nm,0,'A',0,0,'',nameText(info),'📜',d[8]];LORE[id]=copy?'A copied name':'A true name';TOKE.push(id);
 AMU[id]={eq:1,k:info.keys,nm:1};const c=mk(id);c.ren=1;c.die=info.die;c.nids=info.ab;c.nsid=src.id;if(!copy){c.nsrc=src.u;src.nmu=c.u}s.bf.push(c);if(s===G.p&&G.ch=='thoth'&&typeof thInk=='function')thInk(1);return c}
function makeParts(s,src,bonus){const d=D[src.id],nm=d[0].split(',')[0],col=d[8];const P=Math.max(0,src.a+src.pa),H=Math.max(1,src.d+src.pd);
 const ki='ka'+(++THN),bi='ba'+THN;D[ki]=['Body of '+nm,0,'C',1,H,'k','Body: it can\'t attack. Reunites with its Spirit.','🗿',col,1];D[bi]=['Spirit of '+nm,0,'C',P,1,'fn','Flying. Spirit: it can\'t block. Reunites with its Body.','🕊️',col,1];
 LORE[ki]='The body';LORE[bi]='The spirit';TOKE.push(ki,bi);THSRC[src.u]=src;const out=[];
 for(const id of [bi,ki]){if(cr(s).length>=AM())break;const t=mk(id);t.src=src.u;t.part=id[0]=='k'?'ka':'ba';if(bonus){t.pa+=bonus;t.pd+=bonus}enter(s,t);out.push(t)}
 makeName(s,src,0);return out}
function eraseCore(c){const d=D[c.id],id='nm'+(++THN);D[id]=['Nameless '+d[0].split(',')[0],d[1],'C',d[3],d[4],'','Its name was chiselled away.','🗿',d[8],d[9]||1];LORE[id]='Erased';TOKE.push(id);
 const was=d[0];c.id=id;c.f='';c.gl=[];c.wr=[];c.al=[];{const s=sideOf(c);if(s)s.bf=s.bf.filter(a=>!(a.ren&&a.on===c.u))}return was}
function thErase(c,who){const s=sideOf(c);if(!s||!isC(c))return 0;if(has(c,'w')&&s!==who)return 0;if(amOf(c).some(a=>a.id=='ishen')&&s!==who)return 0;
 const was=eraseCore(c);log(was+' is erased: it loses its name, keywords and abilities.');return 1}
function thSunder(c,by){const s=sideOf(c);if(!s||!isC(c))return 0;if(c.part)return 0;if(s!==by&&has(c,'w'))return 0;if(s!==by&&amOf(c).some(a=>a.id=='ishen'))return 0;
 if(!sunRoom(c)){if(by===G.p)G.msg=SUNFULL;return 0}
 const heart=amOf(c).some(a=>a.id=='dheart');s.bf.splice(s.bf.indexOf(c),1);if(G.cmb){G.cmb.atk=G.cmb.atk.filter(u=>u!==c.u);for(const k in G.cmb.blk)if(G.cmb.blk[k]===c.u||k==c.u)delete G.cmb.blk[k]}
 const parts=makeParts(s,c,heart?1:0);log(D[c.id][0]+' is sundered into its Body and Spirit'+(c.nmu?', and its Name goes to '+(s===G.p?'your':'their')+' items':'')+'.');
 if(by===G.p){const bk=nOn(G.p,'dbook');for(let i=0;i<bk&&cr(by).length<AM();i++){const b=parts.find(x=>x.part=='ba');if(b){const t=mk(b.id);t.part='ba';t.bk=1;if(by===s)t.src=c.u;enter(by,t)}}}
 thHook(s===G.p?'sunMine':'sunTheirs',c);amFall();return 1}
/* ---------- wearing Names and amulets ---------- */
const eqCost=(a,s)=>Math.max(0,((AMU[a.id]||{}).eq||0)-nOn(s,'ysmith')-(a.ren&&s.frN?1:0));
function thWear(a,t,s,free){if(!a||!t||!s)return 'Cancelled.';if(a.ren&&amOf(t).some(x=>x.ren)&&!t.manyN)return D[t.id][0]+' already wears a Name.';
 const q=free?0:eqCost(a,s);if(s.mana<q)return 'Attaching '+D[a.id][0]+' costs '+q+' mana.';s.mana-=q;if(a.ren&&!free&&s.frN)s.frN=0;a.on=t.u;
 if(a.ren){(a.die||[]).forEach(w=>{t.wr=t.wr||[];t.wr.push(w)});if((a.nids||[]).length)t.al=[...(t.al||[]),...a.nids];log((s===G.p?'You attach ':s.nm+' attaches ')+D[a.id][0]+' to '+D[t.id][0]+'.');thNameEv('attach',s,a,t)}
 else{log((s===G.p?'You equip ':s.nm+' equips ')+D[a.id][0]+' to '+D[t.id][0]+'.');thNameEv('equip',s,a,t)}return ''}
const nmFree=s=>s.bf.filter(x=>x.ren&&!x.on);
const wearsN=c=>amOf(c).some(a=>a.ren);
const wearsAny=c=>amOf(c).length>0;
function canSpeak(c){const p=G&&G.p;return !!(p&&c&&c.ren&&!c.on&&p.bf.includes(c)&&G.ch=='thoth'&&!p.spk)}
function speak(c){const p=G.p;if(!canSpeak(c))return 0;p.bf.splice(p.bf.indexOf(c),1);p.mana+=2;p.spk=1;log('You speak '+D[c.id][0]+' aloud: +2 mana.');thNameEv('speak',p,c);return 1}
function thNameEv(ev,s,a,t){const o=s===G.p?G.e:G.p;if(!o)return;
 if(ev=='attach'||ev=='speak'){if(s===G.p&&typeof thInk=='function')thInk(1);
  const n1=nOn(s,'yclerk');if(n1){o.life-=n1;s.life=Math.min(s.max,s.life+n1)}}
 if(ev=='attach'){const n2=nOn(s,'yjudge');if(n2)tg(o).forEach(x=>{x.dmg+=n2});const n3=nOn(s,'yhall');if(n3)draw(s,n3)}
 if(ev=='speak'){const n4=nOn(s,'ystar');if(n4)draw(s,n4)}
 if(ev=='speak'||ev=='attach'){const n5=nOn(s,'ytruth');if(n5){o.life-=2*n5;log('Ma\'at\'s Ledger: '+(o===G.p?'you lose ':'they lose ')+(2*n5)+' life.')}}
 if(ev=='equip'&&a.id=='ylapis')draw(s,1);
 try{sweep();chk()}catch(e){}}
/* the enemy puts its Names back on (it can't speak them) */
function thEnemyWear(e,early){if(!e||!e.bf)return 0;let n=0;
 for(const a of nmFree(e)){const q=eqCost(a,e);if(e.mana<q)break;if(!(AMU[a.id].k||'').length&&!a.die.length&&!(a.nids||[]).length)continue;if(early&&!(a.die.length||(AMU[a.id].k||'').length>=2||(D[a.nsid]&&D[a.nsid][1]>=3)))continue;
  const t=cr(e).filter(x=>!wearsN(x)).sort((x,y)=>ev(y)-ev(x))[0];if(!t)break;thWear(a,t,e);n++}
 return n}
function reunite(s,extra){let n=0;const by={};for(const t of cr(s))if(t.src&&t.part)(by[t.src]=by[t.src]||{})[t.part]=t;
 for(const k in by){const P=by[k];if(!P.ka||!P.ba||!THSRC[k]||cr(s).length<1)continue;const src=THSRC[k];
  s.bf.splice(s.bf.indexOf(P.ka),1);s.bf.splice(s.bf.indexOf(P.ba),1);{const gi=s.gy.indexOf(src);if(gi>=0)s.gy.splice(gi,1)}
  let back='';if(src.nmu){const nc=s.bf.find(x=>x.u===src.nmu&&x.ren&&!x.on);if(nc){s.bf.splice(s.bf.indexOf(nc),1);back=' Its Name returns to it.'}else{eraseCore(src);back=' Its Name is gone, so it comes back Nameless.'}src.nmu=0}
  src.al=[];Object.assign(src,{dmg:0,tap:0,def:0,att:0,sw:0,sick:1,frz:0,ta:0,td:0,vn:0,rs:0,forced:0});src.pa+=1+(extra||0);src.pd+=1+(extra||0);src.akh=1;
  const gs=[...(P.ka.gl||[]),...(P.ba.gl||[])];enter(s,src);gs.forEach(g=>inscribe(src,g));
  const os=s.bf.filter(x=>x.id=='dosir').length;if(os){src.pa+=2*os;src.pd+=2*os}n++;log(D[src.id][0]+' is reunited as an Akh, the glorified soul (+'+(1+(extra||0))+'/+'+(1+(extra||0))+').'+back)}
 amFall();return n}
/* ---------- hooks run by Thoth cards on the board ---------- */
/* Names carry every ability: a wearer counts as the Name's original card (c.al) for every ability check.
   patch_namecarry turns card-id checks into isId() and FOE[x.id] into foH(x) across the whole game. */
function isId(c,id){return !!c&&(c.id==id||(!!c.al&&c.al.length>0&&c.al.includes(id)))}
function foH(c){const id0=c.id,b=FOE[id0];if(!c.al||!c.al.length)return b;const L=[b,...c.al.map(i=>FOE[i])].filter(Boolean);if(L.length<2)return L[0];const o={};
 for(const h of L)for(const k in h){const v=h[k];if(!(k in o)){o[k]=v;continue}const u=o[k];if(typeof u=='number'&&typeof v=='number')o[k]=u+v;
  else if(typeof u=='function'&&typeof v=='function')o[k]=function(){const r1=u.apply(this,arguments),r2=v.apply(this,arguments);if(Array.isArray(r1)&&Array.isArray(r2))return r1.map((x,i)=>(x||0)+(r2[i]||0));if(typeof r1=='number'&&typeof r2=='number')return r1+r2;return r2===undefined?r1:r2}}
 return o}
const nOn=(s,id)=>s.bf.filter(x=>isId(x,id)).length;
function thHook(ev,c){const p=G.p,e=G.e;if(!p||!e)return;
 if(ev=='insc'){if(nOn(p,'iseshat')&&p.ses!==G.turn){p.ses=G.turn;draw(p,1);log('Seshat records your glyph: you draw a card.')}}
 if(ev=='sunMine'){const sh=cr(p).filter(x=>x.id=='dshade');sh.forEach(x=>{x.pa++;x.pd++});if(sh.length)draw(p,sh.length);if(nOn(p,'gcanop'))p.mana+=nOn(p,'gcanop')}
 if(ev=='sunTheirs'){if(nOn(p,'dsoul'))draw(p,nOn(p,'dsoul'));if(nOn(p,'gcanop'))p.mana+=nOn(p,'gcanop')}
}
/* opposing-Sunder cards (Parting, Sever, Weigher) also wound the new Spirit */
const kickSp=(o,src)=>{cr(o).filter(x=>x.part=='ba'&&x.src===src.u).forEach(x=>{x.dmg+=1})};
function thDie(s,c){const p=G.p,e=G.e;if(!p)return;if(s&&s.bf&&isC(c)){const k=s.bf.filter(a=>a.id=='yushab'&&a.on===c.u).length;for(let i=0;i<k&&cr(s).length<AM();i++){enter(s,mk('shabt'));log('An Ushabti figure answers for '+D[c.id][0]+': a Shabti joins '+(s===G.p?'your':'their')+' army.')}}if(c.part){const n=nOn(p,'dduat');if(n){e.life-=2*n;log('The Gate of the Duat: they take '+2*n+'.')}}}
function thUp(s,o){const p=G.p;if(s!==p)return;
 for(let i=0;i<nOn(p,'ykhon');i++){const t=cr(p).filter(x=>nameInfo(x).keys||nameInfo(x).die.length||nameInfo(x).ab.length).sort((a,b)=>ev(b)-ev(a))[0];if(t&&makeName(p,t,1))log('Khonsu copies the Name of '+D[t.id][0]+' into your items.')}
 for(let i=0;i<nOn(p,'iobel');i++){const L=cr(p).filter(x=>roomOf(x)>0).sort((a,b)=>(a.gl||[]).length-(b.gl||[]).length);if(L[0])inscribe(L[0],'+')}
 if(nOn(p,'ithoth')){cr(p).forEach(x=>{const ks='fwhzrd'.split('').filter(k=>!x.f.includes(k));if(ks.length)inscribe(x,ks[Math.random()*ks.length|0])});p.life-=1;log('The Book of Thoth writes on your army; it costs you 1 life.')}}
function thEnd(s){if(s!==G.p)return;let n=0;
 for(const a of s.bf.filter(x=>x.id=='dcart'&&x.on)){const b=s.bf.find(x=>x.u===a.on);if(b&&b.src)n+=reunite(s)}
 if(nOn(s,'dosir'))n+=reunite(s);return n}
/* ---------- UI helpers ---------- */
function glyphTxt(c){const g=(c.gl||[]).map(glName);const am=amOf(c).map(a=>D[a.id][0]);return(g.length?' Glyphs: '+g.join(', ')+'.':'')+(am.length?' Wears: '+am.join(', ')+'.':'')}
function amTxt(c){if(!AMU[c.id])return'';const s=sideOf(c),b=s&&c.on&&s.bf.find(x=>x.u===c.on);return(b?' Worn by '+D[b.id][0]+'.':' Not '+(c.ren?'attached: click it to attach':'equipped: click it to equip')+' (◆'+(s?eqCost(c,s):AMU[c.id].eq)+').')+((c.gl||[]).length?' Glyphs: '+c.gl.map(glName).join(', ')+'.':'')}
