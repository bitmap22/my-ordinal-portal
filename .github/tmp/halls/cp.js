// TEMPORARY: Counterparty Read against ordpool-parser (MIT, a second reader), on whole blocks; prints each message for a third check
const crypto=require('crypto'),path=require('path'),zlib=require('zlib'),O=require('./ordpool.cjs'),C=require('./counterparty.js');
const SITES=['https://mempool.space','https://mempool.fra.mempool.space','https://blockstream.info'],UA={'User-Agent':'ord-portal-check (+https://ordportal.com)'},sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function get(p,i){for(let k=0;k<7;k++){try{const r=await fetch(SITES[(i+k)%3]+p,{headers:UA,signal:AbortSignal.timeout(90000)});if(r.ok)return r;}catch(e){}await sleep(1500*(k+1));}throw new Error('no answer '+p);}
const sha=b=>crypto.createHash('sha256').update(b).digest(),hx=b=>Buffer.from(b).toString('hex');
function txs(X,h,hash){let p=80;const D=Buffer.from(X.buffer,X.byteOffset,X.length),vi=()=>{const f=X[p++];if(f<253)return f;if(f===253){p+=2;return D.readUInt16LE(p-2)}if(f===254){p+=4;return D.readUInt32LE(p-4)}p+=8;return Number(D.readBigUInt64LE(p-8))};const n=vi(),L=[];
  for(let t=0;t<n;t++){const a=p;p+=4;let sw=0;if(X[p]===0&&X[p+1]===1){sw=1;p+=2}const s=p,vin=[],vout=[];const ni=vi();for(let i=0;i<ni;i++){const id=hx(Buffer.from(D.subarray(p,p+32)).reverse()),v=D.readUInt32LE(p+32);p+=36;const l=vi();vin.push({txid:id,vout:v,scriptsig:hx(D.subarray(p,p+l)),is_coinbase:t===0});p+=l+4}
    const no=vi();for(let i=0;i<no;i++){const val=Number(D.readBigUInt64LE(p));p+=8;const l=vi(),k=D.subarray(p,p+l);p+=l;vout.push({scriptpubkey:hx(k),scriptpubkey_type:'',value:val,scriptpubkey_asm:''})}const e=p;if(sw)for(let i=0;i<ni;i++){const c=vi(),w=[];for(let k=0;k<c;k++){const l=vi();w.push(hx(D.subarray(p,p+l)));p+=l}if(w.length)vin[i].witness=w}
    p+=4;const base=Buffer.concat([D.subarray(a,a+4),D.subarray(s,e),D.subarray(p-4,p)]);L.push({raw:X.subarray(a,p),txid:hx(sha(sha(base)).reverse()),vin,vout,status:{confirmed:true,block_height:h,block_hash:hash}})}return L}
(async()=>{let i=0;const S={blocks:0,txs:0,both:0,onlyOrdpool:0,onlyMine:0,ms:0};
  for(const h of process.argv[2].split(',').map(Number)){i++;try{const hash=(await(await get('/api/block-height/'+h,i)).text()).trim(),X=new Uint8Array(await(await get('/api/block/'+hash+'/raw',i)).arrayBuffer()),A=txs(X,h,hash);S.blocks++;
    const t0=performance.now(),R=A.map((a,t)=>t?C.read(a.raw,h):null);S.ms+=performance.now()-t0;
    for(let t=1;t<A.length;t++){S.txs++;const m=R[t];let o=null;try{o=O.CounterpartyParserService.parse(A[t]);}catch(e){o={messageType:'ERR '+e.message}}
      if(m&&o)S.both++;else if(m)S.onlyMine++;else if(o)S.onlyOrdpool++;else continue;
      console.log('CPM '+h+' '+A[t].txid+' '+JSON.stringify(m)+' | '+(o?o.messageType+' '+o.encoding:'-')+' | '+zlib.deflateRawSync(A[t].raw).toString('base64'));}
  }catch(e){console.log('BLOCK FAILED',h,String(e&&e.stack||e).slice(0,300))}}
  console.log('SUM '+JSON.stringify(S));process.exit(0)})();
