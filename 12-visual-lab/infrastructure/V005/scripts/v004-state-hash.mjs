import { createHash } from "node:crypto";
import { compositionState } from "../src/v004-corrections/studies.ts";

const states = Array.from({ length: 360 }, (_, frame) => compositionState(frame));
const digest = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
console.log(JSON.stringify({ stateOnly: true, frameCount: states.length, timelineStateSha256: digest(states) }));
