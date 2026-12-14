import { clamp } from './geometry.ts';
import { validateSeed } from './rng.ts';

const lattice = (seed: number, x: number, y: number): number => {
  let h = seed ^ Math.imul(x | 0, 0x9e3779b1) ^ Math.imul(y | 0, 0x85ebca77);
  h ^= h >>> 16; h = Math.imul(h, 0x7feb352d); h ^= h >>> 15; h = Math.imul(h, 0x846ca68b); h ^= h >>> 16;
  return (h >>> 0) / 0x7fff_ffff - 1;
};
const fade = (t: number): number => t * t * t * (t * (t * 6 - 15) + 10);

/** Deterministic value noise with spatial coherence (seeded lattice, smooth interpolation). */
export const coherentNoise2d = (seed: number, x: number, y: number): number => {
  validateSeed(seed); if (![x, y].every(Number.isFinite) || Math.abs(x) > 1e6 || Math.abs(y) > 1e6) throw new RangeError('noise coordinates must be finite and bounded');
  const ix = Math.floor(x); const iy = Math.floor(y); const fx = fade(x - ix); const fy = fade(y - iy);
  const top = lattice(seed, ix, iy) + (lattice(seed, ix + 1, iy) - lattice(seed, ix, iy)) * fx;
  const bottom = lattice(seed, ix, iy + 1) + (lattice(seed, ix + 1, iy + 1) - lattice(seed, ix, iy + 1)) * fx;
  return clamp(top + (bottom - top) * fy, -1, 1);
};

export const fbm2d = (seed: number, x: number, y: number, octaves: number, persistence = 0.5, lacunarity = 2): number => {
  validateSeed(seed);
  if (![x, y, persistence, lacunarity].every(Number.isFinite) || !Number.isInteger(octaves) || octaves < 1 || octaves > 8 || persistence <= 0 || persistence > 1 || lacunarity < 1 || lacunarity > 4) throw new RangeError('invalid fBm configuration');
  let amplitude = 1; let frequency = 1; let sum = 0; let norm = 0;
  for (let i = 0; i < octaves; i++) { sum += coherentNoise2d(seed + i, x * frequency, y * frequency) * amplitude; norm += amplitude; amplitude *= persistence; frequency *= lacunarity; }
  return clamp(sum / norm, -1, 1);
};
