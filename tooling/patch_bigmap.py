# patch_bigmap (Ben, 2026-12-26): 25 places plus the starting point on every act map: 12 regular fights (each of the realm's 6 foes exactly
# twice; Act III has 10, so 2 of them twice), 2 elites, 2 markets, 3 altars, 3 crafting tables, 3 campfires. The markets are dealt with
# the rest instead of being squeezed into a gap afterwards. MKTN=0 (sims) leaves both markets on the map but already used up.
# The land itself (three times the ground, fog of war) lives in map3d/relief.js and map3d/view.js.
def _bm(a,b):
    global out
    assert out.count(a)==1,(out.count(a),a[:80]);out=out.replace(a,b)
_bm('[[5,112],[8,215],[11,310]].forEach(([n,r])=>','[[5,112],[8,215],[12,310]].forEach(([n,r])=>')
_bm('ops=[];while(ops.length<15)ops.push(...sh(EN.map((x,i)=>i)));','ops=[];while(ops.length<14)ops.push(...sh(EN.map((x,i)=>i)));')
_bm("if(k<15){n.t='fight';n.o=ops[k]}else n.t=['camp','craft','altar'][Math.floor((k-15)/3)];n.used={}});","if(k<14){n.t='fight';n.o=ops[k]}else n.t=['camp','camp','camp','craft','craft','craft','altar','altar','altar','market','market'][k-14];n.used={};if(n.t=='market'&&!MKTN)n.done=1});")
_bm('sh(ids.slice(0,15)).slice(0,el.length).forEach((x,j)=>{N[x].el=el[j]+1;N[x].o=100+el[j]})','ids.slice(12,14).slice(0,el.length).forEach((x,j)=>{N[x].el=el[j]+1;N[x].o=100+el[j]})')
_bm("function mktAdd(W){try{if(!W||!W.nodes||!MKTN)return W;","function mktAdd(W){try{if(!W||!W.nodes||!MKTN||W.nodes.some(n=>n.t=='market'))return W;")
# every realm deals the same foe and the same kind of place far apart now, the markets too
_bm("try{if(typeof RLM!='function'||!/^(ody|odin|wukong)$/.test(RLM()))return w;const N=w.nodes,","try{const N=w.nodes,")
_bm("['camp','craft','altar'].includes(n.t)),'t']]){const near","['camp','craft','altar','market'].includes(n.t)),'t']]){const near")
