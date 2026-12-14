import { AbsoluteFill, useCurrentFrame } from "remotion";
import { morphContour } from "./geometry.ts";
import { lab003State, LAB003 } from "./studies.ts";
import { LAB003_DISK, LAB003_ROUNDED_SQUARE } from "./studies.ts";

const palette={bg:"#102229",cell:"#17353A",ink:"#A8C8B7",accent:"#F4C95D",muted:"#53706F",bad:"#D57D70"};
const disk="M 44 48 C 44 37 52 32 64 32 C 76 32 84 37 84 48 C 84 59 76 64 64 64 C 52 64 44 59 44 48 Z";
const square="M 47 31 Q 64 31 81 31 Q 81 48 81 65 Q 64 65 47 65 Q 47 48 47 31 Z";
const morphPath=(progress:number)=>{
  const contour=morphContour(LAB003_DISK,LAB003_ROUNDED_SQUARE,progress);
  const points=contour.vertices.map(v=>({x:64+v.point.x*17,y:48+v.point.y*17}));
  const mid=(a:{x:number;y:number},b:{x:number;y:number})=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  let d=`M ${mid(points[points.length-1]!,points[0]!).x} ${mid(points[points.length-1]!,points[0]!).y}`;
  for(let i=0;i<points.length;i++){
    const end=mid(points[i]!,points[(i+1)%points.length]!);
    d+=` Q ${points[i]!.x} ${points[i]!.y} ${end.x} ${end.y}`;
  }
  return `${d} Z`;
};

export const LAB003Gallery = () => {
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor:palette.bg}}>
    <svg width={640} height={360} viewBox="0 0 640 360" role="img" aria-label="Contact sheet animado dos vinte microestudos LAB-003">
      <rect width="640" height="360" fill={palette.bg}/>
      {LAB003.map((study,index)=>{
        const x=(index%5)*128,y=Math.floor(index/5)*90;
        const s=lab003State(study.id,frame);
        const bad=s.status==="negative-validator";
        const isMorph=["M01","M02","M03","M04","M05","M06","M07","M15"].includes(study.id);
        const isRig=study.id==="M10"||study.id==="M11";
        const isGroup=study.id==="M16"||study.id==="M17";
        const a=s.stage==="to"?square:disk;
        const b=s.stage==="to"?disk:square;
        const movement=`translate(${s.x} ${s.y}) rotate(${s.rotation*180/Math.PI} 64 48) translate(64 48) scale(${s.scaleX} ${s.scaleY}) translate(-64 -48)`;
        return <g key={study.id} transform={`translate(${x} ${y})`}>
          <rect x="1" y="1" width="126" height="88" rx="3" fill={palette.cell} stroke="#31515A" strokeWidth="1"/>
          <text x="8" y="14" fill={bad?palette.bad:palette.ink} fontFamily="monospace" fontSize="9" letterSpacing="1">{study.id}</text>
          <path d="M 8 20 H 120" stroke={palette.muted} strokeWidth="0.7" opacity="0.7"/>
          {isRig&&<g>
            <path d={`M 34 67 L ${46+s.x/3} ${42+s.y/3} L ${80+s.x/3} ${39+s.y/3}`} fill="none" stroke={bad?palette.bad:palette.ink} strokeWidth="5" strokeLinecap="round"/>
            <circle cx="34" cy="67" r="4" fill={palette.accent}/><circle cx={46+s.x/3} cy={42+s.y/3} r="3" fill={palette.ink}/><circle cx={80+s.x/3} cy={39+s.y/3} r="3" fill={palette.accent}/>
          </g>}
          {isGroup&&<g transform={`translate(${s.x} ${s.y})`}>
            <circle cx="48" cy="49" r="9" fill={palette.accent}/><rect x="70" y="41" width="17" height="17" rx="3" fill={palette.ink}/><path d="M 57 49 H 69" stroke={palette.muted} strokeWidth="1.3"/>
          </g>}
          {isMorph&&<g transform={movement}>
            {bad?<><path d={disk} fill="none" stroke={palette.bad} strokeWidth="2" strokeDasharray="2 3"/><path d="M 57 40 L 71 56 M 71 40 L 57 56" stroke={palette.bad} strokeWidth="2"/></>:<path d={study.id==="M06"||study.id==="M07"?square:morphPath(s.progress)} fill={palette.accent} opacity={s.opacityA} stroke={palette.ink} strokeWidth="1"/>}
          </g>}
          {!isRig&&!isGroup&&!isMorph&&<g transform={movement}>
            {study.id==="M08"||study.id==="M09"?<ellipse cx="64" cy="49" rx="13" ry="13" fill={palette.accent} stroke={palette.ink} strokeWidth="1"/>:
              study.id==="M14"?<><circle cx="64" cy="49" r={s.radius} fill="none" stroke={palette.ink} strokeWidth="4"/><circle cx="64" cy="49" r="7" fill={palette.accent} opacity={s.stage==="to"?1:0.32}/></>:
              study.id==="M19"?<><path d={disk} fill={palette.accent} opacity={s.opacityA}/><path d={square} fill={palette.ink} opacity={s.opacityB}/></>:
              study.id==="M20"?<path d={s.stage==="from"?disk:square} fill={palette.accent}/>:
              study.id==="M18"?<><path d={disk} fill={palette.accent} opacity={s.opacityA}/><text x="64" y="58" textAnchor="middle" fill={palette.ink} fontFamily="sans-serif" fontSize="26" fontWeight="600" opacity={s.opacityB}>a</text></>:<><path d={disk} fill={palette.accent} opacity={s.opacityA}/><path d={square} fill={palette.ink} opacity={s.opacityB}/></>}
          </g>}
          {bad&&<path d="M 111 5 L 121 15 M 121 5 L 111 15" stroke={palette.bad} strokeWidth="2" strokeLinecap="round"/>}
          <text x="8" y="81" fill={palette.muted} fontFamily="sans-serif" fontSize="6.2">{study.technique.slice(0,25)}</text>
        </g>;
      })}
    </svg>
  </AbsoluteFill>;
};
