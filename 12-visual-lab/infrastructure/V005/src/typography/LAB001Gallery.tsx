import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { lab001State, LAB001_IDS, LAB001_TEXT, LAB001_WORD_TEXT } from "./lab001.ts";
import { measureGroupRects, type UnitRect } from "./motion.ts";
import { wordsPreservingWhitespace, graphemes } from "./unicode.ts";

function progressAt(frame: number, start: number, duration: number, index: number, step: number) {
  const t = Math.max(0, Math.min(1, (frame - start - index * step) / Math.max(1, duration - 1)));
  return t * t * (3 - 2 * t);
}

export const LAB001Gallery: React.FC = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ backgroundColor: "#10161b", color: "#f5f2e9", fontFamily: "Inter V005", overflow: "hidden" }}>
    <svg width={640} height={360} viewBox="0 0 640 360">
      <text x="18" y="25" fill="#84919a" fontSize="10" letterSpacing="2">LAB-001 / AÇÃO · 20 VARIAÇÕES · F{String(frame).padStart(3, "0")}</text>
      {LAB001_IDS.map((id, index) => {
        const row = Math.floor(index / 5);
        const col = index % 5;
        const x = col * 128;
        const y = 38 + row * 80;
        const state = lab001State(id, frame);
        const text = id === "T06" ? LAB001_WORD_TEXT : LAB001_TEXT;
        const groups = id === "T05" ? graphemes(text) : id === "T06" ? wordsPreservingWhitespace(text) : [];
        const rects = groups.length ? measuredRects(text, groups, x + 64, y + 53, 13, "Inter V005") : [];
        const unitProgress = id === "T05"
          ? groups.map((_, unit) => progressAt(frame, 15, 48, unit, 4))
          : groups.map((_, unit) => progressAt(frame, 15, 30, unit, 8));
        const clipId = `lab-${id}`;
        const visibleRects: UnitRect[] = id === "T05" || id === "T06"
          ? rects.flatMap((rect, unit) => unitProgress[unit]! > 0 ? [{ ...rect, width: rect.width * unitProgress[unit]! }] : [])
          : [{ x: x + 5, y: y + 27, width: 118 * state.maskProgress, height: 25 }];
        const unavailable = (id === "T15" || id === "T16") && state.axisUnsupported;
        const rejected = id === "T18";
        return <g key={id}>
          <rect x={x + 4} y={y + 2} width="120" height="71" rx="5" fill="#151f25" stroke="#27343b" />
          <text x={x + 11} y={y + 15} fill="#84919a" fontSize="8" letterSpacing="1.2">{id}</text>
          {(id === "T05" || id === "T06" || !unavailable && !rejected) && <>
            <defs><clipPath id={clipId} clipPathUnits="userSpaceOnUse">{visibleRects.map((rect, unit) => <rect key={unit} x={rect.x} y={rect.y} width={rect.width} height={rect.height} />)}</clipPath></defs>
            <text x={x + 64 + state.x} y={y + 53 + state.y} textAnchor="middle" fill={id === "T08" ? "#a9d7c8" : "#f5f2e9"} fontFamily='"Inter V005"' fontSize="13" fontWeight={id === "T15" && state.axisValue !== null ? state.axisValue : 600} opacity={state.opacity}
              transform={`translate(${x + 64} ${y + 53}) scale(${state.scaleX} ${state.scaleY}) translate(${-x - 64} ${-y - 53})`} clipPath={`url(#${clipId})`}>{text}</text>
          </>}
          {state.underlineProgress > 0 && <path d={`M${x + 26} ${y + 60} H${x + 102}`} stroke="#a9d7c8" strokeWidth="1.2" strokeDasharray="76" strokeDashoffset={76 * (1 - state.underlineProgress)} />}
          {unavailable && <text x={x + 64} y={y + 48} textAnchor="middle" fill="#f5b94c" fontSize="10">N/A · AXIS</text>}
          {rejected && <text x={x + 64} y={y + 48} textAnchor="middle" fill="#ed9ee7" fontSize="10">REJEITADO</text>}
        </g>;
      })}
      <text x="18" y="354" fill="#84919a" fontSize="9" letterSpacing="1.5">MÁSCARAS DE RUN · UNIDADES SEMÂNTICAS · EIXOS NÃO INSPECIONADOS FICAM BLOQUEADOS</text>
    </svg>
  </AbsoluteFill>;
};

function measuredRects(text: string, groups: ReturnType<typeof wordsPreservingWhitespace>, x: number, baselineY: number, fontPx: number, family: string): UnitRect[] {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D text measurement is unavailable");
  const layout = { x, baselineY, width: 560, height: 24, ink: { left: 0, top: baselineY - 16, right: 640, bottom: baselineY + 4 }, fontPx, align: "center" as const };
  return measureGroupRects(text, groups, layout, `600 ${fontPx}px "${family}"`, context, 2);
}
