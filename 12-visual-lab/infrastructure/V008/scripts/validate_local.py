import hashlib,json,pathlib,subprocess,math,stat,sys
root=pathlib.Path(__file__).resolve().parents[1]; out=root/'outputs'
expected={'V0-r1.mp4':600,'V1-r1.mp4':600,'V2-r1.mp4':600,'gallery-r1.mp4':180,'choreography-r1.mp4':480}
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def verify(p,n):
    assert p.is_file() and not p.is_symlink() and stat.S_ISREG(p.lstat().st_mode)
    assert 0<p.stat().st_size<=25*1024*1024
    a=json.loads(subprocess.check_output(['ffprobe','-v','error','-count_frames','-show_streams','-show_format','-of','json',str(p)]))
    assert len(a['streams'])==1
    s=a['streams'][0]; assert s['codec_type']=='video' and s['codec_name']=='h264' and s['pix_fmt']=='yuv420p'
    assert (s['width'],s['height'])==(640,360) and s['avg_frame_rate']=='30/1' and s['r_frame_rate']=='30/1'
    assert int(s['nb_read_frames'])==n and math.isfinite(float(s['duration'])) and abs(float(s['duration'])-n/30)<1e-6
    raw=subprocess.check_output(['ffmpeg','-v','error','-xerror','-i',str(p),'-map','0:v:0','-f','framemd5','-'])
    rows=[x.decode().split(',') for x in raw.splitlines() if x and not x.startswith(b'#')]
    assert len(rows)==n and all(int(x[2])==i and int(x[3])==1 for i,x in enumerate(rows))
    pixels=json.loads((out/(p.stem+'-all-pixelhashes.json')).read_text()); assert pixels['frames']==n
    hold=[pixels['hashes'][str(f)] for f in range(450,n)] if n==600 else []; assert not hold or len(set(hold))==1
    return {'file':p.name,'bytes':p.stat().st_size,'sha256':sha(p),'framesDecoded':len(rows),'fps':'30/1','durationSeconds':float(s['duration']),'width':640,'height':360,'codec':'h264','pixelFormat':'yuv420p','audioStreams':0,'decodeFrameMD5ListSha256':hashlib.sha256(raw).hexdigest(),'decodedHoldUnique':len(set(x[-1].strip() for x in rows[450:])) if n==600 else None,'rawHoldUnique':len(set(hold)) if hold else None,'rawHoldRGBSha256':hold[0] if hold else None,'rawPixelHashListSha256':hashlib.sha256(json.dumps(pixels['hashes'],sort_keys=True,separators=(',',':')).encode()).hexdigest(),'renderElapsedSeconds':pixels['elapsedSeconds']}
results=[verify(out/f,n) for f,n in expected.items()]; assert sum(x['bytes'] for x in results)<50*1024*1024
(out/'media-metrics.json').write_text(json.dumps(results,indent=2)+'\n');print(json.dumps(results,indent=2))
