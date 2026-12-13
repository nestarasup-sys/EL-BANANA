# V004 — Executive summary

**Status:** submitted; Orchestrator review pending. **Issue:** [#25](https://github.com/nestarasup-sys/EL-BANANA/issues/25). **PR:** [#29](https://github.com/nestarasup-sys/EL-BANANA/pull/29). **Branch:** `lab/V004-motion-primitives`.

## Delivered

- Renderer-independent TypeScript primitives for frame progress, easing, analytic spring response, stagger, cubic geometry and approximate arc-length sampling, compatible-path morph, stroke reveal, transforms, seeded random access, parallax, explicit channel composition, and causal ordering.
- Six authored geometric studies with intent and counterexample, composed into a 360-frame Remotion 4.0.549 source composition. The proposed timeline is 640×360 at 30 fps for 12 seconds: four 1-second study cuts, a single 180-frame/6-second living shot with three beats and concurrent layers, then a 60-frame/2-second rest and resolution.
- A locked exact dependency graph, fail-closed output validator, validator unit tests, state-only SHA-256 manifest script, and an inactive GitHub Actions proposal outside `.github/workflows/`.

## Evidence actually produced

- `npm test` from the V004 package directory: **19 passed, 0 failed**, exit code 0 on Node 24.22.3. This includes all 360 state frames evaluated in sequential, reverse, and permuted random order, plus comparison against a new Node process.
- `python -m unittest scripts/test_validate_output.py -v`: **7 passed, 0 failed**, exit code 0 on Python 3.12.10. These are validator/control-flow tests using synthetic metadata and files, not a rendered video.
- State-only SHA-256 for the 360-frame timeline: `419f74c06127958d19d991218361aba96f6af829486424f0a03eb4daab2fc7f3`.
- `npm install --package-lock-only --ignore-scripts --no-audit --no-fund` generated the lockfile without installing packages or running lifecycle scripts. `node_modules/` remains absent.

## Not produced

No Remotion install, typecheck, browser ensure, Remotion bundle/render, MP4, PNG, contact sheet, ffprobe result, decoded-media count, video hash, pixel hash, or visual review was run. This Windows personal host had no Docker/Podman or attached disposable runner. Although FFmpeg and ffprobe are present, they were not run against the unisolated host. The media state is explicitly `not_run` in [the render manifest](RENDER_MANIFEST.json).

The inactive proposal uses an ephemeral hosted runner and gates the upload on all tests, render validation, preview generation, and size checks. It was not activated or run by this mission. No workflow under `.github/workflows/` was changed.
