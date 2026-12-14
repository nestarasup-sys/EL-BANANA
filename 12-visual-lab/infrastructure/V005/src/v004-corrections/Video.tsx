import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { approximateArcLength } from "./motion.ts";
import { layeredChoreographyPresentation, morphStudyState, parallaxStudyState, reactionSettleState, resolutionState, weightAnticipationState } from "./studies.ts";

const ink = "#f4f2e9";
const muted = "#758399";
const background = "#0c1420";
const base: React.CSSProperties = { backgroundColor: background, color: ink, fontFamily: "Arial, sans-serif", overflow: "hidden" };
const Label: React.FC<{ children: React.ReactNode; x?: number; y?: number; accent?: string }> = ({ children, x = 28, y = 30, accent = muted }) => (
  <text x={x} y={y} fill={accent} fontFamily="Arial, sans-serif" fontSize="10" letterSpacing="2.2">{children}</text>
);

const WeightStudy: React.FC = () => {
  const frame = useCurrentFrame(); const state = weightAnticipationState(frame);
  return <AbsoluteFill style={base}><svg width={640} height={360} viewBox="0 0 640 360">
    <Label>01 / WEIGHT + ANTICIPATION</Label>
    <path d="M44 286 H596" stroke="#344257" strokeWidth="1" />
    <ellipse cx="320" cy="282" rx={47 * state.shadowScale} ry="7" fill="#000" opacity="0.42" />
    <g transform={`translate(0 ${state.y}) translate(320 158) scale(${state.squashX} ${state.squashY}) translate(-320 -158)`}>
      <rect x="277" y="96" width="86" height="62" rx="10" fill="#f5b94c" />
      <path d="M292 114 H348" stroke="#76521f" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
      <circle cx="320" cy="133" r="5" fill="#fff2d3" />
    </g>
    <Label x={30} y={334}>ANTICIPATE → CONTACT → SETTLE</Label>
  </svg></AbsoluteFill>;
};

const ReactionStudy: React.FC = () => {
  const frame = useCurrentFrame(); const state = reactionSettleState(frame);
  return <AbsoluteFill style={base}><svg width={640} height={360} viewBox="0 0 640 360">
    <Label>02 / REACTION + SETTLE</Label>
    <path d="M44 248 H596" stroke="#344257" />
    <g transform={`translate(${state.tileCenterX} 184) scale(${state.tileScale})`}>
      <rect x="-38" y="-38" width="76" height="76" rx="15" fill="#23354b" stroke="#56d6c5" strokeWidth="2" />
      <path d="M-12 0 H12 M0 -12 V12" stroke="#56d6c5" strokeWidth="4" strokeLinecap="round" />
    </g>
    <circle cx={state.tokenX} cy="184" r={state.tokenRadius} fill="#f5b94c" />
    <path d="M64 219 H142" stroke="#61718a" strokeWidth="1" strokeDasharray="3 6" />
    <Label x={30} y={334}>CONTACT FRAME 13 / CAUSAL RESPONSE</Label>
  </svg></AbsoluteFill>;
};

const ParallaxStudy: React.FC = () => {
  const frame = useCurrentFrame(); const s = parallaxStudyState(frame);
  return <AbsoluteFill style={base}><svg width={640} height={360} viewBox="0 0 640 360">
    <Label>03 / PARALLAX LAYERS</Label>
    <g transform={`translate(${s.far.x} ${s.far.y})`} opacity="0.5">
      <circle cx="104" cy="114" r="37" fill="#263b57" /><circle cx="506" cy="130" r="52" fill="#263b57" />
      <path d="M0 274 Q154 178 308 274 T640 274 V360 H0Z" fill="#17273c" />
    </g>
    <g transform={`translate(${s.middle.x} ${s.middle.y})`}>
      <path d="M24 296 L212 221 L340 278 L505 205 L648 260 V360 H0Z" fill="#223b54" />
      <path d="M76 270 V198 L112 172 L148 198 V257" fill="none" stroke="#7096aa" strokeWidth="4" />
      <path d="M410 259 V180 L455 148 L500 180 V230" fill="none" stroke="#7096aa" strokeWidth="4" />
    </g>
    <g transform={`translate(${s.near.x} ${s.near.y})`}>
      <path d="M-20 320 Q102 275 240 321 T510 314 T690 310 V380 H-20Z" fill="#31566b" />
      <circle cx="310" cy="300" r="16" fill="#f5b94c" />
    </g>
    <Label x={30} y={334}>CAMERA Δ X / DEPTH 0.18 · 0.52 · 0.90</Label>
  </svg></AbsoluteFill>;
};

