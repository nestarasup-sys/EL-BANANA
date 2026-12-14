import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { approximateArcLength } from "./motion.ts";
import { compositionState, layeredChoreographyState, microStudies, morphStudyState, parallaxStudyState, reactionSettleState, resolutionState, staggerStudyState, weightAnticipationState } from "./studies.ts";

test("the corrected V004 copy retains all six original study IDs and compatibility exports", () => {
  assert.equal(microStudies.length, 6);
  assert.deepEqual(microStudies.map((study) => study.id), ["weight-anticipation", "reaction-settle", "parallax-layers", "compatible-morph", "staggered-echo", "layered-choreography"]);
  assert.ok(morphStudyState(0).d.startsWith("M "));
  assert.equal(morphStudyState(29).path.length, 4);
});

test("legacy weight, contact, parallax, stagger and resolution contracts remain usable", () => {
  assert.ok(Math.abs(weightAnticipationState(28).y - 124) < 5);
  assert.equal(reactionSettleState(12).reactionStarted, false);
  assert.equal(reactionSettleState(13).reactionStarted, true);
  const parallax = parallaxStudyState(29);
  assert.ok(Math.abs(parallax.far.x) < Math.abs(parallax.middle.x));
  const stagger = staggerStudyState(27);
  assert.equal(stagger[4]!.progress, 1);
  assert.equal(resolutionState(59).scale, 0.96);
});

test("the corrected live state preserves its old entry point and maps the path to 180 units", () => {
  const start = layeredChoreographyState(0);
  const middle = layeredChoreographyState(60);
  const arrival = layeredChoreographyState(120);
  const end = layeredChoreographyState(179);
  assert.deepEqual([start.beat, middle.beat, end.beat], [0, 1, 2]);
  assert.equal(arrival.arrivalEventFrame, 120);
  assert.equal(end.resting, true);
  assert.equal(start.echoes.length, 5);
  assert.ok(start.routeProgress <= middle.routeProgress);
  assert.ok(arrival.packetX > 300);
  assert.ok(approximateArcLength([
    { x: 58, y: 180 }, { x: 190, y: 180 }, { x: 220, y: 112 }, { x: 300, y: 180 },
  ], 512) > 240);
});

test("all 360 compatible timeline states match in reverse order and a fresh process", () => {
  const sequential = Array.from({ length: 360 }, (_, frame) => compositionState(frame));
  const reverse = Array.from({ length: 360 }, (_, index) => compositionState(359 - index)).reverse();
  assert.deepEqual(reverse, sequential);
  const hash = createHash("sha256").update(JSON.stringify(sequential)).digest("hex");
  const script = fileURLToPath(new URL("../../scripts/v004-state-hash.mjs", import.meta.url));
  const fresh = JSON.parse(execFileSync(process.execPath, ["--experimental-strip-types", script], { encoding: "utf8" }));
  assert.equal(fresh.frameCount, 360);
  assert.equal(fresh.timelineStateSha256, hash);
  assert.equal(compositionState(0).shot, "weight-anticipation");
  assert.equal(compositionState(359).shot, "resolution-hold");
  assert.throws(() => compositionState(360), RangeError);
});
