// the hall's own reader, taken as it is from the live page (block-cube.html), run without the page
const fs=require('fs'),vm=require('vm');
module.exports=function(file){
  const L=fs.readFileSync(file,'utf8').split('\n');
  const a=L.findIndex(x=>x.startsWith('let lens = ')), b=L.findIndex(x=>x.startsWith('async function scanBlock(B)'));
  const c=L.findIndex(x=>x.startsWith('const hexB = ')),d=L.findIndex(x=>x.startsWith('const runePages = ')),w=L.findIndex(x=>x.startsWith('const RUNES_START')||/^const .*RUNES_START = /.test(x));let src=L.slice(a,b).join('\n')+'\n'+L.slice(c,d).join('\n');
  const known={console,TextDecoder,TextEncoder,Uint8Array,Uint8ClampedArray,DataView,Map,Set,Promise,Math,JSON,Date,performance,setTimeout,clearTimeout,atob:s=>Buffer.from(s,'base64').toString('latin1'),btoa:s=>Buffer.from(s,'latin1').toString('base64'),BigInt,Number,String,Array,Object,RegExp,Error,parseInt,parseFloat,isNaN,isFinite,Symbol,Int32Array,Float32Array,Uint32Array,Uint16Array,Blob:class{},URL,crypto:globalThis.crypto,Infinity,NaN,undefined,encodeURIComponent,decodeURIComponent,WeakMap,Intl,TypeError,RangeError,ArrayBuffer};
  const stub=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k===Symbol.iterator?function*(){}:k==='length'?0:k==='then'?undefined:stub,apply:()=>stub,construct:()=>stub,set:()=>true});
  const g=new Proxy(known,{has:(t,k)=>typeof k==='string',get:(t,k)=>k in t?t[k]:k===Symbol.unscopables?undefined:stub,set:(t,k,v)=>{t[k]=v;return true}});
  const f=new Function('G','with(G){'+src+'\n;return {alkRead,runestone,scanBytes,TF,KINDS,TYPES,kindsOf,kmask};}');
  return f(g);
};
if(require.main===module){const H=module.exports(process.argv[2]);console.log(Object.keys(H),H.KINDS.length)}
