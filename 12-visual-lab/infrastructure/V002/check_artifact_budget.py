"""Fail-closed allowlist and size validator for the inactive V002 CI proposal."""
from pathlib import Path
import argparse
import stat
import sys

ALLOWLIST = {"environment.json", "fixture-validation.json"}
MAX_BYTES = 50_000_000


def upload_allowed(validation_outcome: str | None, budget_outcome: str | None, prior_steps_success: bool) -> bool:
    """Model the proposal guard; missing, skipped, and failed steps deny upload."""
    return prior_steps_success and validation_outcome == "success" and budget_outcome == "success"


def validate_bundle(directory: Path, max_bytes: int = MAX_BYTES) -> dict:
    if not directory.exists() or not directory.is_dir() or directory.is_symlink():
        return {"status": "fail", "reason": "directory_missing_or_invalid", "totalBytes": 0}
    entries = list(directory.iterdir())
    unexpected, symlinks, non_regular = [], [], []
    total = 0
    present = set()
    for path in entries:
        try:
            mode = path.lstat().st_mode
        except OSError:
            non_regular.append(path.name)
            continue
        if stat.S_ISLNK(mode):
            symlinks.append(path.name)
            continue
        if path.name not in ALLOWLIST:
            unexpected.append(path.name)
        if not stat.S_ISREG(mode):
            non_regular.append(path.name)
            continue
        if path.name in ALLOWLIST:
            present.add(path.name)
            total += path.lstat().st_size
    missing = sorted(ALLOWLIST - present)
    passed = not (unexpected or symlinks or non_regular or missing) and total <= max_bytes
    return {"status": "pass" if passed else "fail", "totalBytes": total,
            "maxBytes": max_bytes, "unexpected": sorted(unexpected), "missing": missing,
            "symlinks": sorted(symlinks), "nonRegular": sorted(non_regular)}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    result = validate_bundle(args.directory)
    print(f"status={result['status']} total_bytes={result['totalBytes']} max_bytes={result.get('maxBytes', MAX_BYTES)}")
    for key in ("reason", "unexpected", "missing", "symlinks", "nonRegular"):
        if result.get(key): print(f"{key}={result[key]}")
    return 0 if result["status"] == "pass" else 1


if __name__ == "__main__":
    raise SystemExit(main())
