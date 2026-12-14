import { createHash } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const manifest = JSON.parse(await readFile(resolve(root, "fonts.lock.json"), "utf8"));
const problems = [];
for (const font of manifest.fonts) {
  const missing = [];
  for (const path of [font.archivePath, font.fontFile]) {
    try { await access(resolve(root, path)); }
    catch { missing.push(path); }
  }
  if (missing.length) {
    problems.push(`${font.id}: not staged: ${missing.join(", ")}`);
    continue;
  }
  if (!font.fontSha256 || !font.archiveSha256) {
    problems.push(`${font.id}: reviewed archiveSha256 and fontSha256 are required before asset verification`);
    continue;
  }
  const archive = await readFile(resolve(root, font.archivePath));
  const archiveHash = createHash("sha256").update(archive).digest("hex");
  const bytes = await readFile(resolve(root, font.fontFile));
  const hash = createHash("sha256").update(bytes).digest("hex");
  process.stdout.write(`${font.id} archive=${archiveHash} font=${hash}\n`);
  if (archiveHash !== font.archiveSha256) problems.push(`${font.id}: archive SHA-256 does not match fonts.lock.json`);
  if (hash !== font.fontSha256) problems.push(`${font.id}: font SHA-256 does not match fonts.lock.json`);
}
if (problems.length) {
  process.stderr.write(`${problems.join("\n")}\n`);
  process.exitCode = 1;
}
