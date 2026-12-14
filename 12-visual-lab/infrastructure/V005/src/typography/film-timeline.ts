import { cubicPoint, normalizeProgress } from "../v004-corrections/motion.ts";
import { staggeredProgress } from "./motion.ts";

export type FilmShot = "opening" | "turn" | "living-shot" | "end-card";
const livingCurve = [
  { x: 48, y: 318 },
  { x: 205, y: 294 },
  { x: 430, y: 342 },
  { x: 592, y: 308 },
] as const;

export function filmTimelineState(frame: number) {
  if (!Number.isInteger(frame) || frame < 0 || frame >= 450) throw new RangeError("V005 composition frame must be an integer in [0, 450)");
  if (frame < 90) {
    const localFrame = frame;
    return { frame, shot: "opening" as const, localFrame, reveal: normalizeProgress(localFrame, 8, 54), underline: normalizeProgress(localFrame, 55, 78), fullRunVisible: localFrame >= 53 };
  }
  if (frame < 180) {
    const localFrame = frame - 90;
    return { frame, shot: "turn" as const, localFrame, reveal: normalizeProgress(localFrame, 5, 37), underline: normalizeProgress(localFrame, 38, 58), fullRunVisible: localFrame >= 36 };
  }
  if (frame < 360) {
    const localFrame = frame - 180;
    const firstLine = ["a ", "luz ", "aprende"].map((_, index) => staggeredProgress(localFrame, 1, 24, index, 4));
    const secondLine = ["a ", "falar ", "devagar."].map((_, index) => staggeredProgress(localFrame, 9, 24, index, 4));
    const point = cubicPoint(livingCurve, normalizeProgress(localFrame, 0, 180));
    const fullRunVisible = firstLine.every((progress) => progress === 1) && secondLine.every((progress) => progress === 1);
    return {
      frame,
      shot: "living-shot" as const,
      localFrame,
      firstLine,
      secondLine,
      focus: localFrame < 56 ? "light" as const : "pause" as const,
      point,
      fullRunVisible,
      readHold: localFrame >= 40,
    };
  }
  return { frame, shot: "end-card" as const, localFrame: frame - 360, fullRunVisible: true };
}

export function filmTimelineHashPayload() {
  return Array.from({ length: 450 }, (_, frame) => filmTimelineState(frame));
}
