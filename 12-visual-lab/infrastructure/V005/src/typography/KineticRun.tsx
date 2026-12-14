import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import { measureGroupRects, staggeredProgress, type FixedTextLayout, type UnitRect } from "./motion.ts";
import { lab001Groups } from "./lab001.ts";
import { canonicalText } from "./unicode.ts";

export type KineticRunProps = Readonly<{
  id: string;
  text: string;
  fontFamily: "Inter V005" | "Source Sans V005";
  fontSize: number;
  weight?: number;
  baselineY: number;
  maskProgress?: number;
  groupMode?: "grapheme" | "word";
  groupStart?: number;
  groupDuration?: number;
  groupStep?: number;
  unitProgress?: readonly number[];
  color?: string;
  x?: number;
  maxWidth?: number;
  letterSpacing?: number;
  scaleX?: number;
  scaleY?: number;
  opacity?: number;
  frameOverride?: number;
}>;

function textUnits(text: string, mode: "grapheme" | "word") {
  return lab001Groups(mode === "grapheme" ? "T05" : "T06", text);
}

/** Draws a single complete SVG text node; reveal panels clip the run without splitting its shaping. */
export const KineticRun: React.FC<KineticRunProps> = ({
  id, text, fontFamily, fontSize, weight = 600, baselineY, maskProgress = 1,
  groupMode, groupStart = 0, groupDuration = 24, groupStep = 4, unitProgress,
  color = "#f5f2e9", x = 320, maxWidth = 560, letterSpacing = 0, scaleX = 1, scaleY = 1, opacity = 1, frameOverride,
}) => {
  const remotionFrame = useCurrentFrame();
  const frame = frameOverride ?? remotionFrame;
  const { nfc } = canonicalText(text);
  const align = "center";
  const layout: FixedTextLayout = {
    x,
    baselineY,
    width: maxWidth,
    height: fontSize * 1.65,
    ink: { left: 0, top: baselineY - fontSize * 1.25, right: 640, bottom: baselineY + fontSize * 0.28 },
    fontPx: fontSize,
    align,
  };
  const maskRects = useMemo(() => {
    if (!groupMode) return [] as UnitRect[];
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas 2D text measurement is unavailable");
    const groups = textUnits(nfc, groupMode);
    return measureGroupRects(nfc, groups, layout, `${weight} ${fontSize}px "${fontFamily}"`, context, Math.max(3, fontSize * 0.04));
  }, [fontFamily, fontSize, groupMode, layout.align, layout.height, layout.width, layout.x, layout.baselineY, layout.ink.bottom, layout.ink.top, nfc, weight]);
  const groups = groupMode ? textUnits(nfc, groupMode) : [];
  const rects = groupMode
    ? maskRects.map((rect, index) => {
      const progress = unitProgress?.[index] ?? staggeredProgress(frame, groupStart, groupDuration, index, groupStep);
      return progress > 0 ? { ...rect, width: rect.width * progress } : null;
    }).filter((rect): rect is UnitRect => rect !== null)
    : [{ x: x - maxWidth / 2, y: layout.ink.top, width: maxWidth * Math.max(0, Math.min(1, maskProgress)), height: layout.ink.bottom - layout.ink.top }];
  if (groupMode && rects.length === 0 && groups.length === 0) throw new Error("group mask requires a non-empty, measured text run");
  const clipId = `clip-${id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
  return <svg width={640} height={360} viewBox="0 0 640 360" aria-label={nfc} role="img" style={{ position: "absolute", inset: 0, overflow: "visible", opacity }}>
    <defs><clipPath id={clipId} clipPathUnits="userSpaceOnUse">
      {rects.map((rect, index) => <rect key={index} x={rect.x} y={rect.y} width={rect.width} height={rect.height} />)}
    </clipPath></defs>
    <text x={x} y={baselineY} textAnchor="middle" dominantBaseline="alphabetic" fill={color} fontFamily={`"${fontFamily}"`} fontSize={fontSize} fontWeight={weight} letterSpacing={letterSpacing} xmlSpace="preserve" clipPath={`url(#${clipId})`}
      transform={`translate(${x} ${baselineY}) scale(${scaleX} ${scaleY}) translate(${-x} ${-baselineY})`}>{nfc}</text>
  </svg>;
};
