# patch_bosspsplit (Dec 2026, Ben): the boss choice after the altar offering becomes a split screen. Each of the two
# bosses gets half the screen, filled with its pre-fight painting (art/game/figures/<FIG id>.webp, the same picture
# the pre-fight screen uses), split by a gold seam with an "OR" coin. Name, trump and a Face button sit at the
# bottom of each half over a dark fade. On a pointer device the half under the mouse brightens, the other dims and
# the hovered boss's lore appears. Phones (html.ph, always landscape) and short screens keep the halves side by side with smaller
# text and no lore; tall narrow screens such as a portrait tablet stack the halves top and bottom. The whole half is clickable (data-b="bpick<i>"), as is its button.
out = out[:out.rindex("</script>")] + r"""
try{renderBossp=function(){
 if(!document.getElementById('bsxcss')){const s=document.createElement('style');s.id='bsxcss';s.textContent=`
.bsx{position:fixed;inset:0;display:flex;z-index:5;background:#000}
.bsx .hf{position:relative;flex:1 1 0;overflow:hidden;cursor:pointer;min-width:0;min-height:0}
.bsx .hf .bg{position:absolute;inset:0;background-size:cover;background-position:center 30%;filter:brightness(.85);transition:filter .45s ease,transform 6s ease}
.bsx .hf::after{content:'';position:absolute;inset:0;background:linear-gradient(to bottom,#000a 0%,#0000 22%,#0000 42%,#000d 72%,#000f 100%);pointer-events:none}
@media (hover:hover){.bsx .hf:hover .bg{filter:brightness(1.05) saturate(1.1);transform:scale(1.04)}.bsx:hover .hf:not(:hover) .bg{filter:brightness(.5) saturate(.7)}.bsx .hf:hover .blr{opacity:.88;max-height:220px}}
.bsx .seam{position:absolute;top:0;bottom:0;left:50%;width:2px;transform:translateX(-1px);background:linear-gradient(#d8b45a00,#d8b45a 20%,#d8b45a 80%,#d8b45a00);z-index:3;pointer-events:none}
.bsx .vs{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:4;width:54px;height:54px;border-radius:50%;background:#0b1820;border:2px solid #d8b45a;display:grid;place-items:center;font-weight:600;font-size:17px;color:#e8c870;letter-spacing:.05em;box-shadow:0 0 24px #000;pointer-events:none}
.bsx .hd{position:absolute;top:0;left:0;right:0;z-index:4;text-align:center;padding:18px 10px 0;pointer-events:none}
.bsx .hd .ovt{font-size:28px;text-shadow:0 2px 10px #000}
.bsx .hd .dsub{font-size:15px;opacity:.9;text-shadow:0 1px 6px #000}
.bsx .btx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:0 7% 26px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;color:#efe6cf;background:none;border:0;box-shadow:none}
.bsx .nm2{font-size:27px;letter-spacing:.04em;color:#f2d68a;text-shadow:0 2px 10px #000}
.bsx .btr{font-size:14px;line-height:1.4;max-width:440px;text-shadow:0 1px 4px #000}
.bsx .btr b{color:#f2d68a}
.bsx .blr{font-style:italic;font-size:13px;line-height:1.38;opacity:0;max-height:0;overflow:hidden;max-width:440px;transition:opacity .4s,max-height .45s;text-shadow:0 1px 4px #000}
@media (max-aspect-ratio:4/5){.bsx{flex-direction:column}.bsx .seam{top:50%;bottom:auto;left:0;right:0;width:auto;height:2px;transform:translateY(-1px);background:linear-gradient(90deg,#d8b45a00,#d8b45a 20%,#d8b45a 80%,#d8b45a00)}}
html.ph .bsx .vs{width:40px;height:40px;font-size:13px}
html.ph .bsx .hd{padding-top:8px}html.ph .bsx .hd .ovt{font-size:20px}html.ph .bsx .hd .dsub{font-size:12px}
html.ph .bsx .btx{padding:0 5% 10px;gap:4px}html.ph .bsx .nm2{font-size:18px}html.ph .bsx .btr{font-size:11px;line-height:1.3}
html.ph .bsx .blr{display:none}html.ph .bsx .b{min-height:30px;font-size:12px}
@media (max-height:520px){.bsx .vs{width:40px;height:40px;font-size:13px}.bsx .hd{padding-top:8px}.bsx .hd .ovt{font-size:20px}.bsx .hd .dsub{font-size:12px}.bsx .btx{padding:0 5% 10px;gap:4px}.bsx .nm2{font-size:18px}.bsx .btr{font-size:11px;line-height:1.3}.bsx .blr{display:none}.bsx .b{min-height:30px;font-size:12px}}
`;document.head.appendChild(s)}
 if(G.bs&&G.bs.length>2)G.bs=sh(G.bs.slice()).slice(0,2);
 const B=G.bs.map(i=>BOSS[i]),fg=b=>{let f='';try{f=FIG[b.n]||''}catch(e){}if(!f){try{f=(SCN[b.n]||{}).id||''}catch(e){}}return f};
 const tr=b=>{const t=b.trump&&D[b.trump];return t?'<b>'+t[0]+':</b> '+t[6]:''};
 document.getElementById('app').innerHTML=`<div class="bsx">${B.map((b,k)=>{const f=fg(b);return `<div class="hf" data-b="bpick${G.bs[k]}"><div class="bg"${f?` style="background-image:url(art/game/figures/${f}.webp)"`:''}></div><div class="btx"><div class="nm2">${b.n}</div><div class="btr">${tr(b)}</div><div class="blr">${b.lore||''}</div><button class="b" data-b="bpick${G.bs[k]}">Face ${b.n.split(',')[0]}</button></div></div>`}).join('')}<div class="seam"></div><div class="vs">OR</div><div class="hd"><div class="ovt">${G.a3?'Two generals answer':'Two guardians answer'}</div><div class="dsub">Choose which one to face.</div></div></div>`}}catch(e){}
</script>""" + out[out.rindex("</script>")+9:]
