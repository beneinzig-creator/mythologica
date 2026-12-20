/* sim-only: Shades blood use, Tiresias draws, and the Shades' hand/pit/deck at the end of each of their turns (the last one = how they died) */
{const _d=shDrink;shDrink=function(s,c,n){const r=_d.apply(this,arguments);try{if(r&&AIS&&s===G.e){const B=AIS.bd=AIS.bd||{};B[c.id]=(B[c.id]||0)+r;const N=AIS.dn=AIS.dn||{};N[c.id]=(N[c.id]||0)+1;if(c.id=='tiresias'){const X=AIS.tx=AIS.tx||{};X[r]=(X[r]||0)+1}}}catch(e){}return r}}
{const _x=endE;endE=function(){const r=_x.apply(this,arguments);try{if(AIS&&G.e){AIS.hE=G.e.hand.length;AIS.bE=shBlood(G.e);AIS.dE=G.e.deck.length;AIS.hI=G.e.hand.map(c=>c.id);AIS.aE=cr(G.e).length;AIS.aM=AM();AIS.mE=G.e.mana;
 AIS.dry=AIS.dry||{};for(const c of cr(G.e)){const K=DRINK[c.id];if(K&&!c.drunk&&!c.tap&&shBlood(G.e)<K.n)AIS.dry[c.id]=(AIS.dry[c.id]||0)+1}
 {const t=cr(G.e).find(x=>isId(x,'tantal'));if(t){AIS.tz=Math.max(AIS.tz||0,pwr(t));AIS.tt=(AIS.tt||0)+1}}AIS.hs=(AIS.hs||0)+G.e.hand.length;AIS.ne=(AIS.ne||0)+1}}catch(e){}return r}}
