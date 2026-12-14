import {spawnSync} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
const run=order=>{
  const child=spawnSync(process.execPath,['--experimental-strip-types','scripts/state-hash.mjs',`--order=${order}`],{encoding:'utf8',timeout:120000,env:{...process.env,CI:'true'}});
  if(child.status!==0)throw new Error(`state hash ${order} failed: ${child.stderr}`);
  return JSON.parse(child.stdout);
};
const sequence=run('sequence'),reverse=run('reverse'),random=run('random'),fresh=run('sequence');
for(const [label,report] of [['reverse',reverse],['random',random],['fresh-process',fresh]])if(JSON.stringify(report.orderIndependentDigest)!==JSON.stringify(sequence.orderIndependentDigest))throw new Error(`state digest differs in ${label}`);
const result={...sequence,checks:{sequence:true,reverse:true,random:true,freshProcess:true}};
await mkdir('outputs',{recursive:true});await writeFile('outputs/state-hash.json',`${JSON.stringify(result,null,2)}\n`);
console.log(JSON.stringify(result,null,2));
