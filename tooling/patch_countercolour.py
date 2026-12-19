# patch_countercolour (Ben, 2026-12-19: "after we did the stacking of them, now all the counters are just like a default
# gray counter"). Every trump already loads its own coin (patch_counterstacks), but an empty pile (count 0, which is
# most trumps at the start of a fight) drew its one placeholder coin desaturated and darkened, so all fourteen kinds
# looked like the same grey disc. The empty coin now keeps its own metal and colours and is only faded a little, so
# you can tell Thoth's gold from Wukong's bronze or the Act III red even before the first counter lands.
out = rep(out, "'.cd .ar>.trn.tst.t0>img{opacity:.38;filter:grayscale(.85) brightness(.8)}'",
    "'.cd .ar>.trn.tst.t0>img{opacity:.6}'")
