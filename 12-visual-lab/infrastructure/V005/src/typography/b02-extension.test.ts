import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { B02_LAST_WORD_PATH, B02_PROFILE, b02FrameState } from "./b02-extension.ts";
import { assertCompletePartition, graphemes } from "./unicode.ts";

const originalFixture = JSON.parse(readFileSync(fileURLToPath(new URL("../../../V001/fixtures/B02.json", import.meta.url)), "utf8"));

test("B02 adapter preserves the source fixture contract and leaves its fixture untouched", () => {
  assert.equal(originalFixture.fixtureId, "B02");
  assert.equal(originalFixture.width, B02_PROFILE.width);
  assert.equal(originalFixture.height, B02_PROFILE.height);
  assert.equal(originalFixture.fps, B02_PROFILE.fps);
  assert.equal(originalFixture.durationInFrames, B02_PROFILE.durationInFrames);
  assert.equal(originalFixture.seed, B02_PROFILE.seed);
  assert.equal(originalFixture.mask.shape, B02_PROFILE.mask.shape);
  assert.deepEqual(originalFixture.mask.bounds, B02_PROFILE.mask.bounds);
  assert.equal(originalFixture.mask.direction, B02_PROFILE.mask.direction);
  assert.equal(originalFixture.mask.revealDurationFrames, B02_PROFILE.revealDurationFrames);
  assert.equal(originalFixture.type.font.status, "blocked_until_license_and_font_file_are_fixed");
  assert.deepEqual(originalFixture.words.map((word: { text: string; baseline: number[] }) => [word.text, word.baseline]), [
    ["AÇÃO", [200, 300]], ["CIÊNCIA", [200, 540]], ["VOCÊ", [200, 780]],
  ]);
  assert.deepEqual(originalFixture.lastWordPath, "M200 700 C400 200 800 900 1500 300");
});

test("B02 local word masks preserve Portuguese clusters and finish within the 150-frame window", () => {
  const start = b02FrameState(0);
  const middle = b02FrameState(18);
  const settled = b02FrameState(41);
  assert.deepEqual(start.words.map((word: { text: string }) => word.text), ["AÇÃO", "CIÊNCIA", "VOCÊ"]);
  for (const word of start.words) assertCompletePartition(word.text, graphemes(word.text));
  assert.ok(start.words.some((word: { revealProgress: number }) => word.revealProgress < 1));
  assert.ok(settled.words.every((word: { revealProgress: number }) => word.revealProgress === 1));
  assert.equal(middle.words[1]!.revealStart, 6);
  assert.equal(middle.words[2]!.revealStart, 12);
  assert.ok(start.words.every((word: { mask: { height: number } }) => word.mask.height === 1080));
  assert.throws(() => b02FrameState(150), RangeError);
});

test("B02 resolves the last-word path as an upright shaped run with absolute baseline precedence", () => {
  const first = b02FrameState(0).words[2]!;
  const last = b02FrameState(149).words[2]!;
  assert.deepEqual(first.sourceBaseline, { x: 200, y: 780 });
  assert.deepEqual(first.baseline, B02_LAST_WORD_PATH[0]);
  assert.deepEqual(last.baseline, B02_LAST_WORD_PATH[3]);
  assert.equal(first.routed, true);
  assert.equal(last.upright, true);
  assert.ok(b02FrameState(75).pathLength > 1000);
});
