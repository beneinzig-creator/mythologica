# patch_jotnar (Ben, 2026-12-25): the Jotnar were the easiest regular (77% player wins).
# - Both Avalanches out (they spent the winter their own giants grow from); a second Ice Spear and a third Frost Giant in
# - AI: piloting fixes from the traces, see the comments in the code. Offering freely to rush giants made it EASIER (77% vs 70%).
# - Hint: the winter deepens every turn (the text still said every other turn)
_JT_JS=r"""
/* ---- patch_jotnar ---- */
DK('The Jotnar',{d:'ithrl:3,rimew:4,hgnt:3,fgnt:3,icesp:2,wtithe:2',hint:'The winter deepens every turn; the giants grow in it, and the jötnar can cash it in for mana. While a Rime-Witch lives your army is weakened'});
/* how the AI pilots it (each rule fixes a mistake caught in the traces) */
{const A=AIDK.rwall,wit=e=>cr(e).filter(x=>x.id=='rimew').length;
 const canPlay=(e,no)=>e.hand.some(c=>c.id!=no&&cost(c)<=e.mana&&(D[c.id][2]!='C'||cr(e).length<AM())&&(()=>{const P=planScore(c);return P&&P.s>0})());
 /* a body played this turn isn't offered back (paying 1 for a Thrall and offering it for 1 just throws the card away) */
 A.nosick=1;
 /* with nothing else to cast, a spare Rime-Witch pays for a Frost Giant (the witches' -1/-0 doesn't stack) */
 Object.defineProperty(A,'fod',{get:()=>{try{if(wit(G.e)>1&&!canPlay(G.e))return['ithrl','rimew']}catch(x){}return['ithrl']}});
 /* one witch is enough: after that the Hill Giant is the better 2 mana */
 A.want=e=>wit(e)?['hgnt','fgnt']:['rimew','fgnt','hgnt'];
 /* army full: trade a Thrall or a spare witch up for a giant instead of ending the turn with mana unspent */
 A.always=e=>{if(cr(e).length<AM()||(e._fo||0)>=2)return 0;
  const f=cr(e).filter(x=>!x.sick&&(x.id=='ithrl'||x.id=='rimew'&&wit(e)>1)).sort((a,b)=>ev(a)-ev(b))[0];if(!f)return 0;
  const g=['fgnt','hgnt'].map(i=>e.hand.find(x=>x.id==i)).find(x=>x&&cost(x)<=e.mana+sv(f));if(!g)return 0;
  e._fo=(e._fo||0)+1;offer(e,f);G.eForce=g;return 1};
 /* Ice Spear: kill when it can; with nothing else to cast, wound their biggest (damage stays) instead of wasting the mana */
 /* busy: the Tithe asks what it could buy, which asks the Spear again */
 let busy=0;const sp=FOE.icesp,k0=sp.ai;sp.ai=(s,o)=>{const k=k0(s,o);if(k)return k;if(busy)return null;busy=1;let q;try{q=canPlay(s,'icesp')}finally{busy=0}if(q)return null;
  const T=fTop(fTg(o));return T&&ev(T)>=4?{s:1.5,t:T}:null};
 /* Winter's Tithe: not for a single mana while Hill Giants are out (each would lose +1/+1) */
 const ti=FOE.wtithe,t0=ti.ai;ti.ai=(s,o,c)=>fW3(s)<2&&cr(s).some(x=>x.id=='hgnt')?null:t0(s,o,c)}
"""
_a="const fod=cr(e).filter(x=>C.fod.includes(x.id)&&!x.risen&&aiSpare(C,x))"
assert out.count(_a)==1
out=out.replace(_a,"const _fd=C.fod,fod=cr(e).filter(x=>_fd.includes(x.id)&&!(C.nosick&&x.sick)&&!x.risen&&aiSpare(C,x))")
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_JT_JS+out[_i:]
