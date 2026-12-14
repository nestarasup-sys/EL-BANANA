import { approximateArcLength, normalizeProgress, sampleCubicByLength, type CubicSegment } from "../v004-corrections/motion.ts";
import { canonicalText } from "./unicode.ts";

/** Separate V005 adapter profile. It does not edit or replace the V001 B02 fixture. */
export const B02_PROFILE = {
  id: "B02",
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 150,
  seed: 709,
  fontSizePx: 100,
  weight: 600,
  revealDurationFrames: 30,
  staggerFramesPerWord: 6,
  mask: { shape: "rectangle", bounds: [0, 0, 1920, 1080], direction: "left_to_right" },
  words: [
    { text: "AÇÃO", baseline: { x: 200, y: 300 } },
    { text: "CIÊNCIA", baseline: { x: 200, y: 540 } },
    { text: "VOCÊ", baseline: { x: 200, y: 780 } },
  ],
} as const;

/** Absolute baseline path from the source fixture; it overrides VOCÊ's resting baseline while traveling. */
export const B02_LAST_WORD_PATH: CubicSegment = [
  { x: 200, y: 700 },
  { x: 400, y: 200 },
  { x: 800, y: 900 },
  { x: 1500, y: 300 },
];
export const B02_LAST_WORD_PATH_LENGTH = approximateArcLength(B02_LAST_WORD_PATH, 1024);

export function b02FrameState(frame: number) {
  if (!Number.isInteger(frame) || frame < 0 || frame >= B02_PROFILE.durationInFrames) {
    throw new RangeError("B02 frame must be an integer in [0, 150)");
  }
  const pathProgress = normalizeProgress(frame, 0, B02_PROFILE.durationInFrames);
  const words = B02_PROFILE.words.map((word, index) => {
    const source = canonicalText(word.text);
    const routed = index === B02_PROFILE.words.length - 1;
    const point = routed
      ? sampleCubicByLength(B02_LAST_WORD_PATH, pathProgress, 1024)
      : word.baseline;
    const revealStart = index * B02_PROFILE.staggerFramesPerWord;
    return {
      index,
      rawText: source.raw,
      text: source.nfc,
      sourceBaseline: word.baseline,
      baseline: point,
      routed,
      upright: true as const,
      revealStart,
      revealProgress: normalizeProgress(frame, revealStart, revealStart + B02_PROFILE.revealDurationFrames),
      mask: {
        x: 0,
        y: 0,
        width: B02_PROFILE.width * normalizeProgress(frame, revealStart, revealStart + B02_PROFILE.revealDurationFrames),
        height: B02_PROFILE.height,
      },
    };
  });
  return {
    fixtureId: B02_PROFILE.id,
    frame,
    width: B02_PROFILE.width,
    height: B02_PROFILE.height,
    fps: B02_PROFILE.fps,
    durationInFrames: B02_PROFILE.durationInFrames,
    seed: B02_PROFILE.seed,
    fontSizePx: B02_PROFILE.fontSizePx,
    weight: B02_PROFILE.weight,
    pathLength: B02_LAST_WORD_PATH_LENGTH,
    pathProgress,
    words,
  };
}
