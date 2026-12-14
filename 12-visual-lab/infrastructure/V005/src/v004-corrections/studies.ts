import {
  assertCausalOrder,
  approximateArcLength,
  cubicPathToSvg,
  lerp,
  morphCubicPath,
  normalizeProgress,
  opacity,
  parallaxOffset,
  rotate,
  sampleCubicByLength,
  scale,
  seededUnit,
  springResponse,
  strokeReveal,
  type CubicPath,
} from "./motion.ts";

const floorY = 286;
const weightBottomY = 158;
const weightImpactOffset = floorY - weightBottomY;

const liveRoute: CubicPath = [
  [
    { x: 58, y: 180 },
    { x: 190, y: 180 },
    { x: 220, y: 112 },
    { x: 300, y: 180 },
  ],
  [
    { x: 300, y: 180 },
    { x: 380, y: 248 },
    { x: 422, y: 248 },
    { x: 486, y: 180 },
  ],
];

function pathLengths(path: CubicPath): number[] {
  return path.map((segment) => approximateArcLength(segment, 512));
}

const routeSegmentLengths = pathLengths(liveRoute);
const routeArcLength = routeSegmentLengths.reduce((sum, length) => sum + length, 0);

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

export const microStudies = [
  { id: "weight-anticipation", intent: "Sell mass with a small anticipatory lift, decisive drop, and floor-preserving settle.", counterexample: "An object that moves through the floor or scales from the origin on impact." },
  { id: "reaction-settle", intent: "React the receiving tile on the frame its arriving token reaches the center.", counterexample: "A tile that reacts before contact or a token that arrives a frame late." },
  { id: "parallax-layers", intent: "Create depth by coupling layer offsets to a single camera delta at different depths.", counterexample: "Every layer moves the same distance, flattening the depth cue." },
  { id: "compatible-morph", intent: "Morph equal-topology cubic contours while preserving authored segment correspondence.", counterexample: "Changing path command counts mid-transition." },
  { id: "staggered-echo", intent: "Give repeated echoes a shared cadence with seeded accents consumed by the renderer.", counterexample: "Independent random delays or unused accent state." },
  { id: "layered-choreography", intent: "Hold one six-second plan with one shared curved path and a causal focus handoff.", counterexample: "A packet on a line over a curve or a destination that moves before arrival." },
] as const;

function samplePathByLength(path: CubicPath, t: number) {
  const p = Math.max(0, Math.min(1, t));
  const lengths = routeSegmentLengths;
  const total = lengths.reduce((sum, length) => sum + length, 0);
  let remaining = total * p;
  for (let index = 0; index < path.length; index++) {
    const length = lengths[index]!;
    if (remaining <= length || index === path.length - 1) {
      return sampleCubicByLength(path[index]!, length === 0 ? 0 : remaining / length, 128);
    }
    remaining -= length;
  }
  return path[path.length - 1]![3];
}

export const correctedStudies = [
  { id: "weight-anticipation", correction: "floor-preserving contact and bottom-pivot squash" },
  { id: "reaction-settle", correction: "actual token/tile contact agrees with frame 13" },
  { id: "parallax-layers", correction: "unchanged reference study" },
  { id: "compatible-morph", correction: "unchanged reference study" },
  { id: "staggered-echo", correction: "seed, scale, and accent reach presentation" },
  { id: "layered-choreography", correction: "one curved path, one sampler, causal arrival, frozen hold" },
  { id: "resolution-hold", correction: "all rendered channels stop at frame 45" },
] as const;

export function weightAnticipationState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const lift = normalizeProgress(frame, 0, 9);
  const drop = normalizeProgress(frame, 9, 20);
  const y = frame < 9
    ? lerp(0, -17, 1 - (1 - lift) ** 3)
    : frame < 20
      ? lerp(-17, weightImpactOffset, drop)
      : weightImpactOffset + (frame < 38
        ? -14 * Math.sin(Math.PI * Math.max(0, Math.min(1, (frame - 20) / 18)) ) * Math.exp(-4 * Math.max(0, frame - 20) / 18)
        : 0);
  const atContact = frame === 19;
  return {
    y,
    squashX: atContact ? 1.08 : 1,
    squashY: atContact ? 0.88 : 1,
    groundContactY: weightBottomY + y,
    contactFrame: 19,
    shadowScale: 1 - Math.min(0.25, Math.max(0, y) / 560),
    grounded: frame >= 38,
  };
}

export function weightPresentation(frame: number) {
  const state = weightAnticipationState(frame);
  const centerX = 320;
  const leftX = 277;
  const rightX = 363;
  const topY = 96;
  const bottomY = weightBottomY;
  return {
    ...state,
    transform: `translate(0 ${state.y}) translate(${centerX} ${bottomY}) scale(${state.squashX} ${state.squashY}) translate(${-centerX} ${-bottomY})`,
    renderedBounds: {
      left: centerX + (leftX - centerX) * state.squashX,
      right: centerX + (rightX - centerX) * state.squashX,
      top: state.y + bottomY + (topY - bottomY) * state.squashY,
      bottom: state.groundContactY,
    },
  };
}

export function reactionSettleState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const contactFrame = 13;
  const tokenX = lerp(54, 164, normalizeProgress(frame, 0, contactFrame + 1));
  const response = springResponse(Math.max(0, frame - contactFrame), {
    mass: 1,
    stiffness: 125,
    damping: 17,
    initialVelocity: 0,
    fps: 30,
  });
  const tileScale = frame < contactFrame ? 1 : 1 + (response - 1) * 0.16;
  return { tokenX, tokenRadius: 13, tileCenterX: 164, tileScale, reactionStarted: frame >= contactFrame, contactFrame };
}

