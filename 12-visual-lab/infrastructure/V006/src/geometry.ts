export type Vec2 = Readonly<{ x: number; y: number }>;
export type Transform2D = Readonly<{ position: Vec2; rotation: number; scale: number }>;
export type Bend = -1 | 1;
export type JointLimits = Readonly<{ min: number; max: number }>;
export type ArmRig = Readonly<{
  root: Transform2D;
  upperLength: number;
  lowerLength: number;
  shoulder: JointLimits;
  elbow: JointLimits;
  bend: Bend;
  minAbsSin: number;
  epsilon: number;
}>;
export type FKPose = Readonly<{ shoulder: number; elbow: number }>;
export type FKResult = Readonly<{ elbowWorld: Vec2; wristWorld: Vec2; shoulderWorld: Vec2; wristAngle: number }>;
export type IKResult =
  | Readonly<{ status: "solved"; requested: Vec2; shoulder: number; elbow: number; pose: FKResult; residual: number; branch: Bend; diagnostics: readonly string[] }>
  | Readonly<{ status: "unreachable"; requested: Vec2; nearestUnconstrained: Vec2; residual: number; reason: "outside-annulus" | "zero-direction" }>
  | Readonly<{ status: "invalid-constraints"; requested: Vec2; candidate: FKPose; residual: number; reason: "joint-limit" | "singular" }>;

export const vec = (x: number, y: number): Vec2 => ({ x, y });
export const add = (a: Vec2, b: Vec2): Vec2 => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a: Vec2, b: Vec2): Vec2 => ({ x: a.x - b.x, y: a.y - b.y });
export const mul = (a: Vec2, s: number): Vec2 => ({ x: a.x * s, y: a.y * s });
export const length = (a: Vec2): number => Math.hypot(a.x, a.y);
export const distance = (a: Vec2, b: Vec2): number => length(sub(a, b));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const lerpVec = (a: Vec2, b: Vec2, t: number): Vec2 => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
export const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
export const radians = (deg: number): number => deg * Math.PI / 180;
export const degrees = (rad: number): number => rad * 180 / Math.PI;
export const wrapAngle = (rad: number): number => Math.atan2(Math.sin(rad), Math.cos(rad));

export function smoothstepFrame(frame: number, start: number, endExclusive: number): number {
  if (![frame, start, endExclusive].every(Number.isInteger) || start < 0 || endExclusive <= start) throw new RangeError("invalid half-open frame interval");
  if (frame < start) return 0;
  if (frame >= endExclusive - 1) return 1;
  const n = Math.max(1, endExclusive - start - 1);
  const t = clamp((frame - start) / n, 0, 1);
  return t * t * (3 - 2 * t);
}

export function applyTransform(point: Vec2, transform: Transform2D): Vec2 {
  if (!(transform.scale > 0) || !Number.isFinite(transform.scale)) throw new RangeError("transform scale must be positive and uniform");
  const c = Math.cos(transform.rotation), s = Math.sin(transform.rotation);
  return { x: transform.position.x + transform.scale * (point.x * c - point.y * s), y: transform.position.y + transform.scale * (point.x * s + point.y * c) };
}

export function invertTransform(point: Vec2, transform: Transform2D): Vec2 {
  if (!(transform.scale > 0) || !Number.isFinite(transform.scale)) throw new RangeError("transform scale must be positive and uniform");
  const dx = (point.x - transform.position.x) / transform.scale;
  const dy = (point.y - transform.position.y) / transform.scale;
  const c = Math.cos(transform.rotation), s = Math.sin(transform.rotation);
  return { x: dx * c + dy * s, y: -dx * s + dy * c };
}

export function composeTransform(parent: Transform2D, local: Transform2D): Transform2D {
  return { position: applyTransform(local.position, parent), rotation: parent.rotation + local.rotation, scale: parent.scale * local.scale };
}

export type RigNode2D = Readonly<{ id: string; parent: string | null; local: Transform2D }>;
export function evaluateRigHierarchy(nodes: readonly RigNode2D[]): ReadonlyMap<string, Transform2D> {
  const byId = new Map<string, RigNode2D>();
  for (const node of nodes) {
    if (!node.id || byId.has(node.id)) throw new RangeError(`duplicate or empty rig node id: ${node.id}`);
    byId.set(node.id, node);
  }
  const resolved = new Map<string, Transform2D>();
  const visiting = new Set<string>();
  const visit = (id: string): Transform2D => {
    const cached = resolved.get(id);
    if (cached) return cached;
    const node = byId.get(id);
    if (!node) throw new RangeError(`missing rig parent: ${id}`);
    if (visiting.has(id)) throw new RangeError(`rig hierarchy cycle at: ${id}`);
    visiting.add(id);
    const world = node.parent === null ? node.local : composeTransform(visit(node.parent), node.local);
    visiting.delete(id);
    if (!(world.scale > 0) || !Number.isFinite(world.rotation)) throw new RangeError(`invalid rig transform at: ${id}`);
    resolved.set(id, world);
    return world;
  };
  for (const node of nodes) visit(node.id);
  return resolved;
}

