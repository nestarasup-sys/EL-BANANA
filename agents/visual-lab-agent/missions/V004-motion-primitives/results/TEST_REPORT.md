# V004 — Test report

Tests were run on the working branch before submission. Command outputs and exit codes below are real observations.

| Command / check | Result | Scope |
| --- | --- | --- |
| `npm test` from `12-visual-lab/infrastructure/V004/` | **19 passed, 0 failed; exit 0** on Node v24.22.3 | Pure TypeScript functions via Node's built-in type stripping; no npm package dependency. |
| `python -m unittest scripts/test_validate_output.py -v` from V004 | **7 passed, 0 failed; exit 0** on Python 3.12.10 | Synthetic test files and mocked ffprobe/ffmpeg process responses; includes audio, output-path, frame-count, video and artifact budget, success, and workflow-gate checks. |
| `node --experimental-strip-types scripts/state-hash.mjs` from V004 | **exit 0** | Generated hashes from pure state; 360 state snapshots, not pixels. |
| `npm install --package-lock-only --ignore-scripts --no-audit --no-fund` | **exit 0** | Resolved a real lockfile only; lifecycle scripts disabled, packages not installed. `node_modules/` remained absent. |
| Root dependency pin verification via Node | **exit 0** | Confirmed lockfile v3 pins Remotion and CLI 4.0.549 and React/React DOM 18.3.1. |
| `git diff --check` | **exit 0** | No whitespace errors; Git reported only its expected LF-to-CRLF working-copy notice. |

## Covered behavior

- Clamped progress, `[start,end)` endpoints, one-frame intervals, non-integer and invalid range errors.
- Scalar easing, under/critical/over-damped response, spring parameter errors, and overshoot.
- Stagger frame offsets; cubic endpoints, finite controls, approximate lengths, degenerate sampling; matching and mismatched morph topology.
- Transform and parallax bounds, explicit channel ordering and conflicting writers, causal order.
- Seed-key repeatability despite call order and equality in a fresh Node process.
- All 360 top-level composition state snapshots in ascending, descending, and permuted access order, and full-timeline hash equality in a second Node process.
- Validator success manifest, wrong frame-count rejection, audio rejection, unexpected output-path rejection, video/artifact budget rejection, and static check that upload is success-gated.

## Not executed

`npm ci`, `npx remotion browser ensure`, `npm run typecheck`, Remotion composition listing/bundle/render, FFmpeg frame extraction, real ffprobe metadata, full video decode, MP4/frame/contact-sheet generation, pixel hashing, and visual playback review were **not run**. No passing media-render claim is made. Windows had Node/npm/Python and FFmpeg/ffprobe available, but no Docker/Podman or attached disposable runner; a local Remotion install/render would violate the isolation condition. The isolated GitHub Actions workflow is a proposal only and was not activated.
