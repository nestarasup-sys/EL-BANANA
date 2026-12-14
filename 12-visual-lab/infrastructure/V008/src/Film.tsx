import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FontGate,useFontMetrics} from './FontGate.tsx';
import {layerMatrices,sceneState,VARIANTS,type SceneState,type SceneVariant} from './scene.ts';
import {HEIGHT,WIDTH,type Matrix2D,type Point} from './core.ts';

const colors={paper:'#F3E9D7',wall:'#D7C2A1',ink:'#283331',night:'#1D3437',amber:'#D78147',light:'#F4C984',shadow:'#8C725B',cream:'#FFF8E9',mist:'#AFC0B5'};
const matrix=(m:Matrix2D)=>`matrix(${m.map(v=>Number(v.toFixed(6))).join(' ')})`;
const p=(v:Point)=>`${v.x.toFixed(3)},${v.y.toFixed(3)}`;

const Backdrop:React.FC<{frame:number;parallax:Matrix2D;curtain:readonly Point[]}>=({parallax,curtain})=><>
  <rect width={WIDTH} height={HEIGHT} fill={colors.night}/>
  <g transform={matrix(parallax)}>
    <path d="M8 80 Q100 4 214 39 T410 34 T654 70 L654 94 Q500 74 360 98 T8 110Z" fill="#294346" opacity=".8"/>
    <path d="M24 61 L180 18 L310 57 L472 17 L612 55" fill="none" stroke="#46605A" strokeWidth="2"/>
    <path d={`M${curtain.map((q,i)=>`${i===0?'M':'L'}${p(q)}`).join(' ')} L98 260 L56 260Z`} fill="#B6A184" opacity=".24"/>
    <path d="M42 68 Q54 60 67 68 T92 68 T117 68" fill="none" stroke="#E9D8BC" strokeWidth="2" opacity=".38"/>
  </g>
</>;

const Room:React.FC=()=> <>
  <path d="M24 77 Q24 42 58 42 H582 Q614 42 614 76 V297 Q614 322 588 322 H51 Q24 322 24 297Z" fill="#584A3F" opacity=".5" transform="translate(0 6)"/>
  <path d="M24 72 Q24 40 56 40 H584 Q616 40 616 72 V294 Q616 322 586 322 H54 Q24 322 24 294Z" fill={colors.paper} stroke="#FCF3E2" strokeWidth="2"/>
  <path d="M36 83 Q36 55 63 55 H576 Q602 55 602 83 V285 Q602 306 579 306 H60 Q36 306 36 285Z" fill={colors.wall}/>
  <path d="M36 83 Q214 95 315 82 T602 80" fill="none" stroke="#B49A78" strokeWidth="2" opacity=".75"/>
  <path d="M46 279 Q180 268 310 280 T590 276" fill="none" stroke="#B49A78" strokeWidth="1.5" opacity=".7"/>
  <path d="M51 57 L51 299 M589 57 L589 299" stroke="#E8D9C1" strokeWidth="3" opacity=".55"/>
  <path d="M53 296 Q178 288 310 296 T585 295" fill="none" stroke="#786B5A" strokeWidth="3" opacity=".55"/>
</>;

const SourcePanel:React.FC=()=> <g>
  <rect x="49" y="99" width="133" height="135" rx="5" fill="#263A3B" stroke={colors.ink} strokeWidth="2"/>
  <rect x="55" y="105" width="121" height="123" fill="#34494A"/>
  <path d="M55 154 Q90 124 117 146 T176 137 V228 H55Z" fill="#8D9A83"/>
  <path d="M55 174 Q91 149 117 168 T176 157 V228 H55Z" fill="#627768"/>
  <path d="M55 202 Q87 174 112 193 T176 183 V228 H55Z" fill="#3D5B52"/>
  <circle cx="112" cy="145" r="8" fill={colors.amber} data-object-id="source-amber-marker" data-motif-id="amber-disc"/>
  <circle cx="112" cy="145" r="13" fill="none" stroke="#F2C187" strokeWidth="1.4" opacity=".7"/>
  <text x="56" y="248" fill={colors.ink} fontFamily='"EL-BANANA Inter 4.1"' fontSize="8" letterSpacing="1.3">FONTE · MOTIVO</text>
</g>;

