/** Pure, renderer-independent motion primitives. Frame intervals are [start, end). */

export type Point = Readonly<{ x: number; y: number }>;
export type CubicSegment = readonly [Point, Point, Point, Point];
export type CubicPath = readonly CubicSegment[];
export type Transform = Readonly<{ x: number; y: number; scaleX: number; scaleY: number; rotateDeg: number; opacity: number }>;
export type SpringConfig = Readonly<{ mass: number; stiffness: number; damping: number; initialVelocity?: number; fps: number }>;
export type ChannelWrite = Readonly<{ channel: string; value: number; mode: "replace" | "add" | "multiply"; writer: string }>;

const compareText = (a: string, b: string): number => a < b ? -1 : a > b ? 1 : 0;
const finite = (v: number, label: string): number => {
  if (!Number.isFinite(v)) throw new RangeError(`${label} must be finite`);
  return v;
};
const integer = (v: number, label: string): number => {
  finite(v, label);
  if (!Number.isInteger(v)) throw new RangeError(`${label} must be an integer`);
  return v;
};

export function clamp(value: number, min = 0, max = 1): number {
  finite(value, "value"); finite(min, "min"); finite(max, "max");
  if (min > max) throw new RangeError("min must not exceed max");
  return Math.min(max, Math.max(min, value));
}

/** Clamped frame progress; the last occupied frame end-1 is exactly 1. */
export function normalizeProgress(frame: number, start: number, end: number): number {
  integer(frame, "frame"); integer(start, "start"); integer(end, "end");
  if (start < 0 || end <= start) throw new RangeError("expected 0 <= start < end for [start, end)");
  if (frame < start) return 0;
  if (frame >= end - 1) return 1;
  return (frame - start) / (end - start - 1);
}

export function lerp(a: number, b: number, t: number): number {
  finite(a, "a"); finite(b, "b");
  return a + (b - a) * clamp(t);
}
export function smoothstep(t: number): number { const x = clamp(t); return x * x * (3 - 2 * x); }
export function smootherstep(t: number): number { const x = clamp(t); return x * x * x * (x * (x * 6 - 15) + 10); }
export function easeInCubic(t: number): number { const x = clamp(t); return x * x * x; }
export function easeOutCubic(t: number): number { const x = clamp(t); return 1 - (1 - x) ** 3; }
export function easeInOutCubic(t: number): number { const x = clamp(t); return x < 0.5 ? 4 * x ** 3 : 1 - ((-2 * x + 2) ** 3) / 2; }

/** Unit step response of a damped second-order system; time is derived from frames/fps. */
export function springResponse(frame: number, config: SpringConfig): number {
  integer(frame, "frame");
  const { mass, stiffness, damping, fps } = config;
  const v0 = config.initialVelocity ?? 0;
  if (!(mass > 0) || !(stiffness > 0) || damping < 0 || !(fps > 0)) throw new RangeError("spring requires mass, stiffness, fps > 0 and damping >= 0");
  finite(mass, "mass"); finite(stiffness, "stiffness"); finite(damping, "damping"); finite(fps, "fps"); finite(v0, "initialVelocity");
  const t = Math.max(0, frame) / fps;
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  if (Math.abs(zeta - 1) < 1e-8) {
    const b = v0 - w0;
    return 1 + (-1 + b * t) * Math.exp(-w0 * t);
  }
  if (zeta < 1) {
    const alpha = zeta * w0;
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    const b = (v0 - alpha) / wd;
    return 1 + Math.exp(-alpha * t) * (-Math.cos(wd * t) + b * Math.sin(wd * t));
  }
  const root = Math.sqrt(zeta * zeta - 1);
  const r1 = -w0 * (zeta - root);
  const r2 = -w0 * (zeta + root);
  const a = (v0 + r2) / (r1 - r2);
  const b = -1 - a;
  return 1 + a * Math.exp(r1 * t) + b * Math.exp(r2 * t);
}

