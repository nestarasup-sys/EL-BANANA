"""Run the authorized, bounded FFmpeg/ffprobe smoke if existing tools permit it.

Uses FFV1 + PCM in a temporary Matroska file to avoid relying on H.264/AAC.
It does not install packages, use network inputs, or keep a media artifact.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
import subprocess
import tempfile
from datetime import datetime, timezone
from pathlib import Path


TIMEOUT_SECONDS = 120
MAX_SCRATCH_BYTES = 100_000_000
MAX_OUTPUT_BYTES = 90_000_000


def run(command: list[str], timeout: int = TIMEOUT_SECONDS, capture: bool = True):
    return subprocess.run(
        command,
        capture_output=capture,
        text=True,
        timeout=timeout,
        check=False,
    )


def command_record(name: str, args: list[str], code: int, output: str = "") -> dict:
    safe_args = ["<scratch>/smoke.mkv" if str(a).endswith("smoke.mkv") else a for a in args]
    safe_output = output[:4000]
    safe_output = re.sub(r"(?i)[A-Z]:\\Users\\[^\\\s]+", "<user-home>", safe_output)
    safe_output = re.sub(r"(?i)/(?:home|Users)/[^/\s]+", "<user-home>", safe_output)
    return {"tool": name, "argv": [name, *safe_args], "exitCode": code, "output": safe_output.strip()}


def not_run(reason: str, details: dict | None = None) -> dict:
    return {
        "status": "not_run",
        "capturedAtUtc": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "reason": reason,
        "limits": {
            "timeoutSecondsPerProcess": TIMEOUT_SECONDS,
            "width": 640,
            "height": 360,
            "durationSeconds": 2,
            "fps": 30,
            "workers": 1,
            "scratchMaxBytes": MAX_SCRATCH_BYTES,
        },
        "commands": [],
        "details": details or {},
    }


def run_smoke() -> dict:
    ffmpeg, ffprobe = shutil.which("ffmpeg"), shutil.which("ffprobe")
    if not ffmpeg or not ffprobe:
        missing = [name for name, path in (("ffmpeg", ffmpeg), ("ffprobe", ffprobe)) if not path]
        return not_run("existing FFmpeg and ffprobe are both required", {"missing": missing})

    commands = []
    try:
        version = run([ffmpeg, "-version"])
        buildconf = run([ffmpeg, "-buildconf"])
        licence = run([ffmpeg, "-L"])
        encoders = run([ffmpeg, "-hide_banner", "-encoders"])
    except (OSError, subprocess.TimeoutExpired) as exc:
        return not_run("could not inspect the pre-existing FFmpeg build", {"errorType": type(exc).__name__})
    commands.extend([
        command_record("ffmpeg", ["-version"], version.returncode, version.stdout + version.stderr),
        command_record("ffmpeg", ["-buildconf"], buildconf.returncode, buildconf.stdout + buildconf.stderr),
        command_record("ffmpeg", ["-L"], licence.returncode, licence.stdout + licence.stderr),
        command_record("ffmpeg", ["-hide_banner", "-encoders"], encoders.returncode, "FFV1 presence checked"),
    ])
    config = buildconf.stdout + buildconf.stderr
    license_text = licence.stdout + licence.stderr
    version_text = version.stdout + version.stderr
    flags = {
        "gpl": "--enable-gpl" in config,
        "nonfree": "--enable-nonfree" in config,
        "libx264": "--enable-libx264" in config,
    }
    ffv1_available = any(re.search(r"\bffv1\b", line) for line in (encoders.stdout + encoders.stderr).splitlines())
    if any(c.returncode != 0 for c in (version, buildconf, licence, encoders)):
        return not_run("preflight inspection of the installed FFmpeg build failed", {
            "commands": commands,
            "buildFlags": flags,
            "versionLine": version_text.splitlines()[0] if version_text else None,
        })
    if flags["nonfree"]:
        return not_run("FFmpeg build enables nonfree components; smoke withheld", {
            "commands": commands,
            "buildFlags": flags,
        })
    if not ffv1_available:
        return not_run("the pre-existing FFmpeg build does not expose FFV1", {
            "commands": commands,
            "buildFlags": flags,
        })
    if not re.search(r"GNU (Lesser|General) Public License", license_text, re.I):
        return not_run("FFmpeg license probe did not identify an LGPL/GPL build", {
            "commands": commands,
            "buildFlags": flags,
        })

    license_kind = "GPL" if re.search(r"GNU General Public License", license_text, re.I) else "LGPL"
    version_line = version_text.splitlines()[0] if version_text else None
    scratch = None
    try:
        with tempfile.TemporaryDirectory(prefix="elbanana-v001-smoke-") as temp_dir:
            scratch = Path(temp_dir)
            video = scratch / "smoke.mkv"
            video_filter = (
                "color=c=0x101820:s=640x360:r=30:d=2,"
                "drawbox=x=40:y=50:w=220:h=140:color=0xf4d35e:t=fill,"
                "drawbox=x=370:y=160:w=180:h=150:color=0x37b6a0:t=fill"
            )
            encode_args = [
                "-hide_banner", "-v", "error", "-nostdin", "-y", "-filter_threads", "1", "-filter_complex_threads", "1",
                "-f", "lavfi", "-i", video_filter,
                "-f", "lavfi", "-i", "sine=frequency=440:sample_rate=48000:duration=2",
                "-map", "0:v:0", "-map", "1:a:0",
                "-fps_mode", "cfr", "-frames:v", "60", "-t", "2",
                "-c:v", "ffv1", "-level", "3", "-pix_fmt", "yuv420p", "-threads", "1",
                "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "1",
                "-fs", str(MAX_OUTPUT_BYTES), "-f", "matroska", str(video),
            ]
            try:
                encoded = run([ffmpeg, *encode_args])
            except subprocess.TimeoutExpired:
                return {
                    **not_run("FFmpeg encoding exceeded the 120-second per-process limit"),
                    "status": "fail",
                    "commands": commands + [command_record("ffmpeg", encode_args, -1)],
                    "buildFlags": flags,
                    "ffmpegVersion": version_line,
                    "licenseClass": license_kind,
                }
            commands.append(command_record("ffmpeg", encode_args, encoded.returncode, encoded.stderr))
            if encoded.returncode != 0 or not video.is_file():
                return {
                    "status": "fail", "capturedAtUtc": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
                    "reason": "FFmpeg synthetic encode returned a failure",
                    "commands": commands, "buildFlags": flags, "ffmpegVersion": version_line,
                    "licenseClass": license_kind,
                }
            artifact_bytes = video.stat().st_size
            if artifact_bytes > MAX_OUTPUT_BYTES:
                return {
                    "status": "fail", "reason": "encoded file exceeded the explicit output cap",
                    "commands": commands, "artifactBytes": artifact_bytes,
                }

            probe_args = [
                "-v", "error", "-threads", "1", "-count_frames", "-show_entries",
                "stream=index,codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,nb_read_frames,sample_rate,channels,duration",
                "-show_entries", "format=duration,size", "-of", "json", str(video),
            ]
            try:
                probed = run([ffprobe, *probe_args])
            except subprocess.TimeoutExpired:
                return {"status": "fail", "reason": "ffprobe exceeded the 120-second per-process limit", "commands": commands}
            commands.append(command_record("ffprobe", probe_args, probed.returncode, probed.stderr))
            if probed.returncode != 0:
                return {"status": "fail", "reason": "ffprobe failed to inspect the encoded smoke", "commands": commands}
            try:
                media = json.loads(probed.stdout)
            except ValueError:
                return {"status": "fail", "reason": "ffprobe returned invalid JSON", "commands": commands}

            decode_args = ["-hide_banner", "-v", "error", "-nostdin", "-threads", "1", "-i", str(video), "-map", "0:v:0", "-f", "framemd5", "-"]
            try:
                decoded = run([ffmpeg, *decode_args])
            except subprocess.TimeoutExpired:
                return {"status": "fail", "reason": "decoded-frame verification exceeded the 120-second limit", "commands": commands}
            commands.append(command_record("ffmpeg", decode_args, decoded.returncode, "Decoded frame hashes checked"))
            frame_lines = [line for line in decoded.stdout.splitlines() if line.strip() and not line.lstrip().startswith("#")]
            streams = media.get("streams", [])
            video_stream = next((s for s in streams if s.get("codec_type") == "video"), {})
            audio_stream = next((s for s in streams if s.get("codec_type") == "audio"), {})
            media_format = media.get("format", {})
            duration = float(media_format.get("duration", 0))
            checks = {
                "videoCodecIsFfv1": video_stream.get("codec_name") == "ffv1",
                "dimensionsAre640x360": (video_stream.get("width"), video_stream.get("height")) == (640, 360),
                "frameRateIs30Cfr": video_stream.get("r_frame_rate") == "30/1" and video_stream.get("avg_frame_rate") == "30/1",
                "ffprobeCounts60Frames": str(video_stream.get("nb_read_frames")) == "60",
                "decoded60FrameHashes": decoded.returncode == 0 and len(frame_lines) == 60,
                "durationIsTwoSeconds": abs(duration - 2.0) < 0.001,
                "audioIsMono48KhzPcm": audio_stream.get("codec_name") == "pcm_s16le" and audio_stream.get("sample_rate") == "48000" and audio_stream.get("channels") == 1,
            }
            tree_bytes = sum(p.stat().st_size for p in scratch.rglob("*") if p.is_file())
            video_hash = hashlib.sha256(video.read_bytes()).hexdigest()
            framemd5_hash = hashlib.sha256(decoded.stdout.encode("utf-8")).hexdigest()
            return {
                "status": "pass" if all(checks.values()) and tree_bytes <= MAX_SCRATCH_BYTES else "fail",
                "capturedAtUtc": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
                "reason": None if all(checks.values()) and tree_bytes <= MAX_SCRATCH_BYTES else "one or more smoke checks failed",
                "limits": {
                    "timeoutSecondsPerProcess": TIMEOUT_SECONDS,
                    "width": 640, "height": 360, "durationSeconds": 2, "fps": 30,
                    "workers": 1, "scratchMaxBytes": MAX_SCRATCH_BYTES,
                },
                "ffmpegVersion": version_line,
                "licenseClass": license_kind,
                "buildFlags": flags,
                "encoder": "FFV1 (Matroska output; no H.264/AAC dependency)",
                "checks": checks,
                "ffprobe": {
                    "video": {k: video_stream.get(k) for k in ("codec_name", "width", "height", "r_frame_rate", "avg_frame_rate", "nb_read_frames")},
                    "audio": {k: audio_stream.get(k) for k in ("codec_name", "sample_rate", "channels", "duration")},
                    "containerDurationSeconds": duration,
                    "containerBytes": int(media_format.get("size", artifact_bytes)),
                    "decodedFrameHashLines": len(frame_lines),
                },
                "scratchBytesObserved": tree_bytes,
                "artifactBytesBeforeCleanup": artifact_bytes,
                "artifactSha256BeforeCleanup": video_hash,
                "decodedFrameHashSha256": framemd5_hash,
                "commands": commands,
                "limitations": [
                    "This smoke checks only the installed FFmpeg/ffprobe CLI with synthetic input, not an engine, artistic quality, benchmark performance, MP4/H.264/AAC delivery, or cross-machine determinism.",
                    "The local full build reports GPL and libx264 enabled; the smoke selects FFV1 + PCM and does not redistribute the executable or output.",
                    "The exact downloaded binary provenance and binary checksum were not independently established.",
                ],
            }
    except (OSError, ValueError, KeyError, TypeError) as exc:
        return {
            "status": "fail",
            "capturedAtUtc": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
            "reason": type(exc).__name__,
            "commands": commands,
            "ffmpegVersion": version_line,
            "licenseClass": license_kind,
            "buildFlags": flags,
        }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--report", type=Path, help="optional JSON report path")
    args = parser.parse_args()
    result = run_smoke()
    text = json.dumps(result, ensure_ascii=False, indent=2) + "\n"
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(text, encoding="utf-8")
    print(text, end="")
    return 0 if result["status"] in ("pass", "not_run") else 1


if __name__ == "__main__":
    raise SystemExit(main())
