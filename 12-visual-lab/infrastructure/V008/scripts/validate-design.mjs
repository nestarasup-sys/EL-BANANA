import {readFile} from 'node:fs/promises';
const read=async name=>JSON.parse(await readFile(new URL(`../design/${name}`,import.meta.url),'utf8'));
const [art,story]=await Promise.all([read('art-direction.json'),read('storyboard.json')]);
const errors=[];
if(story.fps!==30||story.durationInFrames!==600||story.width!==640||story.height!==360)errors.push('LAB-007 must be 600f, 30fps, 640x360');
if(story.continuousShot!==true||story.shotRange?.[0]!==0||story.shotRange?.[1]!==600)errors.push('one uninterrupted shot coverage is required');
let cursor=0;
for(const beat of story.beats??[]){if(beat.range[0]!==cursor||beat.range[1]<=beat.range[0])errors.push(`gap/overlap/invalid beat ${beat.id}`);cursor=beat.range[1];}
if(cursor!==600)errors.push(`beat coverage ends at ${cursor}, not 600`);
const handoffs=(story.beats??[]).slice(1).filter((beat,index)=>JSON.stringify(beat.focus)!==JSON.stringify(story.beats[index].focus)).length;
if(handoffs<2)errors.push('at least two explicit focus changes required');
if(!(story.beats??[]).some(beat=>beat.focus.length>1&&beat.focus.includes('source-landscape')&&beat.focus.includes('projected-landscape')))errors.push('relational source/projection beat missing');
if(!(story.beats??[]).some(beat=>beat.range[0]===540&&beat.range[1]===600&&beat.rest))errors.push('motivated final rest [540,600) missing');
const ids=new Set();
for(const event of story.events??[]){if(ids.has(event.id))errors.push(`duplicate event ${event.id}`);ids.add(event.id);if(event.frame<0||event.frame>600)errors.push(`invalid event frame ${event.id}`);}
for(const event of story.events??[])for(const parent of event.after??[]){const source=story.events.find(e=>e.id===parent);if(!source)errors.push(`missing dependency ${parent}`);else if(source.frame>event.frame)errors.push(`cause follows effect ${parent} -> ${event.id}`);}
if(art.status!=='pre-registered-before-code')errors.push('art direction must be registered before implementation');
if(art.metaphor.forbiddenInferences.length<3||art.metaphor.allowedInferences.length<2)errors.push('metaphor guardrails incomplete');
if(story.variants.length!==3||new Set(story.variants.map(v=>v.id)).size!==3)errors.push('V0/V1/V2 variants must be declared uniquely');
if(story.confounds.length<2)errors.push('variant confounds missing');
const alternatives=art.alternatives.map(v=>v.structure);
if(new Set(alternatives).size!==alternatives.length)errors.push('structural alternatives are duplicates');
const report={schemaVersion:1,mission:'V008',valid:errors.length===0,frames:story.durationInFrames,fps:story.fps,beatCount:story.beats.length,focusHandoffs:handoffs,relationalBeat:true,continuousShot:story.continuousShot,alternatives:art.alternatives.map(a=>a.id),errors};
console.log(JSON.stringify(report,null,2));
if(errors.length)process.exitCode=1;
