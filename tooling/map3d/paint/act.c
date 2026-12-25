// act A.raw B.raw STILL.raw OUT : A,B = 2048x1024 straight RGBA sheets (4x2 cells of 512): poses, and the drawings halfway after each.
// Cleans edges, evens colours, tracks every spot from each drawing to the next and back. OUT.rgba premultiplied cells, OUT.flo float dx,dy at half size: forward, backward per pair.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <dispatch/dispatch.h>
#define N 512
#ifndef NF
#define NF 16
#endif
#define RW (NF/4)
typedef struct{float r,g,b,a;}P;typedef struct{float x,y;}V;
static P*C[NF];static P*Y[NF][8];static int LV;
static float cl(float v,float a,float b){return v<a?a:v>b?b:v;}
static void stat_(P*c,float*m,float*s){double M[3]={0},S[3]={0},w=0;for(int i=0;i<N*N;i++)if(c[i].a>.5){w++;M[0]+=c[i].r/c[i].a;M[1]+=c[i].g/c[i].a;M[2]+=c[i].b/c[i].a;}for(int k=0;k<3;k++)m[k]=M[k]/w;
 for(int i=0;i<N*N;i++)if(c[i].a>.5){float v[3]={c[i].r/c[i].a,c[i].g/c[i].a,c[i].b/c[i].a};for(int k=0;k<3;k++)S[k]+=(v[k]-m[k])*(v[k]-m[k]);}for(int k=0;k<3;k++)s[k]=sqrt(S[k]/w)+1e-3;}
static P bil(P*B,int w,float x,float y){x=cl(x,0,w-1.01f);y=cl(y,0,w-1.01f);int i=x,j=y;float p=x-i,q=y-j;P*a=B+j*w+i,*b=a+w;float c0=(1-p)*(1-q),c1=p*(1-q),c2=(1-p)*q,c3=p*q;
 return (P){a[0].r*c0+a[1].r*c1+b[0].r*c2+b[1].r*c3,a[0].g*c0+a[1].g*c1+b[0].g*c2+b[1].g*c3,a[0].b*c0+a[1].b*c1+b[0].b*c2+b[1].b*c3,a[0].a*c0+a[1].a*c1+b[0].a*c2+b[1].a*c3};}
static float cost(P*A,P*B,int w,int x,int y,V f,V m,int r){float e=0,sw=0;for(int j=-r;j<=r;j++)for(int i=-r;i<=r;i++){int u=x+i,v=y+j;if(u<0||v<0||u>=w||v>=w)continue;P s=bil(B,w,u+f.x,v+f.y),*a=A+v*w+u;float g=(.12f+a->a)/(1+(i*i+j*j)*.12f);
  e+=g*(fabsf(a->r-s.r)+fabsf(a->g-s.g)+fabsf(a->b-s.b)+1.3f*fabsf(a->a-s.a));sw+=g;}
 float dx=f.x-m.x,dy=f.y-m.y,d=sqrtf(dx*dx+dy*dy);return e/sw+.016f*d/(1+.12f*d)+.0010f*sqrtf(f.x*f.x+f.y*f.y);}
