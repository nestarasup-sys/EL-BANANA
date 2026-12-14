import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { cubicPathToSvg } from "../v004-corrections/motion.ts";
import { LAB001_CURVED_BASELINE, LAB001_TEXT, LAB001_WORD_TEXT, lab001State, type LabId } from "./lab001.ts";
import { KineticRun } from "./KineticRun.tsx";

export type LAB001StudyProps = Readonly<{ studyId: LabId }>;

const labelById: Record<LabId, string> = {
  T01: "static full word",
  T02: "linear 180 px",
  T03: "smoothstep 180 px",
  T04: "single shaped run · clip reveal",
  T05: "safe grapheme masks · NFC",
  T06: "semantic word masks",
  T07: "monotonic opacity",
  T08: "anticipation underline",
  T09: "baseline scale",
  T10: "underline after reveal",
  T11: "straight 180 px path",
  T12: "180 px curved path · upright",
  T13: "reversible squash 1.12",
  T14: "high contrast squash 1.30",
  T15: "wght axis · requires inspected fvar",
  T16: "wdth axis · no synthetic squeeze",
  T17: "full shaped run · Ç Ã Ê-safe",
  T18: "negative validator only",
  T19: "identity seed 709",
  T20: "intentional snap · hold",
};

export const LAB001Study: React.FC<LAB001StudyProps> = ({ studyId }) => {
  const frame = useCurrentFrame();
  const state = lab001State(studyId, frame);
  const text = studyId === "T06" ? LAB001_WORD_TEXT : studyId === "T18" ? "" : LAB001_TEXT;
  const groupMode = studyId === "T05" ? "grapheme" : studyId === "T06" ? "word" : undefined;
  const progressLabel = Math.max(0, Math.min(1, state.maskProgress));
  const x = 320 + state.x;
  const baselineY = 190 + state.y;
  const fontSize = studyId === "T06" ? 47 : 54;
  const color = studyId === "T08" || studyId === "T10" || studyId === "T12" ? "#a9d7c8" : "#f5f2e9";
  const useGroupMask = studyId === "T05" || studyId === "T06";
  const reject = studyId === "T18";
  const blockedAxis = (studyId === "T15" || studyId === "T16") && state.axisUnsupported;
  const maskProgress = useGroupMask ? 1 : progressLabel;

  return <AbsoluteFill style={{ backgroundColor: "#10161b", overflow: "hidden", fontFamily: "Inter V005", color: "#f5f2e9" }}>
    <svg width={640} height={360} viewBox="0 0 640 360" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
      <path d="M40 64 H600" stroke="#26313a" />
      <circle cx="584" cy="47" r="3" fill="#a9d7c8" />
      {studyId === "T11" && <path d="M230 218 H410" stroke="#334b4c" strokeWidth="1" strokeDasharray="3 5" />}
      {studyId === "T12" && <g transform="translate(320 190)"><path d={cubicPathToSvg(LAB001_CURVED_BASELINE)} fill="none" stroke="#334b4c" strokeWidth="1" strokeDasharray="3 5" /></g>}
      {(studyId === "T08" || studyId === "T10") && <path d="M240 255 H400" stroke="#a9d7c8" strokeWidth="2" strokeDasharray="160" strokeDashoffset={160 * (1 - state.underlineProgress)} />}
      <text x="40" y="345" fill="#84919a" fontSize="10" letterSpacing="1.7">CONTROL · 30 FPS · 120F · SEM REFLUXO DE LAYOUT</text>
      <text x="600" y="345" textAnchor="end" fill="#84919a" fontSize="10">F{String(frame).padStart(3, "0")}</text>
    </svg>
    <div style={{ position: "absolute", left: 40, top: 38, color: "#84919a", font: '500 10px "Inter V005"', letterSpacing: 2.3 }}>LAB-001 / {studyId}</div>
    <div style={{ position: "absolute", right: 40, top: 38, color: "#a9d7c8", font: '500 10px "Inter V005"', letterSpacing: 1.6 }}>{labelById[studyId].toUpperCase()}</div>
    {!reject && <KineticRun
      id={`lab-study-${studyId}`}
      text={text}
      fontFamily="Inter V005"
      fontSize={fontSize}
      weight={studyId === "T15" && state.axisValue !== null ? Math.round(state.axisValue) : 600}
      baselineY={baselineY}
      x={x}
      maxWidth={560}
      maskProgress={maskProgress}
      groupMode={groupMode}
      groupStart={studyId === "T05" ? 15 : 15}
      groupDuration={studyId === "T05" ? 48 : 30}
      groupStep={studyId === "T05" ? 4 : 8}
      unitProgress={useGroupMask ? state.unitProgress : undefined}
      color={color}
      scaleX={state.scaleX}
      scaleY={state.scaleY}
      opacity={state.opacity}
      frameOverride={frame}
    />}
    {reject && <div style={{ position: "absolute", left: 98, right: 98, top: 139, height: 94, border: "1px dashed #ed9ee7", color: "#ed9ee7", display: "grid", placeItems: "center", font: '600 24px "Inter V005"', letterSpacing: 2 }}>REJEITADO · fi</div>}
    {blockedAxis && <div style={{ position: "absolute", left: 40, right: 40, bottom: 57, color: "#f5b94c", textAlign: "center", font: '500 11px "Inter V005"', letterSpacing: 1.5 }}>N/A · eixo variável não foi inspecionado nesta fonte</div>}
    <div style={{ position: "absolute", left: 40, bottom: 58, color: "#84919a", font: '400 12px "Source Sans V005"', letterSpacing: 0.3 }}>{labelById[studyId]}</div>
  </AbsoluteFill>;
};
