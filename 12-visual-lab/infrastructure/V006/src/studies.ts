import { clamp, smoothstepFrame, type MorphContour, type Vec2 } from "./geometry.ts";

export type Lab003Id = "M01"|"M02"|"M03"|"M04"|"M05"|"M06"|"M07"|"M08"|"M09"|"M10"|"M11"|"M12"|"M13"|"M14"|"M15"|"M16"|"M17"|"M18"|"M19"|"M20";
export const LAB003_IDS = Array.from({ length: 20 }, (_, i) => `M${String(i + 1).padStart(2, "0")}`) as Lab003Id[];
export type Lab003Status = "implemented" | "negative-validator";
export type Lab003Descriptor = Readonly<{ id: Lab003Id; technique: string; intention: string; control: string; status: Lab003Status; gate?: string }>;

export const LAB003: readonly Lab003Descriptor[] = [
  { id:"M01", technique:"contour morph linear", intention:"compare landmark movement from disk to rounded square", control:"same contours and duration with M02", status:"implemented" },
  { id:"M02", technique:"contour morph smoothstep", intention:"compare timing while holding geometry constant", control:"M01 linear timing", status:"implemented" },
  { id:"M03", technique:"matched landmark morph with quintic temporal tangents", intention:"keep cardinal landmarks aligned and reduce endpoint jerk", control:"same contour and duration as M02", status:"implemented" },
  { id:"M04", technique:"cyclic landmark shift", intention:"detect twist caused by a wrong start landmark", control:"M03 correspondence", status:"negative-validator", gate:"reject landmark order mismatch" },
  { id:"M05", technique:"opposite winding", intention:"reject area collapse from reversed contour direction", control:"M01 same winding", status:"negative-validator", gate:"reject winding mismatch" },
  { id:"M06", technique:"rounded square to diamond", intention:"test center and identity preservation", control:"same node, authored corner landmarks", status:"implemented" },
  { id:"M07", technique:"rigid rotation", intention:"compare geometric rotation with contour morph", control:"M06 endpoints", status:"implemented" },
  { id:"M08", technique:"area-preserving squash", intention:"express a gentle squeeze around a support pivot", control:"unit scale determinant", status:"implemented" },
  { id:"M09", technique:"intentional area change", intention:"allow a seed to open into a light", control:"M08 determinant-one squeeze", status:"implemented" },
  { id:"M10", technique:"2R articulated pose", intention:"reach while preserving joint lengths and branch", control:"authored FK endpoints", status:"implemented" },
  { id:"M11", technique:"vertex translation without rig", intention:"catch a moved endpoint that breaks bone length", control:"M10 FK/IK chain", status:"negative-validator", gate:"reject length and contact mismatch" },
  { id:"M12", technique:"categorical staged transition", intention:"change a prop state without interpolating its meaning", control:"stable object ID", status:"implemented" },
  { id:"M13", technique:"direct category interpolation", intention:"negative case for invented intermediate states", control:"M12 staged transition", status:"negative-validator", gate:"reject enum interpolation" },
  { id:"M14", technique:"ring-to-disk staged mask", intention:"change topology through an explicit reveal phase", control:"same single-contour identity", status:"implemented" },
  { id:"M15", technique:"forced incompatible contour morph", intention:"reject mismatched vertex topology", control:"M03 matched contour", status:"negative-validator", gate:"reject topology mismatch" },
  { id:"M16", technique:"two-node grouped motion", intention:"preserve independent IDs under one choreographed group", control:"same group with separate local transforms", status:"implemented" },
  { id:"M17", technique:"identity swap by array index", intention:"catch object identity loss when ordering changes", control:"stable IDs in M16", status:"negative-validator", gate:"reject ID mutation" },
  { id:"M18", technique:"icon-to-letter staged state", intention:"keep semantic text separate from icon geometry", control:"final text remains literal", status:"implemented" },
  { id:"M19", technique:"crossfade", intention:"compare replacement with continuous morph", control:"M01 same pair/duration", status:"implemented" },
  { id:"M20", technique:"motivated cut", intention:"compare an intentional cut with contour interpolation", control:"M01 same endpoints/duration", status:"implemented" },
];

export type StudyState = Readonly<{
  id: Lab003Id; frame: number; progress: number; status: Lab003Status;
  x: number; y: number; rotation: number; scaleX: number; scaleY: number;
  opacityA: number; opacityB: number; radius: number; stage: "from" | "between" | "to";
  diagnostic?: string;
}>;

