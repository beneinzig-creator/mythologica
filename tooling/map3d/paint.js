/* Repaints a picture in brush strokes, once, on the graphics card: thousands of bristle daubs laid big to small, each taking its colour from the
   picture under it and running along the shapes in it, lit from the upper left like thick paint. Used for the land, the sky and every piece on the map. */
const M3P=(()=>{
 const VS=`#version 300 es
precision highp float;in vec2 a;uniform sampler2D s0,sN;uniform vec2 uS;uniform vec4 uL;uniform vec4 uK;uniform float uN,uJ;out vec2 v;flat out vec3 c;flat out vec4 r;
float h(float n){return fract(sin(n)*43758.5453);}
vec4 tx(vec2 u,float l){return textureLod(s0,u,l);}
float lm(vec2 u,float l){vec4 t=tx(u,l);return dot(t.rgb,vec3(.4,.45,.15))+t.a*uK.z;}
void main(){float id=float(gl_InstanceID),k=mod(id*7919.+uL.w*31.,uN);vec2 g=vec2(ceil(sqrt(uN*uS.x/uS.y)),0.);g.y=ceil(uN/g.x);vec2 ce=vec2(mod(k,g.x),floor(k/g.x));
 vec2 p=(ce+vec2(h(k*1.13+uL.w),h(k*2.71+uL.w)))/g;float lo=uL.z;vec4 t=tx(p,lo);vec2 d=exp2(lo+.6)/uS;
 vec2 gr=vec2(lm(p+vec2(d.x,0),lo)-lm(p-vec2(d.x,0),lo),lm(p+vec2(0,d.y),lo)-lm(p-vec2(0,d.y),lo));float m=length(gr);
 float fl=(texture(sN,p*uS/uK.x).r-.5)*5.*uJ+uK.y,an=mix(fl,atan(gr.x,-gr.y),smoothstep(.006,.03,m)*mix(.35,1.,uJ))+(h(k*3.3)-.5)*.55*uJ;
 bool no=(uK.z>0.&&t.a<.5)||m<uK.w;float sz=.7+.6*h(k*5.1);vec2 q=a*2.-1.,e=q*uL.xy*sz*.5,ax=vec2(cos(an),sin(an));vec2 w=p*uS+ax*e.x+vec2(-ax.y,ax.x)*e.y;
 c=t.rgb/max(t.a,.02);float j=h(k*7.7);c*=.86+.30*j;c=mix(c,c*vec3(@TINT@),h(k*9.1)*.7);v=q;r=vec4(h(k*11.3)*40.,an,h(k*13.7),0.);
 gl_Position=no?vec4(2.,2.,2.,1.):vec4(w/uS*2.-1.,0.,1.);}`;
 const FS=`#version 300 es
precision highp float;in vec2 v;flat in vec3 c;flat in vec4 r;uniform sampler2D sN;uniform float uI;out vec4 o;
float H(vec2 p){return texture(sN,vec2(p.y*.30+r.x*.137,p.x*.018+r.x*.071)).r;}
void main(){float b=H(v),end=abs(v.x)+(H(vec2(r.x,v.y*1.7))-.5)*1.1*smoothstep(-.4,1.,v.x),ed=abs(v.y)+(H(v.yx*vec2(.4,2.))-.5)*.35;
 float al=smoothstep(1.,.80,end)*smoothstep(1.,.82,ed)*smoothstep(.24,.40,b+.30*(1.-smoothstep(.1,1.,v.x)));
 vec2 n=vec2(-sin(r.y),cos(r.y));float sl=(H(v+vec2(0.,.07))-H(v-vec2(0.,.07)))*6.+smoothstep(.55,.95,abs(v.y))*sign(v.y)*-.55;
 float li=1.+uI*sl*dot(n,vec2(.62,.62))*-1.;o=vec4(clamp(c*li*(.90+.22*b),0.,1.),1.)*al;}`;
 const CV=`#version 300 es
in vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0.,1.);}`,CF=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D s0;uniform vec3 uM;out vec4 o;void main(){vec4 t=textureLod(s0,v,uM.x);float b=dot(abs(t.rgb-textureLod(s0,v,uM.x+2.5).rgb),vec3(.6));o=t*clamp(uM.y+uM.z*smoothstep(.10,.025,b),0.,1.);}`;
 let A,B;
 // layers: [stroke length, width, blur level, coverage, only where the picture changes by this much]
 return function(gl,PK,quad,noise,src,W,H,o){if(!A||A.gl!==gl){A=PK('paint',[VS,FS]);B=PK('copy',[CV,CF]);A.gl=gl}
  const out=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,out);const lv=Math.floor(Math.log2(Math.max(W,H)))+1;gl.texStorage2D(gl.TEXTURE_2D,lv,gl.RGBA8,W,H);
  const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,out,0);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  for(let i=0;i<8;i++){gl.disableVertexAttribArray(i);gl.vertexAttribDivisor(i,0)}gl.bindBuffer(gl.ARRAY_BUFFER,quad);
  const use=p=>{gl.useProgram(p.p);const l=p.a('a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,8,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,src);gl.uniform1i(p.u.s0,0);if(p.u.sN){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,noise);gl.uniform1i(p.u.sN,1)}};
  const copy=(lod,al,cm)=>{use(B);gl.uniform3f(B.u.uM,lod,al,cm||0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
  gl.disable(gl.BLEND);copy(o.base||0,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  o.layers.forEach(([len,wid,lod,cov,min],i)=>{use(A);const n=Math.min(260000,Math.round(W*H*cov/(len*wid)));gl.uniform2f(A.u.uS,W,H);gl.uniform4f(A.u.uL,len,wid,lod,i+1);gl.uniform4f(A.u.uK,o.flow||900,o.angle||0,o.cut?.5:0,min||0);gl.uniform1f(A.u.uN,n);gl.uniform1f(A.u.uJ,o.swing||1);gl.uniform1f(A.u.uI,o.thick||.5);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)});
  if(o.keep||o.calm)copy(0,o.keep||0,o.calm);gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);
  gl.bindTexture(gl.TEXTURE_2D,out);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const c=o.wrap||gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,c);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,c);
  const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4);gl.deleteTexture(src);return out}})();
