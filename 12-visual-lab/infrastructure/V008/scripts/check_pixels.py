import subprocess,pathlib,json,hashlib,math
import numpy as np
from PIL import Image
root=pathlib.Path(__file__).resolve().parents[1];out=root/'outputs'
rows=[json.loads(x) for x in subprocess.check_output(['node','--experimental-strip-types',str(root/'scripts/contact-points.mjs')],text=True).splitlines()]
ink=np.array([25,53,62]); colors={'left':np.array([23,127,120]),'right':np.array([187,80,61])}
def near(im,p,col,r=2,tol=95):
    x,y=map(round,p);a=im[max(0,y-r):y+r+1,max(0,x-r):x+r+1].astype(float);return bool((np.linalg.norm(a-col,axis=2)<tol).any())
for a in rows:
    im=np.asarray(Image.open(out/f"{a['v']}-r1-f{a['f']:03}.png").convert('RGB'))
    assert near(im,a['mid'],ink,2,75),a
    assert near(im,a['inside'],colors[a['id']],2,80),a
    assert near(im,a['top'],ink,2,90) or near(im,a['top'],colors[a['id']],2,90),a
# Lossless hold, one source still and exact RGB decode, not a second full animation render.
src=out/'V0-r1-f450.png'; dst=out/'V0-lossless-hold.mkv'
subprocess.run(['ffmpeg','-v','error','-y','-loop','1','-framerate','30','-i',str(src),'-frames:v','150','-an','-c:v','ffv1','-pix_fmt','bgr0','-threads','1',str(dst)],check=True)
proc=subprocess.Popen(['ffmpeg','-v','error','-xerror','-i',str(dst),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
expected=hashlib.sha256(Image.open(src).convert('RGB').tobytes()).hexdigest();n=0
while True:
    raw=proc.stdout.read(640*360*3)
    if not raw:break
    assert len(raw)==640*360*3 and hashlib.sha256(raw).hexdigest()==expected;n+=1
assert proc.wait()==0 and n==150
result={'contactSamples':len(rows),'contactProximityChecksPassed':len(rows)*3,'contactMethod':'color neighborhood at tether midpoint, top contact and inner shape, not subpixel exact or general collision','losslessHold':{'file':dst.name,'frames':n,'bytes':dst.stat().st_size,'sha256':hashlib.sha256(dst.read_bytes()).hexdigest(),'decodedRGBSha256':expected,'uniqueDecodedRGB':1}}
(out/'pixel-checks.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result,indent=2))
