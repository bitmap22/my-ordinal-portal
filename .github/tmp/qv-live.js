// A one-off try (work branch only, never on main): the agent tool's new quantumVaults command, asked on live Bitcoin data.
'use strict';
const {spawn} = require('child_process'), path = require('path');
const server = spawn(process.execPath, [path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server', 'index.js')], {stdio: ['pipe', 'pipe', 'inherit']});
let buf = '', next = 1; const waiting = new Map();
server.stdout.setEncoding('utf8');
server.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue; const m = JSON.parse(line); const w = waiting.get(m.id); if (w) { waiting.delete(m.id); w(m); } } });
const ask = (method, params) => new Promise(res => { const id = next++; waiting.set(id, res); server.stdin.write(JSON.stringify({jsonrpc: '2.0', id, method, params}) + '\n'); });
(async () => {
  await ask('initialize', {protocolVersion: '2025-06-18', capabilities: {}, clientInfo: {name: 'qv-try', version: '1'}});
  server.stdin.write(JSON.stringify({jsonrpc: '2.0', method: 'notifications/initialized'}) + '\n');
  const tools = (await ask('tools/list')).result.tools; console.log('TOOLS', tools.length, tools.some(t => t.name === 'quantumVaults'));
  for (const a of [{block: 978560}, {block: 978456}, {block: 978800}, {block: 840000}, {}, {id: '6fb976ab49dcec017f1e201e84395983204ae1a7c2abf7ced0a85d692e442799i0'}, {id: 'a86596b54d7a4a5e62dcf6fb94cf5718f294642566ea91cdc1f3be8003070463i0'}, {vault: '22da901344a7624b96d12bdabab678a113f38c8fe0ebc6964949dee8f9e61726:0'}, {block: 'hello'}, {id: 'nope'}]) {
    const t0 = Date.now(), m = await ask('tools/call', {name: 'quantumVaults', arguments: a}), r = m.result || {}, out = r.structuredContent || (r.content && r.content[0] && r.content[0].text);
    console.log('CALL ' + JSON.stringify(a) + ' (' + (Date.now() - t0) + ' ms)' + (r.isError ? ' ERROR' : '') + ': ' + JSON.stringify(out).slice(0, 1500));
  }
  server.kill(); process.exit(0);
})().catch(e => { console.error(e); server.kill(); process.exit(1); });
