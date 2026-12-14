import json, stat, subprocess
from pathlib import Path
root = Path("outputs")
if root.is_symlink() or not root.is_dir():
    raise SystemExit("invalid output root")
expected = {"v005-kinetic-typography.mp4","contact-sheet.png","state-hash.json","validation.json","font-provenance.json"} | {f"frames/frame-{i:02d}.png" for i in range(1,9)}
found=set()
total=0
for p in root.rglob("*"):
    rel=p.relative_to(root).as_posix()
    mode=p.lstat().st_mode
    if stat.S_ISDIR(mode) and rel=="frames":
        continue
    if not stat.S_ISREG(mode) or rel not in expected:
        raise SystemExit(f"unexpected output: {rel}")
    found.add(rel)
    total+=p.stat().st_size
    if p.suffix==".png":
        subprocess.run(["ffmpeg","-v","error","-xerror","-nostdin","-i",str(p),"-f","null","-"],check=True,timeout=30)
if found!=expected or total>50_000_000 or json.loads((root/"validation.json").read_text())["pass"] is not True:
    raise SystemExit("artifact guard failed")
print(f"guard passed: {total} bytes")
