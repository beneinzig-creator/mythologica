// Live viewer for the AI playtester: http://localhost:8790 shows the game screen (refreshes every second),
// the last actions and the journal. Read-only: it only takes screenshots over its own CDP connection.
import fs from 'node:fs';
import http from 'node:http';
const DIR = process.argv[2], DBG = +(process.argv[3] || 9333), PORT = +(process.argv[4] || 8790);
const l = await (await fetch(`http://127.0.0.1:${DBG}/json`)).json();
const ws = new WebSocket(l.find(x => x.type == 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pend = {};
ws.onmessage = m => { const d = JSON.parse(m.data); if (pend[d.id]) { pend[d.id](d.result); delete pend[d.id] } };
const cdp = (method, params = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({ id, method, params })) });
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const PAGE = `<!doctype html><meta charset=utf8><title>AI playtester (live)</title>
<style>body{margin:0;background:#15110c;color:#eadcc0;font:13px -apple-system,sans-serif;display:flex;height:100vh}
#l{flex:1;display:flex;align-items:center;justify-content:center;padding:8px}#l img{max-width:100%;max-height:100%;border:1px solid #5a4630}
#r{width:360px;overflow:auto;padding:10px;border-left:1px solid #3a2e20}h3{margin:6px 0;color:#d9b36c}pre{white-space:pre-wrap;font:12px ui-monospace,monospace}</style>
<div id=l><img id=s></div><div id=r><h3>Last actions</h3><pre id=a></pre><h3>Journal</h3><pre id=n></pre></div>
<script>async function tick(){const i=new Image();i.onload=()=>{document.getElementById('s').src=i.src};i.src='/shot.png?'+Date.now();
try{const j=await (await fetch('/info')).json();document.getElementById('a').textContent=j.a;document.getElementById('n').textContent=j.n}catch(e){}}
setInterval(tick,1000);tick()</script>`;
http.createServer(async (req, res) => {
  try {
    if (req.url.startsWith('/shot.png')) {
      const r = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 70 });
      res.writeHead(200, { 'content-type': 'image/jpeg', 'cache-control': 'no-store' }); return res.end(Buffer.from(r.data, 'base64'));
    }
    if (req.url == '/info') {
      const rd = f => { try { return fs.readFileSync(`${DIR}/${f}`, 'utf8') } catch (e) { return '' } };
      const a = rd('actions.jsonl').trim().split('\n').filter(Boolean).slice(-15).reverse().map(x => { try { const o = JSON.parse(x); return '#' + o.n + ' ' + o.r.replace(/^clicked /, '') } catch (e) { return '' } }).join('\n');
      const n = rd('notes.md').trim().split('\n\n').reverse().join('\n\n');
      res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ a, n }));
    }
    res.writeHead(200, { 'content-type': 'text/html' }); res.end(PAGE);
  } catch (e) { res.end('viewer error: ' + esc(e.message)) }
}).listen(PORT, '127.0.0.1', () => console.log('viewer on', PORT));
