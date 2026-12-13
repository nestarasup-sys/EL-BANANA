"""Bounded B01 CLI preview: trusted authored SVG, distribution FFmpeg only."""
import hashlib
import json
import math
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "V002"))
from b01_state import load_fixture, frame_state, state_sha256, svg_frame

FIXTURE = HERE.parent / "V001/fixtures/B01.json"
CRITICAL = [0, 37, 74, 112, 149]
FF = "/usr/bin/ffmpeg"
FP = "/usr/bin/ffprobe"
ALLOWED = {"preview.mkv", "report.json"}
def run(args, timeout=120):
    return subprocess.check_output(args, stderr=subprocess.PIPE, timeout=timeout)
def sha(data):
    return hashlib.sha256(data).hexdigest()
def main(out):
    if not out.is_dir() or out.is_symlink() or list(out.iterdir()):
        raise ValueError("output must be empty regular directory")
    package = run(["dpkg-query", "-W", "-f=${Package} ${Version}", "ffmpeg"]).decode()
    for p in (FF, FP):
        if not Path(p).is_file() or "ffmpeg" not in run(["dpkg-query", "-S", p]).decode():
            raise RuntimeError("distribution binary unavailable")
    ver = run([FF, "-version"]).decode()
    lic = run([FF, "-L"]).decode()
    if "--enable-nonfree" in ver or "GNU" not in lic:
        raise RuntimeError("unsupported build")
    if "librsvg" not in run([FF, "-hide_banner", "-decoders"]).decode() or "ffv1" not in run([FF, "-hide_banner", "-encoders"]).decode():
        raise RuntimeError("required preinstalled decoder/encoder unavailable")
    fx = load_fixture(FIXTURE)
    manifest = json.loads((HERE.parents[1] / "../agents/visual-lab-agent/missions/V002-rendering-poc/results/RENDER_MANIFEST.json").resolve().read_text(encoding="utf-8"))
    states = {str(f):state_sha256(frame_state(fx,f)) for f in CRITICAL}
    if states != manifest["stateSha256ByFrame"]:
        raise ValueError("state hash mismatch")
    points = fx["morph"]["from"]
    def curve(t):
        return tuple((1-t)**3*points[i]+3*(1-t)**2*t*points[i+2]+3*(1-t)*t*t*points[i+4]+t**3*points[i+6] for i in (0,1))
    samples = [curve(i/4096) for i in range(4097)]
    length = sum(math.dist(x,y) for x,y in zip(samples,samples[1:]))
    def source(f):
        s = svg_frame(fx,f)
        root = ET.fromstring(s)
        for elem in root.iter():
            if elem.attrib.get("id") == "stroke-reveal":
                elem.attrib.pop("pathLength",None)
                elem.set("stroke-dasharray", f"{length:.6f} {length:.6f}")
                elem.set("stroke-dashoffset", f"{length*(1-frame_state(fx,f)['strokeReveal']):.6f}")
                if f == 0: elem.set("opacity","0")
            for k,val in elem.attrib.items():
                if k.endswith("href") or "url(" in val or "http:" in val or "https:" in val:
                    raise ValueError("external reference")
        return ET.tostring(root, encoding="utf-8")
    with tempfile.TemporaryDirectory(prefix="b01-reviewed-") as d:
        scratch = Path(d)
        for f in range(150):
            (scratch / f"frame-{f:03d}.svg").write_bytes(source(f))
        def raw(f):
            rgb = run([FF,"-v","error","-nostdin","-protocol_whitelist","file,pipe","-threads","1","-c:v","librsvg","-i",str(scratch/f"frame-{f:03d}.svg"),"-frames:v","1","-pix_fmt","rgb24","-f","rawvideo","-threads","1","pipe:1"])
            if len(rgb) != 640*360*3: raise ValueError("unexpected raw dimensions")
            return sha(rgb)
        hashes = {str(f):raw(f) for f in CRITICAL}
        if hashes != {str(f):raw(f) for f in reversed(CRITICAL)}:
            raise ValueError("raw pixel repeat mismatch")
        video = out/"preview.mkv"
        run([FF,"-v","error","-nostdin","-protocol_whitelist","file,pipe","-threads","1","-f","image2","-framerate","30","-start_number","0","-c:v","librsvg","-i",str(scratch/"frame-%03d.svg"),"-frames:v","150","-an","-c:v","ffv1","-threads","1","-pix_fmt","yuv420p","-fs","25000000",str(video)])
        probe=json.loads(run([FP,"-v","error","-protocol_whitelist","file,pipe","-count_frames","-show_entries","stream=codec_name,width,height,avg_frame_rate,nb_read_frames:format=duration,size","-of","json",str(video)]))
        s=probe["streams"][0]
        if (s["codec_name"],s["width"],s["height"],s["avg_frame_rate"],int(s["nb_read_frames"])) != ("ffv1",640,360,"30/1",150) or abs(float(probe["format"]["duration"])-5)>0.001: raise ValueError("video verification failed")
        if video.stat().st_size > 25_000_000 or sum(p.stat().st_size for p in scratch.iterdir())+video.stat().st_size > 250_000_000: raise ValueError("size cap")
        report={"status":"pass","scope":"B01 CLI smoke; no engine comparison or artistic QA","package":package,"ffmpeg":ver.splitlines()[0],"buildFlags":ver,"license":lic,"fixtureSha256":sha(FIXTURE.read_bytes()),"stateHashes":states,"rawHashes":hashes,"rawRepeatIndependentProcesses":True,"videoSha256":sha(video.read_bytes()),"probe":probe,"arcLengthApprox":length,"networkIsolation":"not independently verified; reviewed local inputs only"}
        (out/"report.json").write_text(json.dumps(report,indent=2)+"\n",encoding="utf-8")
    if {p.name for p in out.iterdir()} != ALLOWED or any(not stat.S_ISREG(p.lstat().st_mode) for p in out.iterdir()) or sum(p.stat().st_size for p in out.iterdir())>50_000_000:
        raise ValueError("artifact guard failed")
    print("B01 preview and report verified")

if __name__ == "__main__":
    main(Path(sys.argv[1]))
