// every recorded effect the game plays must also be made ready (AUD.tick), and the painted places must be able to chime
const fs=require('fs'),s=fs.readFileSync(__dirname+'/audio.js','utf8');let bad=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)bad++};
const m=/preload\(\[([^\]]*)\]\.map\(e=>'sfx\/'\+e\)\)/.exec(s),ready=new Set(m?m[1].replace(/'/g,'').split(','):[]);
const used=new Set([...s.matchAll(/'sfx\/([a-z]+)'/g)].map(x=>x[1]).concat([...s.matchAll(/ev\('([a-z]+)',mine\)/g)].map(x=>x[1])));
ok(used.size>=10,'found the effects in use: '+[...used].join(' '));for(const u of used)ok(ready.has(u),'sfx/'+u+' is made ready');
for(const u of ready)ok(fs.existsSync(__dirname+'/../audio/sfx/'+u+'-1.mp3'),'audio/sfx/'+u+'-1.mp3 exists');
ok(/case 'chime':.*'loc'.*'evt'.*sfx\/chime/.test(s),'a chime in a place on the map plays sfx/chime');
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
