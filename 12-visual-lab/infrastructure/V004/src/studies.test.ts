import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { layeredChoreographyState, compositionState, microStudies, morphStudyState, parallaxStudyState, reactionSettleState, resolutionState, staggerStudyState, weightAnticipationState } from "./studies.ts";

test("six authored studies are documented with intent and counterexample", () => {
  assert.equal(microStudies.length, 6);
  assert.equal(new Set(microStudies.map((study) => study.id)).size, 6);
  for (const study of microStudies) { assert.ok(study.intent.length > 20); assert.ok(study.counterexample.length > 20); }
});

test("weight anticipation lifts before its drop and settles without NaN", () => {
  const early = weightAnticipationState(8); const drop = weightAnticipationState(18); const settle = weightAnticipationState(28);
  assert.ok(early.y < 0); assert.ok(drop.y > early.y); assert.ok(Number.isFinite(settle.y)); assert.equal(settle.grounded, true);
  assert.ok(Math.abs(settle.y - 124) < 5, "settled pose should reach the intended ground offset");
});

test("reaction begins at contact and eases toward a settled tile", () => {
  const before = reactionSettleState(12); const contact = reactionSettleState(13); const later = reactionSettleState(29);
  assert.equal(before.reactionStarted, false); assert.equal(contact.reactionStarted, true);
  assert.ok(contact.tileScale < 1); assert.ok(Math.abs(later.tileScale - 1) < Math.abs(contact.tileScale - 1));
});

test("parallax layers share camera motion with increasing depth response", () => {
  const state = parallaxStudyState(29);
  assert.ok(Math.abs(state.far.x) < Math.abs(state.middle.x));
  assert.ok(Math.abs(state.middle.x) < Math.abs(state.near.x));
});

test("morph study produces a stable matching-topology path at both endpoints", () => {
  const from = morphStudyState(0); const to = morphStudyState(29);
  assert.equal(from.progress, 0); assert.equal(to.progress, 1); assert.equal(from.path.length, 4); assert.equal(to.path.length, 4);
  assert.ok(from.d.startsWith("M ") && to.d.includes(" C "));
});

test("stagger study has stable seed accents and temporal offsets", () => {
  const f0 = staggerStudyState(0); const f4 = staggerStudyState(4); const f20 = staggerStudyState(20);
  assert.equal(f0[0]!.progress, 0); assert.equal(f4[1]!.progress, 0); assert.equal(staggerStudyState(27)[4]!.progress, 1);
  assert.deepEqual(f0.map((x) => x.accent), staggerStudyState(10).map((x) => x.accent));
});

test("living plan is continuous for 180 frames, has three beats and ordered focus handoff", () => {
  const first = layeredChoreographyState(0); const middle = layeredChoreographyState(60); const last = layeredChoreographyState(179);
  assert.deepEqual([first.beat, middle.beat, last.beat], [0, 1, 2]);
  assert.deepEqual([first.focus, middle.focus, last.focus], ["packet", "route", "destination"]);
  assert.equal(layeredChoreographyState(120).arrivalEventFrame, 120);
  assert.equal(layeredChoreographyState(160).resting, true);
  assert.equal(first.echoes.length, 5); assert.ok(first.routeProgress <= middle.routeProgress);
  assert.deepEqual(layeredChoreographyState(80), layeredChoreographyState(80));
});

test("resolution reaches a quiet held state", () => {
  assert.equal(resolutionState(59).scale, 0.96); assert.equal(resolutionState(45).still, true);
});

test("all 360 pure timeline states agree in sequential, reverse, and random access", () => {
  const sequential = Array.from({ length: 360 }, (_, frame) => compositionState(frame));
  const reverse = Array.from({ length: 360 }, (_, i) => compositionState(359 - i)).reverse();
  const randomOrder = Array.from({ length: 360 }, (_, i) => (i * 137) % 360);
  const random = new Map(randomOrder.map((frame) => [frame, compositionState(frame)]));
  assert.deepEqual(reverse, sequential);
  for (let frame = 0; frame < 360; frame++) assert.deepEqual(random.get(frame), sequential[frame]);
  const expectedHash = createHash("sha256").update(JSON.stringify(sequential)).digest("hex");
  const childScript = fileURLToPath(new URL("../scripts/state-hash.mjs", import.meta.url));
  const fresh = execFileSync(process.execPath, ["--experimental-strip-types", childScript], { encoding: "utf8" });
  assert.equal(JSON.parse(fresh).timelineStateSha256, expectedHash);
  assert.equal(compositionState(0).shot, "weight-anticipation");
  assert.equal(compositionState(359).shot, "resolution-hold");
  assert.throws(() => compositionState(360), RangeError);
});
