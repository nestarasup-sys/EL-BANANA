/** Experimental, renderer-independent primitives for the V008 living-shot contract. */
export type Point = Readonly<{x:number;y:number}>;
export type Rect = Readonly<{x:number;y:number;width:number;height:number}>;
export type Matrix2D = readonly [number,number,number,number,number,number];
export type CameraPose = Readonly<{center:Point;zoom:number;rotation:number}>;
export type VariantId = 'V0'|'V1'|'V2';

export const clamp=(v:number,a=0,b=1)=>{finite(v,'value');if(a>b)throw new RangeError('invalid clamp range');return Math.min(b,Math.max(a,v));};
export const lerp=(a:number,b:number,t:number)=>a+(b-a)*clamp(t);
export const smoothstep=(t:number)=>{const x=clamp(t);return x*x*(3-2*x);};
export function finite(v:number,name:string):number{if(!Number.isFinite(v))throw new RangeError(`${name} must be finite`);return v;}
export function integer(v:number,name:string):number{finite(v,name);if(!Number.isInteger(v))throw new RangeError(`${name} must be an integer`);return v;}
export function distance(a:Point,b:Point){return Math.hypot(a.x-b.x,a.y-b.y);}

/** End frame is exclusive; the last occupied frame (end-1) exactly reaches 1. */
export function intervalProgress(frame:number,start:number,end:number):number{
  integer(frame,'frame');integer(start,'start');integer(end,'end');
  if(start<0||end<=start)throw new RangeError('expected a non-empty half-open interval');
  if(frame<start)return 0;if(frame>=end-1)return 1;
  return (frame-start)/(end-start-1);
}
export function intervalLerp(frame:number,start:number,end:number,a:number,b:number,ease:(x:number)=>number=smoothstep){
  return lerp(a,b,ease(intervalProgress(frame,start,end)));
}

/** World-to-screen view matrix; camera center maps to viewport center. */
export function cameraMatrix(pose:CameraPose,width:number,height:number):Matrix2D{
  const {center,zoom,rotation}=pose;
  if(!(zoom>0))throw new RangeError('camera zoom must be positive');
  for(const [n,v] of Object.entries({cx:center.x,cy:center.y,zoom,rotation,width,height}))finite(v,n);
  if(width<=0||height<=0)throw new RangeError('viewport must be positive');
  const c=Math.cos(rotation),s=Math.sin(rotation),a=zoom*c,b=-zoom*s,cc=zoom*s,d=zoom*c;
  const canonical=(value:number)=>Object.is(value,-0)?0:value;
  return [a,b,cc,d,width/2-a*center.x-cc*center.y,height/2-b*center.x-d*center.y].map(canonical) as unknown as Matrix2D;
}
export function applyMatrix(m:Matrix2D,p:Point):Point{
  return{x:m[0]*p.x+m[2]*p.y+m[4],y:m[1]*p.x+m[3]*p.y+m[5]};
}
export function invertMatrix(m:Matrix2D):Matrix2D{
  const [a,b,c,d,e,f]=m,det=a*d-b*c;
  if(!Number.isFinite(det)||Math.abs(det)<1e-10)throw new RangeError('camera matrix is singular');
  const ia=d/det,ib=-b/det,ic=-c/det,id=a/det;
  return[ia,ib,ic,id,-ia*e-ic*f,-ib*e-id*f];
}
export function projectPoint(pose:CameraPose,p:Point,width=640,height=360){return applyMatrix(cameraMatrix(pose,width,height),p);}
export function unprojectPoint(pose:CameraPose,p:Point,width=640,height=360){return applyMatrix(invertMatrix(cameraMatrix(pose,width,height)),p);}
export function parallaxPose(pose:CameraPose,depth:number,reference:Point={x:320,y:180}):CameraPose{
  if(depth<0||depth>1.3)throw new RangeError('parallax depth outside declared [0,1.3]');
  return{...pose,center:{x:reference.x+(pose.center.x-reference.x)*depth,y:reference.y+(pose.center.y-reference.y)*depth}};
}
export function projectRect(pose:CameraPose,rect:Rect,width=640,height=360):Rect{
  const pts=[{x:rect.x,y:rect.y},{x:rect.x+rect.width,y:rect.y},{x:rect.x,y:rect.y+rect.height},{x:rect.x+rect.width,y:rect.y+rect.height}].map(p=>projectPoint(pose,p,width,height));
  const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y),left=Math.min(...xs),top=Math.min(...ys);
  return{x:left,y:top,width:Math.max(...xs)-left,height:Math.max(...ys)-top};
}
export function unionRects(rects:readonly Rect[]):Rect{
  if(!rects.length)throw new RangeError('ROI union requires at least one rectangle');
  const left=Math.min(...rects.map(r=>r.x)),top=Math.min(...rects.map(r=>r.y));
  const right=Math.max(...rects.map(r=>r.x+r.width)),bottom=Math.max(...rects.map(r=>r.y+r.height));
  return{x:left,y:top,width:right-left,height:bottom-top};
}
export function withinRect(inner:Rect,outer:Rect,epsilon=1e-6){
  return inner.x>=outer.x-epsilon&&inner.y>=outer.y-epsilon&&inner.x+inner.width<=outer.x+outer.width+epsilon&&inner.y+inner.height<=outer.y+outer.height+epsilon;
}

