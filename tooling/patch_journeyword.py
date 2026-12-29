# patch_journeyword (Ben, 2026-12-29): the game says "journey", never "run". Runs last, over the finished page, so every patch is covered:
# new texts may be written either way. Only the noun is changed ("the wolf runs free" and the card Hit and Run stay). Test: ut98_journeyword.js.
import re as _rj
def _jw(a,b,n=1):
    global out
    assert out.count(a)>=n,('patch_journeyword',out.count(a),a);out=out.replace(a,b)
# sentences that would read badly word for word
_jw("A run is a journey through your","Your journey leads through your")
_jw("A run is a journey in <b>three acts</b>","Your journey has <b>three acts</b>")
_jw("'A run'","'Your journey'",3)
_jw("to win the run","to complete the journey")
_jw("The War in Heaven is over, and your journey ends. You have won the run.","The War in Heaven is over. Your journey is complete.")
# the rest
JWB=r"\b([Tt]he|[Tt]his|[Ee]very|[Ee]ach|[Aa]|[Yy]our|[Nn]ew|[Ss]aved|[Cc]urrent|[Nn]ormal|[Cc]ontinue|[Ee]nd|[Cc]opy|[Dd]uring|[Bb]est)( |&nbsp;)"
out=_rj.sub(JWB+r"run(s?)\b(?![\w$(=\[])",lambda m:m[1]+m[2]+'journey'+m[3],out)
out=_rj.sub(r"\bRun (report|results)\b",r"Journey \1",out)
out=out.replace("RUN REPORT","JOURNEY REPORT")
