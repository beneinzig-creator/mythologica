// Audit-only bot extension (loaded after bot.js inside the sim; the game is unchanged).
// For cards listed in FBIDS the stock bot has no plan, so it never casts them. This gives them a generic plan
// based on the card's own wording:
//  - plain stat buffs that last "until end of turn" are left to the combat-trick logic in bot2.js (not cast in the main phase);
//  - harmful effects (deal damage, destroy, tap, -X/-X, return/bounce, Sunder/Erase an opposing member) target the most valuable opposing member;
//  - helpful effects (gets +X/+Y permanently, Inscribe, restore, Ward) target the most valuable own member;
//  - costs paid with your own member (offer, sacrifice, shuffle/return/Sunder "you control") target the least valuable own member;
//  - untargeted cards are cast when affordable; items and modifiers only once.
var FBSET=new Set((typeof FBIDS!=='undefined'?FBIDS:[]));
function fbText(id){return(((typeof ETX!=='undefined'&&ETX[id])||D[id][6]||'')+'').toLowerCase()}
var _planFB=plan;plan=function(c){const r=_planFB(c);if(r||!FBSET.has(c.id))return r;const d=D[c.id],p=G.p,e=G.e;
 if(d[2]=='C')return r;
 if(typeof trickOf=='function'&&trickOf(c))return null;               // combat trick: bot2.js casts it during combat
 if((d[2]=='E'||d[2]=='A')&&p.bf.some(x=>x.id==c.id))return null;
 const tx=fbText(c.id),code=TS[c.id];
 if(/until end of turn/.test(tx)&&!/target/.test(tx)&&cr(p).filter(canAtk).length<2)return null; // mass pump with nobody to pump
 if(!code)return {};
 const own=p.bf.filter(x=>{try{return tsOk(code,x,'p')}catch(_){return false}}),opp=e.bf.filter(x=>{try{return tsOk(code,x,'e')&&!has(x,'w')}catch(_){return false}});
 const vv=x=>isC(x)?val(x):5,hi=L=>L.slice().sort((a,b)=>vv(b)-vv(a))[0],lo=L=>L.slice().sort((a,b)=>vv(a)-vv(b))[0];
 const cost_=/\b(offer|sacrifice)\b/.test(tx)||/(shuffle|return|sunder) target army member you control/.test(tx);
 const harm=/\b(deal|destroy|tap|loses|erase|-\d+\/-\d+)\b/.test(tx)||/return target (creature|army member)(?! you control)/.test(tx)||/sunder target (opposing )?army member(?! you control)/.test(tx)||/opposing|opponent's/.test(tx);
 if(cost_){const t=lo(cr(p).filter(x=>own.includes(x)));if(!t||cr(p).length<2&&/offer|sacrifice/.test(tx))return null;return {t:'p:'+t.u}}
 if(harm){if(opp.length)return {t:'e:'+hi(opp).u};return null}
 if(own.length)return {t:'p:'+hi(own).u};return null};
