import { clamp, cubicPoint, normalizeProgress, sampleCubicByLength, type CubicPath, type Point } from "../v004-corrections/motion.ts";
import { graphemes, type TextUnit, validateAnimationGroups } from "./unicode.ts";

export type InkBox = Readonly<{ left: number; top: number; right: number; bottom: number }>;
export type FixedTextLayout = Readonly<{ x: number; baselineY: number; width: number; height: number; ink: InkBox; fontPx: number; align: "left" | "center" | "right" }>;
export type UnitRect = Readonly<{ x: number; y: number; width: number; height: number }>;
export type AxisRange = Readonly<{ min: number; max: number }>;
export type AxisManifest = Readonly<{ sourceVersion: string; axes: Readonly<Record<string, AxisRange>>; inspectedSha256: string }>;

export function easedProgress(frame: number, start: number, end: number): number {
  const t = normalizeProgress(frame, start, end);
  return t < 0.5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2;
}

export function revealMask(frame: number, start: number, end: number, layout: FixedTextLayout, inset = 0): Readonly<{ x: number; y: number; width: number; height: number; progress: number }> {
  if (!(layout.width > 0) || !(layout.height > 0) || inset < 0 || inset * 2 >= layout.width) throw new RangeError("mask requires positive fixed bounds and a valid ink inset");
  const progress = easedProgress(frame, start, end);
  const x = layout.x - inset;
  const width = Math.max(0, Math.min(layout.width + inset * 2, progress * (layout.width + inset * 2)));
  return { x, y: layout.ink.top, width, height: layout.ink.bottom - layout.ink.top, progress };
}

export function opacityHold(frame: number, start: number, end: number, holdTo: number): number {
  if (holdTo < end) throw new RangeError("holdTo must be at or after the reveal end");
  return frame < start ? 0 : frame >= end - 1 ? 1 : clamp((frame - start) / Math.max(1, end - start - 1));
}

export function staggeredProgress(frame: number, start: number, duration: number, index: number, step: number): number {
  if (![start, duration, index, step].every(Number.isInteger) || start < 0 || duration < 1 || index < 0 || step < 0) throw new RangeError("invalid stagger schedule");
  return easedProgress(frame, start + index * step, start + index * step + duration);
}

export function centerScale(frame: number, start: number, end: number, from = 0.8, to = 1) {
  const progress = easedProgress(frame, start, end);
  return { progress, scaleX: from + (to - from) * progress, scaleY: from + (to - from) * progress, transformOrigin: "50% 100%" as const };
}

export function baselineSquash(progress: number, amount = 0.12) {
  const p = clamp(progress);
  const scaleY = 1 + amount * Math.sin(Math.PI * p);
  return { scaleX: 1 / Math.sqrt(scaleY), scaleY, transformOrigin: "50% 100%" as const };
}

export function measureGroupRects(text: string, groups: readonly TextUnit[], layout: FixedTextLayout, font: string, canvas: CanvasRenderingContext2D, pad = 4): UnitRect[] {
  if (!font.trim() || pad < 0) throw new RangeError("font and nonnegative ink padding are required");
  validateAnimationGroups(text, groups, { preserveGraphemes: true, protectLigatureSequences: true });
  canvas.font = font;
  const fullWidth = canvas.measureText(text).width;
  const leading = layout.align === "left" ? layout.x : layout.align === "center" ? layout.x - fullWidth / 2 : layout.x - fullWidth;
  let prefix = "";
  let previous = 0;
  return groups.map((group) => {
    prefix += group.text;
    const next = canvas.measureText(prefix).width;
    const x = leading + previous - pad;
    const right = leading + next + pad;
    previous = next;
    return { x, y: layout.ink.top, width: Math.max(0, right - x), height: layout.ink.bottom - layout.ink.top };
  });
}

export function staggerMaskRects(frame: number, groups: readonly UnitRect[], start: number, duration: number, step: number): UnitRect[] {
  return groups.flatMap((rect, index) => {
    const progress = staggeredProgress(frame, start, duration, index, step);
    return progress > 0 ? [{ ...rect, width: rect.width * progress }] : [];
  });
}

export function variableAxisValue(frame: number, start: number, end: number, tag: string, manifest: AxisManifest): number {
  const range = manifest.axes[tag];
  if (!range || !/^[a-f\d]{64}$/i.test(manifest.inspectedSha256) || !manifest.sourceVersion
    || !Number.isFinite(range.min) || !Number.isFinite(range.max) || range.max <= range.min) {
    throw new RangeError(`font axis ${tag} is unverified for this asset`);
  }
  return range.min + (range.max - range.min) * easedProgress(frame, start, end);
}

export function curvedBaselinePoint(path: CubicPath, progress: number): Point {
  if (path.length === 0) throw new RangeError("baseline path must contain at least one cubic segment");
  const lengths = path.map((segment) => {
    let length = 0;
    let previous = cubicPoint(segment, 0);
    for (let index = 1; index <= 256; index++) {
      const point = cubicPoint(segment, index / 256);
      length += Math.hypot(point.x - previous.x, point.y - previous.y);
      previous = point;
    }
    return length;
  });
  const total = lengths.reduce((sum, value) => sum + value, 0);
  let distance = clamp(progress) * total;
  for (let index = 0; index < path.length; index++) {
    if (distance <= lengths[index]! || index === path.length - 1) return sampleCubicByLength(path[index]!, lengths[index] ? distance / lengths[index]! : 0, 256);
    distance -= lengths[index]!;
  }
  return path[path.length - 1]![3];
}

export function clusterUnits(text: string): TextUnit[] {
  return graphemes(text);
}