/** Per-item normalized progress in a deterministic frame-offset cascade. */
export function staggerProgress(frame: number, start: number, duration: number, index: number, stepFrames: number): number {
  integer(frame, "frame"); integer(start, "start"); integer(duration, "duration"); integer(index, "index"); integer(stepFrames, "stepFrames");
  if (start < 0 || duration < 1 || index < 0 || stepFrames < 0) throw new RangeError("invalid stagger range/index/step");
  return normalizeProgress(frame, start + index * stepFrames, start + index * stepFrames + duration);
}

export function cubicPoint(segment: CubicSegment, t: number): Point {
  const u = clamp(t); const v = 1 - u;
  const [p0, p1, p2, p3] = segment;
  for (const [index, point] of [p0, p1, p2, p3].entries()) {
    if (!point) throw new RangeError(`cubic control point ${index} is missing`);
    finite(point.x, `point[${index}].x`); finite(point.y, `point[${index}].y`);
  }
  return { x: v ** 3 * p0.x + 3 * v ** 2 * u * p1.x + 3 * v * u ** 2 * p2.x + u ** 3 * p3.x,
    y: v ** 3 * p0.y + 3 * v ** 2 * u * p1.y + 3 * v * u ** 2 * p2.y + u ** 3 * p3.y };
}

/** Polyline approximation of a cubic's arc length (world units). */
export function approximateArcLength(segment: CubicSegment, steps = 64): number {
  integer(steps, "steps"); if (steps < 1) throw new RangeError("steps must be >= 1");
  let length = 0; let previous = cubicPoint(segment, 0);
  for (let i = 1; i <= steps; i++) {
    const p = cubicPoint(segment, i / steps); length += Math.hypot(p.x - previous.x, p.y - previous.y); previous = p;
  }
  return length;
}

/** Deterministic lookup-table sampling at an approximate fraction of arc length. */
export function sampleCubicByLength(segment: CubicSegment, t: number, steps = 128): Point {
  integer(steps, "steps"); if (steps < 1) throw new RangeError("steps must be >= 1");
  const target = clamp(t);
  if (target === 0) return cubicPoint(segment, 0);
  if (target === 1) return cubicPoint(segment, 1);
  const table: { t: number; p: Point; d: number }[] = [{ t: 0, p: cubicPoint(segment, 0), d: 0 }];
  let total = 0; let prev = table[0]!.p;
  for (let i = 1; i <= steps; i++) {
    const ti = i / steps; const p = cubicPoint(segment, ti); total += Math.hypot(p.x - prev.x, p.y - prev.y); table.push({ t: ti, p, d: total }); prev = p;
  }
  if (total === 0) return table[0]!.p;
  const wanted = target * total;
  for (let i = 1; i < table.length; i++) {
    const hi = table[i]!; const lo = table[i - 1]!;
    if (hi.d >= wanted) {
      if (hi.d === lo.d) return hi.p;
      return cubicPoint(segment, lerp(lo.t, hi.t, (wanted - lo.d) / (hi.d - lo.d)));
    }
  }
  return table[table.length - 1]!.p;
}

/** Linear pointwise morph; both paths must have matching cubic topology. */
export function morphCubicPath(from: CubicPath, to: CubicPath, t: number): CubicPath {
  if (from.length !== to.length || from.length === 0) throw new RangeError("morph paths require equal, non-empty segment counts");
  const p = clamp(t);
  return from.map((segment, i) => {
    const other = to[i]!;
    return segment.map((point, j) => ({ x: lerp(point.x, other[j]!.x, p), y: lerp(point.y, other[j]!.y, p) })) as unknown as CubicSegment;
  });
}

export function cubicPathToSvg(path: CubicPath): string {
  if (!path.length) throw new RangeError("path must contain at least one cubic segment");
  const [first] = path[0]!;
  const fmt = (n: number) => { finite(n, "path coordinate"); return Number(n.toFixed(3)).toString(); };
  return `M ${fmt(first.x)} ${fmt(first.y)} ` + path.map((s) => `C ${fmt(s[1].x)} ${fmt(s[1].y)} ${fmt(s[2].x)} ${fmt(s[2].y)} ${fmt(s[3].x)} ${fmt(s[3].y)}`).join(" ");
}

