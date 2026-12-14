import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ART = json.loads((ROOT / "design" / "art-direction.json").read_text(encoding="utf-8"))
BOARD = json.loads((ROOT / "design" / "storyboard.json").read_text(encoding="utf-8"))
shot = BOARD["shot"]
assert (shot["from"], shot["toExclusive"], shot["durationInFrames"], shot["durationSeconds"], shot["fps"]) == (0, 600, 600, 20, 30)
assert (shot["width"], shot["height"], shot["livingShot"]) == (640, 360, True)
beats = shot["beats"]
assert beats[0]["from"] == 0 and beats[-1]["toExclusive"] == 600
assert all(a["toExclusive"] == b["from"] for a, b in zip(beats, beats[1:]))
assert sum(b["toExclusive"] - b["from"] for b in beats) == 600
rest = shot["restInterval"]
assert rest["toExclusive"] - rest["from"] == 150 and rest["from"] == 450
assert len(shot["variants"]) == 3 and all(v["messagePreserved"] for v in shot["variants"])
variants = {variant["id"]: variant for variant in shot["variants"]}
assert set(variants) == {"V0", "V1", "V2"}
assert variants["V0"]["particles"] == 48 and variants["V1"]["particles"] == 12 and variants["V2"]["particles"] == 0
assert variants["V1"]["confounds"] and variants["V2"]["confounds"]
assert shot["durationSeconds"] == shot["durationInFrames"] / shot["fps"]
events = shot["events"]
assert all(a["frame"] <= b["frame"] for a, b in zip(events, events[1:]))
assert all(0 <= event["frame"] < shot["durationInFrames"] for event in events)
assert ART["canvas"] == {"width": 640, "height": 360, "fps": 30, "durationInFrames": 600}
assert ART["preproductionChecks"]["artReview"] == "pending"
assert len(ART["systems"]) == 5 and ART["systems"][1]["nodes"] == 9 and ART["systems"][1]["edges"] == 12
print("design contract: 600 contiguous frames; Living Shot; 150-frame rest; 3 equivalent variants; art review remains pending")
