// Writes assets.json: every shipped art and sound file with a short content hash and its size.
// Vercel runs this on every deploy (vercel.json), so it is never committed and can't go stale.
// The page uses it to know what an act needs (tooling/loading.js); sw.js uses the hashes to know which saved files are still good.
const fs=require('fs'),path=require('path'),cr=require('crypto'),root=path.join(__dirname,'..'),f={};
const OK=/\.(jpg|jpeg|png|webp|svg|mp3)$/;
const walk=d=>{for(const e of fs.readdirSync(path.join(root,d),{withFileTypes:true})){const p=d+'/'+e.name;
 if(e.isDirectory())walk(p);else if(OK.test(e.name)){const b=fs.readFileSync(path.join(root,p));f[p]=[cr.createHash('sha1').update(b).digest('hex').slice(0,12),b.length]}}};
walk('art/game');walk('audio');
fs.writeFileSync(path.join(root,'assets.json'),JSON.stringify({f}));
console.log('assets.json:',Object.keys(f).length,'files,',(Object.values(f).reduce((a,b)=>a+b[1],0)/1048576).toFixed(1),'MB');
