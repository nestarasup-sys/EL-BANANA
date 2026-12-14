"""Acquire the already-pinned official Inter 4.1 release into ignored V008 paths."""
import hashlib
import io
import json
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "font-cache" / "Inter-4.1.zip"
FONT = ROOT / "public" / "fonts" / "InterVariable.ttf"
URL = "https://github.com/rsms/inter/releases/download/v4.1/Inter-4.1.zip"
ARCHIVE_SHA = "9883fdd4a49d4fb66bd8177ba6625ef9a64aa45899767dde3d36aa425756b11e"
FONT_SHA = "4989b125924991b90d05b2d16e0e388c48f7d5bb8b30539bbf9c755278d0ccaf"
MAX_ARCHIVE = 40_000_000
MAX_FONT = 10_000_000


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def main() -> None:
    if ARCHIVE.is_symlink() or FONT.is_symlink():
        raise SystemExit("refusing symlink font path")
    ARCHIVE.parent.mkdir(parents=True, exist_ok=True)
    FONT.parent.mkdir(parents=True, exist_ok=True)
    if ARCHIVE.exists():
        archive = ARCHIVE.read_bytes()
    else:
        request = urllib.request.Request(URL, headers={"User-Agent": "EL-BANANA-V008-lab"})
        with urllib.request.urlopen(request, timeout=45) as response:
            if response.status != 200:
                raise SystemExit(f"official font release HTTP {response.status}")
            data = response.read(MAX_ARCHIVE + 1)
        if len(data) > MAX_ARCHIVE:
            raise SystemExit("official font archive exceeds declared limit")
        archive = data
        ARCHIVE.write_bytes(archive)
    if len(archive) > MAX_ARCHIVE or sha256(archive) != ARCHIVE_SHA:
        raise SystemExit("official Inter archive hash/size gate failed")
    with zipfile.ZipFile(io.BytesIO(archive)) as bundle:
        members = [entry for entry in bundle.infolist() if not entry.is_dir() and Path(entry.filename).name == "InterVariable.ttf"]
        if len(members) != 1 or members[0].file_size <= 0 or members[0].file_size > MAX_FONT:
            raise SystemExit("official Inter font member is absent, ambiguous, or oversized")
        member = members[0]
        # Reject archive entries with special file mode bits; only bytes are extracted.
        mode = (member.external_attr >> 16) & 0o170000
        if mode not in (0, 0o100000):
            raise SystemExit("unexpected non-regular archive member")
        font = bundle.read(member)
    if not font.startswith(b"\x00\x01\x00\x00") or sha256(font) != FONT_SHA:
        raise SystemExit("official Inter font hash/signature gate failed")
    FONT.write_bytes(font)
    print(json.dumps({
        "status": "verified-official-release-by-pinned-hashes",
        "version": "Inter 4.1",
        "source": URL,
        "license": "SIL Open Font License 1.1",
        "archiveBytes": len(archive),
        "archiveSha256": sha256(archive),
        "fontBytes": len(font),
        "fontSha256": sha256(font),
        "assetCommitted": False,
    }, indent=2))


if __name__ == "__main__":
    main()
