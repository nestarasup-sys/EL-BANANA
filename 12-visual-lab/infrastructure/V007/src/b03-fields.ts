import { sampleField, type FieldSpec } from './fields.ts';
import { type Point } from './geometry.ts';

export type B03Particle = Readonly<{ id: string; x0: number; y0: number; vx: number; vy: number }>;

/** Original B03 modulo motion is preserved. This additive displacement is a separately named experiment. */
export const b03BasePosition = (particle: B03Particle, frame: number, width = 1920, height = 1080): Point => {
  if (![particle.x0, particle.y0, particle.vx, particle.vy, frame, width, height].every(Number.isFinite) || !Number.isInteger(frame) || frame < 0 || width <= 0 || height <= 0) throw new RangeError('invalid B03 particle or frame');
  return { x: ((particle.x0 + particle.vx * frame) % width + width) % width, y: ((particle.y0 + particle.vy * frame) % height + height) % height };
};

export const b03FieldOffset = (base: Point, frame: number, field: FieldSpec, gain = 2): Point => {
  if (![base.x, base.y, frame, gain].every(Number.isFinite) || !Number.isInteger(frame) || frame < 0 || gain < 0 || gain > 10) throw new RangeError('invalid B03 field request');
  const vector = sampleField(field, base);
  return { x: vector.x * Math.min(frame, 150) * gain, y: vector.y * Math.min(frame, 150) * gain };
};