static void smooth(V*f,V*o,P*A,int w){dispatch_apply(w,dispatch_get_global_queue(0,0),^(size_t yy){int y=yy;for(int x=0;x<w;x++){P c=A[y*w+x];float sx=0,sy=0,n=0;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){int u=x+i,v=y+j;if(u<0||v<0||u>=w||v>=w)continue;P d=A[v*w+u];float q=(d.r-c.r)*(d.r-c.r)+(d.g-c.g)*(d.g-c.g)+(d.b-c.b)*(d.b-c.b)+(d.a-c.a)*(d.a-c.a),g=1/(1+(i*i+j*j)*.3f+18*q);sx+=f[v*w+u].x*g;sy+=f[v*w+u].y*g;n+=g;}o[y*w+x]=(V){sx/n,sy/n};}});}
static V*track(P**a,P**b){V*F=0;int pw=0;for(int l=LV-1;l>=0;l--){int w=(N/2)>>l,r=l==0?3:2;V*G=calloc(w*w,sizeof(V));if(F){for(int o=0;o<w*w;o++){V q=F[(o/w/2)*pw+(o%w)/2];G[o]=(V){q.x*2,q.y*2};}free(F);}F=G;pw=w;P*A=a[l],*B=b[l];V*old=malloc(w*w*sizeof(V)),*mean=malloc(w*w*sizeof(V));int full=w==32?6:w==64?11:0;if(full){V*FF=F;V*mn=mean;smooth(F,mean,A,w);dispatch_apply(w,dispatch_get_global_queue(0,0),^(size_t yy){int y=yy;for(int x=0;x<w;x++){int o=y*w+x;if(A[o].a<.05f)continue;V best=FF[o];float bc=cost(A,B,w,x,y,best,mn[o],2);for(int j=-full;j<=full;j++)for(int i=-full;i<=full;i++){V z={i,j};float c=cost(A,B,w,x,y,z,mn[o],2);if(c<bc){bc=c;best=z;}}FF[o]=best;}});}
  float reach=l>=LV-2?5:l>=LV-3?3.5:1.8;
  for(int it=0;it<(l==0?4:8);it++){memcpy(old,F,w*w*sizeof(V));smooth(old,mean,A,w);V*FF=F;dispatch_apply(w,dispatch_get_global_queue(0,0),^(size_t yy){int y=yy;unsigned s=y*7919u+it*104729u+l*31u+1;for(int x=0;x<w;x++){int o=y*w+x;V m=mean[o];if(A[o].a<.02f&&B[o].a<.02f){FF[o]=(V){m.x*.9f,m.y*.9f};continue;}
     V best=old[o];float bc=cost(A,B,w,x,y,best,m,r);
#define T(q) {V z=q;float c=cost(A,B,w,x,y,z,m,r);if(c<bc){bc=c;best=z;}}
     T(m);for(int d=1;d<=5;d+=2){if(x>=d)T(old[o-d]);if(x+d<w)T(old[o+d]);if(y>=d)T(old[o-d*w]);if(y+d<w)T(old[o+d*w]);}
     float h=reach;for(int k=0;k<5;k++){s=s*1664525u+1013904223u;float p=(s>>8)/8388608.f-1;s=s*1664525u+1013904223u;float q=(s>>8)/8388608.f-1;V z={best.x+p*h,best.y+q*h};T(z);h*=.55f;}
     FF[o]=best;}});}
  V*o=malloc(w*w*sizeof(V));smooth(F,o,A,w);free(F);F=o;free(old);free(mean);}
 return F;}
static V bilv(V*B,int w,float x,float y){x=cl(x,0,w-1.01f);y=cl(y,0,w-1.01f);int i=x,j=y;float p=x-i,q=y-j;V*a=B+j*w+i,*b=a+w;return (V){(a[0].x*(1-p)+a[1].x*p)*(1-q)+(b[0].x*(1-p)+b[1].x*p)*q,(a[0].y*(1-p)+a[1].y*p)*(1-q)+(b[0].y*(1-p)+b[1].y*p)*q};}
static P*half(P*s,int w){int h=w/2;P*o=malloc(h*h*sizeof(P));for(int y=0;y<h;y++)for(int x=0;x<h;x++){P*a=s+(y*2)*w+x*2,*e=a+w;o[y*h+x]=(P){(a[0].r+a[1].r+e[0].r+e[1].r)/4,(a[0].g+a[1].g+e[0].g+e[1].g)/4,(a[0].b+a[1].b+e[0].b+e[1].b)/4,(a[0].a+a[1].a+e[0].a+e[1].a)/4};}return o;}
static float dif(P a,P b){return fabsf(a.r-b.r)+fabsf(a.g-b.g)+fabsf(a.b-b.b)+fabsf(a.a-b.a);}
// the feet stay where they are: each drawing is slid so its lowest third lies on that of the first
static void steady(void){P*h0=half(C[0],N);int w=N/2,y1=0;for(int i=0;i<w*w;i++)if(h0[i].a>.5)y1=i/w;int y0=y1-w*.30f;__block int sx[NF],sy[NF];int*SX=sx,*SY=sy;SX[0]=SY[0]=0;dispatch_apply(NF-1,dispatch_get_global_queue(0,0),^(size_t kk){int k=kk+1;P*h=half(C[k],N);float bb=1e9,b0=0;int bx=0,by=0;for(int j=-9;j<=9;j++)for(int i=-12;i<=12;i++){float e=0;for(int y=y0;y<=y1;y+=2)for(int x=14;x<w-14;x+=2){int v=y+j;if(v<0||v>=w)continue;e+=fminf(.35f,dif(h0[y*w+x],h[v*w+x+i]));}e*=1+.004f*(abs(i)+abs(j));if(!i&&!j)b0=e;if(e<bb){bb=e;bx=i;by=j;}}if(bb>b0*.93f)bx=by=0;SX[k]=bx;SY[k]=by;free(h);});
 for(int k=1;k<NF;k++){int a=sx[k]*2,b=sy[k]*2;fprintf(stderr,"%d,%d ",sx[k],sy[k]);if(!a&&!b)continue;P*o=calloc(N*N,sizeof(P));for(int y=0;y<N;y++)for(int x=0;x<N;x++){int u=x+a,q=y+b;if(u>=0&&q>=0&&u<N&&q<N)o[y*N+x]=C[k][q*N+u];}free(C[k]);C[k]=o;}fputs("\n",stderr);}