const Iris:React.FC<{angle:number;latch:Point;contact:boolean}>=({angle,latch,contact})=><g>
  <circle cx="278" cy="158" r="47" fill="#B39773" opacity=".45"/>
  <circle cx="278" cy="158" r="40" fill={colors.ink}/>
  <circle cx="278" cy="158" r="35" fill="#5B5145" stroke="#E7D5B8" strokeWidth="2"/>
  <defs><clipPath id="v008-iris-clip"><circle cx="278" cy="158" r="31"/></clipPath></defs>
  <g clipPath="url(#v008-iris-clip)" opacity=".95">
    {Array.from({length:6},(_,i)=><path key={i} d="M278 158 L267 121 Q285 127 289 143Z" fill={i%2? '#756754':'#9D8869'} stroke="#D4BFA0" strokeWidth="1" transform={`rotate(${i*60+angle*57.2958} 278 158)`}/>)}
    <circle cx="278" cy="158" r={Math.max(2,18*(1-angle/0.72))} fill={colors.night}/>
  </g>
  <circle cx="278" cy="158" r="40" fill="none" stroke={colors.ink} strokeWidth="2" data-object-id="wall-iris"/>
  <g transform={`rotate(${angle*57.2958} 278 158)`}>
    <path d="M278 158 L252 139" stroke="#72543D" strokeWidth="5" strokeLinecap="round"/>
    <circle cx="252" cy="139" r="4.8" fill={colors.amber} stroke="#603F2F" strokeWidth="1.3"/>
  </g>
  <circle cx={latch.x} cy={latch.y} r="1.8" fill={contact?colors.light:colors.amber} opacity={contact?1:0}/>
  <path d="M235 213 Q278 222 321 213" fill="none" stroke="#B09169" strokeWidth="1" opacity=".55"/>
</g>;

const Projection:React.FC<{reveal:number;relationOpacity:number;sourcePoint:Point;imagePoint:Point}>=({reveal,relationOpacity,sourcePoint,imagePoint})=><g>
  <rect x="370" y="79" width="213" height="161" rx="7" fill="#302E2A" opacity=".5" transform="translate(0 4)"/>
  <rect x="370" y="79" width="213" height="161" rx="7" fill="#EEE2CC" stroke={colors.ink} strokeWidth="2"/>
  <defs><clipPath id="v008-projection-reveal"><rect x="377" y="86" width={199*reveal} height="147"/></clipPath></defs>
  <g clipPath="url(#v008-projection-reveal)">
    <rect x="377" y="86" width="199" height="147" fill="#20383A"/>
    <path d="M377 107 Q410 139 444 118 T511 129 T576 109 V233 H377Z" fill="#687D6E"/>
    <path d="M377 122 Q417 164 454 140 T521 157 T576 128 V233 H377Z" fill="#506C5D"/>
    <path d="M377 145 Q421 190 459 163 T526 180 T576 152 V233 H377Z" fill="#354F48"/>
    <path d="M377 187 Q421 165 456 191 T524 178 T576 200" fill="none" stroke="#A4AC91" strokeWidth="2" opacity=".8"/>
    <circle cx="488" cy="158" r="9" fill={colors.light} data-object-id="projection-amber-marker" data-motif-id="amber-disc"/>
    <circle cx="488" cy="158" r="15" fill="none" stroke="#F4C984" strokeWidth="1" opacity=".55"/>
    <path d="M396 101 L396 218 M420 94 L420 226" stroke="#213737" strokeWidth="1" opacity=".45"/>
    <text x="382" y="228" fill="#F3E9D7" fontFamily='"EL-BANANA Inter 4.1"' fontSize="7" letterSpacing=".9">VERSO · PROJEÇÃO POÉTICA</text>
  </g>
  <rect x="370" y="79" width="213" height="161" rx="7" fill="none" stroke={colors.ink} strokeWidth="2"/>
  <g opacity={relationOpacity}>
    <path d={`M${sourcePoint.x} ${sourcePoint.y} C220 92 331 91 ${imagePoint.x} ${imagePoint.y}`} fill="none" stroke={colors.amber} strokeWidth="1.6" strokeDasharray="3 4"/>
    <circle cx={sourcePoint.x} cy={sourcePoint.y} r="2.8" fill={colors.amber}/><circle cx={imagePoint.x} cy={imagePoint.y} r="2.8" fill={colors.amber}/>
  </g>
</g>;

