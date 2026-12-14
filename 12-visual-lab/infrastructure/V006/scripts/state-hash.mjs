import { createHash } from "node:crypto";
import { b01JointsState, B01_JOINTS } from "../src/b01-joints.ts";
import { lab003State, LAB003_IDS } from "../src/studies.ts";
import { DURATION, FPS, sceneTimelineState } from "../src/scene.ts";

const digest = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const variants = Object.fromEntries(["V0", "V1", "V2", "V3"].map((variant) => [
  variant,
  digest(Array.from({ length: DURATION }, (_, frame) => sceneTimelineState(frame, variant))),
]));
const studies = Object.fromEntries(LAB003_IDS.map((id) => [
  id,
  digest(Array.from({ length: 150 }, (_, frame) => lab003State(id, frame))),
]));
const b01 = digest(Array.from({ length: B01_JOINTS.durationInFrames }, (_, frame) => b01JointsState(frame)));
const payload = {
  composition: { id: "V006SeedFindsPlace", width: 640, height: 360, fps: FPS, frames: DURATION, sha256ByVariant: variants },
  lab003: { studyCount: LAB003_IDS.length, framesPerStudy: 150, sha256ByStudy: studies },
  b01Joints: { fixtureId: B01_JOINTS.sourceFixtureId, frames: B01_JOINTS.durationInFrames, sha256: b01 },
};
process.stdout.write(`${JSON.stringify(payload)}\n`);
