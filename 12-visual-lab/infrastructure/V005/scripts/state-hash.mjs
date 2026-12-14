import { createHash } from "node:crypto";
import { filmTimelineHashPayload } from "../src/typography/film-timeline.ts";
import { LAB001_IDS, lab001State } from "../src/typography/lab001.ts";

const film = filmTimelineHashPayload();
const studies = LAB001_IDS.flatMap((id) => Array.from({ length: 120 }, (_, frame) => lab001State(id, frame)));
const sha256 = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
process.stdout.write(`${JSON.stringify({
  schemaVersion: 1,
  composition: { id: "V005KineticTypography", frames: 450, fps: 30, width: 640, height: 360, sha256: sha256(film) },
  lab001: { ids: LAB001_IDS, states: studies.length, framesPerStudy: 120, sha256: sha256(studies) },
})}\n`);
