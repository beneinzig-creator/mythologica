# patch_ragedecay (Ben, 2026-12-07): Rage drops by 3 at the end of each of its owner's turns, instead of
# forgetting everything lost before the last turn (which made it fall from 8 to 0 after one quiet round).
# Life lost still adds to Rage as it happens (up to 9), and healing still lowers it unless the card says it doesn't.
# The drop happens at the END of your turn (when the opponent's turn starts), so life lost on their turn still makes you
# Wounded for your whole turn. (Dropping it at the start of your own turn was a nerf in sims: it cut Rage just before you attack.)
_oc("rgSync(s);s.prev=s.lost||0;s.lost=0;s.rage=Math.min(RAGE_MAX,s.prev)",
    "rgSync(s);s.prev=Math.min(RAGE_MAX,(s.prev||0)+(s.lost||0));s.lost=0;s.rage=s.prev;if(o&&(o===G.p||o===G.e)){rgSync(o);o.prev=Math.max(0,Math.min(RAGE_MAX,(o.prev||0)+(o.lost||0))-RAGE_DECAY);o.lost=0;o.rage=o.prev}")
_oc("Rage is the life you have lost since the start of your last turn (shown next to your life), so it builds while you bleed and fades a turn after you stop.",
    "Rage (shown next to your life) goes up by 1 for each life you lose, up to 9, and drops by 3 at the end of each of your turns.")
_oc("title=\"Rage is the life you lost since the start of your last turn. Healing lowers it (unless the card says it doesn't). At ${RAGE_W} you are Wounded; at ${RAGE_F} your Berserkers are in a Frenzy (+1/+0 and Bulldoze). It fades a turn after you stop bleeding.\"",
    "title=\"Rage goes up by 1 for each life you lose (up to 9) and drops by 3 at the end of each of your turns. Healing lowers it (unless the card says it doesn't). At ${RAGE_W} you are Wounded; at ${RAGE_F} your Berserkers are in a Frenzy (+1/+0 and Bulldoze).\"")
_oc("log('Your Rage fades to '+a+': life you lost before your last turn no longer counts.')",
    "log('Your Rage fades to '+a+' (it drops by 3 each turn).')")
# the "Rage fades" log line follows the drop to the opponent's turn start
_oc("if(s&&G&&s===G.p&&G.ch=='odin'&&typeof rgSync=='function'){rgSync(s);b=s.rage||0}", "if(s&&G&&s===G.e&&G.p&&G.ch=='odin'&&typeof rgSync=='function'){rgSync(G.p);b=G.p.rage||0}")
_oc("if(b!=null){rgSync(s);const a=s.rage||0;", "if(b!=null){rgSync(G.p);const a=G.p.rage||0;")
i = out.rindex("\n</script>")
out = out[:i] + "\nvar RAGE_DECAY=3;\n" + out[i:]
