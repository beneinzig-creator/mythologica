/* ===== patch_sound: recorded sound effects and music (audio.js) =====
   Files live in audio/ (made with ElevenLabs from tooling/sound/cues.json; see the Mythologica sound bible).
   AUDF lists every file and its loudness gain (written by patch_sound.py from audio/levels.json).
   - Each event looks for, in order: the hero's own version (hero/<ch>/<evt>), then the shared one (sfx/<evt>).
     If no recorded file has loaded yet, today's generated sound (SFX) plays instead, so nothing is ever late.
   - Opponents: foe/<fig id>/<slot>: sting (intro), idle/angry/rage/happy/worry/sad/dead (the portrait moods
     in juice.js), rule (its central rule, matched from the fight log) and big (its turning point).
   - Music: music/<realm>-<screen>, crossfaded when the screen changes; plays through SFX's master, so the
     sound button and Volume setting apply. Inactive without Web Audio (node tests and sims). */
const AUD=(()=>{
 const ok=()=>typeof window!=='undefined'&&typeof fetch=='function'&&typeof SFX!='undefined';
 const F=typeof AUDF!='undefined'?AUDF:{};                  // 'foe/poly/angry-1' -> gain
 const RLMK={ody:'greek',odin:'norse',thoth:'egypt',wukong:'china',act3:'heaven'};
 const buf={},off={},tl={},want=new Set();let moodSnd=null,moodAt=0,moodLast='';let gloatAt=0,mus=null,musName='',musBus=null,last={},lastMood=0,restMood='';
 const ctx=()=>{try{return SFX.ctx}catch(e){return null}};
 const vars=base=>Object.keys(F).filter(k=>k.slice(0,k.lastIndexOf('-'))===base);
 // a failed download is tried again (after 2, 4, 8 ... up to 30 s) instead of staying silent until the page is reloaded
 const miss={};
 function load(name){if(buf[name]&&buf[name]!=='fail'||!ok())return;const c=ctx();if(!c)return;if(miss[name]&&Date.now()<miss[name].at)return;buf[name]='loading';
  (typeof window.__sndBytes=='function'&&window.__sndBytes(name)||fetch('audio/'+name+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})).then(a=>c.decodeAudioData(a)).then(b=>{buf[name]=b;delete miss[name];off[name]=onset(b);if(name.startsWith('music/')){tl[name]=tail(b);setTimeout(()=>{try{tick()}catch(e){}},0)}}).catch(()=>{const n=(miss[name]?miss[name].n:0)+1;miss[name]={n,at:Date.now()+Math.min(30000,1000*2**n)};buf[name]='fail'})}
 function onset(b){const d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>pk)pk=v}
  const th=pk*.08;for(let i=0;i<d.length;i++)if(Math.abs(d[i])>th)return Math.max(0,i/b.sampleRate-.008);return 0}
 function tail(b){const d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>pk)pk=v}
  const th=pk*.02;for(let i=d.length-1;i>0;i--)if(Math.abs(d[i])>th)return i/b.sampleRate;return b.duration}
 function preload(bases){bases.forEach(b=>vars(b).forEach(load))}
 // pick a loaded variant at random, never the same one twice in a row
 function pick(base){const v=vars(base).filter(n=>buf[n]&&typeof buf[n]=='object');if(!v.length)return null;
  let n=v[Math.floor(Math.random()*v.length)];if(v.length>1&&n===last[base])n=v[(v.indexOf(n)+1)%v.length];last[base]=n;return n}
 function fire(name,{vol=1,rate=1,dest=null,loop=false}={}){const c=ctx();if(!c||SFX.muted||c.state!=='running')return null;
  const s=c.createBufferSource(),g=c.createGain();s.buffer=buf[name];s.loop=loop;s.playbackRate.value=rate;g.gain.value=(F[name]||1)*vol;
  s.connect(g);g.connect(dest||SFX.out);s.start(0,loop?0:(off[name]||0));return {s,g}}
 // play one event; returns true when a recorded file played
 function play(bases,o){for(const b of bases){const n=pick(b);if(n){return fire(n,Object.assign({rate:.97+Math.random()*.06},o))||true}}return false}
 const grp={};
 function many(kind,one,o){const g=grp[kind]||(grp[kind]={n:0,t:null});g.n++;if(g.t)return true;
  g.t=setTimeout(()=>{const n=g.n;g.n=0;g.t=null;if(n>1&&play(['sfx/cards'],o))return;play(one,o)},60);return true}
 const hero=()=>{try{return G&&G.ch||'ody'}catch(e){return 'ody'}};
 const foe=()=>{try{return typeof ffFig=='function'?ffFig():null}catch(e){return null}};
 const ev=(e,mine)=>(mine?['hero/'+hero()+'/'+e]:[]).concat(['sfx/'+e]);
 /* ---------- music ---------- */
 function screen(){if(!G||!G.phase)return '';const p=G.phase;
  if(['main','enemy','nextf'].includes(p)||G.e&&G.turn&&p!='map'&&p!='victory'&&p!='lost'&&p!='kleos')return 'fight';
  if(p=='loc'||p=='remove'||p=='draft'){const nd=G.web&&G.web.nodes&&G.web.nodes[G.pos],r=RLMK[typeof RLM=='function'?RLM():hero()];if(nd&&['camp','craft','altar'].includes(nd.t)&&r&&vars('music/'+r+'-'+nd.t).length)return nd.t}
  if(p=='map'||p=='loc'||p=='remove'||p=='draft')return 'map';return ''}
 let musN=0;
 function next(name,first){if(name!==musName)return;const c=ctx();if(!c)return;
  const b=vars(name+'-b')[0],useB=!first&&b&&buf[b]&&typeof buf[b]=='object'&&(++musN%3===0);
  const n=useB?b:vars(name)[0];if(!n||!buf[n]||typeof buf[n]!='object')return;
  const amb=/-(camp|craft|altar)-\d+$/.test(n);
  const v=useB?.6:1;mus=fire(n,{dest:musBus,vol:v,loop:amb});if(!mus){musName='';return}   // sound is off or the audio is paused: tick() tries again, so the tune starts once sound is back
  mus.base=(F[n]||1)*v;
  if(amb){const t=c.currentTime;mus.g.gain.setValueAtTime(0,t);mus.g.gain.linearRampToValueAtTime(mus.base,t+1.5);return}
  // no overlapping tunes: the old piece fades out over its last 2.5 s, and the next one fades in only as it goes quiet
  const t=c.currentTime,FO=2.5,FI=1.5,len=(tl[n]||buf[n].duration)-(off[n]||0);mus.g.gain.setValueAtTime(0,t);mus.g.gain.linearRampToValueAtTime(mus.base,t+(first?.6:FI));
  const me=mus;me.tm=setTimeout(()=>{if(mus!==me)return;const t2=c.currentTime;me.g.gain.cancelScheduledValues(t2);me.g.gain.setValueAtTime(me.g.gain.value,t2);me.g.gain.linearRampToValueAtTime(0,t2+FO);
   setTimeout(()=>{try{me.s.stop()}catch(e){}},FO*1000+300);me.tm=setTimeout(()=>{if(mus===me)next(name,false)},(FO-.4)*1000)},Math.max(2,len-FO)*1000)}
 function music(name){if(name===musName)return;const c=ctx();if(!c)return;
  if(!musBus){musBus=c.createGain();musBus.gain.value=.5;musBus.connect(SFX.out)}
  const t=c.currentTime;if(mus){const o=mus;mus=null;clearTimeout(o.tm);o.g.gain.setTargetAtTime(0,t,.5);setTimeout(()=>{try{o.s.stop()}catch(e){}},3000)}
  musName=name;if(!name)return;const n=vars(name)[0];if(!n)return;
  if(!buf[n]||typeof buf[n]!='object'){load(n);vars(name+'-b').forEach(load);musName='';return}
  musN=0;next(name,true)}
 function tick(){if(!ok())return;try{
  const r=RLMK[typeof RLM=='function'?RLM():hero()]||'',s=screen(),boss=G&&G.boss;
  {const f=foe();music(s=='fight'&&f&&vars('music/foe-'+f).length?'music/foe-'+f:r&&s?'music/'+r+'-'+(s=='fight'&&G.elt&&vars('music/'+r+'-elite').length?'elite':s):'')}
  // a fight's sounds load while the player is still on the map
  if(G&&G.ch)preload(['summon','attack','hit','spell','turn','phalanx','legend'].map(e=>'hero/'+G.ch+'/'+e));
  // the shared effects: without this they were downloaded but never ready, so draws and deaths were silent and the rest used the old generated sounds
  if(G&&G.ch)preload(['attack','hit','hurt','die','draw','card','cards','summon','smoke','coin','click','chime','reveal'].map(e=>'sfx/'+e));
  const f=foe();if(f)preload(['music/foe-'+f,'music/foe-'+f+'-b','sfx/card','sfx/cards','sfx/reveal']),f&&preload(['sting','idle','angry','rage','happy','worry','sad','dead','rule','big','win'].map(k=>'foe/'+f+'/'+k));
  if(G&&G.rt&&typeof EN!='undefined'&&typeof FIG!='undefined'){const nx=EN[G.rt[G.fi]];const id=nx&&FIG[nx.n];if(id)preload(['sting','idle','angry','happy','dead'].map(k=>'foe/'+id+'/'+k).concat(['music/foe-'+id]))}
  if(G&&G.phase=='bossp'&&G.bs&&typeof BOSS!='undefined'&&typeof FIG!='undefined')G.bs.forEach(i=>{const id=BOSS[i]&&FIG[BOSS[i].n];if(id)preload(['foe/'+id+'/sting','foe/'+id+'/idle','music/foe-'+id])});
  if(G&&G.boss&&G.e){const r=RLMK[typeof RLM=='function'?RLM():hero()];if(r)preload(['music/'+r+'-victory'])}   // the act-victory fanfare is ready before the boss falls
  if(G&&G.phase=='map'&&typeof BOSS!='undefined'&&typeof FIG!='undefined'&&typeof FLOORS!='undefined'&&G.fi>=FLOORS-1&&G.ch&&CHARS[G.ch]&&CHARS[G.ch].bo)CHARS[G.ch].bo.forEach(i=>{const id=BOSS[i]&&FIG[BOSS[i].n];if(id)preload(['sting','idle','music/foe-'+id].map(k=>k.startsWith('music')?k:'foe/'+id+'/'+k))})
  if(G&&G.log&&G.log.push===Array.prototype.push){const L=G.log;L.push=function(m){try{rule(m)}catch(e){}return Array.prototype.push.apply(this,arguments)}}
 }catch(e){}}
 /* ---------- opponents ---------- */
 const RULES={loki:[[/takes [^.]* for his own|puts the mistletoe/,'big'],[/Skin-Changer takes the shape|Loki sends|Skin-Changer sends|Loki's Toll|Loki's Wager|Wind of Mischief/,'rule']],hel:[[/Naglfar lands|Naglfar sails/,'big'],[/A corpse comes aboard Naglfar|crawls back from its barrow/,'rule']],muspelheim:[[/Surtr\'s sword falls|Surtr's sword falls/,'big'],[/The Flame Raider burns|Searing Bolt/,'rule']],forge:[[/Dwarf Bomber explodes|Fire-Keg bursts/,'big'],[/The Forge-Fire flares/,'rule']],fenrir:[[/Gleipnir snaps/,'big'],[/The pack howls/,'rule']],jotnar:[[/Fimbulwinter deepens/,'big'],[/Rime-sorcery/,'rule']],lotus:[[/falls asleep|sleeps\./,'rule'],[/forget the way home/,'big']],poly:[[/The boulder holds/,'rule']],sirens:[[/is drawn by the song/,'rule'],[/sail past unmoved/,'big']],shades:[[/feed the Shades/,'rule'],[/drinks from the pit and speaks/,'big']],phaeacians:[[/The games: they win/,'rule'],[/the Phaeacians honour you/,'big']],cicones:[[/The Cicones burn/,'rule'],[/Dawn: the inland Cicones/,'big']],hector:[[/The Walls of Troy: you pay/,'rule']],scylla:[[/The Six Heads drag/,'rule']],charybdis:[[/The Whirlpool churns/,'big']],circe:[[/Circe's cup turns/,'rule'],[/Circe's glance stills/,'big']],cattle:[[/Helios burns you/,'big'],[/Helios burns/,'rule']]};
 function rule(m){const f=foe();if(!f||!RULES[f])return;for(const [re,k] of RULES[f])if(re.test(m)){play(['foe/'+f+'/'+k]);return}}
 function mood(m,still){const f=foe();if(!f)return;const now=Date.now();
  if(still){if(m==='worry'){if(restMood==='worry')return;restMood='worry'}else{if(m==='idle')restMood='idle';if(m!=='dead')return}}
  if(m===moodLast&&now-moodAt<700&&m!=='dead')return;moodLast=m;moodAt=now;if(m==='dead')AUD.crumble=now;
  if(moodSnd&&moodSnd.g){const c=ctx();try{moodSnd.g.gain.setTargetAtTime(0,c.currentTime,.03);const o=moodSnd.s;setTimeout(()=>{try{o.stop()}catch(e){}},200)}catch(e){}}
  const r=play(['foe/'+f+'/'+m].concat(m==='rage'?['foe/'+f+'/angry']:[]),{vol:.9});moodSnd=r&&r.g?r:null}
 /* ---------- hooks into the game's existing sound calls ---------- */
 const side=()=>{try{return G&&G.cmb?G.cmb.side:null}catch(e){return null}};
 let stungAt=0;
 function route(n){const mine=side()==='p',f=foe();
  switch(n){
   case 'slide':return many('draw',['sfx/draw'],{vol:.8});
   case 'thud':return true;                                    // played from enter() with the right side
   case 'swing':{const core={scylla:['scyl','big'],charybdis:['chary','rule'],fenrir:['fenr','rage'],loki:['lokis','happy']}[f]||[f,'big'];if(side()==='e'&&f&&G.e.bf.some(x=>x.id==core[0]&&G.cmb.atk.includes(x.u)))play(['foe/'+f+'/'+core[1]])}
    return play(ev('attack',mine));
   case 'hit':return play(ev('hit',mine));
   case 'hurt':return play(['sfx/hurt'],{vol:.9});
   case 'crack':if(Date.now()-(AUD.crumble||0)<400)return true;return many('die',['sfx/die']);
   case 'stamp':case 'gong':if(Date.now()-stungAt<4000)return true;let sg;if(f&&(sg=play(['foe/'+f+'/sting']))){stungAt=Date.now();if(sg.g&&sg.s.buffer.duration>5){const c=ctx(),t=c.currentTime,v=sg.g.gain.value;sg.g.gain.setValueAtTime(v,t+3.2);sg.g.gain.linearRampToValueAtTime(0,t+4.8);sg.s.stop(t+5)}
     return true}return false;
   case 'smoke':return play(['sfx/smoke'],{vol:.7});
   case 'chime':if(G&&G.rv)return play(['sfx/reveal']);if(G&&['loc','evt','remove'].includes(G.phase))return play(['sfx/chime']);   // the places on the map: a gift, a blessing, a vision
    return true;   // your own casts already have the hero's spell sound
   case 'coin':return play(['sfx/coin'],{vol:.8});
   case 'click':return play(['sfx/click'],{vol:.7});
   case 'gloat':music('');gloatAt=Date.now();return f?play(['foe/'+f+'/win']):false;
   case 'dirge':{const r=RLMK[typeof RLM=='function'?RLM():hero()];music('');const ago=Date.now()-gloatAt,w=ago<10000||(f&&play(['foe/'+f+'/win']));
    setTimeout(()=>r&&play(['music/'+r+'-lost']),w?Math.max(0,1600-(ago<10000?ago:0)):0);return true}
   case 'fanfare':{const r=RLMK[typeof RLM=='function'?RLM():hero()];music('');return r?play(['music/'+r+'-victory'],{rate:1}):false}
   case 'win':{const r=RLMK[typeof RLM=='function'?RLM():hero()];return r?play(['music/'+r+'-won']):false}
  }return false}
 return {route,many,mood,tick,play,ev,preload,load,buf,get musName(){return musName}}})();
