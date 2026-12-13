"""Validate dynamic storyboard fixture invariants (not a full schema validator)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FAMILIES = {"animation-2d", "kinetic-typography", "motion-graphics"}

def integer(x, minimum=0):
    return type(x) is int and x >= minimum

def interval(x, duration):
    a, b = x.get("startFrame"), x.get("endFrame")
    return integer(a) and integer(b, 1) and a < b <= duration

def validate_dynamic(data, brief):
    errors = []
    if data.get("schemaVersion") != "0.2" or brief.get("schemaVersion") != "0.2":
        errors.append("schema version")
    fps, total = data.get("fps"), data.get("durationInFrames")
    if not integer(fps, 1) or not integer(total, 1) or fps != brief.get("fps") or total != brief["durationSeconds"] * brief["fps"]:
        errors.append("duration/fps mismatch")
    policy = brief.get("shotCountPolicy")
    if policy not in ("auto", "exact") or (policy == "auto" and "shotCount" in brief) or (policy == "exact" and not integer(brief.get("shotCount"), 1)):
        errors.append("invalid shotCountPolicy")
    ids, shots = set(), []
    def unique(item):
        i = item.get("id")
        if not isinstance(i, str) or not i or i in ids:
            errors.append("duplicate/missing hierarchy id")
        else:
            ids.add(i)
    if not data.get("sequences"):
        errors.append("no sequences")
    for seq in data.get("sequences", []):
        unique(seq)
        if not seq.get("scenes"):
            errors.append("no scenes")
        for scene in seq.get("scenes", []):
            unique(scene)
            if not scene.get("shots"):
                errors.append("no shots")
            for shot in scene.get("shots", []):
                unique(shot)
                shots.append(shot)
    if not shots or data.get("shotCount") != len(shots) or (policy == "exact" and brief.get("shotCount") != len(shots)):
        errors.append("shot count mismatch")
    cursor = 0
    for shot in shots:
        sid, duration = shot["id"], shot.get("durationInFrames")
        if shot.get("startFrame") != cursor or not integer(shot.get("startFrame")):
            errors.append(f"{sid}: noncontiguous timeline")
        if not integer(duration, 1):
            errors.append(f"{sid}: invalid duration")
            continue
        cursor += duration
        kind, fam = shot.get("kind"), shot.get("family")
        secondary = shot.get("secondaryFamilies", [])
        if kind not in ("living", "standard") or fam not in FAMILIES or len(set(secondary)) != len(secondary) or fam in secondary or not set(secondary) <= FAMILIES or not integer(shot.get("seed")):
            errors.append(f"{sid}: invalid kind/family/seed")
        layers = {}
        for layer in shot.get("layers", []):
            lid = layer.get("id")
            if not isinstance(lid, str) or not lid or lid in layers or not interval(layer, duration) or layer.get("family") not in {fam, *secondary} or layer.get("role") not in {"primary", "secondary", "ambient", "camera"}:
                errors.append(f"{sid}: invalid layer {lid}")
                continue
            layers[lid] = layer
        beat_cursor, beat_ids = 0, set()
        beats = shot.get("beats", [])
        for beat in beats:
            bid = beat.get("id")
            if not isinstance(bid, str) or not bid or bid in beat_ids or not interval(beat, duration) or beat["startFrame"] != beat_cursor:
                errors.append(f"{sid}: invalid/noncontiguous beat")
                continue
            beat_ids.add(bid)
            beat_cursor = beat["endFrame"]
            focal = layers.get(beat.get("focusLayerId"))
            if not focal or focal["role"] == "camera" or focal["startFrame"] > beat["startFrame"] or focal["endFrame"] < beat_cursor:
                errors.append(f"{sid}: focus layer does not cover beat")
        if not beats or beat_cursor != duration:
            errors.append(f"{sid}: beats do not cover shot")
        visual = [l for l in layers.values() if l["role"] != "camera"]
        overlap = any(max(a["startFrame"], b["startFrame"]) < min(a["endFrame"], b["endFrame"]) for i, a in enumerate(visual) for b in visual[i+1:])
        if kind == "living" and (len(beats) < 2 or not overlap):
            errors.append(f"{sid}: living shot needs multiple beats and overlapping visual layers")
    if cursor != total:
        errors.append("total frame mismatch")
    return errors

def load_fixture():
    p = ROOT / "06-specifications/examples"
    return (json.loads((p / "storyboard-dynamic-60s.json").read_text(encoding="utf-8")),
            json.loads((p / "brief-dynamic.json").read_text(encoding="utf-8")))

def main():
    try:
        data, brief = load_fixture()
        errors = validate_dynamic(data, brief)
    except (ValueError, OSError, TypeError, KeyError, AttributeError) as exc:
        errors = [f"invalid fixture: {exc}"]
    report = {"status": "fail" if errors else "pass", "scope": "dynamic fixture temporal/attention invariants; not visual QA or full schema", "errors": errors}
    out = ROOT / "artifacts/dynamic-validation.json"
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    return int(bool(errors))

if __name__ == "__main__":
    raise SystemExit(main())
