export type Point = Readonly<{ x: number; y: number }>;

export const clamp = (value: number, min: number, max: number): number => {
  if (![value, min, max].every(Number.isFinite) || min > max) throw new RangeError('invalid clamp bounds');
  return Math.min(max, Math.max(min, value));
};
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * clamp(t, 0, 1);
export const smoothstep = (t: number): number => { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); };
export const distance = (a: Point, b: Point): number => Math.hypot(b.x - a.x, b.y - a.y);
export const finitePoint = (p: Point): boolean => Number.isFinite(p.x) && Number.isFinite(p.y);
export const assertPoint = (p: Point, label = 'point'): void => {
  if (!finitePoint(p)) throw new RangeError(`${label} coordinates must be finite`);
};
export const inBounds = (p: Point, width: number, height: number, padding = 0): boolean =>
  finitePoint(p) && p.x >= padding && p.y >= padding && p.x <= width - padding && p.y <= height - padding;

export const cubicPoint = (p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point => {
  const u = clamp(t, 0, 1); const v = 1 - u;
  return {
    x: v ** 3 * p0.x + 3 * v ** 2 * u * p1.x + 3 * v * u ** 2 * p2.x + u ** 3 * p3.x,
    y: v ** 3 * p0.y + 3 * v ** 2 * u * p1.y + 3 * v * u ** 2 * p2.y + u ** 3 * p3.y,
  };
};
