"""Compare repeated Remotion source PNGs; separately verifies static final source frames."""
from __future__ import annotations
import hashlib,json,os,stat,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];OUT=Path(os.environ.get('V008_OUTPUT_DIR','outputs'))
if not OUT.is_absolute():OUT=(ROOT/OUT).resolve()
FRAMES=[0,89,90,179,180,239,240,329,330,419,420,479,480,539,540,599]
def sha(path:Path)->str:
 h=hashlib.sha256()
 with path.open('rb') as f:
  for block in iter(lambda:f.read(1024*1024),b''):h.update(block)
 return h.hexdigest()
def image(directory:str,frame:int)->Path:
 candidates=[OUT/directory/f'frame-{frame:06d}.png',OUT/directory/f'frame-{frame:03d}.png',OUT/directory/f'frame-{frame}.png']
 path=next((p for p in candidates if p.exists()),candidates[0])
 if path.is_symlink() or not stat.S_ISREG(path.lstat().st_mode):raise FileNotFoundError(f'not a regular repeated still: {path}')
 return path
def main()->int:
 rows={};errors=[];rest_hashes=[]
 try:
  for frame in FRAMES:
   a,b=image('repeat-a',frame),image('repeat-b',frame)
   if a.read_bytes()!=b.read_bytes():errors.append(f'frame {frame} repeated PNG bytes differ')
   rows[str(frame)]={'sha256A':sha(a),'sha256B':sha(b),'byteEqual':a.read_bytes()==b.read_bytes()}
 except OSError as exc:errors.append(str(exc))
 try:
  rest_hashes=[sha(image('rest',frame)) for frame in range(540,600)]
 except OSError as exc:errors.append(str(exc))
 rest=bool(rest_hashes) and len(rest_hashes)==60 and len(set(rest_hashes))==1
 if not rest:errors.append('lossless source raster differs within final rest interval [540,600)')
 result={'schemaVersion':1,'frames':rows,'allRepeatedPngByteEqual':bool(rows) and len(rows)==len(FRAMES) and all(v['byteEqual'] for v in rows.values()),'restFrames':[540,599],'restFramesEqual':rest and all(rows.get(str(f),{}).get('byteEqual') is True for f in (540,599)),'restSourceRaster':{'range':[540,600],'count':len(rest_hashes),'uniqueSha256':len(set(rest_hashes)),'allByteIdentical':rest,'sha256':rest_hashes[0] if rest_hashes else None},'errors':errors}
 (OUT/'repeated-stills.json').write_text(json.dumps(result,indent=2,sort_keys=True)+'\n',encoding='utf8')
 print(json.dumps(result,indent=2,sort_keys=True));return 0 if not errors and result['allRepeatedPngByteEqual'] else 1
if __name__=='__main__':sys.exit(main())
