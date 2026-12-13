import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { assertCausalOrder, approximateArcLength, clamp, composeChannels, cubicPathToSvg, cubicPoint, easeInCubic, easeInOutCubic, easeOutCubic, lerp, morphCubicPath, normalizeProgress, opacity, parallaxOffset, rotate, sampleCubicByLength, scale, seededUint32, seededUnit, smoothstep, smootherstep, springResponse, staggerProgress, strokeReveal, translate } from "./motion.ts";

test("half-open frame progress clamps and exposes end-1; one-frame interval is visible", () => {
  assert.equal(normalizeProgress(9, 10, 14), 0);
  assert.equal(normalizeProgress(10, 10, 14), 0);
  assert.equal(normalizeProgress(13, 10, 14), 1);
  assert.equal(normalizeProgress(14, 10, 14), 1);
  assert.equal(normalizeProgress(4, 4, 5), 1);
  assert.throws(() => normalizeProgress(1, 3, 3), RangeError);
  assert.throws(() => normalizeProgress(1.5, 0, 2), RangeError);
});

test("scalar and easing primitives clamp and preserve endpoints", () => {
  assert.equal(clamp(4), 1); assert.equal(clamp(-4), 0); assert.equal(clamp(7, 3, 9), 7);
  assert.equal(lerp(2, 10, 0), 2); assert.equal(lerp(2, 10, 1), 10); assert.equal(lerp(2, 10, 2), 10);
  for (const fn of [smoothstep, smootherstep, easeInCubic, easeOutCubic, easeInOutCubic]) {
    assert.equal(fn(0), 0); assert.equal(fn(1), 1); assert.ok(fn(0.4) >= 0 && fn(0.4) <= 1);
  }
  assert.ok(easeInCubic(0.25) < 0.25); assert.ok(easeOutCubic(0.25) > 0.25);
});

test("analytic spring supports under-, critical-, and over-damped settings", () => {
  const configs = [
    { mass: 1, stiffness: 100, damping: 4, fps: 30 },
    { mass: 1, stiffness: 100, damping: 20, fps: 30 },
    { mass: 1, stiffness: 100, damping: 40, fps: 30 },
  ];
  for (const config of configs) {
    assert.equal(springResponse(0, config), 0);
    assert.ok(Math.abs(springResponse(240, config) - 1) < 0.002);
  }
  assert.ok(springResponse(12, configs[0]!) > 1, "low damping should allow overshoot");
  assert.throws(() => springResponse(1, { mass: 0, stiffness: 1, damping: 1, fps: 30 }), RangeError);
  assert.throws(() => springResponse(1.2, configs[0]!), RangeError);
});

test("stagger applies exact integer frame offsets and validates bounds", () => {
  assert.equal(staggerProgress(0, 0, 4, 0, 3), 0);
  assert.equal(staggerProgress(3, 0, 4, 1, 3), 0);
  assert.equal(staggerProgress(6, 0, 4, 1, 3), 1);
  assert.throws(() => staggerProgress(0, 0, 0, 0, 1), RangeError);
});

test("cubic geometry, approximate arc length, and arc-length sampling are finite", () => {
  const line = [{ x: 0, y: 0 }, { x: 30, y: 0 }, { x: 70, y: 0 }, { x: 100, y: 0 }] as const;
  assert.deepEqual(cubicPoint(line, 0), { x: 0, y: 0 });
  assert.deepEqual(cubicPoint(line, 1), { x: 100, y: 0 });
  assert.ok(Math.abs(approximateArcLength(line, 16) - 100) < 0.01);
  assert.ok(Math.abs(sampleCubicByLength(line, 0.5, 64).x - 50) < 0.01);
  assert.equal(sampleCubicByLength(line, 0).x, 0); assert.equal(sampleCubicByLength(line, 1).x, 100);
  const stationaryEnd = [{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 0 }] as const;
  assert.ok(Number.isFinite(sampleCubicByLength(stationaryEnd, 0.99, 8).x));
  assert.throws(() => approximateArcLength(line, 0), RangeError);
  assert.throws(() => cubicPoint([{ x: Number.NaN, y: 0 }, ...line.slice(1)] as typeof line, 0.5), RangeError);
});

