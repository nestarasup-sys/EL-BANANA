import {
  FRAME_COUNT, HEIGHT, WIDTH, cameraMatrix, clamp, distance,
  intervalProgress, parallaxPose, projectPoint, sampleDust, solveTwoBone, type CameraPose,
  type DustParticle, type Matrix2D, type Point, type VariantId,
} from './core.ts';

export type FocusTarget='bird'|'iris'|'projection'|'relation'|'caption'|'whole-stage';
export type FocusPlan=Readonly<{start:number;end:number;targets:readonly FocusTarget[];reason:string}>;
export type SceneVariant=Readonly<{id:VariantId;camera:'motivated'|'fixed';ambientLevel:0|1}>;
export const VARIANTS:Readonly<Record<VariantId,SceneVariant>>={
  V0:{id:'V0',camera:'motivated',ambientLevel:1},
  V1:{id:'V1',camera:'fixed',ambientLevel:1},
  V2:{id:'V2',camera:'motivated',ambientLevel:0},
};
export const FOCUS_PLAN:readonly FocusPlan[]=[
  {start:0,end:90,targets:['bird','iris'],reason:'establish gesture and mechanism'},
  {start:90,end:180,targets:['bird','iris'],reason:'track approach with lead room'},
  {start:180,end:240,targets:['iris'],reason:'make contact and opening legible'},
  {start:240,end:330,targets:['projection'],reason:'reveal consequence'},
  {start:330,end:420,targets:['relation'],reason:'show both source and projection simultaneously'},
  {start:420,end:480,targets:['caption'],reason:'read the poetic proposition'},
  {start:480,end:540,targets:['whole-stage'],reason:'return to full diorama'},
  {start:540,end:600,targets:['whole-stage'],reason:'hold all relations in motivated rest'},
];

export type SceneState=Readonly<{
  frame:number;variant:VariantId;camera:CameraPose;cameraMatrix:Matrix2D;focus:FocusPlan['targets'];
  identities:Readonly<{birdObjectId:'paper-bird';irisObjectId:'wall-iris';sourceObjectId:'source-amber-marker';projectionObjectId:'projection-amber-marker';sharedMotifId:'amber-disc';representationRelation:'distinct-objects-same-motif'}>;
  attachment:Readonly<{wingRootOwner:'bird-body';irisOwner:'folded-room';contactTarget:'iris-latch'|'none'}>;
  iris:{angle:number;latch:Point;contact:boolean;contactError:number};
  wing:{root:Point;elbow:Point;tip:Point;shoulder:number;elbowAngle:number};
  projection:{opacity:number;reveal:number;sourcePoint:Point;imagePoint:Point;relationOpacity:number};
  caption:{progress:number;firstLine:'O AVESSO TAMBÉM';secondLine:'É PAISAGEM.'};
  dust:readonly Point[];curtain:readonly Point[];bird:{bodyAngle:number;eyeShift:number;wingAlpha:number};
}>;

