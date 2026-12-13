"""Pure frame-indexed B01 state and procedural SVG serialization (stdlib only)."""
from __future__ import annotations

import json
import hashlib
import math
import xml.etree.ElementTree as ET
from pathlib import Path

W, H, FPS, FRAMES, SCALE = 1920, 1080, 30, 150, 1 / 3
COLORS = ("#f4d35e", "#37b6a0", "#f7f4e9")


def load_fixture(path: Path) -> dict:
    data = json.loads(path.read_text(encoding="utf-8"))
    if data.get("fixtureId") != "B01" or data.get("width") != W or data.get("height") != H:
        raise ValueError("expected canonical B01 dimensions and id")
    if data.get("fps") != FPS or data.get("durationInFrames") != FRAMES or data.get("seed") != 709:
        raise ValueError("unexpected B01 timing or seed")
    return data


def frame_state(fixture: dict, frame: int) -> dict:
    if isinstance(frame, bool) or not isinstance(frame, int) or not 0 <= frame < FRAMES:
        raise ValueError("frame must be an integer in [0, 150)")
    u = frame / (FRAMES - 1)
    e = 3 * u * u - 2 * u * u * u
    layers = fixture["parallaxLayers"]
    morph = fixture["morph"]
    a, b = morph["from"], morph["to"]
    points = [x + (y - x) * e for x, y in zip(a, b)]
    joints = fixture["characterJoints"]
    return {
        "frame": frame, "timeSeconds": frame / FPS, "normalizedFrame": u, "eased": e,
        "parallax": {x["id"]: x["xOffsetAtEndPx"] * e for x in layers},
        "strokeReveal": e,
        "morphPoints": points,
        "joints": [{"id": j["id"], "x": j["x"], "y": j["y"]} for j in joints],
        "scale": SCALE,
    }


def state_sha256(state: dict) -> str:
    """Hash canonical state JSON; this is not a rendered-pixel hash."""
    payload = json.dumps(state, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    return hashlib.sha256(payload).hexdigest()


def _path(points: list[float]) -> str:
    x0, y0, x1, y1, x2, y2, x3, y3 = points
    return f"M{x0:.6f} {y0:.6f} C{x1:.6f} {y1:.6f} {x2:.6f} {y2:.6f} {x3:.6f} {y3:.6f}"


def svg_frame(fixture: dict, frame: int) -> str:
    s = frame_state(fixture, frame)
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 {W} {H}">',
             f'<rect width="{W}" height="{H}" fill="{fixture["background"]}"/>']
    # Authored procedural motifs fill the fixture's unspecified circles_and_curves shapes.
    for i, layer in enumerate(fixture["parallaxLayers"]):
        dx = s["parallax"][layer["id"]]
        color = COLORS[i]
        cy = (220, 540, 850)[i]
        radius = (105, 155, 205)[i]
        parts.append(f'<g id="{layer["id"]}" transform="translate({dx:.6f} 0)" fill="none" stroke="{color}" opacity="{0.32 + i*0.18:.2f}">')
        parts.append(f'<circle cx="{360+i*510}" cy="{cy}" r="{radius}" stroke-width="{12-2*i}"/>')
        parts.append(f'<path d="M{-100+i*90} {900-i*80} C{280+i*120} {100+i*60} {940-i*80} {980-i*100} {2050-i*70} {180+i*110}" stroke-width="{10-2*i}"/>')
        parts.append('</g>')
    parts.append(f'<path id="stroke-reveal" d="{fixture["strokePath"]}" fill="none" stroke="{COLORS[0]}" stroke-width="18" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="{1-s["strokeReveal"]:.9f}"/>')
    parts.append(f'<path id="morph" d="{_path(s["morphPoints"])}" fill="none" stroke="{COLORS[1]}" stroke-width="12"/>')
    # Fixture defines joint anchors only; authored line-chain is static pending an approved pose curve.
    j = s["joints"]
    points = " ".join(f'{p["x"]},{p["y"]}' for p in j)
    parts.append(f'<polyline id="joint-chain" points="{points}" fill="none" stroke="{COLORS[2]}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>')
    for p in j:
        parts.append(f'<circle id="joint-{p["id"]}" cx="{p["x"]}" cy="{p["y"]}" r="22" fill="{COLORS[2]}"/>')
    parts.append('</svg>')
    return ''.join(parts)


def validate_svg(source: str) -> None:
    root = ET.fromstring(source)
    if not root.tag.endswith("svg") or root.attrib.get("width") != "640" or root.attrib.get("height") != "360":
        raise ValueError("SVG output dimensions invalid")
    ids = {node.attrib.get("id") for node in root.iter()}
    required = {"stroke-reveal", "morph", "joint-chain", "joint-shoulder", "joint-elbow", "joint-wrist"}
    if not required.issubset(ids):
        raise ValueError("required B01 objects missing")
