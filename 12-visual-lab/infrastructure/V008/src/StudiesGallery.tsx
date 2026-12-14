import React from 'react';
import {AbsoluteFill,useCurrentFrame} from 'remotion';
import {FontGate} from './FontGate.tsx';
import {CAMERA_STUDIES,CHOREO_GALLERY_STUDIES,cameraStudyState} from './studies.ts';
import {lerp} from './core.ts';

const C={night:'#1D3437',paper:'#F3E9D7',wall:'#D7C2A1',ink:'#283331',amber:'#D78147',light:'#F4C984',green:'#687D6E'};
const m=(values:readonly number[])=>`matrix(${values.map(n=>Number(n.toFixed(4))).join(' ')})`;
const CameraCard:React.FC<{frame:number}>=({frame})=>{
  const index=Math.min(CAMERA_STUDIES.length-1,Math.floor(frame/30)),local=frame%30,study=CAMERA_STUDIES[index]!,sample=local*6,state=cameraStudyState(study.id,sample);
  const x=112+sample/179*376,y=145+sample/179*13;
  return <svg width="640" height="360" viewBox="0 0 640 360" role="img" aria-label={`Estudo de câmera ${study.id} ${study.name}`}>
    <rect width="640" height="360" fill={C.night}/><path d="M22 52 H618 V300 H22Z" fill={C.paper}/>
    <text x="32" y="30" fill={C.paper} fontFamily='"EL-BANANA Inter 4.1"' fontSize="12" letterSpacing="1.2">LAB-002 / CÂMERA VIRTUAL</text>
    <g transform={m(state.matrix)}>
      <rect x="42" y="70" width="556" height="218" rx="9" fill={C.wall}/>
      <path d="M55 210 Q120 154 186 200 T314 185 T444 204 T580 178 V280 H55Z" fill={C.green}/>
      <rect x="82" y="119" width="64" height="88" rx="5" fill={C.night}/><circle cx="112" cy="145" r="8" fill={C.amber}/>
      <circle cx="278" cy="158" r="39" fill="#78684F" stroke={C.ink} strokeWidth="3"/><circle cx="278" cy="158" r="14" fill={C.night}/>
      <rect x="405" y="104" width="129" height="112" fill={C.night} stroke={C.ink} strokeWidth="3"/><path d="M410 124 Q445 158 478 136 T530 149 V210 H410Z" fill={C.green}/><circle cx="488" cy="158" r="7" fill={C.light}/>
      <path d="M112 145 C208 112 340 126 488 158" fill="none" stroke={C.amber} strokeWidth="1.4" strokeDasharray="5 4" opacity=".7"/>
      <circle cx={x} cy={y} r="6" fill={C.amber} stroke={C.paper} strokeWidth="2"/>
    </g>
    <rect x="29" y="65" width="582" height="225" fill="none" stroke={study.negative?'#D37A68':'#B99F7D'} strokeWidth="1.5" strokeDasharray={study.negative?'5 4':undefined}/>
    <rect x="22" y="301" width="596" height="48" rx="5" fill="#263B3C"/>
    <text x="37" y="322" fill={study.negative?'#F2A08A':C.light} fontFamily='"EL-BANANA Inter 4.1"' fontSize="17" fontWeight="700">{study.id} · {study.name}</text>
    <text x="38" y="339" fill={C.paper} fontFamily='"EL-BANANA Inter 4.1"' fontSize="9">{study.method} · {study.control}</text>
    <text x="602" y="322" fill={C.paper} fontFamily='"EL-BANANA Inter 4.1"' textAnchor="end" fontSize="8">{study.confound}</text>
    <rect x="29" y="354" width="582" height="2" fill="#657674"/><rect x="29" y="354" width={582*(index+local/30)/CAMERA_STUDIES.length} height="2" fill={C.amber}/>
    {state.cut&&<text x="578" y="87" fill={C.amber} textAnchor="end" fontFamily='"EL-BANANA Inter 4.1"' fontSize="10">CORTE RIVAL EM F90</text>}
    {state.mask&&<rect x="410" y="108" width="118" height="104" fill="none" stroke={C.light} strokeWidth="3"/>}
  </svg>;
};

