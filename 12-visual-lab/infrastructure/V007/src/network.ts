import { distance, type Point } from './geometry.ts';
import { keyedRandom, validateSeed } from './rng.ts';

export type GraphNode = Readonly<{ id: string; point: Point; label?: string }>;
export type GraphEdge = Readonly<{ id: string; from: string; to: string; weight?: number }>;
export type Graph = Readonly<{ nodes: readonly GraphNode[]; edges: readonly GraphEdge[] }>;

export const validateGraph = (graph: Graph): void => {
  if (graph.nodes.length > 512 || graph.edges.length > 2048) throw new RangeError('graph exceeds node/edge caps');
  const ids = new Set<string>();
  for (const node of graph.nodes) { if (!node.id || ids.has(node.id) || !Number.isFinite(node.point.x) || !Number.isFinite(node.point.y)) throw new RangeError('graph node IDs must be unique with finite coordinates'); ids.add(node.id); }
  const edgeIds = new Set<string>();
  for (const edge of graph.edges) {
    if (!edge.id || edgeIds.has(edge.id) || !ids.has(edge.from) || !ids.has(edge.to) || edge.from === edge.to || (edge.weight !== undefined && (!Number.isFinite(edge.weight) || edge.weight <= 0))) throw new RangeError(`invalid edge ${edge.id}`);
    edgeIds.add(edge.id);
  }
};

export const shortestPaths = (graph: Graph, source: string): ReadonlyMap<string, number> => {
  validateGraph(graph); if (!graph.nodes.some((node) => node.id === source)) throw new RangeError(`unknown graph source: ${source}`);
  const dist = new Map(graph.nodes.map((n) => [n.id, Infinity])); dist.set(source, 0); const visited = new Set<string>();
  while (visited.size < graph.nodes.length) {
    const current = [...dist.entries()].filter(([id]) => !visited.has(id)).sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))[0];
    if (!current || !Number.isFinite(current[1])) break;
    const [id, d] = current; visited.add(id);
    for (const edge of graph.edges) {
      const next = edge.from === id ? edge.to : edge.to === id ? edge.from : null; if (!next) continue;
      const nd = d + (edge.weight ?? distance(graph.nodes.find((n) => n.id === id)!.point, graph.nodes.find((n) => n.id === next)!.point));
      if (nd < dist.get(next)!) dist.set(next, nd);
    }
  }
  return dist;
};

export const breadthFirstRoute = (graph: Graph, source: string, target: string): string[] => {
  validateGraph(graph); if (!graph.nodes.some((n) => n.id === source) || !graph.nodes.some((n) => n.id === target)) throw new RangeError('unknown BFS endpoint');
  const queue = [source]; const previous = new Map<string, string | null>([[source, null]]);
  while (queue.length) {
    const at = queue.shift()!; if (at === target) break;
    const neighbors = graph.edges.flatMap((e) => e.from === at ? [e.to] : e.to === at ? [e.from] : []).sort();
    for (const next of neighbors) if (!previous.has(next)) { previous.set(next, at); queue.push(next); }
  }
  if (!previous.has(target)) return [];
  const route: string[] = []; let cursor: string | null = target;
  while (cursor) { route.unshift(cursor); cursor = previous.get(cursor) ?? null; }
  return route;
};

export const fixedGraph = (): Graph => ({
  nodes: [
    { id: 'n0', point: { x: 126, y: 180 } }, { id: 'n1', point: { x: 224, y: 110 } }, { id: 'n2', point: { x: 224, y: 250 } },
    { id: 'n3', point: { x: 332, y: 180 } }, { id: 'n4', point: { x: 416, y: 102 } }, { id: 'n5', point: { x: 416, y: 258 } },
    { id: 'n6', point: { x: 506, y: 128 } }, { id: 'n7', point: { x: 506, y: 232 } }, { id: 'n8', point: { x: 572, y: 180 } },
  ],
  edges: [
    { id: 'e01', from: 'n0', to: 'n1' }, { id: 'e02', from: 'n0', to: 'n2' }, { id: 'e13', from: 'n1', to: 'n3' }, { id: 'e23', from: 'n2', to: 'n3' },
    { id: 'e34', from: 'n3', to: 'n4' }, { id: 'e35', from: 'n3', to: 'n5' }, { id: 'e46', from: 'n4', to: 'n6' }, { id: 'e57', from: 'n5', to: 'n7' },
    { id: 'e68', from: 'n6', to: 'n8' }, { id: 'e78', from: 'n7', to: 'n8' }, { id: 'e45', from: 'n4', to: 'n5' }, { id: 'e12', from: 'n1', to: 'n2' },
  ],
});

