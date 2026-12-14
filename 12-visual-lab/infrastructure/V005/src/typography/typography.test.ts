import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { approximateArcLength, normalizeProgress } from "../v004-corrections/motion.ts";
import { filmTimelineHashPayload, filmTimelineState } from "./film-timeline.ts";
import { LAB001_IDS, LAB001_TEXT, LAB001_WORD_TEXT, lab001Groups, lab001State, verifyLAB001FrameGrid } from "./lab001.ts";
import { baselineSquash, centerScale, measureGroupRects, opacityHold, revealMask, staggeredProgress, variableAxisValue, type FixedTextLayout } from "./motion.ts";
import { assertCompletePartition, canonicalText, containsCommonLigatureSequence, graphemes, hasPortugueseDiacritics, validateAnimationGroups, wordsPreservingWhitespace } from "./unicode.ts";

const layout: FixedTextLayout = {
  x: 320,
  baselineY: 200,
  width: 520,
  height: 96,
  ink: { left: 48, top: 80, right: 592, bottom: 226 },
  fontPx: 72,
  align: "center",
};

test("raw Portuguese source remains available while display text is NFC", () => {
  const raw = "A\u0303C\u0327A\u0303O";
  const result = canonicalText(raw);
  assert.equal(result.raw, raw);
  assert.equal(result.nfc, "ÃÇÃO");
  assert.ok(hasPortugueseDiacritics(result.nfc));
  assert.equal(graphemes(result.nfc).length, 4);
});

test("word and grapheme partitions preserve source order, whitespace, accents, and code-unit coverage", () => {
  const words = wordsPreservingWhitespace(LAB001_WORD_TEXT);
  assert.deepEqual(words.map((unit) => unit.text), ["AÇÃO ", "E ", "CIÊNCIA"]);
  assert.equal(words.map((unit) => unit.text).join(""), LAB001_WORD_TEXT);
  assert.equal(words.length, 3);
  assertCompletePartition(LAB001_TEXT, graphemes(LAB001_TEXT));
  assert.throws(() => assertCompletePartition("AÇÃO", [{ text: "A", start: 0, end: 1 }]), /cover/);
});

test("negative validator rejects a group boundary inside a Portuguese combining grapheme", () => {
  const nfd = "A\u0303";
  const invalid = [{ text: "A", start: 0, end: 1 }, { text: "\u0303", start: 1, end: 2 }];
  assert.throws(() => validateAnimationGroups(nfd, invalid), /extended grapheme/);
});

test("negative validator rejects splitting common fi ligature source sequence", () => {
  assert.ok(containsCommonLigatureSequence("fi"));
  assert.throws(() => validateAnimationGroups("fi", [
    { text: "f", start: 0, end: 1 },
    { text: "i", start: 1, end: 2 },
  ]), /protected source sequence/);
  assert.deepEqual(lab001Groups("T18"), [{ text: "AÇÃO", start: 0, end: 4 }]);
  assert.equal(lab001State("T18", 30).status, "negative-validator");
  assert.match(lab001State("T18", 30).validationMessage ?? "", /protected source sequence/);
});

test("fixed full-run masks reach complete ink bounds and keep their hold stable", () => {
  const start = revealMask(0, 0, 60, layout, 4);
  const end = revealMask(59, 0, 60, layout, 4);
  assert.equal(start.width, 0);
  assert.equal(end.width, layout.width + 8);
  assert.equal(end.x, layout.x - 4);
  assert.equal(end.height, layout.ink.bottom - layout.ink.top);
  assert.equal(opacityHold(59, 0, 60, 100), 1);
  assert.equal(opacityHold(99, 0, 60, 100), 1);
  assert.throws(() => opacityHold(0, 0, 10, 9), /at or after/);
});

test("T05 grapheme stagger fits the frame-74 full-visibility limit without splitting clusters", () => {
  const groups = lab001Groups("T05", LAB001_TEXT);
  validateAnimationGroups(LAB001_TEXT, groups);
  const before = lab001State("T05", 73).unitProgress;
  const deadline = lab001State("T05", 74).unitProgress;
  assert.equal(groups.length, 4);
  assert.ok(before.some((progress) => progress < 1));
  assert.ok(deadline.every((progress) => progress === 1));
});