const MorphStudy: React.FC = () => {
  const frame = useCurrentFrame(); const s = morphStudyState(frame); const length = s.path.reduce((sum, segment) => sum + approximateArcLength(segment), 0);
  return <AbsoluteFill style={base}><svg width={640} height={360} viewBox="0 0 640 360">
    <Label>04 / COMPATIBLE CUBIC MORPH</Label>
    <g transform={`translate(320 184) rotate(${s.rotation})`}>
      <path d={s.d} fill="#4b2c52" fillOpacity="0.56" stroke="#ed9ee7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={length} strokeDashoffset={length * (1 - s.reveal)} />
      <circle cx="0" cy="0" r="4" fill="#f5b94c" />
    </g>
    <Label x={30} y={334}>4 CUBICS / SHARED TOPOLOGY</Label>
  </svg></AbsoluteFill>;
};

const LivePlan: React.FC = () => {
  const frame = useCurrentFrame(); const s = layeredChoreographyPresentation(frame);
  const focusColor: Record<string, string> = { packet: "#f5b94c", route: "#6eddd1", destination: "#ed9ee7" };
  return <AbsoluteFill style={base}><svg width={640} height={360} viewBox="0 0 640 360">
    <g transform={`translate(${s.backgroundOffset.x} ${s.backgroundOffset.y})`} opacity="0.55">
      <circle cx="510" cy="70" r="64" fill="#182c42" /><path d="M0 295 Q150 220 310 295 T640 275 V360 H0Z" fill="#14243a" />
    </g>
    <Label>05 / ONE LIVING SHOT · THREE BEATS</Label>
    <Label x={520} y={30} accent={focusColor[s.focus]}>FOCUS / {s.focus.toUpperCase()}</Label>
    <path d={s.route.d} fill="none" stroke="#304259" strokeWidth="2" strokeDasharray="3 8" />
    <path d={s.route.d} fill="none" stroke="#6eddd1" strokeWidth="3" strokeDasharray={s.route.length} strokeDashoffset={s.route.length * (1 - s.route.progress)} opacity={s.route.opacity} />
    {s.echoes.map((item, index) => <circle key={index} cx={item.cx} cy={item.cy} r={item.r} fill={item.fill} opacity={item.opacity} />)}
    <g transform={`translate(${s.packet.x} ${s.packet.y})`} opacity={s.packet.opacity}>
      <circle r="19" fill="#f5b94c" /><circle r="6" fill="#fff2d3" />
    </g>
    <g transform={`translate(${s.destination.x} ${s.destination.y}) rotate(${s.destination.rotation}) scale(${s.destination.scale})`}>
      <rect x="-27" y="-27" width="54" height="54" rx="12" fill="#3a2948" stroke="#ed9ee7" strokeWidth="3" />
      <circle r="5" fill="#ed9ee7" />
    </g>
    <circle cx="486" cy="180" r="43" fill="none" stroke="#ed9ee7" strokeWidth="1" strokeDasharray="2 7" opacity={s.destination.arrived ? 0.9 : 0.2} />
    <Label x={520} y={334} accent="#ed9ee7">{s.destination.resting ? "RESTING" : "SETTLING"}</Label>
    <Label x={30} y={334}>PACKET → CURVE → DESTINATION · HOLD FROM FRAME 160</Label>
  </svg></AbsoluteFill>;
};

const Resolution: React.FC = () => {
  const frame = useCurrentFrame(); const s = resolutionState(frame);
  return <AbsoluteFill style={base}><svg width={640} height={360} viewBox="0 0 640 360">
    <Label>06 / REST + HOLD</Label>
    <g transform={`translate(320 180) scale(${s.scale})`} opacity={s.opacity}>
      <circle r="74" fill="#162a3b" stroke="#6eddd1" strokeWidth="2" />
      <path d="M-35 0 L-9 26 L39 -30" fill="none" stroke="#f5b94c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <Label x={30} y={334}>{s.still ? "QUIET END STATE · FROZEN" : "SETTLING INTO A QUIET END STATE"}</Label>
  </svg></AbsoluteFill>;
};

export const V004CorrectedMotion: React.FC = () => <AbsoluteFill style={base}>
  <Sequence from={0} durationInFrames={30}><WeightStudy /></Sequence>
  <Sequence from={30} durationInFrames={30}><ReactionStudy /></Sequence>
  <Sequence from={60} durationInFrames={30}><ParallaxStudy /></Sequence>
  <Sequence from={90} durationInFrames={30}><MorphStudy /></Sequence>
  <Sequence from={120} durationInFrames={180}><LivePlan /></Sequence>
  <Sequence from={300} durationInFrames={60}><Resolution /></Sequence>
</AbsoluteFill>;
