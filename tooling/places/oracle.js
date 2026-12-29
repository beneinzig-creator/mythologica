 /* ---- the Oracle ---- part of places.js (patch_places puts it in its place). The rules are in patch_events (evInfo, evFog, evGuards, evsfog, evsask, evsswap);
    nothing here decides anything. One gift: the fog lifted, the guardian seen, who may then be changed once, or the scrying stone (evsstone). What forms in the seeing-object is drawn by
    scene.js (V.om: mist, face = the picture, dark = used up, brk = breaking up; env.orb = where it is in the painting).
    After a change nothing may hint at who comes: no picture, no light, no sound that differs. */
 let orS='';const evb_=()=>{try{return evBosses()}catch(e){return []}},figOf=b=>{let f='';try{f=FIG[b.n]||''}catch(e){}if(!f)try{f=(SCN[b.n]||{}).id||''}catch(e){}return f?'art/game/figures/'+f+'.webp':''};
 function shrine(){const I=evInfo('oracle'),u=used();C.ttl=I[0];orS='';C.spots=[];const fog=evFog(),S=C.say,mk1=(id,b,t,sub,at)=>({id,b,X:at[0],Y:at[1],t,hit:[[at[0],at[1]-10,470,190],...(at[2]||[])],lamp:[...C.orbP,.6],ora:sub});
  if(!u.t&&!u.see){if(fog)C.spots.push(mk1('fog','fog','Lift the fog','See the whole land',S[0]));C.spots.push(mk1('ask','ask','See who waits','The guardian at the end of this act',fog||!G.scs?S[1]:[...C.solo,[[...C.orbP,520,420]]]));if(!G.scs)C.spots.push(mk1('stone','stone','Take the stone','Glimpse your next card, once each fight',fog?C.mid:S[0]))}
  evb_().forEach(i=>{const f=figOf(BOSS[i]);if(f)new Image().src=f});new Image().src=PLDIR+realm()+'_land.webp'}
 const orbCam=()=>({...camRest(),...C.near}),seer=v=>tw(V.om,v,.9,'io');
 async function orLift(){const me=busy={},my=seq;snd('click');spotsOff(1);say(C.ttl,'');V.set(orbCam());cue('oracle.stir','smoke',{d:.7});
  await Promise.all([V.pic(PLDIR+realm()+'_land.webp').catch(()=>{}),tw(V.om,{mist:1},.55,'io')]);if(my!=seq)return;cue('oracle.land','chime',{d:1.0});await tw(V.om,{face:1,mist:.0},1.0,'io');await wait(950);if(my!=seq)return;
  tw(V.om,{brk:.25},.7,'in');await tw(V.om,{face:0,dark:1},.8,'io');spotsOff(0);if(busy===me)busy=0;orS='fogged';act('evsfog')}
 async function orStone(){const me=busy={},my=seq;snd('click');spotsOff(1);say(C.ttl,'');cue('oracle.stir','smoke',{d:.7});await tw(V.om,{mist:1},.6,'io');if(my!=seq)return;cue('oracle.land','chime',{d:1.0});await tw(V.om,{mist:0,dark:1},.9,'io');if(my!=seq)return;spotsOff(0);if(busy===me)busy=0;orS='stone';act('evsstone')}
 // the guardian forms; its name and opening trump stand beside it
 async function orSee(quick){const b=BOSS[evGuards()[0]],me=busy={},my=seq;orS='seen';mode('seen');spotsOff(0);btns([]);cap.innerHTML='';say(C.ttl,'');V.set(orbCam(),quick);
  if(!quick)cue('oracle.stir','smoke',{d:.7});await Promise.all([V.pic(figOf(b)).catch(()=>{}),quick?0:tw(V.om,{mist:1},.55,'io')]);if(my!=seq)return;if(!quick)cue('oracle.face','chime',{d:1.1});
  if(quick)Object.assign(V.om,{mist:.35,face:1});else await tw(V.om,{face:1,mist:.35},1.1,'io');if(my!=seq||busy!==me)return;busy=0;const tr=b.trump&&D[b.trump],w=Math.min(V.W*.36,520);
  const d=txt(`<b>Waits at the end of this act</b><p class="orn">${b.n}</p>${tr?`<b>${tr[0]}</b><p>${(typeof TXT!='undefined'&&TXT[b.trump])||tr[6]}</p>`:''}`,V.W*.585,V.H*.27,w);d.classList.add('orw');
  $('.ms').textContent='You may change it once. You will not be told who comes instead.';btns([['Change who waits',orSwap,1],['Back to the road',()=>{snd('click');act('hdone')},0,'You can come back']])}
 async function orSwap(){const me=busy={},my=seq;snd('click');btns([]);say(C.ttl,'');cap.firstChild&&cap.firstChild.classList.add('off');cue('oracle.break','smoke',{d:1.2});
  tw(V.om,{mist:1},.8,'io');await tw(V.om,{brk:1},.75,'in');await tw(V.om,{face:0},.55,'io');if(my!=seq)return;V.pic(PLDIR+realm()+'_land.webp').catch(()=>{});cap.innerHTML='';V.om.brk=0;cue('oracle.changed',0,{d:.7});await wait(260);V.set(camRest());
  await tw(V.om,{dark:1,mist:0},.9,'io');if(my!=seq)return;if(busy===me)busy=0;orS='swapped';act('evsswap')}
 function oracle_(){const u=used(),fr=fresh;fresh=0;if(u.t){mode('rest');cap.innerHTML='';spots.forEach(s=>s.el.remove());spots=[];V.set(camRest());if(fr)V.om.dark=1;say(C.ttl,G.hubMsg||'The seer is finished with you.');btns([['Back to the road',()=>{snd('click');act('hdone')},0,'This place closes behind you']]);return}
  if(u.see){spots.forEach(s=>s.el.remove());spots=[];if(orS!='seen')orSee(fr).catch(fail);return}
  mode('rest');cap.innerHTML='';V.set(camRest());say(C.ttl,evFog()||!G.scs?'One gift, freely given':'Asking is free');btns([['Back to the road',()=>{snd('click');act('hdone')},0,'You can come back']])}
