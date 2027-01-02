# patch_bigmap (Ben, 2026-12-26; rings of 7, 9 and 10 since Dec 31): 26 places plus the starting point on every act map. What lies where is
# dealt by evDeal in patch_events.py. MKTN=0 (sims) leaves both markets on the map but already used up.
# The land itself (three times the ground, fog of war) lives in map3d/relief.js and map3d/view.js.
def _bm(a,b):
    global out
    assert out.count(a)==1,(out.count(a),a[:80]);out=out.replace(a,b)
_bm('[[5,112],[8,215],[11,310]].forEach(([n,r])=>','[[7,120],[9,218],[10,312]].forEach(([n,r])=>')
_bm('for(let tr=0;tr<80;tr++){const N=','for(let tr=0;tr<4000;tr++){const N=')
_bm("function mktAdd(W){try{if(!W||!W.nodes||!MKTN)return W;","function mktAdd(W){try{if(!W||!W.nodes||!MKTN||W.nodes.some(n=>n.t=='market'))return W;")
# every realm deals the same foe and the same kind of place far apart now, the markets too
_bm("try{if(typeof RLM!='function'||!/^(ody|odin|wukong)$/.test(RLM()))return w;const N=w.nodes,","try{const N=w.nodes,")
_bm("['camp','craft','altar'].includes(n.t)),'t']]){const near","['camp','craft','altar','market'].includes(n.t)),'t']]){const near")
# but only within its own ring, or the odds in evDeal would be lost
_bm("if(x===y)continue;const q=near","if(x===y||key=='t'&&evRing(a)!=evRing(b))continue;const q=near")