export function forwardKinematics(rig: ArmRig, pose: FKPose): FKResult {
  validateRig(rig);
  const l1 = rig.upperLength, l2 = rig.lowerLength;
  const elbowLocal = { x: l1 * Math.cos(pose.shoulder), y: l1 * Math.sin(pose.shoulder) };
  const wristLocal = { x: elbowLocal.x + l2 * Math.cos(pose.shoulder + pose.elbow), y: elbowLocal.y + l2 * Math.sin(pose.shoulder + pose.elbow) };
  return {
    shoulderWorld: rig.root.position,
    elbowWorld: applyTransform(elbowLocal, rig.root),
    wristWorld: applyTransform(wristLocal, rig.root),
    wristAngle: rig.root.rotation + pose.shoulder + pose.elbow,
  };
}

export function validateRig(rig: ArmRig): void {
  if (!(rig.upperLength > 0) || !(rig.lowerLength > 0)) throw new RangeError("actuated bone lengths must be positive");
  if (!(rig.root.scale > 0) || !Number.isFinite(rig.root.scale)) throw new RangeError("analytic 2R requires a positive uniform root scale");
  if (![rig.shoulder.min, rig.shoulder.max, rig.elbow.min, rig.elbow.max].every(Number.isFinite) || rig.shoulder.min > rig.shoulder.max || rig.elbow.min > rig.elbow.max) throw new RangeError("invalid joint limits");
  if (!(rig.minAbsSin >= 0 && rig.minAbsSin < 1) || !(rig.epsilon > 0)) throw new RangeError("invalid solver tolerances");
}

export function solveIK2R(rig: ArmRig, targetWorld: Vec2, branch: Bend = rig.bend): IKResult {
  validateRig(rig);
  const local = invertTransform(targetWorld, rig.root);
  const d = length(local), l1 = rig.upperLength, l2 = rig.lowerLength;
  if (d < rig.epsilon && Math.abs(l1 - l2) <= rig.epsilon) {
    return { status: "unreachable", requested: targetWorld, nearestUnconstrained: applyTransform({ x: rig.epsilon, y: 0 }, rig.root), residual: d, reason: "zero-direction" };
  }
  const minReach = Math.abs(l1 - l2), maxReach = l1 + l2;
  if (d < minReach - rig.epsilon || d > maxReach + rig.epsilon) {
    const safeDirection = d < rig.epsilon ? { x: 1, y: 0 } : mul(local, 1 / d);
    const nearest = mul(safeDirection, clamp(d, minReach, maxReach));
    const nearestWorld = applyTransform(nearest, rig.root);
    return { status: "unreachable", requested: targetWorld, nearestUnconstrained: nearestWorld, residual: distance(targetWorld, nearestWorld), reason: "outside-annulus" };
  }
  const cosElbow = clamp((d * d - l1 * l1 - l2 * l2) / (2 * l1 * l2), -1, 1);
  const elbow = branch * Math.acos(cosElbow);
  const shoulder = Math.atan2(local.y, local.x) - Math.atan2(l2 * Math.sin(elbow), l1 + l2 * Math.cos(elbow));
  const candidate = { shoulder, elbow };
  const pose = forwardKinematics(rig, candidate);
  const residual = distance(targetWorld, pose.wristWorld);
  if (Math.abs(Math.sin(elbow)) < rig.minAbsSin) return { status: "invalid-constraints", requested: targetWorld, candidate, residual, reason: "singular" };
  if (shoulder < rig.shoulder.min - rig.epsilon || shoulder > rig.shoulder.max + rig.epsilon || elbow < rig.elbow.min - rig.epsilon || elbow > rig.elbow.max + rig.epsilon) {
    return { status: "invalid-constraints", requested: targetWorld, candidate, residual, reason: "joint-limit" };
  }
  if (residual > rig.epsilon) return { status: "invalid-constraints", requested: targetWorld, candidate, residual, reason: "singular" };
  return { status: "solved", requested: targetWorld, shoulder, elbow, pose, residual, branch, diagnostics: [] };
}

export type Cubic = readonly [Vec2, Vec2, Vec2, Vec2];
export function cubicPoint(curve: Cubic, t: number): Vec2 {
  const u = clamp(t, 0, 1), k = 1 - u;
  return {
    x: k ** 3 * curve[0].x + 3 * k * k * u * curve[1].x + 3 * k * u * u * curve[2].x + u ** 3 * curve[3].x,
    y: k ** 3 * curve[0].y + 3 * k * k * u * curve[1].y + 3 * k * u * u * curve[2].y + u ** 3 * curve[3].y,
  };
}

export function approximateArcLength(curve: Cubic, steps = 512): number {
  if (!Number.isInteger(steps) || steps < 1) throw new RangeError("steps must be a positive integer");
  let sum = 0, previous = cubicPoint(curve, 0);
  for (let i = 1; i <= steps; i++) { const point = cubicPoint(curve, i / steps); sum += distance(previous, point); previous = point; }
  return sum;
}

