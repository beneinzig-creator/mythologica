# v127 (patch_thnames): Thoth rework, the rules hooks that live outside thoth.js.
# Rules (thoth.js): Sunder splits evenly (Spirit = all power, 1 health, can't block; Body = 1 power, all health,
# can't attack); the keywords and "when it dies" abilities go into a Name item in the OWNER's items; Names are worn
# like amulets (attach ◆1); a Name is lost when its wearer leaves; Reunite puts an unattached Name back on (or the Akh
# comes back Nameless); only Thoth speaks Names, from the items row, once a turn. The Recorder/Foresee cards became
# the Names archetype (thoth_cards.js), with three new amulet cards.
# Here: the enemy attaches its Names (early for valuable ones, otherwise with mana left after its plays), and Sunder
# cards refuse an army that is full with a popup instead of fizzling.
def _oc(o, n):
    global out
    assert out.count(o) == 1, (out.count(o), o[:60]); out = out.replace(o, n)
_oc("foreIn();G.msg=e.nm+' takes its turn…';", "foreIn();try{thEnemyWear(e,1)}catch(e2){}G.msg=e.nm+' takes its turn…';")
_oc("/* stances */", "try{if(thEnemyWear(e,0)){render()}}catch(e2){}\n/* stances */")
_oc("function cast(c,t){const p=G.p,d=D[c.id];",
    "function cast(c,t){const p=G.p,d=D[c.id];if(typeof SUNT!='undefined'&&p&&p.hand.includes(c)){if(SUNT[c.id]&&t&&typeof t=='object'&&isC(t)&&!t.part&&!sunRoom(t)){G.mode=0;return msg(SUNFULL)}if(SUNA[c.id]&&G.e&&cr(G.e).length>=AM()){G.mode=0;return msg(SUNFULL)}}")
i = out.rindex("\n</script>")
out = out[:i] + "\n/* ===== v127 Thoth rework: Sunder cards that check for room ===== */\nconst SUNT={tsun:1,dcut:1,dpart:1,dammit:1},SUNA={dsever:1,dsplit:1};\n" + out[i:]
