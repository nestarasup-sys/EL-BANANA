import {progress,distance,keyed,requireThat,attach,reparent,overlap,type Point,type Camera} from './core.ts';
const P:Point[]=[[460/3,180],[250,100],[1150/3,260],[1450/3,180]];
function cubic(u:number):Point{const k=1-u;return [k*k*k*P[0][0]+3*k*k*u*P[1][0]+3*k*u*u*P[2][0]+u*u*u*P[3][0],k*k*k*P[0][1]+3*k*k*u*P[1][1]+3*k*u*u*P[2][1]+u*u*u*P[3][1]]}
const curve=Array.from({length:513},(_,i)=>cubic(i/512));const lengths=curve.reduce<number[]>((a,p,i)=>{a.push(i?a[i-1]+distance(p,curve[i-1]):0);return a},[]);
export function arc(u:number):Point{if(u<=0)return P[0];if(u>=1)return P[3];let target=u*lengths.at(-1)!;let i=lengths.findIndex(x=>x>=target),a=curve[i-1],b=curve[i],t=(target-lengths[i-1])/(lengths[i]-lengths[i-1]);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
export type Choreo={id:string;point:Point;reaction:number;camera:Camera;trail:Point[];particles:{point:Point;alpha:number}[];ambient:number;bars:number[];underline:number;rest:boolean};
export function validateChoreo(s:Choreo,f:number){requireThat(s.id==='energy-A','continuity');requireThat(f>=150||s.reaction===0,'early reaction');requireThat(f<150||distance(s.point,P[3])<1e-8,'arrival');requireThat(!s.bars.length||s.bars.join(',')==='20,40,30','data');return s}
export function choreography(id:number,f:number,lag=3,amplitude=.05,zeta=1):Choreo{requireThat(Number.isInteger(id)&&id>=0&&id<=12&&Number.isInteger(f)&&f>=0&&f<480,'choreography range');const k=id===0?[0,75,150,225,330,420].filter(x=>x<=f).at(-1)!:f;const travel=progress(k,75,151,id===8?'linear':'smooth'),point=arc(travel);let camera:Camera={x:320,y:180,zoom:1,angle:0};if(id!==3){const u=progress(k,75,150)-progress(k,330,390);camera={x:320+40*u,y:180,zoom:1+.05*u,angle:0}}let reaction=0;if(k>=150){const age=(k-150)/30;reaction=progress(k,150,180)*(1-progress(k,180,205));if(id===5)reaction=amplitude*(progress(k,150+lag,180+lag)-progress(k,180+lag,205+lag));if(id===6){requireThat(zeta===1||zeta===.7,'zeta');const t=age;reaction=zeta===1?12*t*Math.exp(-12*t):Math.exp(-zeta*12*t)*Math.sin(12*Math.sqrt(1-zeta*zeta)*t);if(k>=205)reaction=0}}if(id===12&&k>=149&&k<150)reaction=.2;const trail:Point[]=id===4||k<75||k>=166?[]:[4,8,12,16].map(l=>arc(progress(Math.max(75,k-l),75,151,id===8?'linear':'smooth')));const particles=id===9&&k>=75&&k<166?Array.from({length:100},(_,i)=>({point:[point[0]+(keyed(709,'x'+i)-.5)*40,point[1]+(keyed(709,'y'+i)-.5)*30] as Point,alpha:.22*(1-progress(k,150,166))})):[];let ambient=id===4?0:id===7?Math.sin(k*.06)*.8:k<75||k>=150?0:Math.sin(k*.07)*Math.sin(Math.PI*progress(k,75,150));if(id===1)ambient=k>=75&&k<205?Math.sin(k*.1):0;return validateChoreo({id:id===10&&k>=150?'energy-B':'energy-A',point,reaction,camera,trail,particles,ambient,bars:id===11?[20,40,30]:[],underline:k<225?0:k<330?progress(k,225,250):k<420?0:progress(k,420,435),rest:k>=435&&id!==7},f)}
export const choreographyIds=[0,1,2,3,4,5,6,7,8,9,11];
export function fk(q1:number,q2:number,l1=220,l2=180):Point{return [l1*Math.cos(q1)+l2*Math.cos(q1+q2),l1*Math.sin(q1)+l2*Math.sin(q1+q2)]}
export function ik(target:Point,branch:1|-1,l1=220,l2=180):{q1:number;q2:number}{let d=Math.hypot(...target);requireThat(d>Math.abs(l1-l2)+1e-8&&d<l1+l2-1e-8,'reach/singular');let q2=branch*Math.acos((d*d-l1*l1-l2*l2)/(2*l1*l2)),q1=Math.atan2(target[1],target[0])-Math.atan2(l2*Math.sin(q2),l1+l2*Math.cos(q2));return {q1,q2}}
export function checkK(){
  const checked:string[]=[];const ok=(id:string,b:unknown)=>{requireThat(b,id);checked.push(id)};const fails=(fn:()=>unknown)=>{try{fn();return false}catch{return true}};
  const jointLimit=(q:{q1:number;q2:number})=>requireThat(q.q2>=.1&&q.q2<=2.8,'joint limit');
  const handoff=(a:Point,b:Point)=>requireThat(distance(a,b)<1e-8,'handoff');
  const owners=(intervals:[number,number][],d:number)=>{let cursor=0;for(const [a,b] of intervals){requireThat(a===cursor&&b>a,'ownership gap/overlap');cursor=b}requireThat(cursor===d,'ownership coverage')};
  const support=(center:Point,r:number,top:number)=>requireThat(Math.abs(center[1]+r-top)<1e-8,'support before release');
  const horizontalCapsuleOverlap=(x0:number,x1:number,y:number,r:number,b:[number,number,number,number])=>{const dx=Math.max(0,b[0]-x1,x0-(b[0]+b[2])),dy=Math.max(0,b[1]-y,y-(b[1]+b[3]));return Math.hypot(dx,dy)<r};
  const nonzeroPath=(ps:Point[])=>requireThat(ps.slice(1).reduce((s,p,i)=>s+distance(p,ps[i]),0)>1e-8,'zero path');
  ok('K01',distance(fk(0,Math.PI/2),[220,180])<1e-8);
  for(const sign of [1,-1] as const){let q=ik([200,120],sign);ok('K02-'+sign,distance(fk(q.q1,q.q2),[200,120])<1e-8)}
  ok('K03',fails(()=>ik([450,0],1)));ok('K04',fails(()=>ik([0,0],1)));ok('K05',fails(()=>ik([400,0],1)));
  let q=ik([200,120],-1);ok('K06',fails(()=>jointLimit(q)));
  ok('K07',Array.from({length:150},(_,f)=>{let p:Point=[200+30*Math.sin(f/149*Math.PI),120],q=ik(p,1);return q.q2>0&&distance(fk(q.q1,q.q2),p)<1e-8}).every(Boolean));
  let q2=ik(fk(.2,.7),1);handoff(fk(q2.q1,q2.q2),fk(.2,.7));ok('K08',fails(()=>handoff(fk(q2.q1,q2.q2),[0,0])));
  const plant=(root:number,local:number)=>root+local;ok('K09',Array.from({length:24},(_,f)=>plant(f*80/24,-f*80/24)).every(x=>Math.abs(x)<1e-8)&&plant(80,0)!==0);
  owners([[0,150],[150,330],[330,540]],540);ok('K10',fails(()=>owners([[0,151],[150,540]],540))&&fails(()=>owners([[0,149],[150,540]],540))&&distance(attach(reparent([10,20],[3,4],.2),[3,4],.2),[10,20])<1e-8);
  support([0,10],5,15);ok('K11',fails(()=>support([0,9],5,15)));
  ok('K12',horizontalCapsuleOverlap(0,10,5,2,[8,6,3,3])&&!horizontalCapsuleOverlap(0,10,5,2,[8,8,3,3]));
  ok('K13',Math.hypot((1+(-1))/2,0)===0&&Math.hypot(...fk(0,0,1,0))===1);
  nonzeroPath([[0,0],[1,0],[0,0]]);ok('K14',fails(()=>nonzeroPath([[0,0],[0,0]])));
  ok('K15',overlap([0,0,10,10],[4,4,4,4])===16&&overlap([0,0,10,10],[11,11,2,2])===0);
  const seq=Array.from({length:480},(_,f)=>JSON.stringify(choreography(2,f)));ok('K16',seq.every((_,i)=>{const f=(137*i+29)%480;return seq[f]===JSON.stringify(choreography(2,f))}));return checked
}
