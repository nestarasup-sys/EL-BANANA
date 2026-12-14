import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { KineticRun } from "./KineticRun.tsx";
import { LAB001_TEXT } from "./lab001.ts";

/** Matched-exposure static control: same line and 120-frame duration, full visibility from f74. */
export const LAB001MatchedControl: React.FC = () => {
  const frame = useCurrentFrame();
  const visible = frame >= 74;
  return <AbsoluteFill style={{ backgroundColor: "#10161b", overflow: "hidden", fontFamily: "Inter V005" }}>
    <svg width={640} height={360} viewBox="0 0 640 360" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
      <path d="M40 64 H600" stroke="#26313a" />
      <circle cx="584" cy="47" r="3" fill="#a9d7c8" />
      {!visible && <path d="M270 190 H370" stroke="#334b4c" strokeWidth="2" />}
      <text x="40" y="345" fill="#84919a" fontSize="10" letterSpacing="1.7">CONTROLE PAREADO · TEXTO ESTÁTICO [74,120)</text>
      <text x="600" y="345" textAnchor="end" fill="#84919a" fontSize="10">F{String(frame).padStart(3, "0")}</text>
    </svg>
    <div style={{ position: "absolute", left: 40, top: 38, color: "#84919a", font: '500 10px "Inter V005"', letterSpacing: 2.3 }}>LAB-001 / T01-M</div>
    <div style={{ position: "absolute", right: 40, top: 38, color: "#a9d7c8", font: '500 10px "Inter V005"', letterSpacing: 1.6 }}>JANELA VISÍVEL IGUAL A T04/T07</div>
    {visible && <KineticRun id="lab-matched-static" text={LAB001_TEXT} fontFamily="Inter V005" fontSize={54} baselineY={190} frameOverride={frame} />}
  </AbsoluteFill>;
};
