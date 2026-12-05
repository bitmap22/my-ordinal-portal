// TEMPORARY: ask the agent tool (as it is on this branch) about real blocks. Removed before merging.
const {spawn} = require('child_process'), path = require('path');
const server = spawn(process.execPath, [path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server', 'index.js')], {stdio: ['pipe', 'pipe', 'inherit']});
let buf = '', next = 1; const waiting = new Map();
server.stdout.setEncoding('utf8');
server.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue; const m = JSON.parse(line); const w = waiting.get(m.id); if (w) { waiting.delete(m.id); w(m); } } });
const ask = (method, params) => new Promise(res => { const id = next++; waiting.set(id, res); server.stdin.write(JSON.stringify({jsonrpc: '2.0', id, method, params}) + '\n'); });
(async () => {
  const init = await ask('initialize', {protocolVersion: '2025-06-18', capabilities: {}, clientInfo: {name: 'try', version: '1'}}); console.log('CALLS server version ' + (init.result.serverInfo && init.result.serverInfo.version));
  server.stdin.write(JSON.stringify({jsonrpc: '2.0', method: 'notifications/initialized'}) + '\n');
  for (const a of [{block: 964199}, {block: 945090}, {block: 949973}, {block: 978245}, {block: 977209}, {block: 978411}]) { const m = await ask('tools/call', {name: 'quantumVaults', arguments: a}), r = m.result || {}, out = r.structuredContent || (r.content && r.content[0] && r.content[0].text); if (out && out.designs) out.designs = Object.keys(out.designs); console.log('CALL ' + JSON.stringify(a) + (r.isError ? ' ERROR' : '') + ': ' + JSON.stringify(out).slice(0, 900)); }
  server.kill(); process.exit(0);
})().catch(e => { console.error(e); server.kill(); process.exit(1); });
