import json, pathlib, subprocess, sys, hashlib, io, time
import cairosvg
from PIL import Image
root=pathlib.Path(__file__).resolve().parents[1]
out=root/'outputs'; out.mkdir(exist_ok=True)
variant=sys.argv[1]; rev=sys.argv[2] if len(sys.argv)>2 else '1'; mode=sys.argv[3] if len(sys.argv)>3 else 'all'
cmd=['node','--experimental-strip-types',str(root/'scripts/frames.mjs'),variant,rev,mode]
start=time.monotonic(); proc=subprocess.Popen(cmd,stdout=subprocess.PIPE,text=True)
video=out/f'{variant}-r{rev}.mp4'; enc=None
if mode=='all':
    enc=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate','30','-vcodec','png','-i','-','-an','-c:v','libx264','-threads','1','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(video)],stdin=subprocess.PIPE)
critical={0,44,74,75,120,179,180,239,299,300,345,359,389,390,449,450,451,599}
hashes={}; count=0
try:
    for line in proc.stdout:
        item=json.loads(line); f=item['f']; png=cairosvg.svg2png(bytestring=item['svg'].encode()); count+=1
        rgb=Image.open(io.BytesIO(png)).convert('RGB').tobytes(); hashes[str(f)]=hashlib.sha256(rgb).hexdigest()
        if mode!='all' or f in critical: (out/f'{variant}-r{rev}-f{f:03}.png').write_bytes(png)
        if enc: enc.stdin.write(png)
    assert proc.wait()==0
    if enc:
        enc.stdin.close(); assert enc.wait()==0
        assert count==(180 if variant=='gallery' else 480 if variant=='choreography' else 600)
    (out/f'{variant}-r{rev}-{mode.replace(",","_")}-pixelhashes.json').write_text(json.dumps({'frames':count,'hashes':hashes,'elapsedSeconds':time.monotonic()-start},indent=2))
    print(variant,rev,mode,'frames',count,'seconds',round(time.monotonic()-start,2),flush=True)
finally:
    if proc.poll() is None: proc.kill()
    if enc and enc.poll() is None: enc.kill()
