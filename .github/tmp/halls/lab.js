// TEMPORARY: every Labitbu in blocks 908,072 to 908,196, in the order the chain holds them, against the maker's own list
const path=require('path'),R=path.join(__dirname,'..','..','..'),BM=require(path.join(R,'agent-blockhall-mcp/server/manifest.js')),W=require('./labmaker.json');
const SITES=['https://mempool.space','https://mempool.fra.mempool.space','https://blockstream.info'],UA={'User-Agent':'ord-portal-check (+https://ordportal.com)'},sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function get(p,i){for(let k=0;k<7;k++){try{const r=await fetch(SITES[(i+k)%3]+p,{headers:UA,signal:AbortSignal.timeout(90000)});if(r.ok)return r;}catch(e){}await sleep(1500*(k+1));}throw new Error('no answer '+p);}
(async()=>{let n=0,bad=0;const T=[];for(let h=908072;h<=908196;h++){const hash=(await(await get('/api/block-height/'+h,h)).text()).trim(),X=new Uint8Array(await(await get('/api/block/'+hash+'/raw',h)).arrayBuffer());let c=0;
  for(const r of BM.scanBlock(X,h).txs)if(r.labitbu){n++;c++;const w=W[n-1];if(!w||w[0]!==n||w[1]!==r.txid||w[2]!==h){if(bad++<20)console.log('DIFF',h,r.n,r.txid,n,JSON.stringify(w))}}
  if(c)T.push([h,n-c+1,c]);}console.log('LAB '+JSON.stringify({n,bad,T}));process.exit(0)})().catch(e=>{console.log('FAILED',e);process.exit(1)});
