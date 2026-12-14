"""Inactive proposal validator for future Remotion outputs, NOT the local CairoSVG validation."""
import hashlib,json,math,os,pathlib,stat,subprocess
root=pathlib.Path(__file__).resolve().parents[1]
out=root/'outputs'
names={'remotion-v0.mp4':600,'remotion-v1.mp4':600,'remotion-v2.mp4':600,'remotion-camera.mp4':180,'remotion-choreography.mp4':480}
reports={'state-hash.jsonl','environment.txt'}
def need(ok,msg):
    if not ok: raise RuntimeError(msg)
def regular(p):
    need(p.exists() and not p.is_symlink() and stat.S_ISREG(p.lstat().st_mode),f'not regular: {p}')
def digest(p): return hashlib.sha256(p.read_bytes()).hexdigest()
need(out.is_dir() and not out.is_symlink(),'outputs directory')
need({p.name for p in out.iterdir()}==set(names)|reports,'unexpected or missing output')
results=[]
for name,n in names.items():
    p=out/name; regular(p);need(0<p.stat().st_size<=25*1024*1024,'video size')
    d=json.loads(subprocess.check_output(['ffprobe','-v','error','-count_frames','-show_streams','-show_format','-of','json',str(p)]))
    need(len(d['streams'])==1,'unexpected audio/other stream')
    s=d['streams'][0];need(s['codec_type']=='video' and s['codec_name']=='h264' and s['pix_fmt']=='yuv420p','codec')
    need((s['width'],s['height'])==(640,360) and s['avg_frame_rate']=='30/1' and s['r_frame_rate']=='30/1','format')
    t=float(s['duration']);need(math.isfinite(t) and abs(t-n/30)<1e-6 and int(s['nb_read_frames'])==n,'duration/count')
    raw=subprocess.check_output(['ffmpeg','-v','error','-xerror','-i',str(p),'-map','0:v:0','-f','framemd5','-'])
    rows=[x.decode().split(',') for x in raw.splitlines() if x and not x.startswith(b'#')]
    need(len(rows)==n and all(int(x[2])==i and int(x[3])==1 for i,x in enumerate(rows)),'decoded timestamps/count')
    results.append({'file':name,'sha256':digest(p),'bytes':p.stat().st_size,'frames':n,'duration':t,'frameMD5Sha256':hashlib.sha256(raw).hexdigest()})
repeat=root/'repeat'
need(repeat.is_dir() and not repeat.is_symlink(),'repeat directory')
frames=[0,299,300,450,599];expected={f'{side}-{f}.png' for side in ['a','b'] for f in frames}
need({p.name for p in repeat.iterdir()}==expected,'repeat allowlist')
def rgb(p):
    regular(p)
    data=subprocess.check_output(['ffmpeg','-v','error','-xerror','-i',str(p),'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'])
    need(len(data)==640*360*3,'still shape')
    return hashlib.sha256(data).hexdigest()
stills={}
for f in frames:
    a=rgb(repeat/f'a-{f}.png');b=rgb(repeat/f'b-{f}.png')
    need(a==b,'repeat mismatch');stills[str(f)]=a
need(stills['450']==stills['599'],'hold still mismatch')
for name in reports:
    regular(out/name);need(0<(out/name).stat().st_size<=1024*1024,'report size')
validation=out/'validation.json'
need(not validation.exists(),'stale validation')
validation.write_text(json.dumps({'status':'passed','media':results,'stillsRGBSha256':stills},indent=2)+'\n')
regular(validation)
need({p.name for p in out.iterdir()}==set(names)|reports|{'validation.json'},'final allowlist')
need(sum(p.stat().st_size for p in out.iterdir())<=50*1024*1024,'artifact budget')
with open(os.environ['GITHUB_OUTPUT'],'a') as f:f.write('valid=true\n')