/* SFX.play goes through the recorded files first */
{const _p=SFX.play;SFX.play=function(n){try{if(AUD.route(n))return}catch(e){}return _p.apply(this,arguments)}}
/* the opponent's portrait mood (juice.js) */
if(typeof ffMood=='function'){const _m=ffMood;ffMood=function(m,n,still){const r=_m.apply(this,arguments);try{if(JU.el)AUD.mood(JU.mood||m,still)}catch(e){}return r}}
/* you lose: the portrait flies to the centre and grins at 0.5 s (juice.js ffWin) */
if(typeof ffWin=='function'){const _w=ffWin;ffWin=function(){const was=JU.dead;const r=_w.apply(this,arguments);try{if(!was&&JU.dead)setTimeout(()=>AUD.route('gloat'),JU.dying?450:0)}catch(e){}return r}}
/* an army member enters: the hero's own landing sound for yours, the shared one for theirs; Legendary gets the golden glisten */
if(typeof enter=='function'){const _e=enter;enter=function(s,c){const r=_e.apply(this,arguments);try{if(typeof GSOK=='function'&&GSOK()&&G&&G.turn&&G.e){const mine=s===G.p;
  setTimeout(()=>{AUD.many(mine?'summonP':'summonE',mine?['hero/'+G.ch+'/summon','sfx/card']:['sfx/card','sfx/summon'])},350);
  if(mine&&typeof RAR!='undefined'&&RAR[c.id]=='L')AUD.play(['hero/'+G.ch+'/legend'])}}catch(e){}return r}}
/* a spell is cast */
if(typeof cast=='function'){const _c=cast;cast=function(c){const r=_c.apply(this,arguments);try{if(typeof GSOK=='function'&&GSOK()){AUD.play(AUD.ev('spell',true));
  if(typeof RAR!='undefined'&&RAR[c.id]=='L')AUD.play(['hero/'+G.ch+'/legend'])}}catch(e){}return r}}
/* your turn starts */
if(typeof startP=='function'){const _s=startP;startP=function(){const r=_s.apply(this,arguments);try{if(typeof GSOK=='function'&&GSOK())setTimeout(()=>AUD.play(AUD.ev('turn',true),{vol:.8}),150)}catch(e){}return r}}
/* Odysseus's Phalanx: shields lock when a Phalanx army member of yours takes defense form */
if(typeof stance=='function'){const _t=stance;stance=function(s,c){const r=_t.apply(this,arguments);try{if(!r&&s===G.p&&c&&c.def&&has(c,'p')&&typeof GSOK=='function'&&GSOK())AUD.play(['hero/'+G.ch+'/phalanx'])}catch(e){}return r}}
try{if(typeof setInterval=='function'&&typeof window!='undefined')setInterval(AUD.tick,400)}catch(e){}
