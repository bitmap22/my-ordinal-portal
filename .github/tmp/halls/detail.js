const fs=require('fs'),path=require('path'),C=fs.readFileSync(path.join(__dirname,'compare.js'),'utf8'),i=C.indexOf('const bit=');
const pre=C.slice(0,i); eval(pre.replace(/^\/\/.*\n/,'').replace(/const /g,'var ').replace(/let /g,'var '));
const W=require('./want.json'),L196=new Set(require('./lab196.json'));
const show=o=>JSON.stringify(o,(k,v)=>typeof v==='bigint'?v.toString():v instanceof Uint8Array?'bytes '+v.length+' '+Buffer.from(v.slice(0,12)).toString('hex'):typeof v==='function'?undefined:v).slice(0,700);
(async()=>{let n=0;for(const h of Object.keys(W).map(Number).concat(908196)){n++;try{const hash=(await(await get('/api/block-height/'+h,n)).text()).trim(),X=new Uint8Array(await(await get('/api/block/'+hash+'/raw',n)).arrayBuffer()),A=txs(X,h,hash),bt=(await H.scanBytes(X.slice(),h)).txs;
  if(h===908196){const hall=A.filter((a,t)=>bt[t]&&bt[t].labitbu).map(a=>a.txid);console.log('LAB hall',hall.length,'official',L196.size,'hall not official',hall.filter(x=>!L196.has(x)).length,'official missed',[...L196].filter(x=>!hall.includes(x)).length);}
  for(let t=0;t<A.length;t++){if(!(W[h]||[]).includes(A[t].txid))continue;const r=bt[t],kinds=Object.keys(TF).filter(k=>(r.sc>>TF[k])&1);
    console.log('TX',h,A[t].txid.slice(0,16),'HALL',kinds.join(','),show({word:r.word,tick:r.tick,op:r.op,brc2:r.brc2,src20:r.src20,art:r.art&&r.art.ct,ins:r.ins,msg:r.msg}));
    for(const a of O.DigitalArtifactsParserService.parse(A[t])){let c='';try{c=a.getContent?a.getContent():a.getData?a.getData():''}catch(e){}c=typeof c==='string'?c.slice(0,300):'';console.log('   ORD',show({type:a.type,ct:a.contentType,msg:a.messageType,cpid:a.cpid,c}));}}
  }catch(e){console.log('FAILED',h,String(e.stack||e).slice(0,300))}}process.exit(0)})();
