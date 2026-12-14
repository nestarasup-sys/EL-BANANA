import { clamp, type Point } from './geometry.ts';
import { keyedRange, validateSeed } from './rng.ts';

export type Particle = Readonly<{ id: string; origin: Point; orbitRadius: number; phase: number; speed: number; lifetime: number; birthFrame: number }>;
export type ParticleSample = Readonly<{ id: string; x: number; y: number; opacity: number }>;

export const createParticles = (seed: number, count: number, center: Point, cap = 48): Particle[] => {
  validateSeed(seed);
  if (!Number.isInteger(cap) || cap < 0 || cap > 256 || !Number.isInteger(count) || count < 0 || count > cap || ![center.x, center.y].every(Number.isFinite)) throw new RangeError('particle count exceeds declared cap or invalid center');
  return Array.from({ length: count }, (_, i) => {
    const id = `particle-${String(i).padStart(3, '0')}`;
    const angle = keyedRange(seed, id, 0, 0, Math.PI * 2, 'angle'); const radius = keyedRange(seed, id, 0, 24, 152, 'radius');
    return { id, origin: { x: center.x + Math.cos(angle) * radius, y: center.y + Math.sin(angle) * radius * 0.7 }, orbitRadius: radius, phase: angle, speed: keyedRange(seed, id, 0, -0.009, 0.009, 'speed'), lifetime: 600, birthFrame: 0 };
  });
};

/** Half-open lifetime [birthFrame, birthFrame + lifetime); clipped to composition bounds. */
export const sampleParticle = (particle: Particle, frame: number, center: Point, maxFrame: number): ParticleSample | null => {
  if (!Number.isInteger(frame) || frame < 0 || !Number.isInteger(maxFrame) || maxFrame < 0 || !Number.isInteger(particle.birthFrame) || !Number.isInteger(particle.lifetime) || particle.lifetime <= 0) throw new RangeError('invalid particle frame/lifetime');
  if (![particle.origin.x, particle.origin.y, particle.orbitRadius, particle.phase, particle.speed, center.x, center.y].every(Number.isFinite) || particle.orbitRadius < 0) throw new RangeError('particle geometry and motion values must be finite');
  const f = Math.min(frame, maxFrame);
  if (f < particle.birthFrame || f >= particle.birthFrame + particle.lifetime) return null;
  const age = f - particle.birthFrame; const release = clamp(age / Math.min(72, particle.lifetime), 0, 1);
  const settle = 1 - clamp((f - 360) / 90, 0, 1);
  const angle = particle.phase + particle.speed * age * settle;
  const r = particle.orbitRadius * (0.93 + 0.07 * release);
  return { id: particle.id, x: center.x + Math.cos(angle) * r, y: center.y + Math.sin(angle) * r * 0.7, opacity: 0.32 + 0.58 * release };
};

export const emitterFrames = (startFrame: number, endExclusive: number, particlesPerFrame: number, cap: number): number[] => {
  if (![startFrame, endExclusive, particlesPerFrame, cap].every(Number.isInteger) || startFrame < 0 || endExclusive < startFrame || particlesPerFrame < 0 || cap < 0 || cap > 4096) throw new RangeError('invalid emitter window or cap');
  const frames: number[] = [];
  for (let f = startFrame; f < endExclusive && frames.length < cap; f++) for (let n = 0; n < particlesPerFrame && frames.length < cap; n++) frames.push(f);
  return frames;
};

export const capParticles = <T>(items: readonly T[], cap: number): T[] => {
  if (!Number.isInteger(cap) || cap < 0 || cap > 4096) throw new RangeError('invalid particle cap');
  return items.slice(0, cap);
};
