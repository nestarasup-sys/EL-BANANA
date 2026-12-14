import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { keyedRandom } from './rng.ts';
import { grid, jitterGrid, poissonDisk, rosePath, triangularTiling, voronoiCells, wavePoint } from './patterns.ts';
import { fbm2d, coherentNoise2d } from './noise.ts';
import { boundedField, integrateRK2, sampleField } from './fields.ts';
import { capParticles, createParticles, emitterFrames, sampleParticle } from './particles.ts';
import { breadthFirstRoute, circularLayout, fixedGraph, forceLayout, shortestPaths, validateGraph } from './network.ts';
import { assertSemanticPreservation, mapBars, syntheticControlData } from './data.ts';
import { morphShape } from './morph.ts';
import { b03BasePosition, b03FieldOffset } from './b03-fields.ts';
import { b03Bars, b03WaveY } from './b03-data.ts';
import { sceneState, VARIANTS } from './scene.ts';

test('G01/G02: keyed PRNG is seed/ID/channel addressable and rejects bad identities', () => {
  const a = keyedRandom(709, 'node-4', 7, 'x');
  const permutation = ['node-8', 'node-4', 'node-2'].map((id) => keyedRandom(709, id, 7, 'x'));
  assert.equal(a, permutation[1]); assert.notEqual(a, keyedRandom(709, 'node-4', 7, 'y'));
  assert.throws(() => keyedRandom(-1, 'x', 0), /seed/); assert.throws(() => keyedRandom(1, '', 0), /id/);
  assert.throws(() => keyedRandom(1, 'x', -1), /index/);
});

test('G06/G07: bounded patterns, deterministic Poisson spacing, unique Voronoi partition', () => {
  assert.equal(grid(40, 20, 10).length, 15);
  const jitter = jitterGrid(9, 120, 80, 20, 8); assert.equal(jitter.length, 35);
  assert.throws(() => jitterGrid(9, 100, 100, 20, 10), /45%/);
  const points = poissonDisk(709, 180, 120, 15, 36); assert.deepEqual(points, poissonDisk(709, 180, 120, 15, 36));
  for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) assert.ok(Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y) >= 15 - 1e-8);
  assert.throws(() => poissonDisk(1, 10, 10, 1, 5000), /cap/);
  assert.throws(() => poissonDisk(1, 100, 100, 0.00001, 10), /bucket/);
  assert.throws(() => grid(1000, 1000, 1), /50000/);
  const cells = voronoiCells(100, 80, [{ x: 20, y: 40 }, { x: 50, y: 40 }, { x: 80, y: 40 }]);
  assert.equal(cells.length, 3); assert.ok(cells.every((cell) => cell.points.length >= 4));
  assert.throws(() => voronoiCells(100, 80, [{ x: 20, y: 40 }, { x: 20, y: 40 }]), /unique/);
  assert.equal(triangularTiling(100, 80, 20).length > 10, true); assert.match(rosePath(0, 0, 10), /^M/);
  assert.ok(Number.isFinite(wavePoint(20, 8, 2, 30, 40, 50)));
});

test('G05/G08/G09: field units remain bounded, integration is finite, coherent noise is repeatable', () => {
  const field = boundedField('vortex', { x: 0, y: 0 }, 20, 1.5);
  const vector = sampleField(field, { x: 2, y: 2 }); assert.ok(Math.hypot(vector.x, vector.y) <= 1.5 + 1e-9);
  const end = integrateRK2(field, { x: 120, y: 0 }, 120, 1); assert.ok(Number.isFinite(end.x + end.y));
  assert.throws(() => integrateRK2(field, { x: 0, y: 0 }, 1201), /RK2/);
  assert.equal(coherentNoise2d(709, 4.2, 7.1), coherentNoise2d(709, 4.2, 7.1));
  assert.ok(Math.abs(coherentNoise2d(709, 4.2, 7.1) - coherentNoise2d(709, 4.21, 7.1)) < 0.1);
  for (let i = 0; i < 100; i++) assert.ok(Math.abs(fbm2d(12, i / 9, i / 17, 5)) <= 1);
  assert.throws(() => fbm2d(2, 0, 0, 9), /configuration/);
  assert.throws(() => wavePoint(0, 1, 2, 0, 30, 0), /wave/);
});