const ChoreoCard:React.FC<{frame:number}>=({frame})=>{
  const index=Math.min(15,Math.floor(frame/30)),local=(frame%30)/29,study=CHOREO_GALLERY_STUDIES[index]!;
  const routeX=study.id==='C0'||study.id==='K16'?320:lerp(96,528,local),bad=study.negative;
  const reveal=study.id==='C2'||study.id==='C3'||study.id==='C4'||study.id==='C10'||study.id==='C12'?local:Math.min(1,local*1.5);
  return <svg width="640" height="360" viewBox="0 0 640 360" role="img" aria-label={`Estudo de coreografia ${study.id} ${study.name}`}>
    <rect width="640" height="360" fill={C.night}/><path d="M22 52 H618 V300 H22Z" fill={C.paper}/>
    <text x="32" y="30" fill={C.paper} fontFamily='"EL-BANANA Inter 4.1"' fontSize="12" letterSpacing="1.2">LAB-006 / COREOGRAFIA & DIAGNÓSTICOS</text>
    <path d="M58 187 H582" stroke="#B49A78" strokeWidth="6" strokeLinecap="round"/>
    <path d={`M96 187 C210 102 374 270 ${routeX} 187`} fill="none" stroke={bad?'#BD6552':C.amber} strokeWidth="2" strokeDasharray={study.id==='C0'?'2 5':undefined} opacity={reveal}/>
    <circle cx="96" cy="187" r="23" fill={C.green} stroke={C.ink} strokeWidth="2"/>
    <circle cx="544" cy="187" r="27" fill="#7D967E" stroke={C.ink} strokeWidth="2" opacity={study.id==='C12'?.55:1}/>
    <circle cx={routeX} cy="187" r="12" fill={bad?'#C15C4D':C.amber} stroke={C.paper} strokeWidth="2"/>
    <g opacity={study.id==='C4'||study.id==='C3'?0.18:0.7} fill={C.light}>{Array.from({length:study.id==='C9'?100:8},(_,i)=><circle key={i} cx={study.id==='C9'?158+(i%25)*12.5:164+i*42} cy={study.id==='C9'?113+Math.floor(i/25)*37:110+(i%2)*164} r={study.id==='C9'?1.25:2}/>)}</g>
    {study.id==='C1'&&<circle cx={96+448*local} cy={114+Math.sin(local*Math.PI)*15} r="8" fill={C.light} stroke={C.ink} strokeWidth="1.5"/>}
    {study.id==='C5'&&<circle cx={Math.max(96,routeX-22)} cy="169" r="5" fill={C.light} stroke={C.ink} strokeWidth="1"/>}
    {study.id==='K02'&&<g fill="none" stroke={C.amber} strokeWidth="3"><path d="M126 187 L280 126 L430 187"/><path d="M126 187 L280 248 L430 187" opacity=".52"/><circle cx="280" cy="126" r="6" fill={C.light}/><circle cx="280" cy="248" r="6" fill={C.green}/></g>}
    {study.id==='K10'&&<g fill="none" stroke={C.amber} strokeWidth="2"><circle cx={routeX} cy="187" r="19"/><path d={`M${routeX+20} 187 H${routeX+34}`} strokeDasharray="3 3"/></g>}
    {study.id==='C11'&&[20,40,30].map((v,i)=><g key={i}><rect x={438+i*34} y={280-v*5} width="18" height={v*5} fill={C.green}/><text x={447+i*34} y="295" textAnchor="middle" fill={C.ink} fontFamily='"EL-BANANA Inter 4.1"' fontSize="8">{v}</text></g>) }
    {study.id==='C12'&&<circle cx="544" cy="187" r="10" fill="none" stroke="#BD6552" strokeWidth="3"/>}
    <path d={`M${routeX} 187 Q${routeX+18} 158 544 158`} fill="none" stroke={bad?'#C15C4D':C.green} strokeWidth="2" opacity={study.id==='C12'?0.9:reveal}/>
    {bad&&<path d="M500 104 l18 18 m0 -18 l-18 18" stroke="#C15C4D" strokeWidth="4" strokeLinecap="round"/>}
    <rect x="22" y="301" width="596" height="48" rx="5" fill="#263B3C"/>
    <text x="37" y="322" fill={bad?'#F2A08A':C.light} fontFamily='"EL-BANANA Inter 4.1"' fontSize="17" fontWeight="700">{study.id} · {study.name}</text>
    <text x="38" y="339" fill={C.paper} fontFamily='"EL-BANANA Inter 4.1"' fontSize="9">{study.expected}</text>
    <text x="600" y="322" fill={C.paper} textAnchor="end" fontFamily='"EL-BANANA Inter 4.1"' fontSize="8">{study.negative?'NEGATIVO · REJEIÇÃO ESPERADA':'CONTROLE / VARIAÇÃO'}</text>
    <rect x="29" y="354" width="582" height="2" fill="#657674"/><rect x="29" y="354" width={582*(index+local)/CHOREO_GALLERY_STUDIES.length} height="2" fill={C.amber}/>
  </svg>;
};

export const StudiesGallery:React.FC=()=>{const frame=useCurrentFrame();return <AbsoluteFill><FontGate><CameraCard frame={frame}/></FontGate></AbsoluteFill>;};
export const ChoreoGallery:React.FC=()=>{const frame=useCurrentFrame();return <AbsoluteFill><FontGate><ChoreoCard frame={frame}/></FontGate></AbsoluteFill>;};
