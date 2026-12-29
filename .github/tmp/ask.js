// Temporary (29 Dec 2026): why do ordinals.com and CoinGecko's terms page refuse some of our jobs? Saves nothing. Removed before merging.
const sleep = ms => new Promise(r => setTimeout(r, ms)), t0 = Date.now();
const ua = 'agent-blockhall-source-health/1.3.0 (+https://ordportal.com/source-health.html)';
async function ask(u) {
  const at = ((Date.now() - t0) / 1000).toFixed(0);
  try { const r = await fetch(u, {headers: {'User-Agent': ua}, signal: AbortSignal.timeout(15000)}), b = await r.text();
    console.log(`RESULT node=${process.version} undici=${process.versions.undici} t=${at}s http=${r.status} cf=${r.headers.get('cf-mitigated') || '-'} robot=${/Just a moment|cf-chl/i.test(b)} ${u} ${r.ok && b.length < 40 ? b.trim() : b.length + ' chars'}`);
  } catch (e) { console.log(`RESULT node=${process.version} t=${at}s failed ${u} ${e.message}`); }
}
(async () => {
  const O = 'https://ordinals.com/r/blockheight', C = 'https://www.coingecko.com/en/api_terms';
  await ask(O); await ask(C); await sleep(15000); await ask(O); await ask(C); await sleep(15000); await ask(O);
})();
