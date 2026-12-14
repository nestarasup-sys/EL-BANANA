import {createHash} from 'node:crypto';
import {sceneState,VARIANTS} from '../src/scene.ts';
const flag=process.argv.find(arg=>arg.startsWith('--order='))?.split('=')[1]??'sequence';
const indices=Array.from({length:600},(_,i)=>i);
if(flag==='reverse')indices.reverse();
else if(flag==='random'){
  let state=0x808ad01;const next=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state;};
  for(let i=indices.length-1;i>0;i--){const j=next()%(i+1),left=indices[i],right=indices[j];indices[i]=right;indices[j]=left;}
}else if(flag!=='sequence')throw new Error(`unknown frame order ${flag}`);
const result={};
for(const variant of Object.values(VARIANTS)){
  const samples=new Array(600);
  for(const frame of indices)samples[frame]=JSON.stringify(sceneState(frame,variant));
  const hash=createHash('sha256');for(let frame=0;frame<600;frame++)hash.update(`${frame}:${samples[frame]}\n`);
  result[variant.id]=hash.digest('hex');
}
process.stdout.write(`${JSON.stringify({schemaVersion:1,algorithm:'sha256-frame-indexed-json-state-v1',frameCount:600,orderIndependentDigest:result})}\n`);