export type Event=Readonly<{id:string;frame:number;after?:readonly string[]}>;
export function validateEventDag(events:readonly Event[],duration:number):string[]{
  const errors:string[]=[],byId=new Map<string,Event>();
  for(const event of events){
    if(!event.id||byId.has(event.id))errors.push(`duplicate/empty event id: ${event.id}`);
    if(!Number.isInteger(event.frame)||event.frame<0||event.frame>duration)errors.push(`event frame outside [0,D]: ${event.id}`);
    byId.set(event.id,event);
  }
  const visiting=new Set<string>(),visited=new Set<string>();
  const visit=(id:string)=>{
    if(visiting.has(id)){errors.push(`event dependency cycle at ${id}`);return;}
    if(visited.has(id))return;
    const event=byId.get(id);if(!event)return;
    visiting.add(id);
    for(const depId of event.after??[]){
      const dep=byId.get(depId);if(!dep){errors.push(`missing event dependency ${depId} for ${id}`);continue;}
      if(dep.frame>event.frame)errors.push(`causal dependency occurs after event: ${depId} -> ${id}`);
      visit(depId);
    }
    visiting.delete(id);visited.add(id);
  };
  for(const id of byId.keys())visit(id);
  return errors;
}

export type Writer=Readonly<{id:string;channel:string;start:number;end:number;mode:'replace'|'add'|'multiply';targetId?:string}>;
export function validateWriters(writers:readonly Writer[]):string[]{
  const errors:string[]=[];
  for(const [i,w] of writers.entries()){
    if(!w.id||!w.channel||w.start<0||w.end<=w.start)errors.push(`invalid writer ${w.id}`);
    if(w.mode==='replace')for(const other of writers.slice(i+1))if(other.mode==='replace'&&other.channel===w.channel&&Math.max(w.start,other.start)<Math.min(w.end,other.end))errors.push(`overlapping replace writers ${w.id}/${other.id} on ${w.channel}`);
  }
  return errors;
}

export type Attachment=Readonly<{owner:string;position:Point;rotation:number}>;
export type RigidTransform=Readonly<{position:Point;rotation:number}>;
export function attachmentWorld(local:Attachment,owner:RigidTransform):RigidTransform{
  const c=Math.cos(owner.rotation),s=Math.sin(owner.rotation);
  return{position:{x:owner.position.x+c*local.position.x-s*local.position.y,y:owner.position.y+s*local.position.x+c*local.position.y},rotation:owner.rotation+local.rotation};
}
export function reparentPreservingWorld(world:RigidTransform,newOwner:string,owner:RigidTransform):Attachment{
  const dx=world.position.x-owner.position.x,dy=world.position.y-owner.position.y,c=Math.cos(owner.rotation),s=Math.sin(owner.rotation);
  return{owner:newOwner,position:{x:c*dx+s*dy,y:-s*dx+c*dy},rotation:world.rotation-owner.rotation};
}

export type TwoBone=Readonly<{root:Point;upper:number;lower:number;bend:1|-1;limits?:Readonly<{shoulder:readonly [number,number];elbow:readonly [number,number]}>}>;
export type TwoBonePose=Readonly<{root:Point;elbow:Point;tip:Point;shoulder:number;elbowAngle:number;reachError:number}>;
export function solveTwoBone(rig:TwoBone,target:Point):TwoBonePose{
  if(!(rig.upper>0&&rig.lower>0))throw new RangeError('bone lengths must be positive');
  const dx=target.x-rig.root.x,dy=target.y-rig.root.y,d=Math.hypot(dx,dy),lo=Math.abs(rig.upper-rig.lower)+1e-6,hi=rig.upper+rig.lower-1e-6;
  if(d<lo||d>hi)throw new RangeError('target outside two-bone reach');
  const c2=clamp((d*d-rig.upper**2-rig.lower**2)/(2*rig.upper*rig.lower),-1,1),elbowAngle=rig.bend*Math.acos(c2);
  const shoulder=Math.atan2(dy,dx)-Math.atan2(rig.lower*Math.sin(elbowAngle),rig.upper+rig.lower*Math.cos(elbowAngle));
  if(rig.limits){
    const [s0,s1]=rig.limits.shoulder,[e0,e1]=rig.limits.elbow;
    if(![s0,s1,e0,e1].every(Number.isFinite)||s0>s1||e0>e1)throw new RangeError('invalid joint limits');
    if(shoulder<s0-1e-9||shoulder>s1+1e-9||elbowAngle<e0-1e-9||elbowAngle>e1+1e-9)throw new RangeError('pose violates joint limits');
  }
  const elbow={x:rig.root.x+rig.upper*Math.cos(shoulder),y:rig.root.y+rig.upper*Math.sin(shoulder)};
  const tip={x:elbow.x+rig.lower*Math.cos(shoulder+elbowAngle),y:elbow.y+rig.lower*Math.sin(shoulder+elbowAngle)};
  return{root:rig.root,elbow,tip,shoulder,elbowAngle,reachError:distance(tip,target)};
}
export function segmentPointDistance(a:Point,b:Point,p:Point):number{
  const dx=b.x-a.x,dy=b.y-a.y,den=dx*dx+dy*dy;
  const t=den===0?0:clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/den);
  return distance(p,{x:a.x+t*dx,y:a.y+t*dy});
}
export function pointInPolygon(point:Point,polygon:readonly Point[]):boolean{
  if(polygon.length<3)return false;let inside=false;
  for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
    const a=polygon[i]!,b=polygon[j]!;
    if(((a.y>point.y)!==(b.y>point.y))&&(point.x<(b.x-a.x)*(point.y-a.y)/(b.y-a.y)+a.x))inside=!inside;
  }
  return inside;
}

