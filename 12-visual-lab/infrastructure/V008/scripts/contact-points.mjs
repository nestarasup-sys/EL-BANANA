import {scene,project,variants} from '../src/core.ts';
const frames=[0,44,74,75,120,179,180,239,299,300,345,359,389,390,449,450,451,599];
for(const v of variants)for(const f of frames){const s=scene(f,v);for(const a of [s.a,s.b])console.log(JSON.stringify({v,f,id:a.id,top:project(a.top,s.camera),mid:project([a.anchor[0],(a.anchor[1]+a.top[1])/2],s.camera),inside:project([a.top[0],a.top[1]+6],s.camera)}))}