export function parallaxStudyState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const cameraX = lerp(-42, 42, normalizeProgress(frame, 0, 30));
  const camera = { x: cameraX, y: 0 };
  return { cameraX, far: parallaxOffset(camera, 0.18), middle: parallaxOffset(camera, 0.52), near: parallaxOffset(camera, 0.9) };
}

export function morphStudyState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const progress = normalizeProgress(frame, 0, 30);
  const path = morphCubicPath(loopCircle, loopDiamond, progress);
  return { progress, path, d: cubicPathToSvg(path), rotation: rotate(lerp(-12, 12, progress)).rotateDeg, reveal: strokeReveal(progress) };
}

export function staggerStudyState(frame: number, seed = 47) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const colors = ["#8ca0ba", "#6eddd1", "#ed9ee7", "#f5b94c"] as const;
  return Array.from({ length: 5 }, (_, index) => {
    const progress = normalizeProgress(frame, index * 4, index * 4 + 12);
    const accent = seededUnit(seed, `echo-${index}`);
    const colorIndex = Math.min(colors.length - 1, Math.floor(accent * colors.length));
    return {
      index,
      x: 68 + index * 50,
      y: 176 - Math.sin(progress * Math.PI) * 18,
      progress,
      scale: 0.65 + 0.35 * progress,
      radius: 5 + 3 * progress,
      opacity: opacity(progress * 0.62).opacity,
      accent,
      fill: colors[colorIndex]!,
    };
  });
}

/** 180-frame corrected V004 plan. The packet and the route share the same cubic geometry. */
export function layeredChoreographyState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const f = Math.max(0, Math.min(179, frame));
  const beat = f < 60 ? 0 : f < 120 ? 1 : 2;
  const routeProgress = f < 60
    ? 0
    : strokeReveal(lerp(0, 1, ((f - 60) / 59) < 0.5 ? 4 * ((f - 60) / 59) ** 3 : 1 - ((-2 * ((f - 60) / 59) + 2) ** 3) / 2));
  const packet = samplePathByLength(liveRoute, routeProgress);
  const destinationAge = Math.max(0, f - 120);
  if (destinationAge > 0) assertCausalOrder(119, 120 + destinationAge - 1, 1);
  const sampledAge = Math.min(40, destinationAge);
  const response = springResponse(sampledAge, { mass: 1.2, stiffness: 105, damping: 20, fps: 30 });
  const echoes = staggerStudyState(f - 52, 47);
  const focus = beat === 0 ? "packet" : beat === 1 ? "route" : "destination";
  return {
    frame: f,
    beat,
    focus,
    packet,
    packetX: packet.x,
    packetY: packet.y,
    routeProgress,
    routeD: cubicPathToSvg(liveRoute),
    routeLength: routeArcLength,
    destinationAge,
    destinationScale: scale(1 - 0.16 * (1 - response), 1 - 0.16 * (1 - response)).scaleX,
    destinationRotation: rotate((1 - response) * 8).rotateDeg,
    echoes,
    backgroundOffset: parallaxOffset({ x: packet.x - 58, y: packet.y - 180 }, 0.12),
    arrivalFrame: 120,
    arrivalEventFrame: 120,
    arrived: f >= 120,
    resting: f >= 160,
  };
}

/** Renderer-facing props. Tests target this function and the Remotion component consumes every field. */
export function layeredChoreographyPresentation(frame: number) {
  const state = layeredChoreographyState(frame);
  return {
    frame: state.frame,
    route: { d: state.routeD, length: state.routeLength, progress: state.routeProgress, opacity: state.beat >= 1 ? 0.9 : 0.18 },
    packet: { x: state.packet.x, y: state.packet.y, opacity: state.focus === "packet" ? 1 : 0.76 },
    destination: {
      x: 486,
      y: 180,
      scale: state.destinationScale,
      rotation: state.destinationRotation,
      arrived: state.arrived,
      resting: state.resting,
    },
    echoes: state.echoes.map((echo) => ({
      cx: echo.x,
      cy: 274 + echo.y - 176,
      r: echo.radius * echo.scale,
      fill: echo.fill,
      opacity: echo.opacity,
    })),
    backgroundOffset: state.backgroundOffset,
    focus: state.focus,
  };
}

export function resolutionState(frame: number) {
  if (!Number.isInteger(frame)) throw new RangeError("frame must be an integer");
  const p = normalizeProgress(frame, 0, 46);
  const resolved = { scale: lerp(1, 0.96, p), opacity: 1 - 0.08 * p };
  return { ...resolved, still: frame >= 45 };
}

/** Pure V004 360-frame timeline retained for compatibility with the reviewed source. */
export function compositionState(frame: number) {
  if (!Number.isInteger(frame) || frame < 0 || frame >= 360) throw new RangeError("composition frame must be an integer in [0, 360)");
  if (frame < 30) return { shot: "weight-anticipation", localFrame: frame, state: weightAnticipationState(frame) };
  if (frame < 60) return { shot: "reaction-settle", localFrame: frame - 30, state: reactionSettleState(frame - 30) };
  if (frame < 90) return { shot: "parallax-layers", localFrame: frame - 60, state: parallaxStudyState(frame - 60) };
  if (frame < 120) return { shot: "compatible-morph", localFrame: frame - 90, state: morphStudyState(frame - 90) };
  if (frame < 300) return { shot: "layered-choreography", localFrame: frame - 120, state: layeredChoreographyState(frame - 120) };
  return { shot: "resolution-hold", localFrame: frame - 300, state: resolutionState(frame - 300) };
}
