# patch_unblock (Ben, 2026-12-29): a block can be taken back. Click an army member that is blocking and it stops blocking; it stays picked, so the next
# attacker you click is blocked instead. Click a picked one again to put it down. Before, a blocker could only be moved to another attacker. Test: ut97_unblock.js.
def _ub(a,b):
    global out
    assert out.count(a)==1,(out.count(a),a[:80]);out=out.replace(a,b)
_ub("if(G.phase=='blockP'){if(c.tap)return msg('Tapped.');","if(G.phase=='blockP'){if(blkOff(c.u)){G.blk=c.u;return msg(D[c.id][0]+' stops blocking. Click an attacker if it should block that one instead.')}if(G.blk==c.u){G.blk=0;return msg('Click your army member, then the attacker to block.')}if(c.tap)return msg('Tapped.');")
_ub("const C=G.cmb;C.bx=C.bx||{};for(const q in C.blk)if(C.blk[q]==b.u){if(C.bx[q]){C.blk[q]=C.bx[q];delete C.bx[q]}else delete C.blk[q]}for(const q in C.bx)if(C.bx[q]==b.u)delete C.bx[q];",
    "const C=G.cmb;C.bx=C.bx||{};blkOff(b.u);")
# takes an army member off whatever it blocks; the second blocker of a double block moves up. True if it was blocking
_ub("function hd0(z){","function blkOff(u){const C=G.cmb;let r=false;if(!C)return r;const X=C.bx||{};for(const q in C.blk)if(C.blk[q]==u){r=true;if(X[q]){C.blk[q]=X[q];delete X[q]}else delete C.blk[q]}for(const q in X)if(X[q]==u){r=true;delete X[q]}return r}\nfunction hd0(z){")
