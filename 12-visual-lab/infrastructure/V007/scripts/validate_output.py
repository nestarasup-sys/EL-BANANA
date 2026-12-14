"""Fail-closed V007 MP4 gate. Only the three named previews can pass to artifacts."""
from __future__ import annotations

import hashlib
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

WIDTH, HEIGHT, FPS, FRAMES = 640, 360, 30, 600
MAX_VIDEO_BYTES, MAX_ARTIFACT_BYTES = 25_000_000, 50_000_000
ALLOWED_VIDEOS = {"v007-v0-signal-form.mp4", "v007-v1-low-concurrency.mp4", "v007-v2-contours.mp4"}

def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()

def allowed_artifact(path: Path, output_dir: Path) -> bool:
    try:
        resolved, parent = path.resolve(), output_dir.resolve()
        return resolved.parent == parent and resolved.name in ALLOWED_VIDEOS | {"v007-contact-sheet.jpg", "validation.json"}
    except OSError:
        return False

def validate_video(path: Path, output_dir: Path) -> dict[str, object]:
    if not allowed_artifact(path, output_dir) or path.name not in ALLOWED_VIDEOS:
        raise ValueError(f"video path is not allowlisted: {path}")
    if not path.is_file() or path.stat().st_size <= 0:
        raise FileNotFoundError(f"missing or empty video: {path.name}")
    if path.stat().st_size > MAX_VIDEO_BYTES:
        raise ValueError(f"video exceeds {MAX_VIDEO_BYTES} byte per-file budget: {path.name}")
    ffprobe, ffmpeg = shutil.which("ffprobe"), shutil.which("ffmpeg")
    if not ffprobe or not ffmpeg:
        raise FileNotFoundError("ffprobe and ffmpeg are required")
    probed = subprocess.run([ffprobe, "-v", "error", "-count_frames", "-show_entries", "format=duration:stream=codec_type,width,height,avg_frame_rate,nb_read_frames", "-of", "json", str(path)], check=True, capture_output=True, text=True, timeout=60)
    media = json.loads(probed.stdout)
    streams = media.get("streams", [])
    videos = [s for s in streams if s.get("codec_type") == "video"]
    audios = [s for s in streams if s.get("codec_type") == "audio"]
    if len(videos) != 1 or audios:
        raise ValueError(f"expected one silent video stream, got video={len(videos)} audio={len(audios)}")
    stream = videos[0]
    expected = (WIDTH, HEIGHT, f"{FPS}/1", str(FRAMES))
    observed = (stream.get("width"), stream.get("height"), stream.get("avg_frame_rate"), stream.get("nb_read_frames"))
    if observed != expected:
        raise ValueError(f"metadata mismatch for {path.name}: expected={expected}, observed={observed}")
    duration = float(media.get("format", {}).get("duration", "nan"))
    if not 19.98 <= duration <= 20.02:
        raise ValueError(f"duration must be 20 seconds: {path.name}={duration}")
    decoded = subprocess.run([ffmpeg, "-v", "error", "-xerror", "-err_detect", "explode", "-i", str(path), "-map", "0:v:0", "-f", "null", "-"], capture_output=True, text=True, timeout=300)
    if decoded.returncode != 0:
        raise ValueError(f"full decode failed for {path.name}: {decoded.stderr[-1000:]}")
    pixel_run = subprocess.run([ffmpeg, "-v", "error", "-i", str(path), "-map", "0:v:0", "-f", "framemd5", "-"], capture_output=True, text=True, timeout=300)
    if pixel_run.returncode != 0:
        raise ValueError(f"decoded-pixel hash failed for {path.name}: {pixel_run.stderr[-1000:]}")
    pixel_hashes = [line.rsplit(",", 1)[-1].strip() for line in pixel_run.stdout.splitlines() if line.strip() and not line.lstrip().startswith("#")]
    if len(pixel_hashes) != FRAMES:
        raise ValueError(f"expected {FRAMES} decoded pixel hashes for {path.name}, got {len(pixel_hashes)}")
    pixel_sequence = hashlib.sha256("\n".join(pixel_hashes).encode("ascii")).hexdigest()
    return {"file": path.name, "bytes": path.stat().st_size, "sha256": sha256(path), "pixelSequenceSha256": pixel_sequence, "rest": {"frames": 150, "firstFrame": 450, "lastFrame": 599, "uniqueDecodedPixelHashes": len(set(pixel_hashes[450:600])), "note": "lossy H.264 decode variation is reported; exact rest is gated by per-frame state and direct PNG raster comparisons"}, "width": WIDTH, "height": HEIGHT, "fps": FPS, "decodedFrames": FRAMES, "durationSeconds": duration, "silent": True}