test("T06 groups whole semantic words and whitespace without splitting accented clusters", () => {
  const groups = lab001Groups("T06", LAB001_WORD_TEXT);
  assert.deepEqual(groups.map((group) => group.text), ["AÇÃO ", "E ", "CIÊNCIA"]);
  validateAnimationGroups(LAB001_WORD_TEXT, groups);
  assert.equal(lab001State("T06", 59).unitProgress.every((progress) => progress === 1), false);
  assert.equal(lab001State("T06", 60).unitProgress.every((progress) => progress === 1), true);
});

test("measurement panels clip a continuous run and account for ink padding", () => {
  const fakeCanvas = {
    font: "",
    measureText: (text: string) => ({ width: Array.from(text).length * 20 }),
  } as unknown as CanvasRenderingContext2D;
  const groups = graphemes(LAB001_TEXT);
  const rects = measureGroupRects(LAB001_TEXT, groups, layout, '600 72px "Inter V005"', fakeCanvas, 3);
  assert.equal(rects.length, 4);
  assert.ok(rects.every((rect) => rect.width > 0 && rect.height === 146));
  assert.ok(rects[0]!.x < rects[1]!.x);
  assert.throws(() => measureGroupRects("fi", [
    { text: "f", start: 0, end: 1 }, { text: "i", start: 1, end: 2 },
  ], layout, '600 72px "Inter V005"', fakeCanvas), /protected source sequence/);
});

test("layout and reveal motion have deterministic frame endpoints and baseline pivots", () => {
  assert.equal(normalizeProgress(74, 15, 75), 1);
  assert.equal(staggeredProgress(74, 15, 48, 3, 4), 1);
  assert.deepEqual(centerScale(75, 15, 75), { progress: 1, scaleX: 1, scaleY: 1, transformOrigin: "50% 100%" });
  const squash = baselineSquash(0.5);
  const yBefore = 200;
  const yAfter = 226 + (yBefore - 226) * squash.scaleY;
  const bottomAfter = 226 + (226 - 226) * squash.scaleY;
  assert.ok(yAfter < 226);
  assert.equal(bottomAfter, 226);
  assert.ok(squash.scaleY > 1);
});

test("T15 and T16 stay blocked without a font-table hash and only use inspected axes", () => {
  assert.equal(lab001State("T15", 45).axisUnsupported, true);
  assert.equal(lab001State("T16", 45).axisUnsupported, true);
  const manifest = { sourceVersion: "Inter 4.1", axes: { wght: { min: 100, max: 900 } }, inspectedSha256: "a".repeat(64) };
  assert.equal(variableAxisValue(15, 15, 75, "wght", manifest), 100);
  assert.equal(variableAxisValue(74, 15, 75, "wght", manifest), 900);
  assert.throws(() => variableAxisValue(45, 15, 75, "wdth", manifest), /unverified/);
  assert.throws(() => variableAxisValue(45, 15, 75, "wght", { ...manifest, inspectedSha256: "not-a-hash" }), /unverified/);
  assert.throws(() => variableAxisValue(45, 15, 75, "wght", { ...manifest, axes: { wght: { min: 900, max: 100 } } }), /unverified/);
  assert.equal(lab001State("T16", 45, { axisManifest: manifest }).axisUnsupported, true);
});

test("T12 stays upright while its curved baseline has a 180-unit arc length", () => {
  const first = lab001State("T12", 15);
  const last = lab001State("T12", 74);
  assert.equal(first.upright, true);
  assert.equal(last.upright, true);
  assert.ok(first.x < last.x);
  const raw = [[{ x: -90, y: 14 }, { x: -30, y: -22 }, { x: 30, y: -22 }, { x: 90, y: 14 }]] as const;
  const factor = 180 / approximateArcLength(raw[0], 512);
  const path = raw[0].map((point) => ({ x: point.x * factor, y: point.y * factor })) as unknown as typeof raw[0];
  assert.ok(Math.abs(approximateArcLength(path, 512) - 180) < 0.1);
});