/** Fraction of a stroked path revealed from its beginning. */
export function strokeReveal(progress: number): number { return clamp(progress); }
export function translate(x: number, y: number): Pick<Transform, "x" | "y"> { return { x: finite(x, "x"), y: finite(y, "y") }; }
export function scale(x: number, y = x): Pick<Transform, "scaleX" | "scaleY"> {
  return { scaleX: finite(x, "scaleX"), scaleY: finite(y, "scaleY") };
}
export function rotate(degrees: number): Pick<Transform, "rotateDeg"> { return { rotateDeg: finite(degrees, "degrees") }; }
export function opacity(value: number): Pick<Transform, "opacity"> { return { opacity: clamp(value) }; }

/** Stable key-seeded 32-bit value; independent of call/access order. */
export function seededUint32(seed: number, key: string | number): number {
  integer(seed, "seed"); if (typeof key !== "string" && !Number.isFinite(key)) throw new RangeError("key must be a string or finite number");
  const text = `${seed >>> 0}:${String(key)}`;
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  h >>>= 0; if (h === 0) h = 0x6d2b79f5;
  h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
  return h >>> 0;
}
export function seededUnit(seed: number, key: string | number): number { return seededUint32(seed, key) / 0x1_0000_0000; }

export function parallaxOffset(cameraDelta: Point, depth: number): Point {
  finite(depth, "depth"); if (depth < 0 || depth > 1) throw new RangeError("depth must be in [0, 1]");
  return { x: -finite(cameraDelta.x, "cameraDelta.x") * depth, y: -finite(cameraDelta.y, "cameraDelta.y") * depth };
}

/** Explicit single-writer or commutative channel composition. */
export function composeChannels(base: Readonly<Record<string, number>>, writes: readonly ChannelWrite[]): Record<string, number> {
  const result = Object.create(null) as Record<string, number>;
  for (const [channel, value] of Object.entries(base)) result[channel] = value;
  for (const [channel, value] of Object.entries(result)) finite(value, `base ${channel}`);
  const byChannel = new Map<string, ChannelWrite[]>();
  const seen = new Set<string>();
  for (const w of writes) {
    if (!w.channel || !w.writer) throw new RangeError("channel and writer must be non-empty");
    finite(w.value, "channel value");
    if (w.mode !== "replace" && w.mode !== "add" && w.mode !== "multiply") throw new RangeError(`unsupported write mode for ${w.channel}`);
    const key = `${w.channel}\u0000${w.writer}`;
    if (seen.has(key)) throw new RangeError(`duplicate writer ${w.writer} for ${w.channel}`);
    seen.add(key); const group = byChannel.get(w.channel) ?? []; group.push(w); byChannel.set(w.channel, group);
  }
  for (const [channel, group] of byChannel) {
    const replacements = group.filter((w) => w.mode === "replace");
    if (replacements.length > 1) throw new RangeError(`conflicting replace writers for ${channel}`);
    let value = replacements[0]?.value ?? (Object.hasOwn(result, channel) ? result[channel]! : 0);
    const sorted = (mode: ChannelWrite["mode"]) => group.filter((w) => w.mode === mode).sort((a, b) => compareText(a.writer, b.writer));
    for (const w of sorted("multiply")) value *= w.value;
    for (const w of sorted("add")) value += w.value;
    result[channel] = finite(value, `composed ${channel}`);
  }
  return Object.fromEntries(Object.entries(result).sort(([a], [b]) => compareText(a, b)));
}

export function assertCausalOrder(causeFrame: number, actionFrame: number, minDelay = 0): void {
  integer(causeFrame, "causeFrame"); integer(actionFrame, "actionFrame"); integer(minDelay, "minDelay");
  if (minDelay < 0 || actionFrame < causeFrame + minDelay) throw new RangeError("action occurs before its causal event");
}
