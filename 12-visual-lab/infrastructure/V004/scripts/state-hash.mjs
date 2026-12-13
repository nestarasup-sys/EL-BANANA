import { createHash } from "node:crypto";
import { compositionState } from "../src/studies.ts";

const states = Array.from({ length: 360 }, (_, frame) => compositionState(frame));
const digest = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const byShot = Object.fromEntries([...new Set(states.map((item) => item.shot))].map((shot) => [shot, digest(states.filter((item) => item.shot === shot))]));
console.log(JSON.stringify({ algorithm: "sha256", stateOnly: true, frameCount: states.length, timelineStateSha256: digest(states), perShotStateSha256: byShot }, null, 2));
