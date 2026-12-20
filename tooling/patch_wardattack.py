# patch_wardattack (Ben, 2026-12-20): Ward stops opposing spells and abilities, not attacks.
# A tapped army member with Ward can be attacked like any other, by either side. Spells, abilities and
# "when it enters" effects still cannot target it.
def _wa(a,b):
    global out
    assert out.count(a)==1,(a[:70],out.count(a))
    out=out.replace(a,b)
# the shared attack-target check (the AI's plan and the launch of your attack)
_wa("const canHit=(a,T)=>isC(T)&&T.tap&&!has(T,'w')&&(!has(T,'f')||has(a,'f'));","const canHit=(a,T)=>isC(T)&&T.tap&&(!has(T,'f')||has(a,'f'));")
# clicking a tapped enemy to aim an attacker at it
_wa("if(has(T,'w'))return msg('Warded: it cannot be targeted.');if(has(T,'f')&&!has(A,'f'))","if(has(T,'f')&&!has(A,'f'))")
# the keyword's text (card hover and glossary both read it)
_wa("w:'Ward: opposing spells, abilities and attacks cannot target it.'","w:'Ward: opposing spells and abilities cannot target it. It can still be attacked while tapped.'")
