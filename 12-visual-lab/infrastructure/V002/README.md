# V002 experimental workspace

Code authored for a bounded B01 proof of concept. No third-party packages are required for the state adapter or its tests. Rendering backends are gated independently; this workspace does not install or launch a browser, Remotion, or FFmpeg.

## State adapter

`b01_state.py` reads the immutable B01 fixture, maps frame indices to deterministic state, and serializes a procedural SVG frame. The SVG uses the fixture's 1920×1080 viewBox with a 640×360 output size (scale 1/3). Gaps in the fixture are resolved in `ADAPTER_REPORT.md`; these choices are experimental and do not modify B01.

Run only the stdlib tests:

```powershell
python -B -m unittest discover -s 12-visual-lab/infrastructure/V002/tests -v
```

The SVG serializer produces source for inspection; without a licensed, isolated renderer it is not a PNG preview or a decoded frame. No videos, frame artifacts, contact sheets, or Remotion package outputs are checked in.

## Inactive CI proposal

`workflow-proposal.yml` remains outside `.github/workflows/`. Upload requires all validation steps and the budget check to succeed; helper rejects missing, unexpected, nested, non-regular, symlinked, or oversized content.
