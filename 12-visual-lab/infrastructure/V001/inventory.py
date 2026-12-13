"""Sanitized, read-only runtime inventory for EL-BANANA V001.

Standard library only. It never reads the process environment wholesale,
contacts the network, installs packages, or records executable paths.
"""
from __future__ import annotations

import argparse
import ctypes
import json
import os
import platform
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path


ROOT = Path(__file__).resolve().parents[3]
USER_HOME = str(Path.home())
REPO_PATH = str(ROOT)


def sanitize(value: str) -> str:
    """Remove likely local paths and usernames from captured command output."""
    text = value.replace(REPO_PATH, "<workspace>")
    if USER_HOME:
        text = text.replace(USER_HOME, "<user-home>")
    username = os.environ.get("USERNAME") or os.environ.get("USER")
    if username and len(username) >= 3:
        text = re.sub(re.escape(username), "<user>", text, flags=re.IGNORECASE)
    text = re.sub(r"(?i)[A-Z]:\\Users\\[^\\\s]+", r"<user-home>", text)
    text = re.sub(r"(?i)/(?:home|Users)/[^/\s]+", r"<user-home>", text)
    return text.strip()


def probe(command: list[str], timeout: int = 8) -> dict:
    try:
        result = subprocess.run(
            command, capture_output=True, text=True, timeout=timeout, check=False
        )
        output = result.stdout + result.stderr
        return {
            "status": "available" if result.returncode == 0 else "probe_failed",
            "exitCode": result.returncode,
            "output": sanitize(output)[:12000],
        }
    except FileNotFoundError:
        return {"status": "not_available", "exitCode": None, "output": ""}
    except subprocess.TimeoutExpired:
        return {"status": "timeout", "exitCode": None, "output": "probe exceeded 8 seconds"}
    except OSError as exc:
        return {"status": "probe_error", "exitCode": None, "output": sanitize(str(exc))}


def find_executable(names: list[str], windows_paths: list[Path] | None = None) -> str | None:
    for name in names:
        found = shutil.which(name)
        if found:
            return found
    for candidate in windows_paths or []:
        if candidate.is_file():
            return str(candidate)
    return None


def memory_bytes() -> dict:
    if os.name == "nt":
        class MEMORYSTATUSEX(ctypes.Structure):
            _fields_ = [
                ("dwLength", ctypes.c_ulong),
                ("dwMemoryLoad", ctypes.c_ulong),
                ("ullTotalPhys", ctypes.c_ulonglong),
                ("ullAvailPhys", ctypes.c_ulonglong),
                ("ullTotalPageFile", ctypes.c_ulonglong),
                ("ullAvailPageFile", ctypes.c_ulonglong),
                ("ullTotalVirtual", ctypes.c_ulonglong),
                ("ullAvailVirtual", ctypes.c_ulonglong),
                ("ullAvailExtendedVirtual", ctypes.c_ulonglong),
            ]

        status = MEMORYSTATUSEX()
        status.dwLength = ctypes.sizeof(MEMORYSTATUSEX)
        try:
            ok = ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(status))
            if ok:
                return {
                    "status": "measured",
                    "totalBytes": int(status.ullTotalPhys),
                    "availableBytes": int(status.ullAvailPhys),
                    "source": "Windows GlobalMemoryStatusEx",
                }
        except (AttributeError, OSError):
            pass
        return {"status": "unavailable", "totalBytes": None, "availableBytes": None}

    try:
        values = {}
        for line in Path("/proc/meminfo").read_text(encoding="ascii").splitlines():
            key, raw = line.split(":", 1)
            values[key] = int(raw.strip().split()[0]) * 1024
        return {
            "status": "measured",
            "totalBytes": values.get("MemTotal"),
            "availableBytes": values.get("MemAvailable"),
            "source": "/proc/meminfo",
        }
    except (OSError, ValueError, IndexError):
        return {"status": "unavailable", "totalBytes": None, "availableBytes": None}


def cgroup_limits() -> dict:
    if not sys.platform.startswith("linux"):
        return {"status": "not_applicable", "cpu": None, "memoryBytes": None, "pids": None}
    candidates = {
        "cpu": Path("/sys/fs/cgroup/cpu.max"),
        "memory": Path("/sys/fs/cgroup/memory.max"),
        "pids": Path("/sys/fs/cgroup/pids.max"),
    }
    raw = {}
    for name, path in candidates.items():
        try:
            raw[name] = path.read_text(encoding="ascii").strip()
        except OSError:
            raw[name] = None
    cpu = None
    if raw["cpu"]:
        quota, period = raw["cpu"].split()
        if quota != "max" and int(period) > 0:
            cpu = round(int(quota) / int(period), 3)
    return {
        "status": "read_best_effort",
        "cpu": cpu,
        "memoryBytes": int(raw["memory"]) if raw["memory"] and raw["memory"].isdigit() else None,
        "pids": int(raw["pids"]) if raw["pids"] and raw["pids"].isdigit() else None,
    }


def is_admin() -> bool | None:
    if os.name == "nt":
        try:
            return bool(ctypes.windll.shell32.IsUserAnAdmin())
        except (AttributeError, OSError):
            return None
    try:
        return os.geteuid() == 0
    except AttributeError:
        return None


