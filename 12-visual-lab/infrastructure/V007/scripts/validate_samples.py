import hashlib
import json
import struct
from pathlib import Path

FRAMES = (0, 89, 90, 150, 209, 210, 300, 359, 360, 449, 450, 451, 599)
ROOT = Path("outputs")

def png_size(path: Path) -> tuple[int, int]:
    header = path.read_bytes()[:24]
    if len(header) < 24 or header[:8] != b"\x89PNG\r\n\x1a\n" or header[12:16] != b"IHDR":
        raise ValueError(f"not a PNG: {path}")
    return struct.unpack(">II", header[16:24])

def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()

def main() -> None:
    report = {}
    for frame in FRAMES:
        name = f"frame-{frame:03d}.png"
        a, b = ROOT / "repeat-a" / name, ROOT / "repeat-b" / name
        if not a.is_file() or not b.is_file():
            raise SystemExit(f"missing repeat still for frame {frame}")
        if png_size(a) != (640, 360) or png_size(b) != (640, 360):
            raise SystemExit(f"wrong PNG size at frame {frame}")
        hash_a, hash_b = digest(a), digest(b)
        if hash_a != hash_b:
            raise SystemExit(f"pixel file hash differs at frame {frame}")
        report[str(frame)] = {"sha256": hash_a, "width": 640, "height": 360, "byteEqual": True}
    destination = ROOT / "repeated-stills.json"
    exact_rest = len({report[str(frame)]["sha256"] for frame in (450, 451, 599)}) == 1
    if not exact_rest:
        raise SystemExit("source raster changed inside the declared rest interval")
    destination.write_text(json.dumps({"schemaVersion": 1, "frames": report, "sourceRasterRest": {"frames": [450, 451, 599], "identicalByteForByte": exact_rest}}, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    print(json.dumps({"count": len(FRAMES), "identicalByteForByte": True, "sourceRasterRestExact": exact_rest, "report": str(destination), "frames": report}, indent=2, sort_keys=True))

if __name__ == "__main__":
    main()
