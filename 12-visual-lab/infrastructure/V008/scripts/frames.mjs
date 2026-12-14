import {film,gallery,choreographyGallery} from '../src/svg.ts';
const [v='V0',rev='1',mode='all']=process.argv.slice(2);
const frames=mode==='all'?Array.from({length:v==='gallery'?180:v==='choreography'?480:600},(_,i)=>i):mode.split(',').map(Number);
for(const f of frames)console.log(JSON.stringify({f,svg:v==='gallery'?gallery(f):v==='choreography'?choreographyGallery(f):film(f,v,Number(rev))}));
