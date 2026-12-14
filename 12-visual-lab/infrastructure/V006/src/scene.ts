import { circleSupportContact, distance, forwardKinematics, radians, smoothstepFrame, solveIK2R, type ArmRig, type FKPose, type IKResult, type Vec2 } from "./geometry.ts";

export type SceneVariant = "V0" | "V1" | "V2" | "V3";
export const DURATION = 540;
export const FPS = 30;
export const REST: Vec2 = { x:269, y:180 };
export const SOURCE: Vec2 = { x:260, y:219 };
export const ANTICIPATION: Vec2 = { x:267, y:186 };
export const APPROACH: Vec2 = { x:248, y:211 };
export const GRASP: Vec2 = SOURCE;
export const HIGH: Vec2 = { x:330, y:120 };
export const HIGH_LOW: Vec2 = { x:330, y:142 };
export const PLACE: Vec2 = { x:354, y:145 };
export const RETRACT: Vec2 = { x:304, y:132 };
export const SEED_RADIUS = 13;
export const SOURCE_PLATFORM = { left:222, right:298, top:232, bottom:240 };
export const DESTINATION_PLATFORM = { left:317, right:391, top:158, bottom:166 };

export const SCENE_RIG: ArmRig = {
  root: { position:{x:240,y:166}, rotation:0, scale:1 },
  upperLength:74,
  lowerLength:61,
  shoulder:{min:radians(-150),max:radians(90)},
  elbow:{min:radians(20),max:radians(155)},
  bend:1,
  minAbsSin:0.05,
  epsilon:1e-6,
};

export const seedFrom = [
  {id:"left",point:{x:-14,y:0}}, {id:"upper-left",point:{x:-9,y:-7}}, {id:"top-left",point:{x:-3,y:-10}}, {id:"top-right",point:{x:6,y:-8}},
  {id:"right",point:{x:14,y:0}}, {id:"lower-right",point:{x:7,y:7}}, {id:"bottom",point:{x:0,y:9}}, {id:"lower-left",point:{x:-9,y:6}},
] as const;
export const seedTo = [
  {id:"left",point:{x:-13,y:0}}, {id:"upper-left",point:{x:-9,y:-9}}, {id:"top-left",point:{x:-4,y:-12}}, {id:"top-right",point:{x:5,y:-12}},
  {id:"right",point:{x:13,y:0}}, {id:"lower-right",point:{x:9,y:9}}, {id:"bottom",point:{x:0,y:13}}, {id:"lower-left",point:{x:-9,y:9}},
] as const;

export type SceneKinematics = IKResult | Readonly<{status:"fk-control";pose:FKPose;diagnostics:readonly string[]}>;
const controlSegments = [
  {start:60,end:75,from:REST,to:ANTICIPATION},
  {start:90,end:120,from:ANTICIPATION,to:APPROACH},
  {start:120,end:150,from:APPROACH,to:GRASP},
  {start:180,end:240,from:GRASP,to:HIGH},
  {start:240,end:300,from:HIGH,to:PLACE},
  {start:330,end:360,from:PLACE,to:RETRACT},
  {start:360,end:390,from:RETRACT,to:REST},
] as const;
const endpointPose = (target:Vec2):FKPose => {
  const solved=solveIK2R(SCENE_RIG,target,1);
  if(solved.status!=="solved")throw new RangeError(`invalid shared control key pose: ${solved.status}`);
  return {shoulder:solved.shoulder,elbow:solved.elbow};
};
const makeControlSegments=(highWaypoint:Vec2)=>Object.freeze(controlSegments.map(segment=>{
  const from=segment.from===HIGH?highWaypoint:segment.from;
  const to=segment.to===HIGH?highWaypoint:segment.to;
  return {start:segment.start,end:segment.end,from:endpointPose(from),to:endpointPose(to)};
}));
const CONTROL_SEGMENTS_HIGH=makeControlSegments(HIGH);
const CONTROL_SEGMENTS_LOW=makeControlSegments(HIGH_LOW);
const REST_CONTROL_POSE=endpointPose(REST);
export const CONTROL_KEY_POSES=Object.freeze(CONTROL_SEGMENTS_HIGH);

function controlPoseAt(frame:number,variant:SceneVariant):FKPose {
  let pose=REST_CONTROL_POSE;
  const segments=variant==="V2"?CONTROL_SEGMENTS_LOW:CONTROL_SEGMENTS_HIGH;
  for(const segment of segments){
    const from=segment.from,to=segment.to;
    if(frame>=segment.start&&frame<segment.end){
      const p=smoothstepFrame(frame,segment.start,segment.end);
      return {shoulder:from.shoulder+(to.shoulder-from.shoulder)*p,elbow:from.elbow+(to.elbow-from.elbow)*p};
    }
    if(frame>=segment.end)pose=to;
  }
  return pose;
}

