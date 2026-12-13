#!/usr/bin/env python3
"""Fail-closed validation and manifest generation for a V004 CI render."""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import stat
import os
from pathlib import Path
import subprocess
import sys

EXPECTED_FILES = {
    "v004-motion.mp4",
    "contact-sheet.png",
    "frames/frame-001.png",
    "frames/frame-002.png",
    "frames/frame-003.png",
    "state-hash.json",
}
VIDEO_LIMIT = 25_000_000
ARTIFACT_LIMIT = 50_000_000
EXPECTED = {"width": 640, "height": 360, "fps": 30, "frames": 360, "duration": 12.0}


class ValidationError(RuntimeError):
    pass


def _run(command: list[str]) -> subprocess.CompletedProcess[str]:
    result = subprocess.run(command, capture_output=True, text=True, check=False)
    if result.returncode != 0:
        raise ValidationError(f"command failed ({result.returncode}): {command[0]}\n{result.stderr[-2000:]}")
    return result


def _hash(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _safe_files(root: Path) -> dict[str, Path]:
    if root.is_symlink() or not root.is_dir():
        raise ValidationError("output root must be an existing, non-symlink directory")
    found: dict[str, Path] = {}
    for path in root.rglob("*"):
        rel = path.relative_to(root).as_posix()
        if path.is_symlink():
            raise ValidationError(f"symlink output is forbidden: {rel}")
        if path.is_dir() and rel != "frames":
            raise ValidationError(f"unexpected artifact directory: {rel}")
        if not path.is_dir():
            if not stat.S_ISREG(path.lstat().st_mode):
                raise ValidationError(f"non-regular output: {rel}")
            found[rel] = path
    expected = EXPECTED_FILES | {"manifest.json"}
    unexpected = sorted(set(found) - expected)
    missing = sorted(EXPECTED_FILES - set(found))
    if unexpected:
        raise ValidationError(f"unexpected artifact paths: {unexpected}")
    if missing:
        raise ValidationError(f"missing required outputs: {missing}")
    return found


def validate(out_dir: Path, ffprobe: str = "ffprobe", ffmpeg: str = "ffmpeg") -> dict:
    if out_dir.is_symlink():
        raise ValidationError("output root must not be a symlink")
    root = out_dir.resolve(strict=True)
    files = _safe_files(root)
    video = files["v004-motion.mp4"]
    if video.stat().st_size <= 0 or video.stat().st_size > VIDEO_LIMIT:
        raise ValidationError(f"video must be non-empty and <= {VIDEO_LIMIT} bytes")

    probe = _run([
        ffprobe, "-v", "error", "-count_frames",
        "-show_entries", "stream=codec_type,width,height,avg_frame_rate,nb_frames,nb_read_frames",
        "-show_entries", "format=duration", "-of", "json", str(video),
    ])
    try:
        info = json.loads(probe.stdout)
        video_streams = [s for s in info["streams"] if s["codec_type"] == "video"]
        if len(video_streams) != 1:
            raise ValueError(f"expected one video stream, got {len(video_streams)}")
        if any(s["codec_type"] == "audio" for s in info["streams"]):
            raise ValueError("audio streams are not part of V004")
        stream = video_streams[0]
        duration = float(info["format"]["duration"])
        count = int(stream["nb_read_frames"])
        rate_n, rate_d = (int(x) for x in stream["avg_frame_rate"].split("/"))
        fps = rate_n / rate_d
    except (ValueError, KeyError, StopIteration, TypeError, ZeroDivisionError) as exc:
        raise ValidationError(f"ffprobe metadata is incomplete or invalid: {exc}") from None

    if (stream["width"], stream["height"]) != (EXPECTED["width"], EXPECTED["height"]):
        raise ValidationError(f"expected 640x360, got {stream['width']}x{stream['height']}")
    if fps != EXPECTED["fps"]:
        raise ValidationError(f"expected 30 fps, got {fps}")
    if count != EXPECTED["frames"]:
        raise ValidationError(f"expected 360 decoded frames, got {count}")
    if not math.isfinite(duration) or abs(duration - EXPECTED["duration"]) > (1 / EXPECTED["fps"]):
        raise ValidationError(f"expected 12 seconds within one frame, got {duration}")

    _run([ffmpeg, "-v", "error", "-xerror", "-nostdin", "-i", str(video), "-f", "null", "-"])
    for relative in sorted(EXPECTED_FILES - {"v004-motion.mp4", "state-hash.json"}):
        _run([ffmpeg, "-v", "error", "-i", str(files[relative]), "-f", "null", "-"])

    try:
        state_hash = json.loads(files["state-hash.json"].read_text(encoding="utf-8"))
        digest = state_hash.get("timelineStateSha256")
        if (state_hash.get("stateOnly") is not True or state_hash.get("frameCount") != EXPECTED["frames"]
                or not isinstance(digest, str) or len(digest) != 64 or any(c not in "0123456789abcdef" for c in digest)):
            raise ValueError("state-hash metadata does not describe 360 pure states")
    except (json.JSONDecodeError, OSError, AttributeError, ValueError) as exc:
        raise ValidationError(f"invalid state hash record: {exc}") from None

    media_hashes = {name: _hash(path) for name, path in sorted(files.items()) if name != "manifest.json"}
    manifest = {
        "schemaVersion": 1,
        "mission": "V004",
        "composition": "V004Motion",
        "validation": "passed",
        "width": EXPECTED["width"],
        "height": EXPECTED["height"],
        "fps": EXPECTED["fps"],
        "expectedFrames": EXPECTED["frames"],
        "decodedFrames": count,
        "durationSeconds": duration,
        "videoBytes": video.stat().st_size,
        "videoSha256": media_hashes["v004-motion.mp4"],
        "stateSha256": state_hash["timelineStateSha256"],
        "pixelSha256": None,
        "pixelHashStatus": "not_computed",
        "fileSha256": media_hashes,
    }
    manifest_path = root / "manifest.json"
    if manifest_path.is_symlink():
        raise ValidationError("manifest output must not be a symlink")
    manifest_bytes = (json.dumps(manifest, indent=2, sort_keys=True) + "\n").encode("utf-8")
    total = sum(path.stat().st_size for name, path in files.items() if name != "manifest.json") + len(manifest_bytes)
    if total > ARTIFACT_LIMIT:
        raise ValidationError(f"artifact payload {total} exceeds {ARTIFACT_LIMIT} bytes")
    manifest_path.write_bytes(manifest_bytes)
    return {"manifest": manifest, "artifactBytes": total, "files": sorted([*media_hashes, "manifest.json"])}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out-dir", type=Path, required=True)
    parser.add_argument("--ffprobe", default="ffprobe")
    parser.add_argument("--ffmpeg", default="ffmpeg")
    args = parser.parse_args()
    try:
        result = validate(args.out_dir, args.ffprobe, args.ffmpeg)
        output = os.environ.get("GITHUB_OUTPUT")
        if output:
            with open(output, "a", encoding="utf-8") as stream:
                stream.write("pass=true\n")
                stream.write(f"artifact-bytes={result['artifactBytes']}\n")
        print(json.dumps(result, indent=2))
        return 0
    except (ValidationError, OSError) as exc:
        print(f"VALIDATION_FAILED: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