def discover() -> dict:
    programs = []
    definitions = [
        ("git", ["git"], ["--version"]),
        ("gh", ["gh"], ["--version"]),
        ("node", ["node"], ["--version"]),
        ("docker", ["docker"], ["--version"]),
        ("podman", ["podman"], ["--version"]),
        ("powershell", ["pwsh", "powershell"], ["-NoProfile", "-Command", "$PSVersionTable.PSVersion.ToString()"]),
        ("ffmpeg", ["ffmpeg"], ["-version"]),
        ("ffprobe", ["ffprobe"], ["-version"]),
        ("chromium", ["chromium", "chromium-browser"], ["--version"]),
        ("chrome", ["chrome", "google-chrome"], ["--version"]),
        ("edge", ["msedge"], ["--version"]),
        ("firefox", ["firefox"], ["--version"]),
        ("nvidia-smi", ["nvidia-smi"], ["--query-gpu=name", "--format=csv,noheader"]),
    ]
    program_files = [Path(os.environ.get(k, "")) for k in ("ProgramFiles", "ProgramFiles(x86)") if os.environ.get(k)]
    browser_paths = {
        "chrome": [p / "Google/Chrome/Application/chrome.exe" for p in program_files],
        "edge": [p / "Microsoft/Edge/Application/msedge.exe" for p in program_files],
        "firefox": [p / "Mozilla Firefox/firefox.exe" for p in program_files],
    }
    for name, names, args in definitions:
        executable = find_executable(names, browser_paths.get(name))
        if executable is None:
            programs.append({"name": name, "status": "not_available", "command": [names[0]], "exitCode": None, "version": None})
            continue
        result = probe([executable, *args])
        lines = result["output"].splitlines()
        version = lines[0] if lines else None
        item = {
            "name": name,
            "status": result["status"],
            "command": [names[0], *args],
            "exitCode": result["exitCode"],
            "version": version,
        }
        if name == "ffmpeg" and result["status"] == "available":
            build = probe([executable, "-buildconf"])
            license_info = probe([executable, "-L"])
            build_text = build["output"]
            licence_lines = [
                line.strip() for line in license_info["output"].splitlines()
                if re.search(r"GNU (Lesser|General) Public License|nonfree|redistribut", line, re.I)
            ][:8]
            item["build"] = {
                "buildConfExitCode": build["exitCode"],
                "buildConfigurationFlags": sorted(set(re.findall(r"--(?:enable|disable)-[A-Za-z0-9_-]+(?:=[A-Za-z0-9_.+-]+)?", build_text))),
                "flags": {
                    key: f"--enable-{key}" in build_text
                    for key in ("gpl", "nonfree", "libx264", "libfdk-aac")
                },
                "licenseLines": licence_lines,
                "licenseProbeExitCode": license_info["exitCode"],
            }
        programs.append(item)

    try:
        usage = shutil.disk_usage(ROOT)
        disk = {"status": "measured", "totalBytes": usage.total, "availableBytes": usage.free}
    except OSError:
        disk = {"status": "unavailable", "totalBytes": None, "availableBytes": None}

    git_exe = shutil.which("git")
    commit = probe([git_exe, "-C", str(ROOT), "rev-parse", "HEAD"]) if git_exe else {"status": "not_available", "output": ""}
    branch = probe([git_exe, "-C", str(ROOT), "branch", "--show-current"]) if git_exe else {"status": "not_available", "output": ""}
    cpu_model = platform.processor() or None
    gpu = next((p for p in programs if p["name"] == "nvidia-smi"), None)
    gpu_result = {
        "status": "not_detected" if not gpu or gpu["status"] == "not_available" else gpu["status"],
        "description": gpu.get("version") if gpu and gpu.get("status") == "available" else None,
        "probeCommand": "nvidia-smi --query-gpu=name --format=csv,noheader",
    }
    admin = is_admin()
    shell_tool = next((p for p in programs if p["name"] == "powershell"), None)
    shell_version = shell_tool.get("version") if shell_tool and shell_tool.get("status") == "available" else "PowerShell version not available to inventory"
    return {
        "status": "measured",
        "capturedAtUtc": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "revisionAtCapture": (commit.get("output") or "").strip() or None,
        "branchAtCapture": (branch.get("output") or "").strip() or None,
        "workingTreeState": "may contain V001 work in progress; this is an inventory snapshot, not a clean-checkout assertion",
        "environment": {
            "osFamily": platform.system(),
            "osVersion": platform.release(),
            "architecture": platform.machine(),
            "pythonRuntime": platform.python_version(),
            "shell": shell_version,
            "cpu": {"logicalThreads": os.cpu_count(), "model": cpu_model, "physicalCores": None},
            "memory": memory_bytes(),
            "diskForWorkspaceVolume": disk,
            "gpu": gpu_result,
        },
        "tools": programs,
        "executionBoundary": {
            "adminOrRoot": admin,
            "sandbox": "not independently verified by this inventory",
            "network": "not probed; this script makes no network requests",
            "cgroupLimits": cgroup_limits(),
            "runner": "local task environment; no equivalence to a future CI runner is inferred",
        },
        "smokeLimits": {
            "timeoutSecondsPerProcess": 120,
            "width": 640,
            "height": 360,
            "durationSeconds": 2,
            "fps": 30,
            "workers": 1,
            "scratchMaxBytes": 100000000,
        },
        "privacy": "No hostname, username, environment dump, executable path, IP, token, or credential is recorded.",
        "limitations": [
            "CPU model may be unavailable and physical core count is not queried.",
            "GPU detection is best-effort through nvidia-smi only; absence does not prove absence of a GPU.",
            "Disk availability is measured for the workspace volume, not a separate temporary directory.",
            "Windows sandbox/job-object resource limits and general egress are not independently verified.",
        ],
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, help="optional JSON destination; omitted means stdout only")
    args = parser.parse_args()
    data = discover()
    serialized = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(serialized, encoding="utf-8")
    print(serialized, end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