export function sceneTarget(frame:number,variant:SceneVariant="V0"):Vec2 {
  if(!Number.isInteger(frame)||frame<0||frame>=DURATION) throw new RangeError("scene frame must be in [0, 540)");
  const high=variant==="V2"?HIGH_LOW:HIGH;
  if(frame<60)return REST;
  if(frame<75)return blend(frame,60,75,REST,ANTICIPATION);
  if(frame<90)return ANTICIPATION;
  if(frame<120)return blend(frame,90,120,ANTICIPATION,APPROACH);
  if(frame<150)return blend(frame,120,150,APPROACH,GRASP);
  if(frame<180)return GRASP;
  if(frame<240)return blend(frame,180,240,GRASP,high);
  if(frame<300)return blend(frame,240,300,high,PLACE);
  if(frame<330)return PLACE;
  if(frame<360)return blend(frame,330,360,PLACE,RETRACT);
  if(frame<390)return blend(frame,360,390,RETRACT,REST);
  return REST;
}

function blend(frame:number,start:number,end:number,a:Vec2,b:Vec2):Vec2 {
  const p=smoothstepFrame(frame,start,end);
  return {x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p};
}

export function sceneTimelineState(frame:number,variant:SceneVariant="V0") {
  const target=sceneTarget(frame,variant);
  let ik:SceneKinematics;
  let joints;
  if(variant==="V1"){
    const pose=controlPoseAt(frame,variant);
    joints=forwardKinematics(SCENE_RIG,pose);
    ik={status:"fk-control",pose,diagnostics:["authored FK pose interpolation; no per-frame IK solve"]};
  } else {
    const solved=solveIK2R(SCENE_RIG,target,1);
    if(solved.status!=="solved") throw new RangeError(`scene IK ${solved.status} at frame ${frame}: ${"reason" in solved?solved.reason:"unknown"}`);
    ik=solved;
    joints=solved.pose;
  }
  const gripClosed=frame>=150&&frame<330;
  const owner=frame<150?"source-world":frame<330?"wrist":"destination-world";
  const seedCenter=owner==="wrist" ? joints.wristWorld : owner==="source-world"?{...SOURCE}:{...PLACE};
  const morph=smoothstepFrame(frame,330,360);
  const halo=frame<360?0:frame<375?0.38*smoothstepFrame(frame,360,375):frame<390?0.38*(1-smoothstepFrame(frame,375,390)):0;
  const sensor=frame<30?22*smoothstepFrame(frame,0,30):frame<390?22:frame<420?22*(1-smoothstepFrame(frame,390,420)):0;
  const cameraEnabled=variant!=="V1"&&variant!=="V3";
  const camP=frame<180?0:frame<240?smoothstepFrame(frame,180,240):frame<330?1:frame<390?1-smoothstepFrame(frame,330,390):0;
  const camera={zoom:cameraEnabled?1+0.035*camP:1,offsetX:cameraEnabled?-12*camP:0,offsetY:cameraEnabled?5*camP:0};
  const seedVertices=seedFrom.map((vertex,index)=>({id:vertex.id,point:{x:seedCenter.x+(vertex.point.x+(seedTo[index]!.point.x-vertex.point.x)*morph),y:seedCenter.y+(vertex.point.y+(seedTo[index]!.point.y-vertex.point.y)*morph)}}));
  return {frame,variant,target,ik,joints,gripClosed,owner,seedCenter,seedVertices,morph,halo,sensor,camera,resting:frame>=420};
}

export function sceneStateHashPayload(variant:SceneVariant="V0") {
  return Array.from({length:DURATION},(_,frame)=>sceneTimelineState(frame,variant));
}

export function contactReport(frame:number,variant:SceneVariant="V0") {
  const state=sceneTimelineState(frame,variant);
  const stand=state.owner==="source-world"?SOURCE_PLATFORM:DESTINATION_PLATFORM;
  const supportContact=circleSupportContact(state.seedCenter,SEED_RADIUS,stand,SCENE_RIG.epsilon);
  const support=(state.owner==="source-world"||state.owner==="destination-world")&&supportContact.valid;
  const grasp=state.owner==="wrist"?distance(state.seedCenter,state.joints.wristWorld):null;
  return {frame,owner:state.owner,support,supportGap:supportContact.supportGap,centerSupported:supportContact.centerSupported,edgeSupported:supportContact.edgeSupported,graspResidual:grasp,contactValid:state.owner==="wrist"?grasp!==null&&grasp<=SCENE_RIG.epsilon:support};
}
