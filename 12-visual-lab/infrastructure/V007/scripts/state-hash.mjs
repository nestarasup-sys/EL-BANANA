import { createHash } from 'node:crypto';
import { sceneState, VARIANTS } from '../src/scene.ts';

const frames = Array.from({length: 600}, (_, frame) => frame);
const output = {};
for (const variant of Object.values(VARIANTS)) {
  const hash = createHash('sha256');
  for (const frame of frames) hash.update(`${JSON.stringify(sceneState(frame, variant))}\n`);
  output[variant.id] = hash.digest('hex');
}
process.stdout.write(`${JSON.stringify({ algorithm: 'sha256-json-state-v1', frames: frames.length, frameRange: [0, 600], variants: output })}\n`);