const CAMERA_KEYS:readonly Readonly<{frame:number;pose:CameraPose}>[]=[
  {frame:0,pose:{center:{x:255,y:184},zoom:1.02,rotation:0}},
  {frame:90,pose:{center:{x:250,y:178},zoom:1.08,rotation:0}},
  {frame:180,pose:{center:{x:263,y:174},zoom:1.13,rotation:0}},
  {frame:240,pose:{center:{x:387,y:171},zoom:1.14,rotation:0}},
  {frame:330,pose:{center:{x:320,y:180},zoom:0.91,rotation:0}},
  {frame:420,pose:{center:{x:330,y:240},zoom:1.00,rotation:0}},
  {frame:480,pose:{center:{x:320,y:180},zoom:0.90,rotation:0}},
  {frame:540,pose:{center:{x:320,y:180},zoom:0.90,rotation:0}},
  {frame:600,pose:{center:{x:320,y:180},zoom:0.90,rotation:0}},
];
const BIRD_ROOT={x:202,y:202};
const HOME_TIP={x:226,y:201};
const IRIS_CENTER={x:278,y:158};
const IRIS_RADIUS=32.2;
const IRIS_BASE_ANGLE=Math.atan2(139-IRIS_CENTER.y,252-IRIS_CENTER.x);
const rig={root:BIRD_ROOT,upper:58,lower:55,bend:1 as const,limits:{shoulder:[-2.2,-0.8] as const,elbow:[0.7,2.9] as const}};
const OUTREACH:readonly [Point,Point,Point,Point]=[HOME_TIP,{x:242,y:193},{x:256,y:170},{x:252,y:139}];
const RETRACT:readonly [Point,Point,Point,Point]=[{x:270.98190128797717,y:126.57411432483877},{x:265,y:168},{x:235,y:194},HOME_TIP];
const lerpPoint=(a:Point,b:Point,t:number):Point=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
function cubic(curve:readonly [Point,Point,Point,Point],t:number):Point{
  const u=1-t,a=curve[0],b=curve[1],c=curve[2],d=curve[3];
  return{x:u**3*a.x+3*u*u*t*b.x+3*u*t*t*c.x+t**3*d.x,y:u**3*a.y+3*u*u*t*b.y+3*u*t*t*c.y+t**3*d.y};
}
function irisProgress(frame:number){return frame<180?0:intervalProgress(frame,180,240);}
function irisLatch(frame:number):Point{
  const angle=IRIS_BASE_ANGLE+irisProgress(frame)*0.72;
  return{x:IRIS_CENTER.x+Math.cos(angle)*IRIS_RADIUS,y:IRIS_CENTER.y+Math.sin(angle)*IRIS_RADIUS};
}
function wingTarget(frame:number):Point{
  if(frame<90)return HOME_TIP;
  if(frame<180)return cubic(OUTREACH,intervalProgress(frame,90,180));
  if(frame<=240)return irisLatch(frame);
  if(frame<=300)return cubic(RETRACT,intervalProgress(frame,241,301));
  return HOME_TIP;
}
function cameraAt(frame:number,variant:SceneVariant):CameraPose{
  if(variant.camera==='fixed')return{center:{x:320,y:180},zoom:0.89,rotation:0};
  const current=CAMERA_KEYS.findIndex(k=>k.frame>frame),rightIndex=current<0?CAMERA_KEYS.length-1:current;
  if(rightIndex===0)return CAMERA_KEYS[0]!.pose;
  const left=CAMERA_KEYS[rightIndex-1]!,right=CAMERA_KEYS[rightIndex]!;
  const t=frame>=right.frame?1:frame<=left.frame?0:intervalProgress(frame,left.frame,right.frame);
  const eased=t*t*(3-2*t);
  return{center:lerpPoint(left.pose.center,right.pose.center,eased),zoom:left.pose.zoom+(right.pose.zoom-left.pose.zoom)*eased,rotation:left.pose.rotation+(right.pose.rotation-left.pose.rotation)*eased};
}
function focusAt(frame:number){return FOCUS_PLAN.find(p=>frame>=p.start&&frame<p.end)??FOCUS_PLAN[FOCUS_PLAN.length-1]!;}
function hash32(seed:number,key:string){let h=(2166136261^seed)>>>0;for(let i=0;i<key.length;i++)h=Math.imul(h^key.charCodeAt(i),16777619)>>>0;h^=h>>>16;h=Math.imul(h,0x7feb352d);h^=h>>>15;return h>>>0;}
const dustBank:readonly DustParticle[]=Array.from({length:18},(_,i)=>{
  const id=`dust-${String(i).padStart(2,'0')}`,r=(hash32(808,id)>>>0)/4294967296;
  const q=(hash32(808,`${id}-q`)>>>0)/4294967296;
  return{id,x:140+r*360,y:67+q*205,phase:r*Math.PI*2,speed:0.009+r*0.007,lifetime:600,birthFrame:0};
});

