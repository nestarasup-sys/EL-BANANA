#!/usr/bin/env python3
"""Fail-closed preview gate for the V006 experimental render artifacts."""
from __future__ import annotations

import hashlib
import json
import math
import os
import shutil
import struct
import subprocess
import sys
from fractions import Fraction
from pathlib import Path

FPS=30
FRAMES=540
WIDTH=640
HEIGHT=360
SAMPLE_FRAMES=(0,270,539)
CONTACT_FRAMES=(0,29,59,89,149,179,239,299,329,359,419,539)

def sha256_bytes(data:bytes)->str:
    return hashlib.sha256(data).hexdigest()

def sha256_file(path:Path)->str:
    digest=hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda:handle.read(1024*1024),b""):
            digest.update(block)
    return digest.hexdigest()

def png_dimensions(path:Path)->tuple[int,int]|None:
    header=path.read_bytes()[:24]
    if len(header)<24 or header[:8]!=b"\x89PNG\r\n\x1a\n" or header[12:16]!=b"IHDR":return None
    return struct.unpack(">II",header[16:24])

def main()->int:
    out=Path(os.environ.get("V006_OUTPUT_DIR","outputs")).resolve()
    report_path=out/"validation.json"
    errors:list[str]=[]
    checks:dict[str,object]={}
    report:dict[str,object]={"schemaVersion":1,"mission":"V006","valid":False,"checks":checks,"errors":errors}
    video=out/"v006-v0-ik.mp4"
    try:
        if not video.is_relative_to(out):raise ValueError("video path escapes output directory")
        if not video.is_file():raise FileNotFoundError(f"missing main video: {video.name}")
        ffprobe=shutil.which("ffprobe")
        ffmpeg=shutil.which("ffmpeg")
        if not ffprobe or not ffmpeg:raise FileNotFoundError("ffprobe and ffmpeg must both be available")

        probe=subprocess.run([ffprobe,"-v","error","-count_frames","-show_entries",
          "format=duration,size:stream=codec_type,width,height,avg_frame_rate,nb_read_frames",
          "-of","json",str(video)],check=True,capture_output=True,text=True,timeout=60)
        metadata=json.loads(probe.stdout)
        videos=[s for s in metadata.get("streams",[]) if s.get("codec_type")=="video"]
        audios=[s for s in metadata.get("streams",[]) if s.get("codec_type")=="audio"]
        if len(videos)!=1:errors.append(f"expected one video stream, got {len(videos)}")
        else:
            stream=videos[0]
            checks.update({"width":stream.get("width"),"height":stream.get("height"),"fps":stream.get("avg_frame_rate"),"decodedFrames":stream.get("nb_read_frames")})
            if (stream.get("width"),stream.get("height"))!=(WIDTH,HEIGHT):errors.append("video dimensions must be 640x360")
            try:
                if Fraction(stream.get("avg_frame_rate","0/1"))!=FPS:errors.append("video frame rate must be exactly 30 fps")
            except (ValueError,ZeroDivisionError):errors.append("video frame rate is invalid")
            if int(stream.get("nb_read_frames",0))!=FRAMES:errors.append("video must decode to exactly 540 frames")
        if audios:errors.append("visual-only V006 preview must not include audio")
        duration=float(metadata.get("format",{}).get("duration","nan"))
        checks["durationSeconds"]=duration
        if not math.isfinite(duration) or abs(duration-18.0)>0.02:errors.append(f"video duration must be 18 seconds, got {duration}")
        checks["videoBytes"]=video.stat().st_size
        checks["videoSha256"]=sha256_file(video)
        if video.stat().st_size>25_000_000:errors.append("video exceeds the 25 MB budget")

        decoded=subprocess.run([ffmpeg,"-v","error","-xerror","-err_detect","explode","-i",str(video),"-map","0:v:0","-f","null","-"],capture_output=True,text=True,timeout=300)
        checks["fullDecodeExit"]=decoded.returncode
        if decoded.returncode!=0:errors.append(f"full video decode failed: {decoded.stderr[-1200:]}")
        framemd5=subprocess.run([ffmpeg,"-v","error","-i",str(video),"-map","0:v:0","-f","framemd5","-"],capture_output=True,text=True,timeout=300)
        frame_hashes=[line.rsplit(",",1)[-1].strip() for line in framemd5.stdout.splitlines() if line.strip() and not line.lstrip().startswith("#")]
        if framemd5.returncode!=0:errors.append(f"frame hash decode failed: {framemd5.stderr[-1200:]}")
        if len(frame_hashes)!=FRAMES:errors.append(f"expected 540 decoded pixel hashes, got {len(frame_hashes)}")
        checks["decodedPixelFrames"]={"count":len(frame_hashes),"sequenceSha256":sha256_bytes("\n".join(frame_hashes).encode()),"selected":{"0":frame_hashes[0] if frame_hashes else None,"270":frame_hashes[270] if len(frame_hashes)>270 else None,"539":frame_hashes[539] if len(frame_hashes)>539 else None}}

        samples:dict[str,str]={}
        for frame in SAMPLE_FRAMES:
            path=out/"frames"/f"frame-{frame:04d}.png"
            if not path.is_file():errors.append(f"missing extracted preview frame {path.relative_to(out)}");continue
            if png_dimensions(path)!=(WIDTH,HEIGHT):errors.append(f"preview frame {path.name} must be 640x360 PNG")
            samples[str(frame)]=sha256_file(path)
        checks["previewFrameSha256"]=samples
        contact=out/"contact-sheet.png"
        if not contact.is_file():errors.append("missing contact sheet")
        elif png_dimensions(contact)!=(1280,540):errors.append("contact sheet must be 1280x540 PNG")
        else:checks["contactSheetSha256"]=sha256_file(contact)

        repeated:dict[str,dict[str,str]]={"a":{},"b":{}}
        for repeat in ("a","b"):
            for frame in SAMPLE_FRAMES:
                path=out/f"repeat-{repeat}"/f"frame-{frame:03d}.png"
                if not path.is_file():errors.append(f"missing repeated still {path.relative_to(out)}");continue
                if png_dimensions(path)!=(WIDTH,HEIGHT):errors.append(f"repeated still {path.name} must be 640x360 PNG")
                repeated[repeat][str(frame)]=sha256_file(path)
        checks["independentStillSha256"]=repeated
        if len(repeated["a"])!=len(SAMPLE_FRAMES) or len(repeated["b"])!=len(SAMPLE_FRAMES):errors.append("both independent renders must contain the three selected frames")
        for frame in SAMPLE_FRAMES:
            if repeated["a"].get(str(frame))!=repeated["b"].get(str(frame)):errors.append(f"independent pixel render differs at frame {frame}")

        state_path=out/"state-hash.json"
        if not state_path.is_file():errors.append("missing state hash JSON")
        else:
            state=json.loads(state_path.read_text(encoding="utf-8"))
            comp=state.get("composition",{})
            hashes=comp.get("sha256ByVariant",{})
            if {comp.get("width"),comp.get("height"),comp.get("fps"),comp.get("frames")}!={WIDTH,HEIGHT,FPS,FRAMES}:errors.append("state hash does not describe 640x360, 540 frames at 30 fps")
            if set(hashes)!={"V0","V1","V2","V3"} or any(len(str(v))!=64 for v in hashes.values()):errors.append("state hash must cover V0-V3 SHA-256 values")
            lab=state.get("lab003",{})
            if lab.get("studyCount")!=20 or len(lab.get("sha256ByStudy",{}))!=20:errors.append("state hash must cover all twenty LAB-003 studies")
            if state.get("b01Joints",{}).get("frames")!=150:errors.append("state hash must cover the 150-frame B01-JOINTS extension")
            checks["stateHashSha256"]=sha256_file(state_path)

        total=sum(p.stat().st_size for p in out.rglob("*") if p.is_file() and p!=report_path)
        checks["artifactBytes"]=total
        if total>50_000_000:errors.append("artifact set exceeds the 50 MB budget")
    except (OSError,subprocess.SubprocessError,json.JSONDecodeError,ValueError,TypeError) as error:
        errors.append(str(error))

    report["valid"]=not errors
    out.mkdir(parents=True,exist_ok=True)
    report_path.write_text(json.dumps(report,indent=2,sort_keys=True)+"\n",encoding="utf-8")
    github_output=os.environ.get("GITHUB_OUTPUT")
    if github_output:
        with open(github_output,"a",encoding="utf-8") as output:output.write(f"valid={'true' if report['valid'] else 'false'}\n")
    print(json.dumps(report,indent=2,sort_keys=True))
    return 0 if report["valid"] else 1

if __name__=="__main__":sys.exit(main())
