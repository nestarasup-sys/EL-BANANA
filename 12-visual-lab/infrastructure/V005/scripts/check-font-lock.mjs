import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const manifest = JSON.parse(await readFile(resolve(root, "fonts.lock.json"), "utf8"));
const unlocked = manifest.fonts.filter((font) => !/^[a-f0-9]{64}$/i.test(font.archiveSha256 ?? "") || !/^[a-f0-9]{64}$/i.test(font.fontSha256 ?? ""));
if (unlocked.length) {
  process.stderr.write(`BLOCKED: reviewed SHA-256 values are missing for ${unlocked.map((font) => font.id).join(", ")}; do not stage fonts or render.\n`);
  process.exit(1);
}
process.stdout.write(`Font digest lock is complete for ${manifest.fonts.length} official assets.\n`);
