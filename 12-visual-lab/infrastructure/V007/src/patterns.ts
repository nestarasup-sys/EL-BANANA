import { distance, type Point } from './geometry.ts';
import { keyedRandom, keyedRange, validateSeed } from './rng.ts';

export const grid = (width: number, height: number, spacing: number, margin = 0): Point[] => {
  if (![width, height, spacing, margin].every(Number.isFinite) || width <= 0 || height <= 0 || spacing <= 0 || margin < 0 || margin * 2 >= Math.min(width, height)) throw new RangeError('invalid grid geometry');
  if ((Math.ceil((width - 2 * margin) / spacing) + 1) * (Math.ceil((height - 2 * margin) / spacing) + 1) > 50000) throw new RangeError('grid exceeds 50000 point cap');
  const points: Point[] = [];
  for (let y = margin; y <= height - margin + 1e-9; y += spacing) for (let x = margin; x <= width - margin + 1e-9; x += spacing) points.push({ x, y });
  return points;
};

export const jitterGrid = (seed: number, width: number, height: number, spacing: number, amount: number, margin = 0): Point[] => {
  validateSeed(seed);
  if (!Number.isFinite(amount) || amount < 0 || amount > spacing * 0.45) throw new RangeError('jitter must be within 45% of cell spacing');
  return grid(width, height, spacing, margin).map((p, i) => ({
    x: p.x + keyedRange(seed, 'jitter-grid', i, -amount, amount, 'x'),
    y: p.y + keyedRange(seed, 'jitter-grid', i, -amount, amount, 'y'),
  }));
};

export const poissonDisk = (seed: number, width: number, height: number, minDistance: number, cap: number): Point[] => {
  validateSeed(seed);
  if (![width, height, minDistance].every(Number.isFinite) || width <= 0 || height <= 0 || minDistance <= 0 || !Number.isInteger(cap) || cap < 0 || cap > 4096) throw new RangeError('invalid Poisson disk bounds/cap');
  const points: Point[] = []; const cell = minDistance / Math.SQRT2;
  const columns = Math.ceil(width / cell); const rows = Math.ceil(height / cell);
  if (columns * rows > 1_000_000) throw new RangeError('Poisson bucket grid exceeds 1000000-cell safety cap');
  const buckets = new Int32Array(columns * rows).fill(-1);
  const maxAttempts = Math.min(50000, Math.max(128, cap * 60));
  for (let attempt = 0; attempt < maxAttempts && points.length < cap; attempt++) {
    const p = { x: keyedRandom(seed, 'poisson', attempt, 'x') * width, y: keyedRandom(seed, 'poisson', attempt, 'y') * height };
    const gx = Math.floor(p.x / cell); const gy = Math.floor(p.y / cell); let accepted = true;
    for (let yy = Math.max(0, gy - 2); yy <= Math.min(rows - 1, gy + 2) && accepted; yy++) for (let xx = Math.max(0, gx - 2); xx <= Math.min(columns - 1, gx + 2); xx++) {
      const idx = buckets[yy * columns + xx]; if (idx >= 0 && distance(points[idx], p) < minDistance) { accepted = false; break; }
    }
    if (accepted) { const index = points.push(p) - 1; buckets[gy * columns + gx] = index; }
  }
  return points;
};

export const rosePoint = (cx: number, cy: number, radius: number, t: number, petals = 5): Point => {
  if (![cx, cy, radius, t, petals].every(Number.isFinite) || radius <= 0 || !Number.isInteger(petals) || petals < 2 || petals > 12) throw new RangeError('invalid rose parameters');
  const angle = t * Math.PI * 2; const r = radius * Math.cos(petals * angle);
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
};

export const rosePath = (cx: number, cy: number, radius: number, samples = 240, openGap = 0.12, petals = 5): string => {
  if (!Number.isInteger(samples) || samples < 8 || samples > 1200 || !Number.isFinite(openGap) || openGap < 0 || openGap >= 0.5) throw new RangeError('invalid rose sampling');
  const count = Math.floor(samples * (1 - openGap)); const points = Array.from({ length: count }, (_, i) => rosePoint(cx, cy, radius, i / samples, petals));
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
};

export const wavePoint = (x: number, frame: number, amplitude: number, wavelength: number, period: number, midline: number): number => {
  if (![x, frame, amplitude, wavelength, period, midline].every(Number.isFinite) || wavelength <= 0 || period <= 0 || amplitude < 0) throw new RangeError('invalid wave units');
  return midline + amplitude * Math.sin(2 * Math.PI * (x / wavelength - frame / period));
};

export const triangularTiling = (width: number, height: number, side: number): Point[][] => {
  if (![width, height, side].every(Number.isFinite) || width <= 0 || height <= 0 || side <= 0) throw new RangeError('invalid tiling dimensions');
  const rows = Math.ceil(height / (side * Math.sqrt(3) / 2)); const cols = Math.ceil(width / side); const triangles: Point[][] = [];
  if ((rows + 1) * (cols + 1) > 50000) throw new RangeError('triangular tiling exceeds 50000-cell safety cap');
  for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) {
    const x = c * side + (r % 2) * side / 2; const y = r * side * Math.sqrt(3) / 2;
    triangles.push([{ x, y }, { x: x + side, y }, { x: x + side / 2, y: y + side * Math.sqrt(3) / 2 }]);
  }
  return triangles;
};

export type VoronoiCell = Readonly<{ id: string; points: readonly Point[] }>;
const clipHalfPlane = (polygon: readonly Point[], a: number, b: number, c: number): Point[] => {
  const output: Point[] = [];
  for (let i = 0; i < polygon.length; i++) {
    const p = polygon[i]; const q = polygon[(i + 1) % polygon.length];
    const dp = a * p.x + b * p.y - c; const dq = a * q.x + b * q.y - c;
    const pin = dp <= 1e-8; const qin = dq <= 1e-8;
    if (pin) output.push(p);
    if (pin !== qin) { const t = dp / (dp - dq); output.push({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t }); }
  }
  return output;
};

export const voronoiCells = (width: number, height: number, sites: readonly Point[]): VoronoiCell[] => {
  if (![width, height].every(Number.isFinite) || width <= 0 || height <= 0 || sites.length === 0 || sites.length > 128 || sites.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y) || p.x < 0 || p.y < 0 || p.x > width || p.y > height)) throw new RangeError('invalid bounded Voronoi sites');
  if (new Set(sites.map((p) => `${p.x},${p.y}`)).size !== sites.length) throw new RangeError('Voronoi sites must be unique and produce bounded cells');
  return sites.map((site, i) => {
    let polygon: Point[] = [{ x: 0, y: 0 }, { x: width, y: 0 }, { x: width, y: height }, { x: 0, y: height }];
    for (let j = 0; j < sites.length && polygon.length; j++) if (j !== i) {
      const other = sites[j]; const a = other.x - site.x; const b = other.y - site.y;
      const c = (other.x ** 2 + other.y ** 2 - site.x ** 2 - site.y ** 2) / 2;
      polygon = clipHalfPlane(polygon, a, b, c);
    }
    if (polygon.length < 3) throw new RangeError('Voronoi sites must be unique and produce bounded cells');
    return { id: `site-${i}`, points: polygon };
  });
};
