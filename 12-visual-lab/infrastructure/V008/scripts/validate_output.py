"""Fail-closed validation of V008 renders and exact output paths."""
from __future__ import annotations
import hashlib,json,os,shutil,stat,subprocess,sys
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
OUT=Path(os.environ.get('V008_OUTPUT_DIR','outputs'))
if not OUT.is_absolute():OUT=(ROOT/OUT).resolve()
SPECS={
 'v008-v0-living-shot.mp4':(600,20.0),
 'v008-v1-fixed-camera.mp4':(600,20.0),
 'v008-v2-reduced-secondary.mp4':(600,20.0),
 'v008-camera-gallery.mp4':(600,20.0),
 'v008-choreo-gallery.mp4':(480,16.0),
}
SHEETS={'v008-living-contact.jpg':(1280,720),'v008-lab002-contact.jpg':(1280,900),'v008-lab006-contact.jpg':(1280,720)}
REPORTS={'validation.json','state-hash.json','repeated-stills.json'}
ALLOWED=set(SPECS)|set(SHEETS)|REPORTS
MAX_VIDEO=25_000_000
MAX_TOTAL=50_000_000

def sha256(path:Path)->str:
 digest=hashlib.sha256()
 with path.open('rb') as handle:
  for block in iter(lambda:handle.read(1024*1024),b''):digest.update(block)
 return digest.hexdigest()

def regular(path:Path)->bool:
 try:return stat.S_ISREG(path.lstat().st_mode)
 except OSError:return False

def checked_path(name:str)->Path:
 if name not in ALLOWED:raise ValueError(f'not allowlisted: {name}')
 path=OUT/name
 if path.parent.resolve()!=OUT.resolve() or path.is_symlink() or not regular(path):raise ValueError(f'missing or non-regular output: {name}')
 if path.stat().st_size<=0:raise ValueError(f'empty output: {name}')
 return path

def video_report(name:str,ffprobe:str,ffmpeg:str)->dict[str,object]:
 path=checked_path(name);size=path.stat().st_size
 if size>MAX_VIDEO:raise ValueError(f'{name} exceeds {MAX_VIDEO} byte video limit')
 proc=subprocess.run([ffprobe,'-v','error','-count_frames','-show_entries','format=duration:stream=codec_type,width,height,avg_frame_rate,nb_read_frames','-of','json',str(path)],check=True,capture_output=True,text=True,timeout=90)
 data=json.loads(proc.stdout);videos=[s for s in data.get('streams',[]) if s.get('codec_type')=='video'];audios=[s for s in data.get('streams',[]) if s.get('codec_type')=='audio']
 if len(videos)!=1 or audios:raise ValueError(f'{name}: expected one silent video stream')
 frames,duration=SPECS[name];stream=videos[0]
 observed=(stream.get('width'),stream.get('height'),stream.get('avg_frame_rate'),stream.get('nb_read_frames'))
 expected=(640,360,'30/1',str(frames))
 if observed!=expected:raise ValueError(f'{name}: metadata {observed} != {expected}')
 real_duration=float(data.get('format',{}).get('duration','nan'))
 if not duration-.02<=real_duration<=duration+.02:raise ValueError(f'{name}: invalid duration {real_duration}')
 decoded=subprocess.run([ffmpeg,'-v','error','-xerror','-err_detect','explode','-i',str(path),'-map','0:v:0','-f','null','-'],capture_output=True,text=True,timeout=360)
 if decoded.returncode:raise ValueError(f'{name}: full decode failed: {decoded.stderr[-1000:]}')
 pixels=subprocess.run([ffmpeg,'-v','error','-i',str(path),'-map','0:v:0','-f','framemd5','-'],capture_output=True,text=True,timeout=360)
 if pixels.returncode:raise ValueError(f'{name}: framemd5 failed: {pixels.stderr[-1000:]}')
 hashes=[line.rsplit(',',1)[-1].strip() for line in pixels.stdout.splitlines() if line.strip() and not line.lstrip().startswith('#')]
 if len(hashes)!=frames:raise ValueError(f'{name}: decoded {len(hashes)} pixel frames, expected {frames}')
 is_variant=name in {'v008-v0-living-shot.mp4','v008-v1-fixed-camera.mp4','v008-v2-reduced-secondary.mp4'}
 rest=hashes[540:600] if is_variant else []
 return {'file':name,'bytes':size,'sha256':sha256(path),'decodedPixelSequenceSha256':hashlib.sha256('\n'.join(hashes).encode()).hexdigest(),'decodedFrames':len(hashes),'uniqueDecodedFrameHashes':len(set(hashes)),'decodedRestFrames':[540,599] if is_variant else None,'decodedRestPixelUniqueHashes':len(set(rest)) if rest else None,'width':640,'height':360,'fps':30,'durationSeconds':real_duration,'silent':True}

