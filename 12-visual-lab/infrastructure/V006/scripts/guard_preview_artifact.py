import json,stat,subprocess
from pathlib import Path
root=Path("outputs")
if root.is_symlink() or not root.is_dir():raise SystemExit("invalid output root")
expected=set(["v006-v0-ik.mp4","contact-sheet.png","state-hash.json","validation.json","frames/frame-0000.png","frames/frame-0270.png","frames/frame-0539.png","repeat-a/frame-000.png","repeat-a/frame-270.png","repeat-a/frame-539.png","repeat-b/frame-000.png","repeat-b/frame-270.png","repeat-b/frame-539.png"])
seen=set()
total=0
for p in root.rglob("*"):
    rel=p.relative_to(root).as_posix()
    mode=p.lstat().st_mode
    if stat.S_ISDIR(mode) and rel in {"frames","repeat-a","repeat-b"}:continue
    if not stat.S_ISREG(mode) or rel not in expected:raise SystemExit(f"unexpected output: {rel}")
    seen.add(rel)
    total+=p.stat().st_size
    if p.suffix==".png":subprocess.run(["ffmpeg","-v","error","-xerror","-nostdin","-i",str(p),"-f","null","-"],check=True,timeout=30)
if seen!=expected or total>50_000_000 or json.loads((root/"validation.json").read_text())["valid"] is not True:raise SystemExit("artifact gate failure")
print(f"guard passed: {total} bytes")
