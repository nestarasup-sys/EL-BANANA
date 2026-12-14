import { distance, radians, solveIK2R, smoothstepFrame, type ArmRig, type IKResult, type Vec2 } from "./geometry.ts";

export const B01_JOINTS = {
  extensionId: "B01-JOINTS",
  sourceFixtureId: "B01",
  status: "separate-experimental-extension",
  fps: 30,
  durationInFrames: 150,
  seed: 709,
  originalJoints: {
    shoulder: { x: 620, y: 470 },
    elbow: { x: 700, y: 560 },
    wrist: { x: 800, y: 520 },
  },
  targets: { rest: { x: 800, y: 520 }, pick: { x: 775, y: 400 } },
} as const;

const shoulder = B01_JOINTS.originalJoints.shoulder;
const elbow = B01_JOINTS.originalJoints.elbow;
const wrist = B01_JOINTS.originalJoints.wrist;
const upperLength = distance(shoulder, elbow);
const lowerLength = distance(elbow, wrist);
export const B01_JOINTS_RIG: ArmRig = {
  root: { position: shoulder, rotation: 0, scale: 1 },
  upperLength,
  lowerLength,
  shoulder: { min: radians(-90), max: radians(120) },
  elbow: { min: radians(-160), max: radians(-10) },
  bend: -1,
  minAbsSin: 0.05,
  epsilon: 1e-6,
};

export type B01JointsFrame = Readonly<{ frame:number; target:Vec2; ik:IKResult; sourceFixturePreserved:true }>;
export function b01JointsState(frame:number):B01JointsFrame {
  if(!Number.isInteger(frame)||frame<0||frame>=B01_JOINTS.durationInFrames) throw new RangeError("B01-JOINTS frame must be in [0, 150)");
  const rest=B01_JOINTS.targets.rest, pick=B01_JOINTS.targets.pick;
  const target=frame<30?rest:frame<75?mixTarget(frame,30,75,rest,pick):frame<120?mixTarget(frame,75,120,pick,rest):rest;
  return { frame, target, ik:solveIK2R(B01_JOINTS_RIG,target,-1), sourceFixturePreserved:true };
}
function mixTarget(frame:number,start:number,end:number,a:Vec2,b:Vec2){const p=smoothstepFrame(frame,start,end);return{x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p}}