export function sampleCubicByArcLength(curve: Cubic, progress: number, steps = 512): Vec2 {
  if (!Number.isFinite(progress) || !Number.isInteger(steps) || steps < 1) throw new RangeError("invalid arc-length sample");
  const p = clamp(progress, 0, 1);
  if (p === 0) return curve[0];
  if (p === 1) return curve[3];
  const samples = Array.from({ length: steps + 1 }, (_, i) => cubicPoint(curve, i / steps));
  const lengths = [0];
  for (let i = 1; i <= steps; i++) lengths.push(lengths[i - 1]! + distance(samples[i - 1]!, samples[i]!));
  const target = lengths[steps]! * p;
  let lo = 1, hi = steps;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (lengths[mid]! < target) lo = mid + 1; else hi = mid;
  }
  const before = lengths[lo - 1]!, span = lengths[lo]! - before;
  const local = span === 0 ? 0 : (target - before) / span;
  return lerpVec(samples[lo - 1]!, samples[lo]!, local);
}

export type Attachment = Readonly<{ owner: string; localPosition: Vec2; localRotation: number }>;
export type WorldAttachment = Readonly<{ position: Vec2; rotation: number }>;
export function attachmentToWorld(attachment: Attachment, ownerWorld: Transform2D): WorldAttachment {
  return { position: applyTransform(attachment.localPosition, ownerWorld), rotation: ownerWorld.rotation + attachment.localRotation };
}
export function reparentPreservingWorld(world: WorldAttachment, newOwner: string, ownerWorld: Transform2D): Attachment {
  return { owner: newOwner, localPosition: invertTransform(world.position, ownerWorld), localRotation: world.rotation - ownerWorld.rotation };
}

export type MorphVertex = Readonly<{ id: string; point: Vec2 }>;
export type MorphContour = Readonly<{ id: string; closed: boolean; winding: "cw" | "ccw"; vertices: readonly MorphVertex[] }>;
export function signedArea(points: readonly Vec2[]): number {
  let area = 0;
  for (let i = 0; i < points.length; i++) { const a = points[i]!, b = points[(i + 1) % points.length]!; area += a.x * b.y - b.x * a.y; }
  return area / 2;
}
export function contourWinding(contour: MorphContour): "cw" | "ccw" {
  return signedArea(contour.vertices.map(v => v.point)) >= 0 ? "cw" : "ccw";
}
export function validateMorphPair(from: MorphContour, to: MorphContour): readonly string[] {
  const errors: string[] = [];
  if (from.id !== to.id) errors.push("contour identity mismatch");
  if (!from.closed || !to.closed) errors.push("direct morph requires closed contours");
  if (from.vertices.length !== to.vertices.length || from.vertices.length < 3) errors.push("contour vertex topology mismatch");
  if (from.winding !== to.winding || contourWinding(from) !== from.winding || contourWinding(to) !== to.winding) errors.push("winding mismatch");
  if (from.vertices.map(v => v.id).join("|") !== to.vertices.map(v => v.id).join("|")) errors.push("landmark correspondence mismatch");
  const ids = from.vertices.map(v => v.id);
  if (new Set(ids).size !== ids.length) errors.push("duplicate contour landmark");
  for (const vertex of [...from.vertices, ...to.vertices]) if (![vertex.point.x, vertex.point.y].every(Number.isFinite)) errors.push("non-finite contour point");
  return errors;
}
export function morphContour(from: MorphContour, to: MorphContour, progress: number): MorphContour {
  const errors = validateMorphPair(from, to);
  if (errors.length) throw new RangeError(errors.join("; "));
  const p = clamp(progress, 0, 1);
  return { ...from, vertices: from.vertices.map((v, i) => ({ id: v.id, point: lerpVec(v.point, to.vertices[i]!.point, p) })) };
}

export function squashAroundPivot(point: Vec2, pivot: Vec2, sx: number): Vec2 {
  if (!(sx > 0) || !Number.isFinite(sx)) throw new RangeError("squash scale must be positive");
  const sy = 1 / sx;
  return { x: pivot.x + (point.x - pivot.x) * sx, y: pivot.y + (point.y - pivot.y) * sy };
}

export type HorizontalSupport = Readonly<{ left:number; right:number; top:number }>;
export function circleSupportContact(center:Vec2,radius:number,support:HorizontalSupport,epsilon=1e-6) {
  if(!(radius>0)||!(epsilon>0)||support.left>support.right||![center.x,center.y,support.left,support.right,support.top].every(Number.isFinite))throw new RangeError("invalid circle support contact inputs");
  const supportGap=support.top-(center.y+radius);
  const centerSupported=center.x>=support.left-epsilon&&center.x<=support.right+epsilon;
  const edgeSupported=center.x+radius>=support.left-epsilon&&center.x-radius<=support.right+epsilon;
  const touching=Math.abs(supportGap)<=epsilon;
  return {supportGap,centerSupported,edgeSupported,touching,valid:edgeSupported&&touching};
}

export function stableUnit(seed: number, identity: string): number {
  let h = seed >>> 0;
  for (let i = 0; i < identity.length; i++) h = Math.imul(h ^ identity.charCodeAt(i), 16777619) >>> 0;
  h ^= h >>> 16; h = Math.imul(h, 2246822507) >>> 0; h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}