const Bird:React.FC<{wing:SceneState['wing'];bird:SceneState['bird']}>=({wing,bird})=>{
  const c=Math.cos(bird.bodyAngle),s=Math.sin(bird.bodyAngle);
  const inverse=(q:Point):Point=>({x:191+c*(q.x-191)+s*(q.y-202),y:202-s*(q.x-191)+c*(q.y-202)});
  const root=inverse(wing.root),elbow=inverse(wing.elbow),tip=inverse(wing.tip);
  return <g transform={`rotate(${bird.bodyAngle*57.2958} 191 202)`}>
  <ellipse cx="190" cy="210" rx="31" ry="21" fill={colors.ink} data-object-id="paper-bird"/>
  <path d="M169 211 Q176 186 194 190 Q214 191 220 211 Q201 224 177 220Z" fill={colors.amber}/>
  <ellipse cx="202" cy="168" rx="17" ry="20" fill={colors.ink}/>
  <path d="M191 162 Q194 144 207 149 Q220 155 216 171 Q207 181 195 176Z" fill={colors.cream}/>
  <circle cx="208" cy="160" r="2.6" fill={colors.ink}/>
  <circle cx="209" cy="159" r=".8" fill="#FFFFFF"/>
  <path d="M217 165 L230 169 L217 173Z" fill={colors.amber}/>
  <path d="M168 202 Q146 192 147 174 Q165 180 182 198 Q177 204 168 202Z" fill="#B85F3E"/>
  <path d={`M${p(root)} L${p(elbow)} L${p(tip)}`} fill="none" stroke="#704C38" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" opacity={bird.wingAlpha}/>
  <path d={`M${p(root)} L${p(elbow)} L${p(tip)}`} fill="none" stroke={colors.paper} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity={bird.wingAlpha}/>
  <circle cx={tip.x} cy={tip.y} r="4.4" fill={colors.amber} stroke={colors.ink} strokeWidth="1.2"/>
  <path d="M179 226 L176 231 M199 230 L197 234" stroke={colors.ink} strokeWidth="2" strokeLinecap="round"/>
</g>;
};

const Dust:React.FC<{items:readonly Point[]}>=({items})=><g fill={colors.light} opacity=".5">{items.map((q,i)=><circle key={i} cx={q.x} cy={q.y} r={i%4===0?1.25:.75}/>)}</g>;

const Caption:React.FC<{progress:number}>=({progress})=>{
  const metrics=useFontMetrics(),firstClip='v008-caption-one',secondClip='v008-caption-two';
  const width1=metrics.first*progress,width2=metrics.second*progress;
  return <g>
    <rect x="150" y="258" width="340" height="82" rx="6" fill="#E3D3B8" stroke="#B49A78" strokeWidth="1.2" opacity={progress}/>
    <path d="M228 267 H412" stroke="#9E7D5B" strokeWidth="1.2" opacity={0.7*progress}/>
    <defs>
      <clipPath id={firstClip}><rect x={320-metrics.first/2} y="270" width={width1} height="28"/></clipPath>
      <clipPath id={secondClip}><rect x={320-metrics.second/2} y="300" width={width2} height="32"/></clipPath>
    </defs>
    <text x="320" y="292" textAnchor="middle" fill={colors.ink} fontFamily={`"${metrics.family}"`} fontSize="25" fontWeight="600" clipPath={`url(#${firstClip})`}>O AVESSO TAMBÉM</text>
    <text x="320" y="322" textAnchor="middle" fill={colors.ink} fontFamily={`"${metrics.family}"`} fontSize="25" fontWeight="600" clipPath={`url(#${secondClip})`}>É PAISAGEM.</text>
  </g>;
};

const InnerFilm:React.FC<{variant:SceneVariant}>=({variant})=>{
  const frame=useCurrentFrame(),state=sceneState(frame,variant),layers=layerMatrices(state);
  return <AbsoluteFill style={{backgroundColor:colors.night}}>
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="O avesso também é paisagem" data-focus-plan={state.focus.join('+')} data-variant={state.variant}>
      <Backdrop frame={frame} parallax={layers.back} curtain={state.curtain}/>
      <g transform={matrix(state.cameraMatrix)}>
        <Room/><SourcePanel/><Iris angle={state.iris.angle} latch={state.iris.latch} contact={state.iris.contact}/>
        <Projection reveal={state.projection.reveal} relationOpacity={state.projection.relationOpacity} sourcePoint={state.projection.sourcePoint} imagePoint={state.projection.imagePoint}/>
        <Bird wing={state.wing} bird={state.bird}/>
        <g data-layer="ambient-dust"><Dust items={state.dust}/></g>
        <path d="M109 252 Q194 262 280 250 T493 252" fill="none" stroke="#E7D5B8" strokeWidth="1" opacity=".34"/>
        <path d="M96 88 Q184 91 278 86 T512 88" fill="none" stroke="#F3E9D7" strokeWidth=".7" opacity=".34"/>
      </g>
      <g data-space="screen-hud"><Caption progress={state.caption.progress}/></g>
      <g fill={colors.paper} opacity=".48" fontFamily="monospace" fontSize="7">
        <text x="28" y="25" fontFamily='"EL-BANANA Inter 4.1"'>LADO DE DENTRO / CÂMERA DE PAPEL</text>
        <text x="612" y="25" textAnchor="end" fontFamily='"EL-BANANA Inter 4.1"'>20s · 30 FPS</text>
      </g>
    </svg>
  </AbsoluteFill>;
};

export const LivingShot:React.FC<{variant?:SceneVariant}>=({variant})=><FontGate><InnerFilm variant={variant??VARIANTS.V0}/></FontGate>;
