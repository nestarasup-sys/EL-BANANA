import { assertCausalOrder, cubicPathToSvg, lerp, morphCubicPath, normalizeProgress, opacity, parallaxOffset, rotate, scale, seededUnit, springResponse, staggerProgress, strokeReveal, translate, type CubicPath } from "./motion.ts";

export const microStudies = [
  { id: "weight-anticipation", intent: "Sell mass with a small anticipatory lift, decisive drop, and damped settle.", counterexample: "A weightless object with equal-duration upward and downward motion and no settle." },
  { id: "reaction-settle", intent: "Make the receiving tile react only after the arriving token lands, then settle.", counterexample: "The tile moves before contact or snaps to rest in one frame." },
  { id: "parallax-layers", intent: "Create depth by coupling layer offsets to a single camera delta at different depths.", counterexample: "Every layer moves the same distance, flattening the depth cue." },
  { id: "compatible-morph", intent: "Morph equal-topology cubic contours while preserving the path's authored segment correspondence.", counterexample: "Changing path command counts mid-transition, causing an undefined interpolation." },
  { id: "staggered-echo", intent: "Give repeated echoes a shared cadence with explicit frame offsets and stable seeded accents.", counterexample: "Independent random delays that change with render order." },
  { id: "layered-choreography", intent: "Hold one uninterrupted six-second plan with three beats, concurrent layers, and a causal focus handoff.", counterexample: "Treating each beat as a cut, moving every layer together, or signaling the destination before arrival." },
] as const;

export type StudyState = Readonly<Record<string, unknown>>;
const loopCircle: CubicPath = [
  [{ x: 0, y: -34 }, { x: 19, y: -34 }, { x: 34, y: -19 }, { x: 34, y: 0 }],
  [{ x: 34, y: 0 }, { x: 34, y: 19 }, { x: 19, y: 34 }, { x: 0, y: 34 }],
  [{ x: 0, y: 34 }, { x: -19, y: 34 }, { x: -34, y: 19 }, { x: -34, y: 0 }],
  [{ x: -34, y: 0 }, { x: -34, y: -19 }, { x: -19, y: -34 }, { x: 0, y: -34 }],
];
const loopDiamond: CubicPath = [
  [{ x: 0, y: -40 }, { x: 13, y: -27 }, { x: 27, y: -13 }, { x: 40, y: 0 }],
  [{ x: 40, y: 0 }, { x: 27, y: 13 }, { x: 13, y: 27 }, { x: 0, y: 40 }],
  [{ x: 0, y: 40 }, { x: -13, y: 27 }, { x: -27, y: 13 }, { x: -40, y: 0 }],
  [{ x: -40, y: 0 }, { x: -27, y: -13 }, { x: -13, y: -27 }, { x: 0, y: -40 }],
];

export function weightAnticipationState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const lift = normalizeProgress(frame, 0, 9);
  const drop = normalizeProgress(frame, 9, 20);
  const settle = springResponse(Math.max(0, frame - 19), { mass: 1.6, stiffness: 95, damping: 18, fps: 30 });
  const y = frame < 9 ? lerp(0, -17, 1 - (1 - lift) ** 3) : frame < 20 ? lerp(-17, 109, drop) : 124 + 16 * (settle - 1);
  const squash = frame >= 19 && frame <= 22 ? 1 + 0.13 * (1 - Math.abs(frame - 20.5) / 1.5) : 1;
  return { y, squash, shadowScale: 1 - Math.min(0.25, Math.max(0, y) / 560), grounded: frame >= 26 };
}

export function reactionSettleState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const tokenX = lerp(54, 164, normalizeProgress(frame, 0, 13));
  const reactionAge = Math.max(0, frame - 13);
  const response = springResponse(reactionAge, { mass: 1, stiffness: 125, damping: 17, initialVelocity: 0, fps: 30 });
  return { tokenX, tileScale: 1 + (response - 1) * 0.16, reactionStarted: frame >= 13, contactFrame: 13 };
}

export function parallaxStudyState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const cameraX = lerp(-42, 42, normalizeProgress(frame, 0, 30));
  const camera = { x: cameraX, y: 0 };
  return {
    cameraX,
    far: parallaxOffset(camera, 0.18),
    middle: parallaxOffset(camera, 0.52),
    near: parallaxOffset(camera, 0.9),
  };
}

export function morphStudyState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const progress = normalizeProgress(frame, 0, 30);
  const path = morphCubicPath(loopCircle, loopDiamond, progress);
  return { progress, path, d: cubicPathToSvg(path), rotation: rotate(lerp(-12, 12, progress)).rotateDeg, reveal: strokeReveal(progress) };
}

export function staggerStudyState(frame: number, seed = 47) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  return Array.from({ length: 5 }, (_, index) => {
    const p = staggerProgress(frame, 0, 12, index, 4);
    return { index, x: 68 + index * 50, progress: p, y: 176 - Math.sin(p * Math.PI) * 18, scale: 0.65 + 0.35 * p, accent: seededUnit(seed, `echo-${index}`) };
  });
}

/** Local 180-frame plan: 3 continuous 60-frame beats; destination response follows arrival at frame 120. */
export function layeredChoreographyState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const f = Math.max(0, Math.min(179, frame));
  const beat = f < 60 ? 0 : f < 120 ? 1 : 2;
  const packetX = lerp(58, 300, normalizeProgress(f, 0, 120));
  const routeProgress = strokeReveal(normalizeProgress(f, 60, 120));
  const destinationAge = Math.max(0, f - 120);
  if (destinationAge > 0) assertCausalOrder(120, 120 + destinationAge, 1);
  const destinationResponse = springResponse(destinationAge, { mass: 1.2, stiffness: 105, damping: 20, fps: 30 });
  const echoes = staggerStudyState(f - 52, 47).map((echo) => ({ ...echo, opacity: opacity(echo.progress).opacity }));
  const focus = beat === 0 ? "packet" : beat === 1 ? "route" : "destination";
  return {
    frame: f, beat, focus, packetX, routeProgress, routeD: cubicPathToSvg(loopDiamond),
    destinationScale: scale(destinationResponse, destinationResponse).scaleX,
    destinationRotation: rotate((destinationResponse - 1) * 8).rotateDeg,
    echoes, backgroundOffset: parallaxOffset({ x: packetX - 58, y: 0 }, 0.12),
    arrivalEventFrame: 120, resting: f >= 160,
  };
}

export function resolutionState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const p = normalizeProgress(frame, 0, 60);
  return { scale: lerp(1, 0.96, p), opacity: 1 - 0.08 * p, still: frame >= 45 };
}

/** Pure top-level timeline state for frame-order and process-restart verification. */
export function compositionState(frame: number) {
  if (!Number.isInteger(frame) || frame < 0 || frame >= 360) throw new RangeError("composition frame must be an integer in [0, 360)");
  if (frame < 30) return { shot: "weight-anticipation", localFrame: frame, state: weightAnticipationState(frame) };
  if (frame < 60) return { shot: "reaction-settle", localFrame: frame - 30, state: reactionSettleState(frame - 30) };
  if (frame < 90) return { shot: "parallax-layers", localFrame: frame - 60, state: parallaxStudyState(frame - 60) };
  if (frame < 120) return { shot: "compatible-morph", localFrame: frame - 90, state: morphStudyState(frame - 90) };
  if (frame < 300) return { shot: "layered-choreography", localFrame: frame - 120, state: layeredChoreographyState(frame - 120) };
  return { shot: "resolution-hold", localFrame: frame - 300, state: resolutionState(frame - 300) };
}
