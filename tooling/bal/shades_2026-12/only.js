/* sim-only: every regular fight where the Shades can really appear (Odysseus Act I, the other heroes' Act II) is the Shades */
{const SH=CHARS.ody.en.find(x=>x.n=='The Shades of Hades');
 const _f=fight;fight=function(){const a=G.a3?3:G.a2?2:1,on=!G.boss&&!G.elt&&(G.ch=='ody'?a==1:a==2),i=G.rt[G.fi],o=EN[i];if(on)EN[i]=SH;try{return _f.apply(this,arguments)}finally{if(on)EN[i]=o}}}
