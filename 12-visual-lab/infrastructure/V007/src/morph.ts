import { lerp, type Point } from './geometry.ts';

export type MorphShape = Readonly<{ id: string; points: readonly Point[] }>;
export const validateMorphPair = (a: MorphShape, b: MorphShape): void => {
  if (!a.id || a.id !== b.id || a.points.length !== b.points.length || a.points.length < 2) throw new RangeError('morph requires matching identity and compatible point topology');
  for (const p of [...a.points, ...b.points]) if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) throw new RangeError('morph points must be finite');
};
export const morphShape = (a: MorphShape, b: MorphShape, amount: number): MorphShape => {
  validateMorphPair(a, b);
  if (!Number.isFinite(amount)) throw new RangeError('morph amount must be finite');
  return { id: a.id, points: a.points.map((p, i) => ({ x: lerp(p.x, b.points[i].x, amount), y: lerp(p.y, b.points[i].y, amount) })) };
};
