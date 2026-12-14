import { clamp, finitePoint, type Point } from './geometry.ts';

export type FieldKind = 'vortex' | 'radial' | 'curl';
export type FieldSpec = Readonly<{ kind: FieldKind; center: Point; strength: number; coreRadius: number; maxSpeed: number }>;
export type FieldVector = Readonly<{ x: number; y: number }>;

export const validateField = (field: FieldSpec): void => {
  if (!finitePoint(field.center) || ![field.strength, field.coreRadius, field.maxSpeed].every(Number.isFinite) || field.coreRadius <= 0 || field.maxSpeed < 0) throw new RangeError('invalid field parameters or units');
  if (!['vortex', 'radial', 'curl'].includes(field.kind)) throw new RangeError('unsupported field kind');
};

/** Returns a bounded decorative velocity in pixels per frame; never encodes data. */
export const sampleField = (field: FieldSpec, p: Point): FieldVector => {
  validateField(field);
  if (!finitePoint(p)) throw new RangeError('field position must be finite');
  const dx = p.x - field.center.x; const dy = p.y - field.center.y;
  const r2 = dx * dx + dy * dy + field.coreRadius * field.coreRadius;
  const k = field.strength / Math.sqrt(r2);
  let vx: number; let vy: number;
  if (field.kind === 'radial') { vx = dx * k / field.coreRadius; vy = dy * k / field.coreRadius; }
  else if (field.kind === 'curl') { vx = (-dy + 0.35 * dx) * k / field.coreRadius; vy = (dx + 0.35 * dy) * k / field.coreRadius; }
  else { vx = -dy * k / field.coreRadius; vy = dx * k / field.coreRadius; }
  const speed = Math.hypot(vx, vy);
  const scale = speed > field.maxSpeed && speed > 0 ? field.maxSpeed / speed : 1;
  return { x: vx * scale, y: vy * scale };
};

export const integrateRK2 = (field: FieldSpec, start: Point, steps: number, stepSize = 1): Point => {
  validateField(field);
  if (!finitePoint(start) || !Number.isInteger(steps) || steps < 0 || steps > 1200 || !Number.isFinite(stepSize) || stepSize <= 0 || stepSize > 4) throw new RangeError('invalid RK2 integration request');
  let p = { ...start };
  for (let i = 0; i < steps; i++) {
    const a = sampleField(field, p);
    const mid = { x: p.x + a.x * stepSize / 2, y: p.y + a.y * stepSize / 2 };
    const b = sampleField(field, mid);
    p = { x: p.x + b.x * stepSize, y: p.y + b.y * stepSize };
    if (!finitePoint(p)) throw new RangeError('field integration diverged');
  }
  return p;
};

export const boundedField = (kind: FieldKind, center: Point, strength = 1.3, maxSpeed = 1.6): FieldSpec => {
  const field = { kind, center, strength, maxSpeed, coreRadius: 42 } as const;
  validateField(field); return field;
};

export const fieldBlend = (a: FieldVector, b: FieldVector, amount: number): FieldVector => {
  const t = clamp(amount, 0, 1); return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
};
