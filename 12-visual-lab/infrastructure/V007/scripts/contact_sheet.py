import subprocess
import sys
from pathlib import Path

FRAMES = (0, 89, 90, 150, 209, 210, 300, 359, 360, 449, 450, 599)
NAMES = ("v007-v0-signal-form.mp4", "v007-v1-low-concurrency.mp4", "v007-v2-contours.mp4")

def main() -> None:
    out = Path(sys.argv[1] if len(sys.argv) > 1 else "outputs")
    videos = [out / name for name in NAMES]
    missing = [str(path) for path in videos if not path.is_file()]
    if missing:
        raise SystemExit(f"missing videos: {missing}")
    expression = "+".join(f"eq(n,{frame})" for frame in FRAMES)
    filter_graph = ";".join(f"[{i}:v]select='{expression}',scale=160:90,tile=4x3[v{i}]" for i in range(3)) + ";[v0][v1][v2]hstack=inputs=3[out]"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(videos[0]), "-i", str(videos[1]), "-i", str(videos[2]), "-filter_complex", filter_graph, "-map", "[out]", "-frames:v", "1", "-update", "1", str(out / "v007-contact-sheet.jpg")], check=True, timeout=120)
    print(f"wrote {out / 'v007-contact-sheet.jpg'}; each column is a variant, rows map to {FRAMES}")

if __name__ == "__main__":
    main()
