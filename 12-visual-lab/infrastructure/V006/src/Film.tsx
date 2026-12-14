import { AbsoluteFill, useCurrentFrame } from "remotion";
import { degrees, stableUnit } from "./geometry.ts";
import { sceneTimelineState, type SceneVariant } from "./scene.ts";

export type FilmProps = { variant: SceneVariant };

const MIDNIGHT = "#102229";
const DEEP = "#17353A";
const MACHINE = "#3A7D7A";
const JOINT = "#A8C8B7";
const GOLD = "#F4C95D";
const LIGHT = "#FFF1B8";
const GROUND = "#31515A";

function seedPath(vertices: readonly { point: { x: number; y: number } }[]) {
  const midpoint = (a: {x:number;y:number}, b: {x:number;y:number}) => ({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  const first = midpoint(vertices[vertices.length - 1]!.point, vertices[0]!.point);
  let d = `M ${first.x} ${first.y}`;
  for (let i = 0; i < vertices.length; i++) {
    const current = vertices[i]!.point;
    const next = vertices[(i + 1) % vertices.length]!.point;
    const end = midpoint(current, next);
    d += ` Q ${current.x} ${current.y} ${end.x} ${end.y}`;
  }
  return `${d} Z`;
}

export const Film = ({ variant }: FilmProps) => {
  const frame = useCurrentFrame();
  const s = sceneTimelineState(frame, variant);
  const [shoulder, elbow, wrist] = [s.joints.shoulderWorld, s.joints.elbowWorld, s.joints.wristWorld];
  const cameraTransform = `translate(${320 + s.camera.offsetX} ${180 + s.camera.offsetY}) scale(${1.26*s.camera.zoom}) translate(-320 -180)`;
  const jawUpper = s.gripClosed ? "M -18 0 Q -7 -6 1 -8" : "M -18 0 Q -9 -12 1 -15";
  const jawLower = s.gripClosed ? "M -18 0 Q -7 6 1 8" : "M -18 0 Q -9 12 1 15";
  const seedD = seedPath(s.seedVertices);

  return <AbsoluteFill style={{ backgroundColor: MIDNIGHT }}>
    <svg width={640} height={360} viewBox="0 0 640 360" role="img" aria-label="Uma mão-máquina transfere uma semente de luz para um nicho e se recolhe">
      <defs>
        <linearGradient id="night-wash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={DEEP}/><stop offset="1" stopColor={MIDNIGHT}/></linearGradient>
        <radialGradient id="seed-fill"><stop offset="0" stopColor={LIGHT}/><stop offset="0.72" stopColor={GOLD}/><stop offset="1" stopColor="#D99B3D"/></radialGradient>
        <filter id="soft-halo" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="7"/></filter>
      </defs>
      <rect width="640" height="360" fill="url(#night-wash)"/>
      <path d="M 0 279 C 142 249 241 279 340 268 S 526 248 640 271" fill="none" stroke="#24444A" strokeWidth="1"/>
      <path d="M 0 302 C 152 275 231 300 350 288 S 529 271 640 292" fill="none" stroke="#1C3941" strokeWidth="1"/>
      {Array.from({length:18},(_,i)=>{
        const x=24+i*35;
        const y=26+stableUnit(709,`dust-y-${i}`)*87;
        const opacity=0.12+stableUnit(709,`dust-o-${i}`)*0.2;
        return <circle key={i} cx={x} cy={y} r={1+stableUnit(709,`dust-r-${i}`)*1.3} fill={LIGHT} opacity={opacity}/>;
      })}
      <g transform={cameraTransform}>
        <path d="M 260 219 C 286 153 300 91 330 120 C 343 133 354 142 354 145" fill="none" stroke="#5D8584" strokeWidth="1.2" strokeDasharray="3 7" opacity="0.62"/>
        <circle cx={260} cy={219} r={20} fill="none" stroke="#70908A" strokeWidth="1" opacity="0.38"/>

        <path d="M 222 232 H 298" stroke="#73908A" strokeWidth="1.5"/>
        <path d="M 317 158 H 391" stroke="#73908A" strokeWidth="1.5"/>
        <path d="M 222 240 H 298" stroke={GROUND} strokeWidth="8" strokeLinecap="round"/>
        <path d="M 317 166 H 391" stroke={GROUND} strokeWidth="8" strokeLinecap="round"/>
        <path d="M 228 244 H 292 M 323 170 H 385" stroke="#527078" strokeWidth="1"/>
        <path d="M 326 158 Q 354 133 382 158" fill="none" stroke="#6D8985" strokeWidth="1.4" opacity="0.72"/>
        <circle cx="354" cy="145" r="2.5" fill="#75908A" opacity="0.75"/>

        <path d="M 222 181 Q 240 163 258 181 L 264 195 Q 240 205 216 195 Z" fill={DEEP} stroke="#4D716E" strokeWidth="1.5"/>
        <path d={`M ${shoulder.x} ${shoulder.y} L ${elbow.x} ${elbow.y} L ${wrist.x} ${wrist.y}`} fill="none" stroke="#224D4C" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round"/>
        <path d={`M ${shoulder.x} ${shoulder.y} L ${elbow.x} ${elbow.y} L ${wrist.x} ${wrist.y}`} fill="none" stroke={MACHINE} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
        <path d={`M ${shoulder.x} ${shoulder.y} L ${elbow.x} ${elbow.y}`} fill="none" stroke="#65A09A" strokeWidth="2" strokeLinecap="round" opacity="0.75"/>
        <circle cx={shoulder.x} cy={shoulder.y} r="12" fill="#214E4C" stroke={JOINT} strokeWidth="2"/>
        <circle cx={shoulder.x} cy={shoulder.y} r="4" fill={GOLD}/>
        <circle cx={elbow.x} cy={elbow.y} r="10" fill="#214E4C" stroke={JOINT} strokeWidth="2"/>
        <circle cx={elbow.x} cy={elbow.y} r="3.5" fill="#79AAA0"/>

        <circle cx={s.seedCenter.x} cy={s.seedCenter.y} r={27+s.halo*7} fill={GOLD} opacity={s.halo*0.48} filter="url(#soft-halo)"/>
        {s.halo>0&&<circle cx={s.seedCenter.x} cy={s.seedCenter.y} r={20+s.halo*8} fill="none" stroke={LIGHT} strokeWidth="1.3" opacity={s.halo}/>}
        <path d={seedD} fill="url(#seed-fill)" stroke={LIGHT} strokeWidth="1.3" strokeLinejoin="round"/>
        <path d={`M ${s.seedCenter.x-3} ${s.seedCenter.y-6} Q ${s.seedCenter.x+1} ${s.seedCenter.y-11} ${s.seedCenter.x+5} ${s.seedCenter.y-6}`} fill="none" stroke="#FFF8D6" strokeWidth="1.2" strokeLinecap="round" opacity="0.82"/>

        <g transform={`translate(${wrist.x} ${wrist.y}) rotate(${degrees(s.joints.wristAngle)})`}>
          <path d={jawUpper} fill="none" stroke="#1C4444" strokeWidth="8" strokeLinecap="round"/>
          <path d={jawLower} fill="none" stroke="#1C4444" strokeWidth="8" strokeLinecap="round"/>
          <path d={jawUpper} fill="none" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round"/>
          <path d={jawLower} fill="none" stroke={JOINT} strokeWidth="4.5" strokeLinecap="round"/>
          <circle cx="-18" cy="0" r="5.4" fill="#245351" stroke={LIGHT} strokeWidth="1.2"/>
        </g>

        <g transform={`translate(${shoulder.x} ${shoulder.y}) rotate(${degrees(s.sensor)})`}>
          <path d="M 9 -5 Q 22 0 9 5" fill="none" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" opacity={s.sensor?0.78:0.25}/>
          {s.sensor>0&&<path d="M 14 -10 Q 34 0 14 10" fill="none" stroke={LIGHT} strokeWidth="1" opacity="0.34"/>}
        </g>
      </g>
      <path d="M 0 321 H 640" stroke="#2A4B50" strokeWidth="1" opacity="0.65"/>
      <path d="M 24 336 H 112" stroke="#4A6E6D" strokeWidth="1" opacity="0.7"/>
      <circle cx="118" cy="336" r="2" fill={s.resting?GOLD:"#4A6E6D"}/>
      <path d="M 528 336 H 616" stroke="#4A6E6D" strokeWidth="1" opacity="0.7"/>
      <circle cx="522" cy="336" r="2" fill={s.resting?GOLD:"#4A6E6D"}/>
    </svg>
  </AbsoluteFill>;
};