export const circularLayout = (graph: Graph, center: Point, radius: number): Graph => {
  validateGraph(graph);
  if (!Number.isFinite(center.x) || !Number.isFinite(center.y) || !Number.isFinite(radius) || radius <= 0) throw new RangeError('invalid deterministic graph layout parameters');
  const ordered = [...graph.nodes].sort((a, b) => a.id.localeCompare(b.id));
  const points = new Map(ordered.map((node, i) => [node.id, {
    x: center.x + Math.cos(-Math.PI / 2 + 2 * Math.PI * i / ordered.length) * radius,
    y: center.y + Math.sin(-Math.PI / 2 + 2 * Math.PI * i / ordered.length) * radius,
  }]));
  return { nodes: graph.nodes.map((n) => ({ ...n, point: points.get(n.id)! })), edges: graph.edges.map((e) => ({ ...e })) };
};

/** Deterministic offline force-directed layout. Call once for a static result, never per render frame. */
export const forceLayout = (graph: Graph, seed: number, width: number, height: number, iterations = 80): Graph => {
  validateGraph(graph); validateSeed(seed);
  if (graph.nodes.length > 128 || ![width, height].every(Number.isFinite) || width <= 32 || height <= 32 || !Number.isInteger(iterations) || iterations < 1 || iterations > 200) throw new RangeError('invalid force-layout bounds, node cap or iteration cap');
  const nodes = [...graph.nodes].sort((a, b) => a.id.localeCompare(b.id));
  if (!nodes.length) return { nodes: [], edges: [] };
  const position = new Map(nodes.map((node, i) => [node.id, { x: 12 + keyedRandom(seed, node.id, i, 'x') * (width - 24), y: 12 + keyedRandom(seed, node.id, i, 'y') * (height - 24) }]));
  const area = (width - 24) * (height - 24); const k = Math.sqrt(area / nodes.length); const center = { x: width / 2, y: height / 2 };
  for (let step = 0; step < iterations; step++) {
    const force = new Map(nodes.map((node) => [node.id, { x: 0, y: 0 }]));
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = position.get(nodes[i].id)!; const b = position.get(nodes[j].id)!; const dx = a.x - b.x; const dy = a.y - b.y; const d = Math.max(0.01, Math.hypot(dx, dy)); const mag = k * k / d;
      force.get(nodes[i].id)!.x += dx / d * mag; force.get(nodes[i].id)!.y += dy / d * mag;
      force.get(nodes[j].id)!.x -= dx / d * mag; force.get(nodes[j].id)!.y -= dy / d * mag;
    }
    for (const edge of graph.edges) {
      const a = position.get(edge.from)!; const b = position.get(edge.to)!; const dx = b.x - a.x; const dy = b.y - a.y; const d = Math.max(0.01, Math.hypot(dx, dy)); const mag = d * d / k;
      force.get(edge.from)!.x += dx / d * mag; force.get(edge.from)!.y += dy / d * mag;
      force.get(edge.to)!.x -= dx / d * mag; force.get(edge.to)!.y -= dy / d * mag;
    }
    const temperature = Math.max(0.25, k * 0.12 * (1 - step / iterations));
    for (const node of nodes) {
      const p = position.get(node.id)!; const f = force.get(node.id)!;
      f.x += (center.x - p.x) * 0.025; f.y += (center.y - p.y) * 0.025;
      const mag = Math.max(0.01, Math.hypot(f.x, f.y)); const move = Math.min(mag, temperature);
      position.set(node.id, { x: Math.max(8, Math.min(width - 8, p.x + f.x / mag * move)), y: Math.max(8, Math.min(height - 8, p.y + f.y / mag * move)) });
    }
  }
  return { nodes: graph.nodes.map((node) => ({ ...node, point: position.get(node.id)! })), edges: graph.edges.map((edge) => ({ ...edge })) };
};

export const edgeProgress = (index: number, frame: number, start = 210, spacing = 8, duration = 54): number => {
  if (![index, frame, start, spacing, duration].every(Number.isFinite) || index < 0 || frame < 0 || spacing < 0 || duration <= 0) throw new RangeError('invalid edge timing');
  const t = (frame - (start + index * spacing)) / duration; return Math.max(0, Math.min(1, t));
};
