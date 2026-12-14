import { clamp, smoothstep, type Point } from './geometry.ts';
import { boundedField, integrateRK2, sampleField } from './fields.ts';
import { edgeProgress, fixedGraph, shortestPaths } from './network.ts';
import { createParticles, sampleParticle, type ParticleSample } from './particles.ts';
import { rosePath } from './patterns.ts';

export type VariantId = 'V0' | 'V1' | 'V2';
export type SceneVariant = Readonly<{ id: VariantId; particleCount: number; trails: boolean; representation: 'particles' | 'contours' }>;
export const VARIANTS: Readonly<Record<VariantId, SceneVariant>> = {
  V0: { id: 'V0', particleCount: 48, trails: true, representation: 'particles' },
  V1: { id: 'V1', particleCount: 12, trails: false, representation: 'particles' },
  V2: { id: 'V2', particleCount: 0, trails: false, representation: 'contours' },
};
export type SceneState = Readonly<{
  frame: number; focus: string; signal: { x: number; y: number; opacity: number; progress: number };
  nodes: readonly { id: string; x: number; y: number; activation: number }[];
  edges: readonly { id: string; from: Point; to: Point; progress: number; opacity: number }[];
  particles: readonly ParticleSample[]; trails: readonly { id: string; points: readonly ParticleSample[] }[];
  vectors: readonly { x: number; y: number; dx: number; dy: number }[];
  rings: readonly { id: string; radius: number; opacity: number }[];
  rosePath: string; roseProgress: number; contoursOpacity: number;
}>;

const graph = fixedGraph();
const byId = new Map(graph.nodes.map((n) => [n.id, n]));
const center = { x: 340, y: 180 };
const field = boundedField('vortex', center, 1.6, 1.25);
const rose = rosePath(492, 180, 56, 300, 0.13, 5);
const particleBank = createParticles(709, 48, center, 48);
const contourStarts: Point[] = Array.from({ length: 8 }, (_, i) => ({ x: center.x - 80 + (i % 4) * 45, y: center.y - 42 + Math.floor(i / 4) * 84 }));
const contourPaths = contourStarts.map((start) => {
  const endpoint = integrateRK2(field, start, 88, 1);
  const v = sampleField(field, { x: (start.x + endpoint.x) / 2, y: (start.y + endpoint.y) / 2 });
  const c1 = { x: start.x + v.x * 28, y: start.y + v.y * 28 };
  const c2 = { x: endpoint.x - v.y * 36, y: endpoint.y + v.x * 36 };
  return `M${start.x.toFixed(1)},${start.y.toFixed(1)} C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${endpoint.x.toFixed(1)},${endpoint.y.toFixed(1)}`;
});
const nodeDistance = shortestPaths(graph, 'n3');
const firstEdgeLength = Math.hypot(224 - 126, 110 - 180);
const secondEdgeLength = Math.hypot(332 - 224, 180 - 110);
const routeLength = firstEdgeLength + secondEdgeLength;
const routeEdges = new Set(['e01', 'e13']);

const focusAt = (frame: number): string => frame < 90 ? 'signal+graph-source' : frame < 210 ? 'signal' : frame < 360 ? 'graph-center+active-edges' : frame < 450 ? 'open-rose+graph-center' : 'open-rose';

export const sceneState = (frame: number, variant: SceneVariant = VARIANTS.V0): SceneState => {
  if (!Number.isInteger(frame) || frame < 0 || frame >= 600) throw new RangeError('frame must be within [0, 600)');
  const expected = VARIANTS[variant.id];
  if (!expected || variant.particleCount !== expected.particleCount || variant.trails !== expected.trails || variant.representation !== expected.representation) throw new RangeError('variant does not match its declared ID contract');
  const f = Math.min(frame, 450);
  const travel = smoothstep((f - 90) / 120);
  const travelled = travel * routeLength;
  const signalPoint = f < 90 ? { x: 126, y: 180 } : travelled <= firstEdgeLength
    ? { x: 126 + (224 - 126) * (travelled / firstEdgeLength), y: 180 + (110 - 180) * (travelled / firstEdgeLength) }
    : { x: 224 + (332 - 224) * ((travelled - firstEdgeLength) / secondEdgeLength), y: 110 + (180 - 110) * ((travelled - firstEdgeLength) / secondEdgeLength) };
  const signalOpacity = f < 90 ? 0.96 : f < 300 ? 0.96 : f < 390 ? 0.96 * (1 - smoothstep((f - 300) / 90)) : 0;
  const decay = 1 - smoothstep((f - 360) / 90);
  let propagationIndex = 0;
  const edges = graph.edges.map((edge) => {
    const a = byId.get(edge.from)!; const b = byId.get(edge.to)!;
    if (routeEdges.has(edge.id)) {
      const reveal = edge.id === 'e01' ? clamp(travelled / firstEdgeLength, 0, 1) : clamp((travelled - firstEdgeLength) / secondEdgeLength, 0, 1);
      return { id: edge.id, from: a.point, to: b.point, progress: reveal, opacity: reveal * (f >= 210 ? decay : 0.82) };
    }
    const progress = edgeProgress(propagationIndex++, f, 210, 10, 50);
    return { id: edge.id, from: a.point, to: b.point, progress, opacity: progress * decay };
  });
  const nodes = graph.nodes.map((node) => {
    const d = nodeDistance.get(node.id) ?? Infinity;
    const arrival = node.id === 'n3' ? 210 : 210 + Math.ceil(d / 78) * 33;
    return { id: node.id, x: node.point.x, y: node.point.y, activation: smoothstep((f - arrival) / 34) * decay };
  });
  const particles = variant.representation === 'particles'
    ? particleBank.slice(0, variant.particleCount).map((particle) => sampleParticle(particle, f, center, 450)).filter((sample): sample is ParticleSample => sample !== null)
    : [];
  const trails = variant.trails ? particleBank.slice(0, variant.particleCount).map((particle) => ({
    id: particle.id,
    points: [4, 8, 12, 16, 20].map((lag) => sampleParticle(particle, Math.max(0, f - lag), center, 450)).filter((sample): sample is ParticleSample => sample !== null),
  })) : [];
  const vectors = variant.representation === 'particles' && variant.id === 'V0'
    ? Array.from({ length: 8 }, (_, i) => {
      const p = { x: 230 + (i % 4) * 70, y: 122 + Math.floor(i / 4) * 116 }; const v = sampleField(field, p);
      return { ...p, dx: v.x * 12, dy: v.y * 12 };
    }) : [];
  const ringProgress = smoothstep((f - 210) / 90); const ringDecay = 1 - smoothstep((f - 360) / 90);
  const rings = Array.from({ length: 3 }, (_, i) => ({ id: `ring-${i}`, radius: 18 + ringProgress * (42 + i * 17), opacity: ringProgress * ringDecay * (0.3 - i * 0.055) }));
  return {
    frame, focus: focusAt(frame),
    signal: { x: signalPoint.x, y: signalPoint.y, opacity: signalOpacity, progress: travel },
    nodes, edges, particles, trails, vectors, rings, rosePath: rose,
    roseProgress: smoothstep((f - 360) / 90), contoursOpacity: variant.representation === 'contours' ? smoothstep((f - 90) / 70) * (1 - smoothstep((f - 360) / 90)) : 0,
  };
};

export const contourGeometry = (): readonly string[] => contourPaths;
export const frameStateHashable = (frame: number, variant: SceneVariant = VARIANTS.V0): SceneState => sceneState(frame, variant);
