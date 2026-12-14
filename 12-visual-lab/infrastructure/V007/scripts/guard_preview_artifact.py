import json,stat,subprocess
from pathlib import Path
root=Path("outputs")
if root.is_symlink() or not root.is_dir():raise SystemExit("invalid output root")
expected=set(["v007-v0-signal-form.mp4","v007-v1-low-concurrency.mp4","v007-v2-contours.mp4","v007-contact-sheet.jpg","validation.json","state-hash.json","repeated-stills.json"])
total=0
for name in expected:
    p=root/name
    if not stat.S_ISREG(p.lstat().st_mode) or p.stat().st_size<=0:raise SystemExit(f"invalid file: {name}")
    total+=p.stat().st_size
    if p.suffix==".mp4" and p.stat().st_size>25_000_000:raise SystemExit("video budget")
    if p.suffix==".jpg":subprocess.run(["ffmpeg","-v","error","-xerror","-nostdin","-i",str(p),"-f","null","-"],check=True,timeout=30)
if total>50_000_000 or json.loads((root/"validation.json").read_text())["valid"] is not True:raise SystemExit("artifact gate failure")
report=json.loads((root/"repeated-stills.json").read_text())
if set(report["frames"])!={str(f) for f in (0,89,90,150,209,210,300,359,360,449,450,451,599)} or not all(v["byteEqual"] is True for v in report["frames"].values()) or report["sourceRasterRest"]["identicalByteForByte"] is not True:raise SystemExit("repeat report incomplete")
print(f"guard passed: {total} bytes")