test('G03: emitter cap, half-open lifetime and stable particle prefix', () => {
  assert.deepEqual(emitterFrames(4, 7, 2, 4), [4, 4, 5, 5]);
  assert.deepEqual(emitterFrames(4, 4, 2, 4), []); assert.throws(() => emitterFrames(0, 3, 2, -1), /cap/);
  const particles = createParticles(709, 48, { x: 340, y: 180 }); assert.deepEqual(particles.slice(0, 12), createParticles(709, 12, { x: 340, y: 180 }));
  assert.equal(sampleParticle({ ...particles[0], lifetime: 3 }, 2, { x: 340, y: 180 }, 10)?.id, particles[0].id);
  assert.equal(sampleParticle({ ...particles[0], lifetime: 3 }, 3, { x: 340, y: 180 }, 10), null);
  assert.equal(capParticles(particles, 8).length, 8); assert.throws(() => createParticles(709, 49, { x: 0, y: 0 }), /cap/);
});

test('G10/G11: fixed topology, deterministic layouts, Dijkstra and BFS use existing edges', () => {
  const graph = fixedGraph(); validateGraph(graph); assert.equal(graph.nodes.length, 9); assert.equal(graph.edges.length, 12);
  const route = breadthFirstRoute(graph, 'n0', 'n8'); assert.equal(route[0], 'n0'); assert.equal(route.at(-1), 'n8');
  assert.ok(route.every((id, i) => i === 0 || graph.edges.some((e) => (e.from === route[i - 1] && e.to === id) || (e.to === route[i - 1] && e.from === id))));
  assert.throws(() => breadthFirstRoute(graph, 'n2', 'missing'), /endpoint/); assert.ok(shortestPaths(graph, 'n3').get('n8')! > 0);
  assert.deepEqual(circularLayout(graph, { x: 50, y: 50 }, 30), circularLayout(graph, { x: 50, y: 50 }, 30));
  assert.deepEqual(forceLayout(graph, 709, 136, 67), forceLayout(graph, 709, 136, 67));
  assert.ok(forceLayout(graph, 709, 136, 67).nodes.every((n) => n.point.x >= 8 && n.point.x <= 128 && n.point.y >= 8 && n.point.y <= 59));
  assert.throws(() => validateGraph({ nodes: graph.nodes, edges: [...graph.edges, graph.edges[0]] }), /edge/);
});

test('G12/G16/G18: chart map preserves exact values and morph requires matching topology', () => {
  const bars = mapBars(syntheticControlData, 10, 100, 20, 2); assertSemanticPreservation(syntheticControlData, bars);
  assert.equal(bars[0].y + bars[0].height, 100); assert.equal(bars[3].height, 80);
  assert.throws(() => assertSemanticPreservation(syntheticControlData, [...bars].reverse()), /changed/);
  const a = { id: 'shape', points: [{ x: 0, y: 0 }, { x: 10, y: 0 }] };
  const b = { id: 'shape', points: [{ x: 0, y: 10 }, { x: 10, y: 10 }] };
  assert.deepEqual(morphShape(a, b, 0.5).points[0], { x: 0, y: 5 });
  assert.throws(() => morphShape(a, { ...b, id: 'other' }, 0.5), /identity/);
  assert.throws(() => morphShape(a, { ...b, points: [{ x: 0, y: 1 }] }, 0.5), /topology/);
});

test('B03 extensions do not rewrite fixture: historical positions, wave and bars remain exact', () => {
  const positionsFile = new URL('../../V001/fixtures/B03_positions.json', import.meta.url);
  const fixture = JSON.parse(readFileSync(positionsFile, 'utf8')) as { positionsByCount: Record<string, Array<{ id: string; x0: number; y0: number; vx: number; vy: number }>> };
  assert.equal(fixture.positionsByCount['100'].length, 100); assert.equal(fixture.positionsByCount['1000'].length, 1000); assert.equal(fixture.positionsByCount['5000'].length, 5000);
  assert.deepEqual(fixture.positionsByCount['100'], fixture.positionsByCount['1000'].slice(0, 100));
  assert.deepEqual(fixture.positionsByCount['100'], fixture.positionsByCount['5000'].slice(0, 100));
  const first = fixture.positionsByCount['100'][0];
  assert.deepEqual(b03BasePosition(first, 0), { x: first.x0, y: first.y0 });
  assert.deepEqual(b03BasePosition(first, 1), { x: ((first.x0 + first.vx) % 1920 + 1920) % 1920, y: ((first.y0 + first.vy) % 1080 + 1080) % 1080 });
  assert.equal(b03WaveY(0, 0), 540); assert.equal(b03Bars()[4].height, 256);
  const base = b03BasePosition(first, 32); const before = { ...base }; const offset = b03FieldOffset(base, 32, boundedField('curl', { x: 800, y: 500 }));
  assert.deepEqual(base, before); assert.ok(Number.isFinite(offset.x + offset.y));
});

