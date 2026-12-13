"""Validate the initial R&D fixture and repository structure using stdlib."""
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
FAMILIES = {"animation-2d", "kinetic-typography", "motion-graphics"}
SKILLS = ("video-director", "screenwriter", "shot-planner", "art-director",
          "animation-2d", "kinetic-typography", "motion-graphics",
          "visual-diversity", "visual-continuity", "editing-director",
          "sound-designer", "visual-qa")
DNA = {"aesthetic", "composition", "palette", "typography", "texture",
       "camera", "motion", "density", "energy"}

def positive_int(value):
    return type(value) is int and value > 0

def validate_storyboard(data, brief):
    errors = []
    if data.get("schemaVersion") != "0.1":
        errors.append("unsupported storyboard schema version")
    shots = data.get("shots")
    if not isinstance(shots, list) or not shots:
        return errors + ["shots must be a nonempty list"]
    fps = data.get("fps")
    total = data.get("durationInFrames")
    if not positive_int(fps) or not positive_int(total):
        errors.append("fps and durationInFrames must be positive integers")
    if data.get("shotCount") != len(shots) or brief.get("shotCount") != len(shots):
        errors.append("shot count mismatch")
    if fps != brief.get("fps") or total != brief["durationSeconds"] * brief["fps"]:
        errors.append("brief and storyboard timing mismatch")
    ids, techniques, signatures = set(), set(), set()
    cursor = 0
    for index, shot in enumerate(shots):
        if not isinstance(shot, dict):
            errors.append(f"shot {index} must be object")
            continue
        sid = shot.get("id")
        if not isinstance(sid, str) or not re.fullmatch(r"shot-[0-9]+", sid) or sid in ids:
            errors.append(f"invalid/duplicate id at {index}")
        else:
            ids.add(sid)
        if shot.get("startFrame") != cursor or type(shot.get("startFrame")) is not int:
            errors.append(f"{sid}: noncontiguous startFrame")
        duration = shot.get("durationInFrames")
        if not positive_int(duration):
            errors.append(f"{sid}: invalid duration")
        else:
            cursor += duration
        family, technique = shot.get("family"), shot.get("technique")
        if not isinstance(family, str) or family not in FAMILIES:
            errors.append(f"{sid}: invalid family")
        if not isinstance(technique, str) or not technique or technique in techniques:
            errors.append(f"{sid}: empty or repeated technique in fixture")
        else:
            techniques.add(technique)
        if not isinstance(shot.get("narrativeRole"), str) or not shot["narrativeRole"].strip():
            errors.append(f"{sid}: missing narrative role")
        if type(shot.get("seed")) is not int or shot["seed"] < 0:
            errors.append(f"{sid}: invalid seed")
        if shot.get("transitionIn") != "hard-cut" or shot.get("transitionOut") != "hard-cut":
            errors.append(f"{sid}: v0 fixture permits hard cuts only")
        dna = shot.get("visualDNA")
        if not isinstance(dna, dict) or set(dna) != DNA:
            errors.append(f"{sid}: invalid DNA keys")
        else:
            for k in DNA - {"palette", "energy"}:
                if not isinstance(dna[k], str) or not dna[k].strip():
                    errors.append(f"{sid}: empty DNA field {k}")
            palette = dna["palette"]
            if not isinstance(palette, list) or not palette or any(not isinstance(c,str) or not re.fullmatch(r"#[0-9a-fA-F]{6}",c) for c in palette):
                errors.append(f"{sid}: invalid palette")
            if type(dna["energy"]) not in (int, float) or not 0 <= dna["energy"] <= 1:
                errors.append(f"{sid}: invalid energy")
            signature = json.dumps([dna.get(k) for k in ("aesthetic","composition","camera","motion","density")], sort_keys=True)
            if signature in signatures:
                errors.append(f"{sid}: duplicate structural DNA")
            signatures.add(signature)
        continuity = shot.get("continuity")
        if not isinstance(continuity, dict) or any(not isinstance(continuity.get(k),str) or not continuity[k].strip() for k in ("inherit","handoff")):
            errors.append(f"{sid}: incomplete continuity")
    if cursor != total:
        errors.append("sum of shot durations differs from total frames")
    return errors

def main():
    errors = []
    for directory in ("00-vision","01-research","02-knowledge-base","03-benchmarks",
                      "04-experiments","05-architecture","06-specifications","07-skills",
                      "08-design-system","09-decisions","10-roadmap","11-development"):
        if not (ROOT / directory / "README.md").is_file():
            errors.append(f"missing {directory}/README.md")
    for skill in SKILLS:
        p = ROOT / ".agents" / "skills" / skill / "SKILL.md"
        if not p.is_file() or f"name: {skill}\n" not in p.read_text(encoding="utf-8"):
            errors.append(f"missing or invalid skill {skill}")
    try:
        brief = json.loads((ROOT / "06-specifications/examples/brief.json").read_text(encoding="utf-8"))
        storyboard = json.loads((ROOT / "06-specifications/examples/storyboard-60s-25.json").read_text(encoding="utf-8"))
        json.loads((ROOT / "06-specifications/schemas/storyboard.schema.json").read_text(encoding="utf-8"))
        errors.extend(validate_storyboard(storyboard, brief))
    except (OSError, ValueError, KeyError, TypeError) as exc:
        errors.append(f"fixture read/validation error: {exc}")
    report = {"status": "fail" if errors else "pass", "scope": "R&D structure and no-overlap storyboard fixture; not full JSON Schema or visual QA", "errors": errors}
    out = ROOT / "artifacts" / "rd-validation.json"
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    return int(bool(errors))

if __name__ == "__main__":
    sys.exit(main())
