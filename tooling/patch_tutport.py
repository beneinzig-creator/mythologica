# patch_tutport: an opponent with no painted portrait (the tutorial training camps) no longer shows the emoji face in the
# top-left circle. It shows a crop of its own fight background instead, aimed at something recognisable in each
# tutorial ground (Odysseus's helmeted dummies, Odin's shields, Wukong's banners, Thoth's targets).
out=rep(out,"""else{img.style.backgroundImage='none';const B=ffDef();ic.textContent=(B&&B.ic)||'⚔'}""",
"""else{const sc=(getComputedStyle(document.body,'::before').backgroundImage.match(/url\\(["']?([^"')]*\\/scenes\\/([^"'/)]+)\\.(?:jpg|webp|png))/)||[]);
  if(sc[1]){const h=({s_tut_ground:[9,40,.42],s_odin_tut_ground:[86,47,.42],s_wk_tut_ground:[91,30,.45],s_th_tut_ground:[84,46,.4]})[sc[2]]||[50,50,.6],x=h[0]/100,y=h[1]/100,s=h[2],kx=1.5/s,ky=1/s;
   d.classList.add('pm');img.style.backgroundImage='url('+sc[1]+')';img.style.backgroundSize=(kx*100).toFixed(1)+'% auto';
   img.style.backgroundPosition=Math.max(0,Math.min(100,(x*kx-.5)/(kx-1)*100)).toFixed(1)+'% '+Math.max(0,Math.min(100,(y*ky-.5)/(ky-1)*100)).toFixed(1)+'%';ic.textContent=''}
  else{img.style.backgroundImage='none';const B=ffDef();ic.textContent=(B&&B.ic)||'⚔'}}""")
