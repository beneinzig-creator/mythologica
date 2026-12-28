# patch_stayopen (Ben, 2026-12-28): four victories open the way out of an act, but the fights left on the map stay. You can leave at once or
# keep fighting for as long as there is somebody to fight; every extra win pays like any other. Beating a foe still clears its double.
# Extra fights are as strong as the act's fourth: the strength table's next row belongs to the start of the next act, which is weaker.
def _so(a,b,n=1):
    global out
    assert out.count(a)==n,(out.count(a),a[:90]);out=out.replace(a,b)
_so("G.gift=1;G.act+=2;G.web.nodes.forEach(n=>{if(n.t=='fight'&&!n.cleared){n.cleared=1;n.neutral=1;n.closed=1}})}","G.gift=1;G.act+=2}")
_so("if(nd.t=='fight'&&!nd.cleared){if(G.fi>=FLOORS)return;G.rt","if(nd.t=='fight'&&!nd.cleared){G.rt")
_so("const FLOORS=4;","""const FLOORS=4;
const fiS=()=>Math.min(G.fi,FLOORS-1);/* how strong a regular or elite fight is: extra fights stay at the fourth's strength */
const vicN=()=>G.fi>FLOORS?FLOORS+'/'+FLOORS+' (+'+(G.fi-FLOORS)+' extra)':G.fi+'/'+FLOORS,fgtN=n=>n>FLOORS?'Extra fight '+(n-FLOORS):'Fight '+n+' of '+FLOORS;
""")
# strength
_so("scaleEnemy(G.e,G.boss?f.sc:G.fi+(G.a3?8:G.a2?4:0))","scaleEnemy(G.e,G.boss?f.sc:fiS()+(G.a3?8:G.a2?4:0))")
_so("if(f.sb&&G.fi>=4)","if(f.sb&&fiS()>=4)")
_so("((G.elt?CFAE:CFA)[G.ch]||{})[G.fi]","((G.elt?CFAE:CFA)[G.ch]||{})[fiS()]")
_so("(G.boss?BOSSX:sclOf(G.fi)[1])","(G.boss?BOSSX:sclOf(fiS())[1])")
# words
assert out.count("${G.fi}/${FLOORS}")>=4;out=out.replace("${G.fi}/${FLOORS}","${vicN()}")  # every screen that shows it; keep this patch after the ones that add screens
_so("'Fight '+(G.fi+1)+' of '+FLOORS","fgtN(G.fi+1)",2)
_so("(o.fight>FLOORS?'boss fight':'fight '+o.fight+' of '+FLOORS)","(G.boss?'boss fight':fgtN(o.fight).toLowerCase())")
_so("Spend your action points first, then offer your four victory points there.","Spend your action points first, then offer your four victory points there. The other fights stay open: <b>leave now, or keep fighting</b> for more rewards.")
_so("return G.fi>=FLOORS-1?'You must win your last fight yourself.'","return G.fi>=FLOORS?'You already have the victories you need.':G.fi>=FLOORS-1?'You must win your last fight yourself.'")
_so("if(n.closed)return`<b>${o.n}</b><br>The way is closed. Four victories are enough: return to the altar where you set out.`;","")
# a run saved under the old rule gets its closed fights back
_so("const Wb=G.web,N=Wb.nodes,cu=N[G.pos],p=G.p,","const Wb=G.web,N=Wb.nodes,cu=N[G.pos],p=G.p;N.forEach(n=>{if(n.closed)n.closed=n.cleared=n.neutral=0});const ")