test('G14/G15/G17: frame states replay in arbitrary order, stay in bounds and enter exact rest', () => {
  const checkpoints = [0, 89, 90, 209, 210, 352, 359, 360, 449, 450, 539, 599];
  for (const variant of Object.values(VARIANTS)) {
    const forward = new Map(checkpoints.map((f) => [f, JSON.stringify(sceneState(f, variant))]));
    for (const f of [...checkpoints].reverse()) assert.equal(JSON.stringify(sceneState(f, variant)), forward.get(f));
    for (const f of [352, 0, 450, 90, 599, 210, 449, 89, 360, 209]) assert.equal(JSON.stringify(sceneState(f, variant)), forward.get(f));
    const base = JSON.stringify({ ...sceneState(450, variant), frame: 450 });
    for (let f = 451; f < 600; f++) assert.equal(JSON.stringify({ ...sceneState(f, variant), frame: 450 }), base);
    for (let f = 0; f < 600; f += 7) {
      const s = sceneState(f, variant);
      assert.ok(s.nodes.every((n) => n.x >= 0 && n.x <= 640 && n.y >= 0 && n.y <= 360));
      assert.ok(s.particles.every((p) => p.x >= 0 && p.x <= 640 && p.y >= 0 && p.y <= 360));
    }
  }
  assert.notEqual(sceneState(80).focus, sceneState(150).focus); assert.notEqual(sceneState(240).focus, sceneState(390).focus);
  const atFirstEdge = sceneState(110).signal; const atSecondEdge = sceneState(150).signal;
  const n0 = { x: 126, y: 180 }; const n1 = { x: 224, y: 110 }; const n3 = { x: 332, y: 180 };
  assert.ok(Math.abs(Math.hypot(atFirstEdge.x - n0.x, atFirstEdge.y - n0.y) + Math.hypot(atFirstEdge.x - n1.x, atFirstEdge.y - n1.y) - Math.hypot(n1.x - n0.x, n1.y - n0.y)) < 1e-6);
  assert.ok(Math.abs(Math.hypot(atSecondEdge.x - n1.x, atSecondEdge.y - n1.y) + Math.hypot(atSecondEdge.x - n3.x, atSecondEdge.y - n3.y) - Math.hypot(n3.x - n1.x, n3.y - n1.y)) < 1e-6);
  assert.throws(() => sceneState(1, { ...VARIANTS.V0, particleCount: 47 }), /contract/);
  assert.throws(() => sceneState(600), /frame/);
});

test('G14: every composition frame is identical in forward, reverse and seeded shuffled traversal', () => {
  const frames = Array.from({ length: 600 }, (_, frame) => frame);
  const shuffled = [...frames].sort((a, b) => keyedRandom(709, 'frame-order', a) - keyedRandom(709, 'frame-order', b));
  for (const variant of Object.values(VARIANTS)) {
    const sequential = frames.map((frame) => JSON.stringify(sceneState(frame, variant)));
    const reversed = Array.from({ length: 600 }, () => '');
    for (let frame = 599; frame >= 0; frame--) reversed[frame] = JSON.stringify(sceneState(frame, variant));
    assert.deepEqual(reversed, sequential);
    for (const frame of shuffled) assert.equal(JSON.stringify(sceneState(frame, variant)), sequential[frame]);
  }
});

test('V0/V1/V2 preserve signal, fixed graph, message and timing across controls', () => {
  for (const frame of [0, 90, 150, 210, 300, 359, 360, 449, 450, 599]) {
    const base = sceneState(frame, VARIANTS.V0); const low = sceneState(frame, VARIANTS.V1); const contours = sceneState(frame, VARIANTS.V2);
    for (const candidate of [low, contours]) {
      assert.deepEqual(candidate.signal, base.signal); assert.deepEqual(candidate.nodes, base.nodes); assert.deepEqual(candidate.edges, base.edges);
      assert.deepEqual(candidate.rings, base.rings); assert.equal(candidate.focus, base.focus); assert.equal(candidate.rosePath, base.rosePath); assert.equal(candidate.roseProgress, base.roseProgress);
    }
    assert.deepEqual(low.particles, base.particles.slice(0, 12)); assert.equal(low.trails.length, 0);
    assert.equal(contours.particles.length, 0); assert.ok(contours.contoursOpacity >= 0 && contours.contoursOpacity <= 1);
  }
});