/** All mutable-looking values are sampled from (frame, immutable variant, fixed seed). */
export function sceneState(frame:number,variant:SceneVariant=VARIANTS.V0):SceneState{
  if(!Number.isInteger(frame)||frame<0||frame>=FRAME_COUNT)throw new RangeError('frame must be in [0,600)');
  const declared=VARIANTS[variant.id];if(!declared||declared.camera!==variant.camera||declared.ambientLevel!==variant.ambientLevel)throw new RangeError('unknown variant contract');
  const irisAngle=irisProgress(frame)*0.72,latch=irisLatch(frame),target=wingTarget(frame),pose=solveTwoBone(rig,target);
  const contacting=frame>=180&&frame<=240,contactError=distance(pose.tip,latch);
  const projectionReveal=frame<240?0:intervalProgress(frame,240,330);
  const relation=frame<330?0:frame<360?intervalProgress(frame,330,360):1;
  const reveal=clamp(projectionReveal);
  const curtainAmp=variant.ambientLevel===0?0:0.65*(1-intervalProgress(frame,456,540));
  const curtain=Array.from({length:7},(_,i)=>({x:44+i*9,y:72+Math.sin(frame*0.045+i*0.42)*curtainAmp}));
  const dust=variant.ambientLevel===0?[]:dustBank.map(p=>sampleDust(p,frame,540)).filter((p):p is {id:string;x:number;y:number}=>p!==null).map(({x,y})=>({x,y}));
  const birdRest=frame<90?0:frame<180?intervalProgress(frame,90,180):frame<240?1:frame<300?1-intervalProgress(frame,241,301):0;
  const irisOpacity=clamp(intervalProgress(frame,180,240));
  const captionProgress=frame<420?0:intervalProgress(frame,420,480);
  const camera=cameraAt(frame,variant);
  const wingAlpha=frame<90?0.72:frame<181?0.96:frame<=240?1:0.72;
  return{
    frame,variant:variant.id,camera,cameraMatrix:cameraMatrix(camera,WIDTH,HEIGHT),focus:focusAt(frame).targets,
    identities:{birdObjectId:'paper-bird',irisObjectId:'wall-iris',sourceObjectId:'source-amber-marker',projectionObjectId:'projection-amber-marker',sharedMotifId:'amber-disc',representationRelation:'distinct-objects-same-motif'},
    attachment:{wingRootOwner:'bird-body',irisOwner:'folded-room',contactTarget:contacting?'iris-latch':'none'},
    iris:{angle:irisAngle,latch,contact:contacting,contactError},
    wing:{root:BIRD_ROOT,elbow:pose.elbow,tip:pose.tip,shoulder:pose.shoulder,elbowAngle:pose.elbowAngle},
    projection:{opacity:reveal,reveal,sourcePoint:{x:112,y:145},imagePoint:{x:488,y:158},relationOpacity:relation},
    caption:{progress:captionProgress,firstLine:'O AVESSO TAMBÉM',secondLine:'É PAISAGEM.'},
    dust,curtain,bird:{bodyAngle:birdRest*0.025,eyeShift:frame<90?0:frame<120?intervalProgress(frame,90,120)*1.4:frame<480?1.4:1.4*(1-intervalProgress(frame,480,540)),wingAlpha},
  };
}

/** Direct pixel-space layering: d=1 semantic scene, d=.35 back wall, HUD stays unprojected. */
export function layerMatrices(state:SceneState):Readonly<{back:Matrix2D;world:Matrix2D;foreground:Matrix2D;hud:Matrix2D}>{
  const back=cameraMatrix(parallaxPose(state.camera,0.35),WIDTH,HEIGHT);
  const foreground=cameraMatrix(parallaxPose(state.camera,1.2),WIDTH,HEIGHT);
  return{back,world:state.cameraMatrix,foreground,hud:[1,0,0,1,0,0]};
}

export function visualState(state:SceneState){
  const {frame:_frame,...visual}=state;return visual;
}
export function focusRoi(target:FocusTarget):readonly import('./core.ts').Rect[]{
  switch(target){
    case'bird':return[{x:155,y:151,width:105,height:112}];
    case'iris':return[{x:232,y:112,width:92,height:92}];
    case'projection':return[{x:374,y:83,width:205,height:153}];
    case'relation':return[{x:48,y:99,width:136,height:115},{x:376,y:83,width:205,height:153}];
    case'caption':return[{x:154,y:277,width:332,height:62}];
    case'whole-stage':return[{x:24,y:35,width:592,height:307}];
  }
}

export const cameraAtFrame=(frame:number,variant:SceneVariant=VARIANTS.V0)=>cameraAt(frame,variant);
