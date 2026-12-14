"""Exact allowlist gate; upload is permitted only after a valid report and regular files."""
import json,os,stat,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];OUT=Path(os.environ.get('V008_OUTPUT_DIR','outputs'))
if not OUT.is_absolute():OUT=ROOT/OUT
ALLOW={'v008-v0-living-shot.mp4','v008-v1-fixed-camera.mp4','v008-v2-reduced-secondary.mp4','v008-camera-gallery.mp4','v008-choreo-gallery.mp4','v008-living-contact.jpg','v008-lab002-contact.jpg','v008-lab006-contact.jpg','validation.json','state-hash.json','repeated-stills.json'}
MAX_TOTAL=50_000_000
def main()->int:
 errors=[]
 if OUT.is_symlink() or not OUT.is_dir():errors.append('output directory is not a regular directory')
 try:
  report=json.loads((OUT/'validation.json').read_text(encoding='utf8'))
  if report.get('valid') is not True:errors.append('video validation did not pass')
 except (OSError,json.JSONDecodeError) as exc:errors.append(f'validation report unavailable: {exc}')
 entries=list(OUT.iterdir()) if OUT.is_dir() and not OUT.is_symlink() else []
 files=[]
 for path in entries:
  mode=path.lstat().st_mode
  if stat.S_ISDIR(mode) and path.name in {'repeat-a','repeat-b','rest'}:continue
  files.append(path)
 names={p.name for p in files}
 if names!=ALLOW:errors.append(f'exact artifact allowlist mismatch: missing={sorted(ALLOW-names)} extra={sorted(names-ALLOW)}')
 total=0
 for path in files:
  try:
   mode=path.lstat().st_mode
   if not stat.S_ISREG(mode):errors.append(f'non-regular artifact rejected: {path.name}');continue
   if path.name not in ALLOW:errors.append(f'not allowlisted: {path.name}');continue
   if path.stat().st_size<=0:errors.append(f'empty artifact: {path.name}')
   total+=path.stat().st_size
  except OSError as exc:errors.append(str(exc))
 if total>MAX_TOTAL:errors.append(f'artifact total exceeds {MAX_TOTAL}')
 print(json.dumps({'valid':not errors,'files':sorted(names),'bytes':total,'errors':errors},indent=2))
 return 0 if not errors else 1
if __name__=='__main__':sys.exit(main())
