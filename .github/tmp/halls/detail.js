// TEMPORARY: the hall's own reader against a second, independent one (ordpool-parser, MIT, Ordpool by HAUS HOPPE), transaction by transaction
const crypto=require('crypto'),path=require('path'),O=require('./ordpool.cjs'),R=path.join(__dirname,'..','..','..');
const H=require('./hall.js')(path.join(R,'block-cube.html')),BM=require(path.join(R,'agent-blockhall-mcp/server/manifest.js')),TF=H.TF,F=O.OrdpoolTransactionFlags;
const SITES=['https://mempool.space','https://mempool.fra.mempool.space','https://blockstream.info'],UA={'User-Agent':'ord-portal-check (+https://ordportal.com)'},sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function get(p,i){for(let k=0;k<6;k++){try{const r=await fetch(SITES[(i+k)%3]+p,{headers:UA,signal:AbortSignal.timeout(90000)});if(r.ok)return r;}catch(e){}await sleep(1500*(k+1));}throw new Error('no answer '+p);}
const sha=b=>crypto.createHash('sha256').update(b).digest(),hx=b=>Buffer.from(b).toString('hex');
function spkType(s){const n=s.length;if(n===25&&s[0]===0x76)return 'p2pkh';if(n===23&&s[0]===0xa9)return 'p2sh';if(n===22&&s[0]===0)return 'v0_p2wpkh';if(n===34&&s[0]===0)return 'v0_p2wsh';if(n===34&&s[0]===0x51)return 'v1_p2tr';if(s[0]===0x6a)return 'op_return';if((n===35||n===67)&&s[n-1]===0xac)return 'p2pk';
  if(s[n-1]===0xae&&s[0]>=0x51&&s[0]<=0x60){let p=1,k=0,ok=true;while(p<n-2){const l=s[p];if(l!==33&&l!==65){ok=false;break;}p+=1+l;k++;}if(ok&&p===n-2&&s[n-2]===0x50+k)return 'multisig';}return 'unknown';}
function txs(X,h,hash){let p=80;const D=Buffer.from(X.buffer,X.byteOffset,X.length),vi=()=>{const f=X[p++];if(f<253)return f;if(f===253){p+=2;return D.readUInt16LE(p-2)}if(f===254){p+=4;return D.readUInt32LE(p-4)}p+=8;return Number(D.readBigUInt64LE(p-8))};const n=vi(),L=[];
  for(let t=0;t<n;t++){const a=p;p+=4;let sw=0;if(X[p]===0&&X[p+1]===1){sw=1;p+=2}const s=p,vin=[],vout=[];const ni=vi();for(let i=0;i<ni;i++){const id=hx(Buffer.from(D.subarray(p,p+32)).reverse()),v=D.readUInt32LE(p+32);p+=36;const l=vi();vin.push({txid:id,vout:v,scriptsig:hx(D.subarray(p,p+l)),is_coinbase:t===0});p+=l;vin[i].sequence=D.readUInt32LE(p);p+=4}
    const no=vi();for(let i=0;i<no;i++){const val=Number(D.readBigUInt64LE(p));p+=8;const l=vi(),k=D.subarray(p,p+l);p+=l;vout.push({scriptpubkey:hx(k),scriptpubkey_type:spkType(k),value:val,scriptpubkey_asm:''})}const e=p;if(sw)for(let i=0;i<ni;i++){const c=vi(),w=[];for(let k=0;k<c;k++){const l=vi();w.push(hx(D.subarray(p,p+l)));p+=l}if(w.length)vin[i].witness=w}
    const lt=D.readUInt32LE(p);p+=4;const base=Buffer.concat([D.subarray(a,a+4),D.subarray(s,e),D.subarray(p-4,p)]),size=p-a,weight=base.length*3+size;L.push({txid:hx(sha(sha(base)).reverse()),locktime:lt,version:D.readInt32LE(a),vin,vout,size,weight,fee:1000,status:{confirmed:true,block_height:h,block_hash:hash,block_time:0}})}return L}

const fs=require('fs');
const W=require('./want.json'),L196=new Set(require('./lab196.json'));
const show=o=>JSON.stringify(o,(k,v)=>typeof v==='bigint'?v.toString():v instanceof Uint8Array?'bytes '+v.length+' '+Buffer.from(v.slice(0,12)).toString('hex'):typeof v==='function'?undefined:v).slice(0,700);
(async()=>{let n=0;for(const h of Object.keys(W).map(Number).concat(908196)){n++;try{const hash=(await(await get('/api/block-height/'+h,n)).text()).trim(),X=new Uint8Array(await(await get('/api/block/'+hash+'/raw',n)).arrayBuffer()),A=txs(X,h,hash),bt=(await H.scanBytes(X.slice(),h)).txs;
  if(h===908196){const hall=A.filter((a,t)=>bt[t]&&bt[t].labitbu).map(a=>a.txid);console.log('LAB hall',hall.length,'official',L196.size,'hall not official',hall.filter(x=>!L196.has(x)).length,'official missed',[...L196].filter(x=>!hall.includes(x)).length);}
  for(let t=0;t<A.length;t++){if(!(W[h]||[]).includes(A[t].txid))continue;const r=bt[t],kinds=Object.keys(TF).filter(k=>(r.sc>>TF[k])&1);
    console.log('TX',h,A[t].txid.slice(0,16),'HALL',kinds.join(','),show({word:r.word,tick:r.tick,op:r.op,brc2:r.brc2,src20:r.src20,art:r.art&&r.art.ct,ins:r.ins,msg:r.msg}));
    for(const a of O.DigitalArtifactsParserService.parse(A[t])){let c='';try{c=a.getContent?a.getContent():a.getData?a.getData():''}catch(e){}c=typeof c==='string'?c.slice(0,300):'';console.log('   ORD',show({type:a.type,ct:a.contentType,msg:a.messageType,cpid:a.cpid,c}));}}
  }catch(e){console.log('FAILED',h,String(e.stack||e).slice(0,300))}}process.exit(0)})();
