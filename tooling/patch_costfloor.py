# patch_costfloor (Ben, 2026-12-06, from the AI playtest): a card's cost can be cut by at most 1 below its printed cost.
# A 3 can go to 2, never 1; a 2 can go to 1, never 0. Upgrades, discounts and effects all respect it; taxes still add on top.
# "Free" casts (c.free) are a separate effect and stay free. The "Costs 1 less" upgrade is only offered once per card.
_oc("const cost=c=>{const b=D[c.id][1];return c.free?0:Math.max(0,(b&&c.rec?Math.max(1,b-c.rec.c):b)+ltx(c)+dcx(c)+ecx(c)+pcx(c)-(c.disc||0))}",
    "const cost=c=>{const b=D[c.id][1];if(c.free)return 0;const v=Math.max(0,(b&&c.rec?Math.max(1,b-c.rec.c):b)+ltx(c)+dcx(c)+ecx(c)+pcx(c)-(c.disc||0));return Math.max(v,b-1,0)}")
_oc("const base=sh([0,1,2,3,4].filter(i=>(i!=2||cost(c)>1)&&", "const base=sh([0,1,2,3,4].filter(i=>(i!=2||(D[c.id][1]>1&&!(c.rec&&c.rec.c)))&&")
_oc("const o=[];if(cost(c)>1)o.push(2);if(UPS[c.id])o.push(6);", "const o=[];if(D[c.id][1]>1&&!(c.rec&&c.rec.c))o.push(2);if(UPS[c.id])o.push(6);")
# hover glossary gaps found in the playtest audit
_oc("KWL={b:", "KWL={p:'Phalanx: +2 power while in defense form.',b:")
