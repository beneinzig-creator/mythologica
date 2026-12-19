// Does the foe portrait laugh (happy mood/sound) when the player offers an army member or pays blood price?
import {launch} from './cdp.mjs';import fs from 'node:fs';
const D=new URL('.',import.meta.url).pathname;
const b=await launch({url:'file://'+D+'../../../index.html',prof:D+'prof-off',port:9336});
await new Promise(r=>setTimeout(r,2500));
await b.ev('(0,eval)('+JSON.stringify(fs.readFileSync(D+'../../bot.js','utf8'))+');(0,eval)('+JSON.stringify(fs.readFileSync(D+'driver.js','utf8'))+');1');
const H=process.env.HERO||'ody';
await b.ev(`(setChar('${H}'),newRun(),(()=>{let n=0;while(G.phase=='draft'&&n++<40)botDraft();return G.phase})())`);
b.ev(`DRV([${process.env.OPPS||'0'}])`).catch(()=>{});
for(let i=0;i<60;i++){await new Promise(r=>setTimeout(r,1000));if(await b.ev(`!!(G.e&&G.turn&&G.phase=='main'&&typeof JU!='undefined'&&JU.el)`))break}
await b.ev(`window.DRVSTOP=1;1`);
const r=await b.ev(`new Promise(res=>{const L=[];const m0=AUD.mood;AUD.mood=function(m,s){L.push(m+(s?'(still)':''));return m0.apply(this,arguments)};
 let c=G.p.bf.find(isC);if(!c){const z=[...G.p.hand,...G.p.deck].find(isC);if(z){[G.p.hand,G.p.deck].forEach(a=>{const i=a.indexOf(z);if(i>=0)a.splice(i,1)});Object.assign(z,{sick:0,tap:0,dmg:0});G.p.bf.push(z);c=z}}L.push('card '+(c&&D[c.id][0]));render();
 setTimeout(()=>{L.push('--offer--');try{offer(G.p,c)}catch(e){L.push('err '+e.message)}render();
  setTimeout(()=>{L.push('--bloodprice--');try{if(G.ch=='odin'){G.p.bp=0;const a=[G.p.life,G.e.life];bloodPrice();render();L.push('life '+a+' -> '+[G.p.life,G.e.life]+' log:'+G.log.slice(-2).join('|'))}}catch(e){L.push('err '+e.message)}
   setTimeout(()=>res(L.join(' ')),2200)},2200)},800)})`);
console.log(H,'moods:',r);b.close();process.exit(0);
