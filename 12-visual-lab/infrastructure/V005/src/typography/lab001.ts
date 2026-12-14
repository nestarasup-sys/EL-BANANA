import { approximateArcLength, lerp, normalizeProgress, seededUnit } from "../v004-corrections/motion.ts";
import { curvedBaselinePoint, easedProgress, variableAxisValue, type AxisManifest, type UnitRect } from "./motion.ts";
import { graphemes, validateAnimationGroups, wordsPreservingWhitespace } from "./unicode.ts";

export type LabId = `T${string}`;
export type LabStatus = "implemented" | "guarded-axis" | "negative-validator";
export type LabState = Readonly<{
  id: LabId;
  status: LabStatus;
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  maskProgress: number;
  underlineProgress: number;
  axisValue: number | null;
  axisUnsupported: boolean;
  upright: boolean;
  seedPose: number;
  unitProgress: readonly number[];
  validationMessage?: string;
}>;

export const LAB001_IDS = Array.from({ length: 20 }, (_, index) => `T${String(index + 1).padStart(2, "0")}`) as LabId[];

export const LAB001_TEXT = "AÇÃO";
export const LAB001_WORD_TEXT = "AÇÃO E CIÊNCIA";
const rawCurve = [[{ x: -90, y: 14 }, { x: -30, y: -22 }, { x: 30, y: -22 }, { x: 90, y: 14 }]] as const;
const rawLength = approximateArcLength(rawCurve[0], 512);
const curveScale = 180 / rawLength;
const targetCurve = rawCurve.map((segment) => segment.map((point) => ({ x: point.x * curveScale, y: point.y * curveScale }))) as unknown as typeof rawCurve;
export const LAB001_CURVED_BASELINE = targetCurve;
const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

function rectsToProgress(frame: number, rects: readonly UnitRect[], start = 15, duration = 48, step = 4) {
  return rects.map((_, index) => easedProgress(frame, start + index * step, start + index * step + duration));
}

export function lab001Groups(id: LabId, text = id === "T06" ? LAB001_WORD_TEXT : LAB001_TEXT) {
  if (id === "T05") return graphemes(text);
  if (id === "T06") return wordsPreservingWhitespace(text);
  return [{ text, start: 0, end: text.length }];
}

export function lab001State(id: LabId, frame: number, options: { seed?: number; axisManifest?: AxisManifest; unitRects?: readonly UnitRect[] } = {}): LabState {
  if (!LAB001_IDS.includes(id)) throw new RangeError(`unknown LAB-001 variant ${id}`);
  if (!Number.isInteger(frame) || frame < 0) throw new RangeError("study frame must be a nonnegative integer");
  const seed = options.seed ?? 709;
  const staticState: LabState = {
    id,
    status: "implemented",
    x: 0,
    y: 0,
    scaleX: 1,
    scaleY: 1,
    opacity: 1,
    maskProgress: 1,
    underlineProgress: 0,
    axisValue: null,
    axisUnsupported: false,
    upright: true,
    seedPose: seededUnit(seed, id),
    unitProgress: [],
  };
  const p = (start: number, end: number) => normalizeProgress(frame, start, end);
  switch (id) {
    case "T01": return staticState;
    case "T02": return { ...staticState, x: lerp(-180, 0, p(15, 75)) };
    case "T03": return { ...staticState, x: lerp(-180, 0, easedProgress(frame, 15, 75)) };
    case "T04": return { ...staticState, maskProgress: 1 - (1 - p(15, 75)) ** 3 };
    case "T05": {
      const groups = lab001Groups(id, LAB001_TEXT);
      validateAnimationGroups(LAB001_TEXT, groups);
      const unitProgress = options.unitRects?.length === groups.length
        ? rectsToProgress(frame, options.unitRects)
        : groups.map((_, index) => easedProgress(frame, 15 + index * 4, 63 + index * 4));
      return { ...staticState, maskProgress: Math.min(...unitProgress), unitProgress };
    }
    case "T06": {
      const groups = lab001Groups(id, LAB001_WORD_TEXT);
      validateAnimationGroups(LAB001_WORD_TEXT, groups);
      const unitProgress = options.unitRects?.length === groups.length
        ? rectsToProgress(frame, options.unitRects, 15, 30, 8)
        : groups.map((_, index) => easedProgress(frame, 15 + index * 8, 45 + index * 8));
      return { ...staticState, maskProgress: Math.min(...unitProgress), unitProgress };
    }
    case "T07": return { ...staticState, opacity: p(15, 75) };
    case "T08": return { ...staticState, maskProgress: p(15, 75), underlineProgress: p(0, 15) };
    case "T09": {
      const amount = easedProgress(frame, 15, 75);
      return { ...staticState, scaleX: lerp(0.8, 1, amount), scaleY: lerp(0.8, 1, amount) };
    }
    case "T10": return { ...staticState, underlineProgress: p(75, 90) };
    case "T11": return { ...staticState, x: lerp(-90, 90, p(15, 75)) };
    case "T12": {
      const point = curvedBaselinePoint(targetCurve, p(15, 75));
      return { ...staticState, x: point.x, y: point.y, upright: true };
    }
    case "T13": {
      const pulse = frame < 45 ? 0 : frame < 60 ? 1 - p(45, 60) : 0;
      return { ...staticState, scaleX: 1 + 0.12 * pulse, scaleY: 1 - 0.12 * pulse };
    }
    case "T14": {
      const pulse = frame < 45 ? 0 : frame < 60 ? 1 - p(45, 60) : 0;
      return { ...staticState, scaleX: 1 + 0.30 * pulse, scaleY: 1 - 0.30 * pulse };
    }
    case "T15": {
      try {
        if (!options.axisManifest) throw new RangeError("wght axis is unverified for this asset");
        return { ...staticState, status: "guarded-axis", axisValue: variableAxisValue(frame, 15, 75, "wght", options.axisManifest) };
      } catch {
        return { ...staticState, status: "guarded-axis", axisUnsupported: true };
      }
    }
    case "T16": {
      try {
        if (!options.axisManifest) throw new RangeError("wdth axis is unverified for this asset");
        return { ...staticState, status: "guarded-axis", axisValue: variableAxisValue(frame, 15, 75, "wdth", options.axisManifest) };
      } catch {
        return { ...staticState, status: "guarded-axis", axisUnsupported: true };
      }
    }
    case "T17": return { ...staticState, maskProgress: p(15, 75) };
    case "T18": {
      const split = [
        { text: "f", start: 0, end: 1 },
        { text: "i", start: 1, end: 2 },
      ];
      let validationMessage = "negative fixture was unexpectedly accepted";
      try { validateAnimationGroups("fi", split); }
      catch (error) { validationMessage = error instanceof Error ? error.message : String(error); }
      return { ...staticState, status: "negative-validator", axisUnsupported: true, maskProgress: 0, validationMessage };
    }
    case "T19": return { ...staticState, x: lerp(-12, 12, staticState.seedPose), y: lerp(-4, 4, seededUnit(seed, `${id}:y`)) };
    case "T20": return { ...staticState, maskProgress: frame >= 45 ? 1 : 0 };
  }
  return { ...staticState, opacity: clamp01(staticState.opacity) };
}

export function verifyLAB001FrameGrid() {
  return LAB001_IDS.map((id) => {
    const frames = Array.from({ length: 120 }, (_, frame) => lab001State(id, frame));
    return { id, frames: frames.length, deterministic: JSON.stringify(frames[73]) === JSON.stringify(lab001State(id, 73)) };
  });
}