def main()->int:
 errors=[];ffprobe=shutil.which('ffprobe');ffmpeg=shutil.which('ffmpeg');videos=[]
 if not ffprobe or not ffmpeg:errors.append('ffmpeg and ffprobe are required')
 if not OUT.is_dir() or OUT.is_symlink():errors.append('output directory missing or symlink')
 if not errors:
  for name in sorted(SPECS):
   try:videos.append(video_report(name,ffprobe,ffmpeg))
   except (OSError,ValueError,subprocess.SubprocessError,json.JSONDecodeError) as exc:errors.append(str(exc))
  for name,(width,height) in SHEETS.items():
   try:
    path=checked_path(name);probe=subprocess.run([ffprobe,'-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','json',str(path)],check=True,capture_output=True,text=True,timeout=30)
    streams=json.loads(probe.stdout).get('streams',[])
    if len(streams)!=1 or (streams[0].get('width'),streams[0].get('height'))!=(width,height):errors.append(f'{name}: contact sheet dimensions invalid')
   except (OSError,ValueError,subprocess.SubprocessError,json.JSONDecodeError) as exc:errors.append(str(exc))
  try:
   state=json.loads(checked_path('state-hash.json').read_text(encoding='utf8'))
   if state.get('checks')!={'sequence':True,'reverse':True,'random':True,'freshProcess':True}:errors.append('state order/restart checks missing')
  except (OSError,ValueError,json.JSONDecodeError) as exc:errors.append(f'invalid state-hash report: {exc}')
  try:
   stills=json.loads(checked_path('repeated-stills.json').read_text(encoding='utf8'))
   if stills.get('allRepeatedPngByteEqual') is not True or stills.get('restFramesEqual') is not True or stills.get('restSourceRaster',{}).get('allByteIdentical') is not True or stills.get('restSourceRaster',{}).get('count')!=60:errors.append('critical/repose source PNG rasters do not match exactly')
  except (OSError,ValueError,json.JSONDecodeError) as exc:errors.append(f'invalid repeated-stills report: {exc}')
  extras={p.name for p in OUT.iterdir() if p.is_file()}-ALLOWED
  if extras:errors.append(f'unallowlisted top-level files: {sorted(extras)}')
 video_bytes=sum(int(v['bytes']) for v in videos)
 all_bytes=sum((OUT/name).stat().st_size for name in ALLOWED if (OUT/name).is_file() and regular(OUT/name))
 if any(v['bytes']>MAX_VIDEO for v in videos):errors.append('per-video budget exceeded')
 if all_bytes>MAX_TOTAL:errors.append(f'artifact byte budget exceeded: {all_bytes}>{MAX_TOTAL}')
 report={'schemaVersion':1,'mission':'V008','valid':not errors,'videos':videos,'videoBytesTotal':video_bytes,'allowlistedArtifactBytes':all_bytes,'perVideoBudget':MAX_VIDEO,'artifactBudget':MAX_TOTAL,'sheets':{name:{'width':dims[0],'height':dims[1],'sha256':sha256(OUT/name) if regular(OUT/name) else None} for name,dims in SHEETS.items()},'errors':errors}
 OUT.mkdir(parents=True,exist_ok=True);report_path=OUT/'validation.json'
 # The report is itself allowlisted. Recompute until its stored byte total includes
 # the final report size instead of the previous run's file length.
 for _ in range(5):
  report_path.write_text(json.dumps(report,indent=2,sort_keys=True)+'\n',encoding='utf8')
  actual_bytes=sum((OUT/name).stat().st_size for name in ALLOWED if (OUT/name).is_file() and regular(OUT/name))
  if report['allowlistedArtifactBytes']==actual_bytes:break
  report['allowlistedArtifactBytes']=actual_bytes
 else:
  errors.append('artifact byte total did not converge including validation report')
  report['valid']=False;report['errors']=errors
  report_path.write_text(json.dumps(report,indent=2,sort_keys=True)+'\n',encoding='utf8')
 output=os.environ.get('GITHUB_OUTPUT')
 if output:
  with open(output,'a',encoding='utf8') as handle:handle.write(f"valid={'true' if report['valid'] else 'false'}\n")
 print(json.dumps(report,indent=2,sort_keys=True));return 0 if report['valid'] else 1

if __name__=='__main__':sys.exit(main())