test("morph requires equal non-empty topology and serializes finite SVG paths", () => {
  const a = [[{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 1, y: 0 }]] as const;
  const b = [[{ x: 0, y: 0 }, { x: 0, y: 2 }, { x: 2, y: 2 }, { x: 2, y: 0 }]] as const;
  assert.equal(morphCubicPath(a, b, 0)[0]![0].x, 0);
  assert.equal(morphCubicPath(a, b, 1)[0]![2].x, 2);
  assert.match(cubicPathToSvg(morphCubicPath(a, b, 0.5)), /^M 0 0 C/);
  assert.throws(() => morphCubicPath(a, [], 0.5), RangeError);
});

test("transform, opacity, stroke reveal, and parallax enforce their contracts", () => {
  assert.deepEqual(translate(2, 3), { x: 2, y: 3 }); assert.deepEqual(scale(2), { scaleX: 2, scaleY: 2 });
  assert.equal(rotate(20).rotateDeg, 20); assert.equal(opacity(2).opacity, 1); assert.equal(strokeReveal(-1), 0);
  assert.deepEqual(parallaxOffset({ x: 10, y: -10 }, 0.5), { x: -5, y: 5 });
  assert.deepEqual(scale(0), { scaleX: 0, scaleY: 0 });
  assert.throws(() => scale(Number.NaN), RangeError); assert.throws(() => parallaxOffset({ x: 1, y: 1 }, 2), RangeError);
});

test("seeded values are order-independent and reproducible in a fresh Node process", () => {
  const expected = [seededUint32(19, "packet"), seededUnit(19, "packet"), seededUint32(19, "echo-2")];
  seededUint32(55, "other"); seededUnit(0, "unrelated");
  assert.deepEqual([seededUint32(19, "packet"), seededUnit(19, "packet"), seededUint32(19, "echo-2")], expected);
  assert.notEqual(seededUint32(20, "packet"), expected[0]);
  const moduleUrl = new URL("./motion.ts", import.meta.url).href;
  const child = `import {seededUint32,seededUnit} from ${JSON.stringify(moduleUrl)}; console.log(JSON.stringify([seededUint32(19,'packet'),seededUnit(19,'packet'),seededUint32(19,'echo-2')]))`;
  const fresh = execFileSync(process.execPath, ["--experimental-strip-types", "--input-type=module", "-e", child], { encoding: "utf8" }).trim();
  assert.deepEqual(JSON.parse(fresh), expected);
});

test("channel composition is stable and rejects implicit writer conflicts", () => {
  const writes = [
    { channel: "x", value: 2, mode: "multiply", writer: "zoom" },
    { channel: "x", value: 1, mode: "add", writer: "camera" },
    { channel: "x", value: 4, mode: "replace", writer: "layout" },
  ] as const;
  assert.deepEqual(composeChannels({ x: 99 }, writes), { x: 9 });
  assert.deepEqual(composeChannels({ x: 99 }, [...writes].reverse()), { x: 9 });
  const channelsA = composeChannels({}, [{ channel: "z", value: 2, mode: "replace", writer: "z" }, { channel: "a", value: 3, mode: "replace", writer: "a" }]);
  const channelsB = composeChannels({}, [{ channel: "a", value: 3, mode: "replace", writer: "a" }, { channel: "z", value: 2, mode: "replace", writer: "z" }]);
  assert.equal(JSON.stringify(channelsA), JSON.stringify(channelsB));
  const specialKey = composeChannels({}, [{ channel: "__proto__", value: 2, mode: "replace", writer: "safe" }]);
  assert.equal(Object.hasOwn(specialKey, "__proto__"), true); assert.equal(specialKey["__proto__"], 2);
  assert.throws(() => composeChannels({}, [...writes, { channel: "x", value: 5, mode: "replace", writer: "other" }]), RangeError);
  assert.throws(() => composeChannels({}, [writes[0]!, writes[0]!]), RangeError);
  assert.throws(() => composeChannels({}, [{ channel: "x", value: 1, mode: "invalid", writer: "bad" } as never]), RangeError);
  assert.throws(() => composeChannels({ x: Number.NaN }, []), RangeError);
});

test("causal order rejects an action before its event", () => {
  assert.doesNotThrow(() => assertCausalOrder(8, 9, 1));
  assert.throws(() => assertCausalOrder(8, 8, 1), RangeError);
});