export function lab003State(id: Lab003Id, frame: number): StudyState {
  if (!LAB003_IDS.includes(id)) throw new RangeError(`unknown LAB-003 study ${id}`);
  if (!Number.isInteger(frame) || frame < 0 || frame >= 150) throw new RangeError("LAB-003 frame must be in [0, 150)");
  const p = smoothstepFrame(frame, 30, 120);
  const base: StudyState = { id, frame, progress:p, status:"implemented", x:0, y:0, rotation:0, scaleX:1, scaleY:1, opacityA:1, opacityB:0, radius:8, stage:frame < 30 ? "from" : frame < 120 ? "between" : "to" };
  switch(id) {
    case "M01": return { ...base, progress: frame < 30 ? 0 : frame >= 120 ? 1 : (frame-30)/89 };
    case "M02": return base;
    case "M03": return { ...base, progress:quintic(p) };
    case "M04": return { ...base, status:"negative-validator", diagnostic:"landmark correspondence mismatch" };
    case "M05": return { ...base, status:"negative-validator", diagnostic:"winding mismatch" };
    case "M06": return { ...base, rotation:p * Math.PI/4 };
    case "M07": return { ...base, rotation:p * Math.PI/2 };
    case "M08": { const sx=1+0.2*Math.sin(Math.PI*p); return { ...base, scaleX:sx, scaleY:1/sx }; }
    case "M09": return { ...base, scaleX:1+0.35*p, scaleY:1+0.35*p };
    case "M10": return { ...base, x: 90*p, y:-42*Math.sin(Math.PI*p) };
    case "M11": return { ...base, status:"negative-validator", x:90*p, y:-42*Math.sin(Math.PI*p), diagnostic:"rig segment length/contact not preserved" };
    case "M12": return { ...base, stage: frame < 75 ? "from" : "to", opacityA:frame < 75 ? 1 : 0, opacityB:frame < 75 ? 0 : 1 };
    case "M13": return { ...base, status:"negative-validator", diagnostic:"categorical state cannot be numerically interpolated" };
    case "M14": return { ...base, stage:frame<60?"from":frame<90?"between":"to", radius:lerp(8,30,p) };
    case "M15": return { ...base, status:"negative-validator", diagnostic:"topology mismatch" };
    case "M16": return { ...base, x:42*p, y:-12*Math.sin(Math.PI*p) };
    case "M17": return { ...base, status:"negative-validator", diagnostic:"stable object IDs do not match array-index identity" };
    case "M18": return { ...base, stage:frame<90?"from":"to", opacityA:frame<90?1:0, opacityB:frame<90?0:1 };
    case "M19": return { ...base, opacityA:1-p, opacityB:p };
    case "M20": return { ...base, stage:frame<75?"from":"to", opacityA:frame<75?1:0, opacityB:frame<75?0:1 };
    default: throw new RangeError(`unimplemented LAB-003 study ${id}`);
  }
}

export function verifyLab003Grid() {
  return LAB003_IDS.map(id => {
    const sequential=Array.from({length:150},(_,f)=>lab003State(id,f));
    const randomOrder=Array.from({length:150},(_,i)=>(i*37)%150);
    const deterministic=randomOrder.every(frame=>JSON.stringify(lab003State(id,frame))===JSON.stringify(sequential[frame]));
    return {id,frames:sequential.length,deterministic};
  });
}

const shapeIds=["L","UL","T","UR","R","LR","B","LL"] as const;
const diskPoints=[[-1,0],[-0.72,-0.72],[0,-1],[0.72,-0.72],[1,0],[0.72,0.72],[0,1],[-0.72,0.72]] as const;
const squarePoints=[[-1,0],[-1,-0.72],[-0.72,-1],[0.72,-1],[1,0],[1,0.72],[0.72,1],[-0.72,1]] as const;
const contour=(id:string,points:readonly (readonly [number,number])[],ids:readonly string[]=shapeIds):MorphContour=>({id,closed:true,winding:"cw",vertices:points.map((p,i)=>({id:ids[i]??`v${i}`,point:{x:p[0],y:p[1]}}))});
export const LAB003_DISK=contour("seed-shape",diskPoints);
export const LAB003_ROUNDED_SQUARE=contour("seed-shape",squarePoints);
export const LAB003_NEGATIVE_SHIFTED=contour("seed-shape",squarePoints,["R","LR","B","LL","L","UL","T","UR"]);
export const LAB003_NEGATIVE_REVERSED: MorphContour={...LAB003_ROUNDED_SQUARE,vertices:[...LAB003_ROUNDED_SQUARE.vertices].reverse()};
export const LAB003_NEGATIVE_TOPOLOGY: MorphContour=contour("seed-shape",[...squarePoints.slice(0,7)]);

function lerp(a:number,b:number,t:number){return a+(b-a)*clamp(t,0,1)}
function quintic(t:number){return t*t*t*(t*(t*6-15)+10)}
