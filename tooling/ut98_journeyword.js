// ut98_journeyword: players read "journey", never "run" (patch_journeyword)
const s=require('fs').readFileSync(process.argv[2]||__dirname+'/n1.html','utf8');let f=0;const ok=(m,c,x)=>{console.log(c?'ok  ':'FAIL',m,c?'':x||'');if(!c)f++};
const L=[...s.matchAll(/\b(the|this|every|each|a|your|new|saved|current|normal|continue|end|copy|during|best|won)( |&nbsp;)runs?\b(?![\w$(=\[])/gi)].map(m=>s.slice(Math.max(0,m.index-40),m.index+30));
ok('no "the run", "new run", "a run" and so on is left',!L.length,L.slice(0,5).join('\n'));ok('no run report or run results',!/\brun (report|results)\b/i.test(s));
for(const t of ['New journey','Copy journey report','for the rest of the journey','How a journey works','Your journey has <b>three acts</b>'])ok('it says: '+t,s.includes(t));
ok('verbs and names stay',s.includes('Hit and Run')&&s.includes('the wolf runs free'));ok('the save keeps its name',s.includes('mythologica_run_v1'));console.log(f?f+' FAILED':'ALL OK');process.exit(f?1:0);
