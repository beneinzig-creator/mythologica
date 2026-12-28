/* The marble: really rolled, not played back. Radii are parts of the wheel's radius, angles in radians, time in seconds.
   All pockets are the same to the marble. So the roll is made first, and the colours are then laid round the wheel so that it lies in one of the winner's. */
const RSIM=(()=>{const N=20,ST=1/480,RT=.755,RD=.597,RO=.478,RI=.315,RP=.405,PW=Math.PI*2/N,TAU=Math.PI*2,mod=(a,b)=>((a%b)+b)%b;
const rotor=t=>-(1.55*t-.10*t*t);// it turns against the marble and slows a little
const rotorV=t=>-(1.55-.20*t);
function roll(rnd){let r=RT,a=rnd()*TAU,w=11.5+rnd()*1.6,vr=0,z=0,vz=0,t=0,still=0,hits=[],P=[],n=0,inP=false;
 for(;t<6;t+=ST,n++){if(n%4==0)P.push([r,a,z]);
  const air=z>.002;
  if(!inP){// on the running track the turning holds it out; when it slows it comes down the slope
   w-=(.30+.052*w*w)*ST*(air?.2:1);let ac=w*w*r-24;if(r>=RT&&ac>0){r=RT;vr=0}else{vr+=ac*ST;vr-=vr*1.5*ST}
   const r0=r;r=Math.min(RT,r+vr*ST);w-=w*(r-r0)/r*1.1;
   if(r0>RD&&r<=RD&&!air){const d=mod(a+Math.PI/8,Math.PI/4)-Math.PI/8;if(Math.abs(d)<.13){vr=.25+rnd()*.35;vz=.42+rnd()*.25;w*=.55+rnd()*.25;hits.push([t,1])}}
   if(r<RO-.012){inP=true}}
  else{let v=w-rotorV(t),q=mod(a-rotor(t),PW);
   const nq=q+v*ST;if((nq>=PW||nq<0)&&z<.045){const s=Math.abs(v);if(s>1.7){vz=.26+s*.045+rnd()*.25;v*=.68+rnd()*.16}else{v*=-(.34+rnd()*.12);vz=Math.max(vz,Math.min(.32,s*.1));a-=0}hits.push([t,Math.min(1,.25+s*.2)]);if(s<=1.7){// thrown back into the pocket it is in
      const e=.02;a=rotor(t)+Math.floor((a-rotor(t))/PW)*PW+(nq>=PW?PW-e:e)}vr+=(rnd()-.5)*.5}
   if(z<=.002)v-=v*2.6*ST;
   // near the partitions the side of the ball already touches
   const m=.034/r,qq=mod(a-rotor(t),PW);if(z<.03&&Math.abs(v)<3){if(qq<m)v+=60*(m-qq)*ST*20;else if(qq>PW-m)v-=60*(qq-PW+m)*ST*20}
   w=v+rotorV(t);vr+=((RP-r)*70-vr*7)*ST;r+=vr*ST;if(r>RO-.03){r=RO-.03;vr=-Math.abs(vr)*.4}if(r<RI+.03){r=RI+.03;vr=Math.abs(vr)*.4}
   if(z<=.002&&Math.abs(v)<.12&&Math.abs(vr)<.03){if(++still>40)break}else still=0}
  if(z>0||vz>0){vz-=7.5*ST;z+=vz*ST;if(z<=0){z=0;vz=vz<-.18?-vz*.38:0}}
  a+=w*ST}
 return{P,hits,t,pocket:Math.floor(mod(a-rotor(t),TAU)/PW),q:mod(a-rotor(t),PW)/PW,r,ok:t<5.9}}
// a roll of a good length
function good(rnd,lo,hi){let b=null;for(let i=0;i<60;i++){const s=roll(rnd);if(!s.ok)continue;if(s.t>=lo&&s.t<=hi&&s.hits.length>3)return s;const e=Math.abs(s.t-(lo+hi)/2);if(!b||e<b.e){b=s;b.e=e}}return b}
// n pockets in all, k of them the foe's, spread as evenly as they go
const lay=k=>Array.from({length:N},(_,i)=>Math.floor((i+1)*k/N)>Math.floor(i*k/N));
return{N,PW,TAU,roll,good,lay,rotor,rotorV,mod,HZ:120,RT,RO,RI,RP}})();
