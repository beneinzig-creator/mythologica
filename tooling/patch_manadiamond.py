# patch_manadiamond (Dec 2026, Ben: "the symbol we have right now for mana, that like blue cup thing, just get rid of
# that entirely and just use a regular diamond ... Just use that all the time.")
# The ◆ in card and log text was swapped for each hero's mana picture (Odysseus' gold drop, Thoth's blue jug, ...).
# Drop ◆ from every hero's icon map so it always stays the plain ◆ glyph. The mana jar by the portrait is unchanged.
_o=",ICH={ody:"
assert out.count(_o)==1,out.count(_o)
out=out.replace(_o,",_ICDM=(()=>{for(const m of [ICM,ICMO,ICMW,ICMT,ICMX])delete m['◆'];return 1})()"+_o)
