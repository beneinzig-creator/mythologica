// sim-only: per-fight enemy AI stats (plays, offers, held cards, unspent mana, army, attack hold-backs)
var AIS=null;function AIS_RESET(){AIS={pl:{},of:{},hd:{},t:0,mn:0,ar:0,ad:0,hb:0,ua:0,ra:0}}
var _aisHk=()=>{if(G&&G.log&&!G.log.aish){G.log.aish=1;const L=G.log;L.push=function(m){try{if(AIS&&typeof m=='string'&&!/^You /.test(m)){let r=m.match(/ plays (.*?)\.?$/);if(r){const k=r[1].replace(/ \(.*$/,'');AIS.pl[k]=(AIS.pl[k]||0)+1}r=m.match(/ offers (.*?) \(/);if(r&&!/You offer/.test(m))AIS.of[r[1]]=(AIS.of[r[1]]||0)+1}}catch(e){}return Array.prototype.push.call(this,m)}}};
{const _x=endE;endE=function(){_aisHk();try{if(AIS&&G.e&&!G.boss&&1||AIS){AIS.t++;AIS.mn+=G.e.mana||0;AIS.ar+=cr(G.e).length;G.e.hand.forEach(c=>{const n=D[c.id]?D[c.id][0]:c.id;AIS.hd[n]=(AIS.hd[n]||0)+1})}}catch(e){}return _x.apply(this,arguments)}}
{const _a=attackPlan;attackPlan=function(e,p){const r=_a.apply(this,arguments);try{if(AIS&&e===G.e){const rd=cr(e).filter(canAtk).filter(c=>pwr(c)>0).length,n=r&&r.S?r.S.length:0;AIS.ad++;AIS.ra+=rd;AIS.ua+=n;if(rd>0&&n==0)AIS.hb++}}catch(x){}return r}}
{const _t=thEnd;thEnd=function(){_aisHk();return _t.apply(this,arguments)}}
{const _s=startP;startP=function(){_aisHk();return _s.apply(this,arguments)}}