def main() -> int:
    output_dir = Path(os.environ.get("V007_OUTPUT_DIR", "outputs")).resolve()
    videos: list[dict[str, object]] = []
    errors: list[str] = []
    for name in sorted(ALLOWED_VIDEOS):
        try:
            videos.append(validate_video(output_dir / name, output_dir))
        except (OSError, subprocess.SubprocessError, json.JSONDecodeError, ValueError) as error:
            errors.append(str(error))
    total = sum(int(video["bytes"]) for video in videos)
    if total > MAX_ARTIFACT_BYTES:
        errors.append(f"video artifacts exceed {MAX_ARTIFACT_BYTES} byte total budget")
    sheet = output_dir / "v007-contact-sheet.jpg"
    if not allowed_artifact(sheet, output_dir) or not sheet.is_file() or sheet.stat().st_size <= 0:
        errors.append("missing allowlisted contact sheet")
    else:
        ffprobe = shutil.which("ffprobe")
        if not ffprobe:
            errors.append("ffprobe is required for contact sheet dimensions")
        else:
            sheet_probe = subprocess.run([ffprobe, "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "json", str(sheet)], check=True, capture_output=True, text=True, timeout=30)
            sheet_streams = json.loads(sheet_probe.stdout).get("streams", [])
            if len(sheet_streams) != 1 or (sheet_streams[0].get("width"), sheet_streams[0].get("height")) != (1920, 270):
                errors.append("contact sheet must be a 1920x270 JPEG montage of the three variants")
    artifact_bytes = total + (sheet.stat().st_size if sheet.is_file() else 0)
    if artifact_bytes > MAX_ARTIFACT_BYTES:
        errors.append(f"video and contact-sheet artifacts exceed {MAX_ARTIFACT_BYTES} byte total budget")
    raster_report = output_dir / "repeated-stills.json"
    raster_rest_equal = False
    if not raster_report.is_file():
        errors.append("missing repeated PNG raster report")
    else:
        try:
            raster_data = json.loads(raster_report.read_text(encoding="utf-8"))
            rest_hashes = [raster_data["frames"][str(frame)]["sha256"] for frame in (450, 451, 599)]
            raster_rest_equal = len(set(rest_hashes)) == 1 and all(raster_data["frames"][str(frame)]["byteEqual"] for frame in (450, 451, 599))
            if not raster_rest_equal:
                errors.append("direct PNG rasters at frames 450, 451 and 599 must match byte-for-byte")
        except (KeyError, TypeError, json.JSONDecodeError) as error:
            errors.append(f"invalid repeated PNG raster report: {error}")
    report = {"schemaVersion": 1, "mission": "V007", "valid": not errors, "videos": videos, "sourceRasterRest": {"frames": [450, 451, 599], "identicalByteForByte": raster_rest_equal}, "contactSheetSha256": sha256(sheet) if sheet.is_file() else None, "videoBytesTotal": total, "videoAndContactSheetBytes": artifact_bytes, "artifactByteBudget": MAX_ARTIFACT_BYTES, "errors": errors}
    output_dir.mkdir(parents=True, exist_ok=True)
    (output_dir / "validation.json").write_text(json.dumps(report, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    github_output = os.environ.get("GITHUB_OUTPUT")
    if github_output:
        with open(github_output, "a", encoding="utf-8") as handle:
            handle.write(f"valid={'true' if report['valid'] else 'false'}\n")
    print(json.dumps(report, indent=2, sort_keys=True))
    return 0 if report["valid"] else 1

if __name__ == "__main__":
    sys.exit(main())
