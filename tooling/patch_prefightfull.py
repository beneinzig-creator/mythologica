# patch_prefightfull (Ben, 2026-12-07): the pre-fight screen goes back to the full-screen painting.
# "The screen used to be like the buttons overlaid the background, but now they're off to the side, and there's a lot of
# blurred background with the picture to the left ... making those screens full screen without that blurriness on the
# sides and spacing the buttons out properly so they don't overlap the images."
# - The foe's painting fills the whole window again (cover), with no blurred copy around it and no inset picture.
#   It is pinned to the top edge, so on a wide window only the bottom is cropped and a head near the top of the
#   painting (Sobek's) is never cut off (the reason patch_foefix shrank it in the first place).
# - The text sits in a band along the bottom over a soft dark gradient, split to the two corners so the middle of the
#   painting, where the figure stands, stays clear: what kind of foe, its name and its hint on the left; its trump,
#   Details and Click to begin on the right. Same buttons and text as before (patch_foefix part 6).
# - Foes with no painting (tutorial camps) keep the centred card they always had.

# no more fitting the painting beside the text (patch_foefix's fxFit picked "side" or "stacked" per window)
out = rep(out, "if(fig)fxFit(o);SFX.play(boss?'gong':'stamp');", "SFX.play(boss?'gong':'stamp');")

_CSSPF = (
    'html #fxin.fig{display:block;padding:0;background-size:cover;background-position:center top;background-repeat:no-repeat}'
    # the blurred backdrop and the inset painting go
    'html #fxin.fig::after{content:none}'
    # a soft dark band along the bottom (and a touch on the left behind the name) keeps the text readable
    'html #fxin.fig::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;-webkit-backdrop-filter:none;backdrop-filter:none;'
    'background:linear-gradient(0deg,#000000eb 0,#000000c4 17%,#00000066 36%,#0000 56%),'
    'radial-gradient(ellipse 60% 55% at 0% 100%,#000000a6,#0000 100%),radial-gradient(ellipse 40% 45% at 100% 100%,#00000080,#0000 100%)}'
    # the text: a band along the bottom, left column (kind, name, hint) and right column (trump, buttons)
    'html #fxin.fig .fxin-in{position:absolute;left:0;right:0;bottom:0;width:auto;max-width:none;box-sizing:border-box;margin:0;'
    'display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:clamp(16px,4vw,60px);row-gap:0;align-items:end;text-align:left;'
    'padding:0 clamp(16px,4vw,56px) clamp(12px,4.5vh,40px);background:none;border-radius:0}'
    'html #fxin.fig .fxin-ic{display:none}'
    'html #fxin.fig .fxin-k{grid-column:1;grid-row:1;margin:0;justify-self:start}'
    'html #fxin.fig .fxin-n{grid-column:1;grid-row:2;margin:clamp(2px,.8vh,8px) 0 0;justify-self:start;text-align:left;'
    'font-size:clamp(22px,min(4vw,7.5vh),54px);line-height:1.05}'
    'html #fxin.fig .fxin-in>.fxin-h{grid-column:1;grid-row:3;margin:clamp(4px,1.2vh,12px) 0 0;max-width:min(36em,52vw);text-align:left;'
    'font-size:clamp(12px,calc(1.1vh + 6px),17px);line-height:1.35}'
    'html #fxin.fig .fxin-t{grid-column:2;grid-row:1/3;align-self:end;justify-self:end;margin:0 0 clamp(8px,1.8vh,16px);'
    'font-size:clamp(13px,2.6vh,20px);padding:clamp(3px,.8vh,6px) clamp(10px,1.8vh,18px)}'
    'html #fxin.fig .fxin-t span{font-size:clamp(8px,1.4vh,11px)}'
    'html #fxin.fig .fxin-b{grid-column:2;grid-row:3;align-self:end;justify-self:end;margin:0;flex-wrap:nowrap;justify-content:flex-end;gap:clamp(12px,2vw,22px)}'
    # the lore panel stays centred over everything
    'html #fxin.fig.det .fxin-l{grid-column:auto;grid-row:auto}'
)
out = rep(out, "#fxin.fig .fxin-ic{font-size:0;filter:none}", "#fxin.fig .fxin-ic{font-size:0;filter:none}" + _CSSPF)