export type DustParticle=Readonly<{id:string;x:number;y:number;phase:number;speed:number;lifetime:number;birthFrame:number}>;
export type DustSample=Readonly<{id:string;x:number;y:number}>;
/** Real half-open lifetime is checked before a rest stop; only living particles may settle. */
export function sampleDust(p:DustParticle,frame:number,restFrame=540):DustSample|null{
  integer(frame,'frame');integer(p.birthFrame,'birthFrame');integer(p.lifetime,'lifetime');
  if(frame<p.birthFrame||frame>=p.birthFrame+p.lifetime)return null;
  if(p.lifetime<=0)throw new RangeError('particle lifetime must be positive');
  for(const [n,v] of Object.entries({x:p.x,y:p.y,phase:p.phase,speed:p.speed}))finite(v,n);
  const f=Math.min(frame,restFrame),age=f-p.birthFrame,settle=1-smoothstep((f-(restFrame-84))/84);
  return{id:p.id,x:p.x+Math.cos(p.phase+p.speed*age*settle)*0.7,y:p.y+Math.sin(p.phase*1.7+p.speed*age*0.8*settle)*0.55};
}
export function emitterFrames(start:number,end:number,rate:number,cap:number):number[]{
  for(const [n,v] of Object.entries({start,end,rate,cap}))integer(v,n);
  if(start<0||end<start||rate<0||cap<0||cap>4096)throw new RangeError('invalid emitter window or cap');
  if(rate===0||cap===0||end===start)return[];
  if(end-start>100_000)throw new RangeError('emitter window exceeds explicit safety cap');
  const out:number[]=[];for(let frame=start;frame<end&&out.length<cap;frame++)for(let i=0;i<rate&&out.length<cap;i++)out.push(frame);
  return out;
}

export const FRAME_COUNT=600;
export const FPS=30;
export const WIDTH=640;
export const HEIGHT=360;
export const SAFE_RECT:Rect={x:24,y:18,width:592,height:324};
export const EVENTS:readonly Event[]=[
  {id:'E-open',frame:0},{id:'E-reach',frame:90,after:['E-open']},{id:'E-contact',frame:180,after:['E-reach']},
  {id:'E-iris-open',frame:240,after:['E-contact']},{id:'E-projection-ready',frame:330,after:['E-iris-open']},
  {id:'E-relation',frame:330,after:['E-projection-ready']},{id:'E-caption',frame:420,after:['E-relation']},
  {id:'E-caption-full',frame:480,after:['E-caption']},{id:'E-rest',frame:540,after:['E-caption-full']},{id:'E-end',frame:600,after:['E-rest']},
];
export const WRITERS:readonly Writer[]=[
  {id:'camera-main',channel:'camera.pose',start:0,end:540,mode:'replace'},
  {id:'camera-final-hold',channel:'camera.pose',start:540,end:600,mode:'replace'},
  {id:'wing-reach',channel:'bird.wing-tip',start:0,end:240,mode:'replace',targetId:'iris-latch'},
  {id:'wing-retract',channel:'bird.wing-tip',start:240,end:300,mode:'replace'},
  {id:'wing-rest',channel:'bird.wing-tip',start:300,end:600,mode:'replace'},
  {id:'iris-action',channel:'iris.angle',start:0,end:240,mode:'replace'},
  {id:'projection-reveal',channel:'projection.opacity',start:240,end:330,mode:'replace'},
  {id:'caption-reveal',channel:'caption.progress',start:420,end:480,mode:'replace'},
  {id:'ambient-dust',channel:'ambient.dust',start:0,end:540,mode:'add'},
  {id:'ambient-rest',channel:'ambient.dust',start:540,end:600,mode:'replace'},
];

export function validateLivingShot():string[]{
  const errors=[...validateEventDag(EVENTS,FRAME_COUNT),...validateWriters(WRITERS)];
  if(FRAME_COUNT!==FPS*20||WIDTH!==640||HEIGHT!==360)errors.push('composition contract mismatch');
  for(let frame=0;frame<FRAME_COUNT;frame++){
    const progress=intervalProgress(frame,420,480);
    if(progress<0||progress>1)errors.push(`caption progress outside range at ${frame}`);
  }
  return errors;
}
