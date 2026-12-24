// temporary: mempool.space says "slow down, for an hour" after its first 40 asks
const real=globalThis.fetch;let n=0;globalThis.fetch=async(u,o)=>String(u).startsWith('https://mempool.space')&&++n>40?new Response('slow down',{status:429,headers:{'retry-after':'3600'}}):real(u,o);