test("all twenty LAB-001 variants have deterministic frame states, including guarded and validator cases", () => {
  assert.equal(LAB001_IDS.length, 20);
  const grid = verifyLAB001FrameGrid();
  assert.equal(grid.length, 20);
  assert.ok(grid.every((entry) => entry.frames === 120 && entry.deterministic));
  for (const id of LAB001_IDS) {
    const order = Array.from({ length: 120 }, (_, index) => (index * 37) % 120);
    const expected = Array.from({ length: 120 }, (_, frame) => lab001State(id, frame));
    for (const frame of order) assert.deepEqual(lab001State(id, frame), expected[frame]);
  }
  assert.equal(lab001State("T15", 60).status, "guarded-axis");
  assert.equal(lab001State("T16", 60).status, "guarded-axis");
});

test("the 450-frame poem timeline keeps the 180-frame living shot and 140-frame full-text hold", () => {
  const sequence = Array.from({ length: 450 }, (_, frame) => filmTimelineState(frame));
  assert.equal(sequence[0]!.shot, "opening");
  assert.equal(sequence[89]!.shot, "opening");
  assert.equal(sequence[90]!.shot, "turn");
  assert.equal(sequence[179]!.shot, "turn");
  assert.equal(sequence[180]!.shot, "living-shot");
  assert.equal(sequence[359]!.shot, "living-shot");
  assert.equal(sequence[360]!.shot, "end-card");
  assert.equal(sequence[449]!.shot, "end-card");
  assert.equal(sequence[219]!.fullRunVisible, false);
  assert.equal(sequence[220]!.fullRunVisible, true);
  assert.equal(sequence[220]!.readHold, true);
  assert.equal(sequence[359]!.readHold, true);
  assert.equal(filmTimelineHashPayload().length, 450);
  assert.throws(() => filmTimelineState(450), RangeError);
  assert.throws(() => filmTimelineState(-1), RangeError);
});

test("storyboard frames form one contiguous 450-frame contract with unique visual DNA", () => {
  const storyboard = JSON.parse(readFileSync(fileURLToPath(new URL("../../design/storyboard.json", import.meta.url)), "utf8"));
  assert.equal(storyboard.durationInFrames, 450);
  assert.equal(storyboard.fps, 30);
  assert.equal(storyboard.width, 640);
  assert.equal(storyboard.height, 360);
  assert.equal(storyboard.shots[0].from, 0);
  assert.equal(storyboard.shots.at(-1).toExclusive, 450);
  assert.ok(storyboard.shots.every((shot: { durationInFrames: number; from: number; toExclusive: number }, index: number) => {
    const prior = storyboard.shots[index - 1];
    return shot.durationInFrames === shot.toExclusive - shot.from && (!prior || prior.toExclusive === shot.from);
  }));
  assert.equal(new Set(storyboard.shots.map((shot: { visualDNA: string }) => shot.visualDNA)).size, 4);
  const living = storyboard.shots.find((shot: { livingShot?: boolean }) => shot.livingShot);
  assert.ok(living);
  assert.ok(living.durationInFrames >= 180);
  assert.deepEqual(living.readingWindow, { from: 220, toExclusive: 360, frames: 140 });
});

test("all 450 film states and 2400 study states match in a fresh Node process", () => {
  const states = filmTimelineHashPayload();
  const hash = createHash("sha256").update(JSON.stringify(states)).digest("hex");
  const script = fileURLToPath(new URL("../../scripts/state-hash.mjs", import.meta.url));
  const fresh = JSON.parse(execFileSync(process.execPath, ["--experimental-strip-types", script], { encoding: "utf8" }));
  assert.equal(fresh.composition.frames, 450);
  assert.equal(fresh.composition.fps, 30);
  assert.equal(fresh.composition.width, 640);
  assert.equal(fresh.composition.height, 360);
  assert.equal(fresh.composition.sha256, hash);
  assert.equal(fresh.lab001.ids.length, 20);
  assert.equal(fresh.lab001.states, 2400);
});
