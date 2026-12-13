"""Validate the author-created, engine-neutral B01-B04 fixture set using stdlib."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path

from generate_b03 import generate, serialized


HERE = Path(__file__).resolve().parent
FIXTURE_DIR = HERE / "fixtures"
JSON_NAMES = ("B01.json", "B02.json", "B03.json", "B03_positions.json", "B04.json")


def integer(value, minimum=0):
    return type(value) is int and value >= minimum


def valid_hex(value):
    if not isinstance(value, str) or len(value) != 7 or value[0] != "#":
        return False
    try:
        int(value[1:], 16)
        return True
    except ValueError:
        return False


def validate_fixture_set(fixtures: dict) -> list[str]:
    errors = []
    for name in ("B01", "B02", "B03", "B03_positions", "B04"):
        if not isinstance(fixtures.get(name), dict):
            errors.append(f"{name}: missing object")
    if errors:
        return errors

    b01, b02, b03, positions, b04 = (fixtures[k] for k in ("B01", "B02", "B03", "B03_positions", "B04"))
    for name, fixture, duration in (("B01", b01, 150), ("B02", b02, 150), ("B03", b03, 150), ("B04", b04, 300)):
        if fixture.get("fixtureId") != name:
            errors.append(f"{name}: fixture id mismatch")
        if fixture.get("status") != "engine_agnostic_specification_only":
            errors.append(f"{name}: must remain an engine-neutral specification")
        if any(fixture.get(k) != v for k, v in (("width", 1920), ("height", 1080), ("fps", 30), ("durationInFrames", duration), ("seed", 709))):
            errors.append(f"{name}: benchmark dimensions, rate, duration, or seed mismatch")
        if fixture.get("frameRange") != {"startInclusive": 0, "endExclusive": duration}:
            errors.append(f"{name}: frame range must be [0, duration)")

    layers = b01.get("parallaxLayers")
    if not isinstance(layers, list) or len(layers) != 3:
        errors.append("B01: expected three parallax layers")
    elif [layer.get("xOffsetAtEndPx") for layer in layers] != [-60, 120, 240] or len({layer.get("id") for layer in layers}) != 3:
        errors.append("B01: parallax offsets or layer IDs differ from the fixed case")
    morph = b01.get("morph")
    if not isinstance(morph, dict) or morph.get("segmentCount") != 1 or not isinstance(morph.get("from"), list) or not isinstance(morph.get("to"), list) or len(morph.get("from", [])) != 8 or len(morph.get("to", [])) != 8:
        errors.append("B01: morph endpoints must describe one corresponding cubic segment")
    elif any(not integer(v) for v in morph["from"] + morph["to"]):
        errors.append("B01: morph control points must be nonnegative integer pixels")
    elif any(x > 1920 or y > 1080 for points in (morph["from"], morph["to"]) for x, y in zip(points[::2], points[1::2])):
        errors.append("B01: morph control points exceed the canvas bounds")
    if b01.get("background") != "#101820" or not all(valid_hex(v) for v in b01.get("palette", [])) or len(b01.get("palette", [])) != 3:
        errors.append("B01: invalid fixed color palette")
    joints = b01.get("characterJoints")
    if not isinstance(joints, list) or len(joints) != 3 or len({j.get("id") for j in joints}) != 3:
        errors.append("B01: expected three distinct character joints")
    elif any(not integer(j.get("x")) or j["x"] >= 1920 or not integer(j.get("y")) or j["y"] >= 1080 for j in joints):
        errors.append("B01: character joint lies outside the canvas bounds")

    words = b02.get("words")
    expected_words = ["AÇÃO", "CIÊNCIA", "VOCÊ"]
    if not isinstance(words, list) or [w.get("text") for w in words] != expected_words:
        errors.append("B02: PT-BR fixture words changed or missing")
    elif [w.get("baseline") for w in words] != [[200, 300], [200, 540], [200, 780]]:
        errors.append("B02: baseline positions differ from the fixed case")
    elif any(not (0 <= w["baseline"][0] < 1920 and 0 <= w["baseline"][1] < 1080) for w in words):
        errors.append("B02: text baseline lies outside the canvas bounds")
    type_spec = b02.get("type", {})
    font = type_spec.get("font", {})
    if type_spec.get("fontSizePx") != 100 or type_spec.get("weight") != 600 or type_spec.get("staggerFramesPerWord") != 6:
        errors.append("B02: font size, weight, or stagger changed")
    if any(font.get(k) is not None for k in ("family", "version", "license", "fileSha256")) or font.get("status") != "blocked_until_license_and_font_file_are_fixed":
        errors.append("B02: font must remain unselected pending a license and file hash")
    mask = b02.get("mask", {})
    if mask.get("bounds") != [0, 0, 1920, 1080] or mask.get("revealDurationFrames") != 30:
        errors.append("B02: reveal mask bounds or duration changed")
    elif any(not integer(v) for v in mask["bounds"]) or mask["bounds"][0] + mask["bounds"][2] > 1920 or mask["bounds"][1] + mask["bounds"][3] > 1080:
        errors.append("B02: reveal mask exceeds the canvas bounds")
    if not isinstance(words, list) or any(not isinstance(w.get("text"), str) or not w["text"] for w in words):
        errors.append("B02: invalid text input")

    if b03.get("prng", {}).get("algorithm") != "xorshift32" or b03.get("prng", {}).get("unsignedState") is not True:
        errors.append("B03: PRNG must be unsigned xorshift32")
    wave = b03.get("wave", {})
    if wave.get("centerYpx") != 540 or wave.get("amplitudePx") != 80 or not (0 <= wave.get("centerYpx", -1) - wave.get("amplitudePx", 0) and wave.get("centerYpx", 0) + wave.get("amplitudePx", 99999) <= 1080):
        errors.append("B03: wave envelope is outside canvas bounds")
    chart = b03.get("barChart", {})
    if chart.get("values") != [12, 40, 25, 55, 32] or chart.get("scalePxPerUnit") != 8 or any(not integer(v) for v in chart.get("values", [])) or max(chart.get("values", [99999])) * chart.get("scalePxPerUnit", 0) > 1080:
        errors.append("B03: chart values or rendered height exceed the fixed bounds")
    counts = b03.get("particleCounts")
    if counts != [100, 1000, 5000] or positions.get("particleCounts") != counts or positions.get("seed") != 709:
        errors.append("B03: particle counts or seed mismatch")
    if positions.get("fixtureId") != "B03-position-inputs":
        errors.append("B03: particle position fixture ID mismatch")
    by_count = positions.get("positionsByCount", {})
    if not isinstance(by_count, dict):
        errors.append("B03: positionsByCount must be an object")
        by_count = {}
    for count in counts if isinstance(counts, list) else []:
        rows = by_count.get(str(count))
        if not isinstance(rows, list) or len(rows) != count:
            errors.append(f"B03: expected exactly {count} generated particles")
            continue
        if any(not isinstance(row, dict) or row.get("id") != i or not integer(row.get("x0")) or row["x0"] >= 1920 or not integer(row.get("y0")) or row["y0"] >= 1080 or type(row.get("vx")) is not int or not -2 <= row["vx"] <= 2 or type(row.get("vy")) is not int or not -2 <= row["vy"] <= 2 for i, row in enumerate(rows)):
            errors.append(f"B03: invalid bounds, IDs, or velocity for {count}-particle case")
    try:
        expected_positions = serialized(generate(b03))
        actual_positions = serialized(positions)
        if actual_positions != expected_positions:
            errors.append("B03: fixed position array differs from xorshift32 seed 709 generator")
    except (KeyError, TypeError, ValueError):
        errors.append("B03: particle inputs cannot be regenerated from the specification")

    shots = b04.get("shots")
    if not isinstance(shots, list) or [s.get("id") for s in shots] != ["A", "B", "C"]:
        errors.append("B04: expected shots A/B/C")
    else:
        expected = [(0, 120), (120, 225), (210, 300)]
        actual = [(s.get("startFrame"), s.get("endFrameExclusive")) for s in shots]
        if actual != expected:
            errors.append("B04: shot intervals differ from R001 [0,120), [120,225), [210,300)")
        if any(not integer(start) or not integer(end, 1) or start >= end or end > 300 for start, end in actual):
            errors.append("B04: invalid or out-of-range shot interval")
        if actual[1][0] != actual[0][1] or actual[2][0] >= actual[1][1] or actual[2][1] != 300:
            errors.append("B04: cut, overlap, or final boundary invalid")
    transitions = b04.get("transitions")
    if not isinstance(transitions, list) or len(transitions) != 2 or transitions[0].get("frame") != 120 or transitions[1].get("startFrame") != 210 or transitions[1].get("endFrameExclusive") != 225 or transitions[1].get("inclusiveSampleFrames") != [210, 224]:
        errors.append("B04: transition cut or 15-frame overlap specification changed")
    audio = b04.get("audio", {})
    if any(audio.get(k) != v for k, v in (("sampleRateHz", 48000), ("channels", 1), ("samplesPerVideoFrame", 1600), ("totalSamples", 480000), ("durationSeconds", 10))):
        errors.append("B04: PCM rate, channels, sample count, or duration mismatch")
    impulses = audio.get("impulses", {})
    if impulses.get("atVideoFrames") != [0, 120, 210, 225, 299] or impulses.get("lengthSamples") != 480 or impulses.get("lengthMilliseconds") != 10:
        errors.append("B04: synthetic audio impulse positions or length changed")
    elif any(frame * 1600 + 480 > 480000 for frame in impulses["atVideoFrames"]):
        errors.append("B04: synthetic audio impulse exceeds PCM duration")
    if audio.get("mixPeakBound", 1) >= audio.get("clippingThreshold", 0):
        errors.append("B04: predicted audio mix clips")
    if audio.get("music", {}).get("frequencyHz") != 440 or audio.get("soundEffect", {}).get("frequencyHz") != 660:
        errors.append("B04: synthetic audio tones changed")

    return errors


def load_fixtures(directory: Path = FIXTURE_DIR) -> dict:
    return {Path(name).stem: json.loads((directory / name).read_text(encoding="utf-8")) for name in JSON_NAMES}


def report_for(directory: Path = FIXTURE_DIR) -> dict:
    fixtures = load_fixtures(directory)
    errors = validate_fixture_set(fixtures)
    hashes = {
        name: hashlib.sha256((directory / name).read_bytes()).hexdigest()
        for name in JSON_NAMES
        if (directory / name).is_file()
    }
    return {
        "status": "pass" if not errors else "fail",
        "scope": "B01-B04 structural, timing, seed, bounds, and audio-spec checks; not schema validation for a renderer or visual QA",
        "fixtureFiles": list(JSON_NAMES),
        "sha256": hashes,
        "errors": errors,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--report", type=Path, help="optional sanitized JSON report destination")
    args = parser.parse_args()
    try:
        report = report_for()
    except (OSError, ValueError, TypeError, KeyError) as exc:
        report = {"status": "fail", "scope": "B01-B04 fixture load/validation", "errors": [type(exc).__name__]}
    serialized_report = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(serialized_report, encoding="utf-8")
    print(serialized_report, end="")
    return 0 if report["status"] == "pass" else 1


if __name__ == "__main__":
    raise SystemExit(main())
