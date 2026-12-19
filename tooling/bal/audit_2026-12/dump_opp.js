// Dumps every Act I-II opponent (regulars, elites, bosses) as markdown: life, opening trump, cards with stats, keywords,
// rules text, the F() hooks behind each card, and whether the AI has a playbook (AIDK). usage: node dump_opp.js n1.html out.md
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2],'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){},contains:()=>false},style:{setProperty(){}}}}});
vm.runInContext(src,ctx);
const o=vm.runInContext(`(()=>{const KW=Object.assign({p:'Phalanx.'},KWT);const kw=f=>(f||'').split('').map(x=>KW[x]||x).join(' ');
const hk=id=>{const F=FOE[id];if(!F)return '';return Object.keys(F).filter(k=>typeof F[k]=='function').map(k=>k+': '+String(F[k]).replace(/\\s+/g,' ').slice(0,260)).join('\\n    ')};
const card=(id,n)=>{const d=D[id]||[id];let t='';try{if(typeof DYN!='undefined'&&DYN[id])t=String(DYN[id](mk(id))).replace(/<[^>]+>/g,'')}catch(e){}t=t||(FOE[id]&&FOE[id].t)||d[6]||'';return '- **'+(d[0]||id)+'** ('+id+') x'+n+' · '+d[1]+' mana · '+({C:'army',S:'spell',I:'quick spell',E:'modifier',A:'item'}[d[3-1]]||d[2])+(d[2]=='C'?' · '+d[3]+'/'+d[4]:'')+(d[5]?' · '+kw(d[5]):'')+'\\n  '+t+(hk(id)?'\\n    '+hk(id):'')};
const ids=f=>(f.d||[]).map(x=>Array.isArray(x)?x[0]:(x&&x.id)?x.id:x).reduce((m,id)=>{m[id]=(m[id]||0)+1;return m},{});
const out=[];const H={ody:'Odysseus',odin:'Odin',wukong:'Sun Wukong',thoth:'Thoth'};
const dk=(f,kind,h,i)=>{const tr=f.trump||f.mt;const C=ids(f);out.push('\\n## '+f.n+'\\n*'+kind+' · '+H[h]+"'s realm"+(f.l!=null?' · base life '+f.l:'')+(tr&&AIDK&&AIDK[tr]?' · AI playbook: yes':' · AI playbook: none')+'*\\n'+(f.hint?'Hint: '+f.hint+'\\n':'')+(tr?'Opening card: '+card(tr,1).slice(2)+'\\n':'')+Object.keys(C).map(id=>card(id,C[id])).join('\\n'))};
for(const h of ['ody','odin','wukong','thoth']){out.push('\\n# '+H[h]);CHARS[h].en.forEach((f,i)=>dk(f,'Regular '+(i+1),h,i));CHARS[h].el.forEach(i=>dk(ELITES[i],'Elite',h,i));CHARS[h].bo.forEach(i=>dk(BOSS[i],'Boss',h,i))}
return out.join('\\n')})()`,ctx);
fs.writeFileSync(process.argv[3],o);
