#!/usr/bin/env python3
"""Fail-closed metadata/decode gate for the V005 preview artifact."""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
import subprocess
import sys
import struct
from fractions import Fraction
from pathlib import Path


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def png_dimensions(path: Path) -> tuple[int, int] | None:
    header = path.read_bytes()[:24]
    if len(header) < 24 or header[:8] != b"\x89PNG\r\n\x1a\n" or header[12:16] != b"IHDR":
        return None
    return struct.unpack(">II", header[16:24])


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-dir", type=Path, required=True)
    parser.add_argument("--video", default="v005-kinetic-typography.mp4")
    args = parser.parse_args()
    out_dir = args.out_dir.resolve()
    video = (out_dir / args.video).resolve()
    frames_dir = out_dir / "frames"
    frames: list[Path] = []
    contact_sheet = out_dir / "contact-sheet.png"
    state_hash = out_dir / "state-hash.json"
    validation_path = out_dir / "validation.json"
    report: dict[str, object] = {"schemaVersion": 1, "pass": False, "checks": {}, "errors": []}
    errors: list[str] = []
    checks: dict[str, object] = {}

    try:
        if not video.is_relative_to(out_dir):
            raise ValueError("video path must remain inside the output directory")
        if not video.is_file():
            raise FileNotFoundError(f"missing video: {video}")
        probe = subprocess.run(
            ["ffprobe", "-v", "error", "-count_frames", "-show_entries",
             "format=duration,size:stream=codec_type,width,height,avg_frame_rate,nb_read_frames",
             "-of", "json", str(video)],
            check=True, capture_output=True, text=True,
        )
        metadata = json.loads(probe.stdout)
        streams = metadata.get("streams", [])
        video_streams = [stream for stream in streams if stream.get("codec_type") == "video"]
        audio_streams = [stream for stream in streams if stream.get("codec_type") == "audio"]
        if len(video_streams) != 1:
            errors.append(f"expected exactly one video stream, got {len(video_streams)}")
        else:
            stream = video_streams[0]
            checks["width"] = stream.get("width")
            checks["height"] = stream.get("height")
            checks["fps"] = stream.get("avg_frame_rate")
            checks["decodedFrames"] = stream.get("nb_read_frames")
            if stream.get("width") != 640 or stream.get("height") != 360:
                errors.append("video dimensions must be 640x360")
            try:
                if Fraction(stream.get("avg_frame_rate", "0/1")) != 30:
                    errors.append("average frame rate must be 30 fps")
            except (ValueError, ZeroDivisionError):
                errors.append("average frame rate is not a valid fraction")
            if int(stream.get("nb_read_frames", 0)) != 450:
                errors.append("video must contain exactly 450 decoded frames")
        if audio_streams:
            errors.append("V005 study output must not contain audio")
        duration = float(metadata.get("format", {}).get("duration", "nan"))
        checks["durationSeconds"] = duration
        if not math.isfinite(duration) or abs(duration - 15.0) > 0.001:
            errors.append(f"video duration must be 15 seconds; got {duration}")
        video_bytes = video.stat().st_size
        checks["videoBytes"] = video_bytes
        checks["videoSha256"] = sha256(video)
        if video_bytes > 25_000_000:
            errors.append("video exceeds the 25 MB budget")

        decoded = subprocess.run(["ffmpeg", "-v", "error", "-xerror", "-i", str(video), "-f", "null", "-"], capture_output=True, text=True)
        checks["fullDecodeExit"] = decoded.returncode
        if decoded.returncode != 0:
            errors.append(f"full-frame decode failed: {decoded.stderr[-1200:]}")

        frames = sorted(frames_dir.glob("frame-*.png")) if frames_dir.is_dir() else []
        if len(frames) != 8:
            errors.append(f"expected 8 selected PNG frames, got {len(frames)}")
        if not contact_sheet.is_file():
            errors.append("missing contact sheet")
        for frame in frames:
            dimensions = png_dimensions(frame)
            if dimensions is None:
                errors.append(f"invalid PNG signature: {frame.name}")
            elif dimensions != (640, 360):
                errors.append(f"selected frame must be 640x360: {frame.name} is {dimensions}")
        if contact_sheet.is_file() and png_dimensions(contact_sheet) != (1280, 360):
            errors.append("contact sheet must be 1280x360")
        if not state_hash.is_file():
            errors.append("missing deterministic state hash")
        else:
            checks["stateHashSha256"] = sha256(state_hash)
            state_manifest = json.loads(state_hash.read_text(encoding="utf-8"))
            if state_manifest.get("composition", {}).get("frames") != 450:
                errors.append("state hash manifest does not describe 450 frames")
        if contact_sheet.is_file():
            checks["contactSheetSha256"] = sha256(contact_sheet)
        checks["selectedFrameHashes"] = {frame.name: sha256(frame) for frame in frames}
        report["probe"] = metadata
    except (OSError, subprocess.CalledProcessError, json.JSONDecodeError, ValueError) as error:
        errors.append(str(error))

    report["checks"] = checks
    report["errors"] = errors
    report["pass"] = not errors
    out_dir.mkdir(parents=True, exist_ok=True)
    validation_path.write_text(json.dumps(report, indent=2, sort_keys=True) + "\n", encoding="utf-8")

    deliverables = [path for path in [video, contact_sheet, state_hash, validation_path, *frames]
                    if path.is_relative_to(out_dir) and path.is_file()]
    for _ in range(4):
        total_bytes = sum(path.stat().st_size for path in deliverables)
        report["checks"]["artifactBytes"] = total_bytes
        if total_bytes > 50_000_000 and "artifact set exceeds the 50 MB budget" not in errors:
            errors.append("artifact set exceeds the 50 MB budget")
            report["errors"] = errors
            report["pass"] = False
        validation_path.write_text(json.dumps(report, indent=2, sort_keys=True) + "\n", encoding="utf-8")
        final_total = sum(path.stat().st_size for path in deliverables)
        if final_total == total_bytes:
            break
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
            output.write(f"pass={'true' if report['pass'] else 'false'}\n")
    print(json.dumps(report, indent=2, sort_keys=True))
    return 0 if report["pass"] else 1


if __name__ == "__main__":
    sys.exit(main())
