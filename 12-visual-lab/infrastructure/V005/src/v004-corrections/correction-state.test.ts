import test from "node:test";
import assert from "node:assert/strict";
import { layeredChoreographyPresentation, reactionSettleState, resolutionState, staggerStudyState, weightAnticipationState, weightPresentation } from "./studies.ts";

const close = (actual: number, expected: number, tolerance = 1e-6) => assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} ≉ ${expected}`);

test("weight contact lands the transformed lower edge on the floor and squashes around that edge", () => {
  const impact = weightAnticipationState(19);
  close(impact.groundContactY, 286);
  assert.equal(impact.contactFrame, 19);
  assert.equal(impact.squashY, 0.88);
  close(weightPresentation(19).renderedBounds.bottom, 286);
  close(weightPresentation(19).renderedBounds.top, 231.44);
  assert.equal(weightAnticipationState(18).groundContactY < 286, true);
  close(weightAnticipationState(20).groundContactY, 286);
});

test("token center reaches tile center at the first reaction frame", () => {
  const before = reactionSettleState(12);
  const contact = reactionSettleState(13);
  assert.ok(before.tokenX < before.tileCenterX);
  close(contact.tokenX, contact.tileCenterX);
  assert.equal(contact.reactionStarted, true);
  assert.equal(before.tileScale, 1);
  assert.ok(contact.tileScale < 1);
});

test("one curved route drives both the visible path and sampled packet; arrival follows endpoint", () => {
  const before = layeredChoreographyPresentation(118);
  const endpoint = layeredChoreographyPresentation(119);
  const arrival = layeredChoreographyPresentation(120);
  assert.equal(before.route.d, endpoint.route.d);
  assert.ok(endpoint.route.length > 450, "the visible dash length must cover the actual route arc length");
  assert.ok(before.packet.x < 486);
  close(endpoint.packet.x, 486);
  close(endpoint.packet.y, 180);
  assert.equal(endpoint.destination.arrived, false);
  assert.equal(arrival.destination.arrived, true);
  close(arrival.destination.scale, 0.84);
});

test("echo accent, scale and opacity are consumed by the presenter", () => {
  const echoes = staggerStudyState(8);
  const visible = layeredChoreographyPresentation(60).echoes;
  assert.equal(visible.length, echoes.length);
  assert.equal(visible[0]!.fill, echoes[0]!.fill);
  close(visible[0]!.r, echoes[0]!.radius * echoes[0]!.scale);
  close(visible[0]!.opacity, echoes[0]!.opacity);
});

test("destination transform is visually frozen throughout the declared hold", () => {
  const start = layeredChoreographyPresentation(160).destination;
  const end = layeredChoreographyPresentation(179).destination;
  assert.deepEqual(start, end);
  assert.equal(start.resting, true);
});

test("resolution scale and opacity stop changing when the still flag starts", () => {
  assert.equal(resolutionState(45).still, true);
  assert.deepEqual(resolutionState(45), resolutionState(59));
});

test("corrected plan remains deterministic under nonsequential frame access", () => {
  const expected = Array.from({ length: 180 }, (_, frame) => layeredChoreographyPresentation(frame));
  const order = Array.from({ length: 180 }, (_, index) => (index * 73) % 180);
  for (const frame of order) assert.deepEqual(layeredChoreographyPresentation(frame), expected[frame]);
});