int main(int c,char**v){unsigned char*b=malloc(2048*1024*4);for(int s=0;s<NF/8;s++){FILE*f=fopen(v[1+s],"rb");if(!f||fread(b,1,2048*1024*4,f)!=2048*1024*4){puts("bad input");return 1;}fclose(f);
  for(int k=0;k<8;k++){P*q=C[NF==8?k:k*2+s]=malloc(N*N*sizeof(P));for(int y=0;y<N;y++)for(int x=0;x<N;x++){unsigned char*p=b+((k/4*N+y)*2048+k%4*N+x)*4;float a=cl((p[3]/255.f-.22f)/.60f,0,1);q[y*N+x]=(P){p[0]/255.f*a,p[1]/255.f*a,p[2]/255.f*a,a};}}}
 if(NF>8)for(int k=0;k<8;k++){float m0[3],s0[3],m1[3],s1[3],m[3],s[3];stat_(C[k*2],m0,s0);stat_(C[(k*2+2)%NF],m1,s1);P*q=C[k*2+1];stat_(q,m,s);for(int i=0;i<N*N;i++)if(q[i].a>.004f){float z[3]={q[i].r/q[i].a,q[i].g/q[i].a,q[i].b/q[i].a};for(int j=0;j<3;j++)z[j]=cl((z[j]-m[j])*(s0[j]+s1[j])*.5f/s[j]+(m0[j]+m1[j])*.5f,0,1)*q[i].a;q[i].r=z[0];q[i].g=z[1];q[i].b=z[2];}}

 steady();char n[512];
 // where the first drawing sits in the box of the standing picture: size and place
 {FILE*f=fopen(v[3],"rb");unsigned char*q=malloc(256*256*4);if(!f||fread(q,1,256*256*4,f)!=256*256*4){puts("bad still");return 1;}fclose(f);P*st=malloc(65536*sizeof(P));for(int i=0;i<65536;i++){float a=q[i*4+3]/255.f;st[i]=(P){q[i*4]/255.f*a,q[i*4+1]/255.f*a,q[i*4+2]/255.f*a,a};}P*S1=half(st,256),*S2=half(S1,128),*c1=half(C[0],N),*c2=half(c1,256),*c3=half(c2,128);
  __block float R[40][4];float(*RR)[4]=R;dispatch_apply(40,dispatch_get_global_queue(0,0),^(size_t z){float s=.62f+z*.02f;RR[z][0]=1e9;for(int j=-24;j<=24;j++)for(int i=-24;i<=24;i++){float e=0;for(int y=0;y<64;y++)for(int x=0;x<64;x++){float u=(x+.5f-32-i)/s+31.5f,w=(y+.5f-32-j)/s+31.5f;P p=(u<0||w<0||u>62||w>62)?(P){0,0,0,0}:bil(c3,64,u,w);e+=fminf(.8f,dif(p,S2[y*64+x]));}if(e<RR[z][0]){RR[z][0]=e;RR[z][1]=i;RR[z][2]=j;}}});
  int b=0;for(int z=0;z<40;z++)if(R[z][0]<R[b][0])b=z;float s0=.62f+b*.02f,x0=R[b][1]*2,y0=R[b][2]*2,be=1e9,S=s0,X=x0,Y0=y0;for(float s=s0-.02f;s<=s0+.021f;s+=.005f)for(float j=y0-2;j<=y0+2;j+=.5f)for(float i=x0-2;i<=x0+2;i+=.5f){float e=0;for(int y=0;y<128;y++)for(int x=0;x<128;x++){float u=(x+.5f-64-i)/s+63.5f,w=(y+.5f-64-j)/s+63.5f;P p=(u<0||w<0||u>126||w>126)?(P){0,0,0,0}:bil(c2,128,u,w);e+=fminf(.8f,dif(p,S1[y*128+x]));}if(e<be){be=e;S=s;X=i;Y0=j;}}
  printf("{\"s\":%.3f,\"x\":%.4f,\"y\":%.4f,\"fit\":%.3f",S,.5f+X/128,.5f+Y0/128,be/16384);}
 // the drawings, four by four, colour carried a little past the outline so the edge stays clean
 {unsigned char*o=calloc(2048*512*RW,4);unsigned char*OO=o;dispatch_apply(NF,dispatch_get_global_queue(0,0),^(size_t k){P*l[10];int w=N,L=0;l[0]=C[k];while(w>4){l[L+1]=half(l[L],w);w/=2;L++;}for(int y=0;y<N;y++)for(int x=0;x<N;x++){P p=C[k][y*N+x];float R0=p.r,G=p.g,B=p.b,A=p.a;for(int q=1;q<=L&&A<.6f;q++){int W=N>>q;P z=bil(l[q],W,(x+.5f)/(1<<q)-.5f,(y+.5f)/(1<<q)-.5f);float t=.02f+0*A;R0+=z.r*t;G+=z.g*t;B+=z.b*t;A+=z.a*t;}unsigned char*e=OO+(((k/4)*N+y)*2048+(k%4)*N+x)*4;if(A>1e-5f){e[0]=cl(R0/A,0,1)*255;e[1]=cl(G/A,0,1)*255;e[2]=cl(B/A,0,1)*255;}e[3]=(x<3||y<3||x>N-4||y>N-4)?0:p.a*255;}});sprintf(n,"%s.rgba",v[4]);FILE*f=fopen(n,"wb");fwrite(o,4,2048*512*RW,f);fclose(f);}
 for(LV=0;(N/2>>LV)>=16;LV++);for(int k=0;k<NF;k++)for(int l=0,w=N;l<LV;l++,w/=2)Y[k][l]=half(l?Y[k][l-1]:C[k],w);
 // the paths, 128 to a cell: forward above, backward below; red across, green down, root-scaled about grey
 unsigned char*o=malloc(512*256*RW*3);memset(o,128,512*256*RW*3);float mv[NF];for(int k=0;k<NF;k++){int j=(k+1)%NF;for(int d=0;d<2;d++){int K=d?j:k,T0=d?k:j;V*F=track(Y[K],Y[T0]);P*a=Y[K][0];
   // paint decides, empty air follows the nearest paint
   int w=256;V*lv[8];float*lw[8];lv[0]=F;lw[0]=malloc(w*w*4);for(int i=0;i<w*w;i++)lw[0][i]=a[i].a>.5f?1:a[i].a*.3f;int L=0;while(w>2){int h=w/2;lv[L+1]=calloc(h*h,sizeof(V));lw[L+1]=calloc(h*h,4);for(int y=0;y<w;y++)for(int x=0;x<w;x++){int q=y/2*h+x/2,i=y*w+x;float g=lw[L][i];lv[L+1][q].x+=lv[L][i].x*g;lv[L+1][q].y+=lv[L][i].y*g;lw[L+1][q]+=g;}for(int q=0;q<h*h;q++){float g=lw[L+1][q];if(g>0){lv[L+1][q].x/=g;lv[L+1][q].y/=g;}lw[L+1][q]=fminf(1,g);}w=h;L++;}
   for(int l=L-1;l>=0;l--){int z=256>>l,h=z/2;for(int y=0;y<z;y++)for(int x=0;x<z;x++){int i=y*z+x;float g=lw[l][i];if(g>=1)continue;V u=bilv(lv[l+1],h,x*.5f-.25f,y*.5f-.25f);lv[l][i].x=lv[l][i].x*g+u.x*(1-g);lv[l][i].y=lv[l][i].y*g+u.y*(1-g);}}
   float big=0,cnt=0;static float hs[2000];memset(hs,0,sizeof hs);for(int i=0;i<65536;i++)if(a[i].a>.5f){int m=sqrtf(F[i].x*F[i].x+F[i].y*F[i].y)*4;hs[m>1999?1999:m]++;cnt++;}for(int i=1999;i>=0;i--){big+=hs[i];if(big>cnt*.06f){if(!d)mv[k]=i/4.f/256;break;}}
   for(int y=0;y<128;y++)for(int x=0;x<128;x++){V*q=F+(y*2)*256+x*2;float f[2]={(q[0].x+q[1].x+q[256].x+q[257].x)/1024,(q[0].y+q[1].y+q[256].y+q[257].y)/1024};unsigned char*e=o+((d*128*RW+(K/4)*128+y)*512+(K%4)*128+x)*3;for(int t=0;t<2;t++){float g=cl(f[t]/.4f,-1,1);e[t]=127.5f+127*(g<0?-sqrtf(-g):sqrtf(g))+.5f;}}
   for(int l=1;l<=L;l++)free(lv[l]);for(int l=0;l<=L;l++)free(lw[l]);free(F);}}
 sprintf(n,"%s.flow",v[4]);FILE*f=fopen(n,"wb");fwrite(o,3,512*256*RW,f);fclose(f);printf(",\"m\":[");for(int k=0;k<NF;k++)printf("%s%.3f",k?",":"",mv[k]);puts("]}");return 0;}
