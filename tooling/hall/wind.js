/* GPU layer: draws one painted layer with wind. Each region bends from its anchor (where the branch grows)
   and its leaves flutter with noise; the sky layer also gets a flowing aurora. */
window.WindLayer=function(canvas,src,opt){
 const gl=canvas.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true,alpha:true,antialias:false});
 const R=(opt.regions||[]).slice(0,6);
 const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0,1);}';
 const FS=`precision highp float;varying vec2 v;uniform sampler2D tx,au;uniform float t,wd,ca,ia,py,aon;uniform vec4 rr[6];uniform vec4 ra[6];
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){
  // cover-fit the image into the canvas (like object-fit:cover; py = vertical anchor)
  vec2 u=v;float k=ca/ia;if(k>1.){u.y=(u.y-py)/k+py;}else{u.x=(u.x-.5)*k+.5;}
  vec2 sp=u;   // where to sample: every region rotates its pixels rigidly about its anchor, more toward the tips (a bend, never a ripple)
  for(int i=0;i<6;i++){vec4 r=rr[i];vec4 a=ra[i];if(r.z<=r.x)continue;
   float e=smoothstep(r.x,r.x+.05,u.x)*smoothstep(r.z,r.z-.05,u.x)*smoothstep(r.y,r.y+.05,u.y)*smoothstep(r.w,r.w-.05,u.y);
   vec2 rel=(u-a.xy)*vec2(ia,1.);float L=length(vec2(r.z-r.x,r.w-r.y)*vec2(ia,1.));float s=clamp(length(rel)/L,0.,1.);
   float g=wd+.3*sin(t*1.7-s*3.)*(.6+.4*sin(t*.31));             // the gust, plus a wave that travels out along the branch
   float ang=a.z*g*s*e;                                            // radians: the further from the anchor, the more it bends
   float cs=cos(-ang),sn=sin(-ang);vec2 rr2=vec2(rel.x*cs-rel.y*sn,rel.x*sn+rel.y*cs);
   // light parts (flowers, leaf clusters, moss) bob a little on their own; the phase field is smooth and fixed, so clusters move, nothing warps
   float ph1=n(u*7.)*6.283,ph2=n(u*7.+13.)*6.283;
   vec2 bob=a.w*s*s*e*vec2(sin(t*2.2+ph1)*(.6+.4*g),cos(t*1.8+ph2)*.6);
   sp+=(rr2-rel)/vec2(ia,1.)-bob;}
  vec4 c=texture2D(tx,clamp(sp,0.,1.));
  if(aon>0.){ // aurora: curtains wave sideways and up and down, light runs along them, green turns to violet and back
   vec2 q=(u-vec2(.13,-.03))/vec2(.62,.46);
   if(q.x>-.05&&q.x<1.05&&q.y>-.05&&q.y<1.1){
    float wv=.05*sin(q.x*7.+t*1.1)+.025*sin(q.x*19.-t*1.9)+.012*sin(q.x*41.+t*3.1);
    vec2 s=vec2(q.x+.015*sin(q.y*6.+t*.9),q.y+wv);
    vec4 A=texture2D(au,clamp(s,0.,1.));
    float band=.55+.45*sin(q.x*16.-t*2.2)*sin(q.x*5.+t*.7);float pul=.75+.25*sin(t*.8);
    vec3 col=A.rgb*mix(vec3(1.),vec3(1.3,.7,1.4),.5+.5*sin(t*.35+q.x*3.));
    float edge=smoothstep(0.,.16,q.x)*smoothstep(1.,.84,q.x)*smoothstep(1.08,.75,q.y);c.rgb+=col*A.a*band*pul*aon*1.15*edge;}}
  gl_FragColor=c;}`;
 const sh=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n);
 const tex=(img,unit)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return x};
 const load=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
 let ready=false,ia=1.5;
 const p=Promise.all([load(src),opt.aurora?load(opt.aurora):null]).then(([i,a])=>{ia=i.width/i.height;tex(i,0);gl.uniform1i(U('tx'),0);
  if(a){tex(a,1);gl.uniform1i(U('au'),1)}else{tex(i,1);gl.uniform1i(U('au'),1)}
  const rr=new Float32Array(24),ra=new Float32Array(24);R.forEach((r,j)=>{rr.set(r.rect,j*4);ra.set([r.anchor[0],r.anchor[1],r.bend,r.flutter],j*4)});
  gl.uniform4fv(U('rr'),rr);gl.uniform4fv(U('ra'),ra);gl.uniform1f(U('py'),opt.py==null?.5:opt.py);ready=true});
 function size(){const r=canvas.getBoundingClientRect(),d=Math.min(1.15,devicePixelRatio||1);const w=Math.round(canvas.offsetWidth*d),h=Math.round(canvas.offsetHeight*d);if(canvas.width!=w||canvas.height!=h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h)}
 return {ready:p,draw(t,wd,aon){if(!ready)return;size();gl.uniform1f(U('t'),t);gl.uniform1f(U('wd'),wd);gl.uniform1f(U('ca'),canvas.width/canvas.height);gl.uniform1f(U('ia'),ia);gl.uniform1f(U('aon'),aon||0);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}};
};
