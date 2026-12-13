"""Enforce a small allowlist and byte ceiling before a proposed CI upload."""
from __future__ import annotations

import argparse
from pathlib import Path


ALLOWLIST = {"environment.json", "fixture-validation.json"}
MAX_BYTES = 50_000_000


def validate_bundle(directory: Path, max_bytes: int = MAX_BYTES) -> dict:
    if not directory.is_dir():
        return {"status": "fail", "totalBytes": 0, "unexpected": [], "missing": sorted(ALLOWLIST), "symlinks": [], "reason": "directory_missing"}
    entries = list(directory.iterdir())
    files = [p for p in entries if p.is_file() and not p.is_symlink()]
    unexpected = sorted(p.name for p in entries if p.name not in ALLOWLIST)
    symlinks = sorted(p.name for p in entries if p.is_symlink())
    total = sum(p.stat().st_size for p in files)
    missing = sorted(name for name in ALLOWLIST if not (directory / name).is_file() or (directory / name).is_symlink())
    status = "pass" if not unexpected and not symlinks and not missing and total <= max_bytes else "fail"
    return {
        "status": status,
        "totalBytes": total,
        "maxBytes": max_bytes,
        "unexpected": unexpected,
        "missing": missing,
        "symlinks": symlinks,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    report = validate_bundle(args.directory)
    print(f"status={report['status']} total_bytes={report['totalBytes']} max_bytes={report['maxBytes']}")
    for key in ("unexpected", "missing", "symlinks"):
        if report[key]:
            print(key + "=" + ",".join(report[key]))
    return 0 if report["status"] == "pass" else 1


if __name__ == "__main__":
    raise SystemExit(main())
