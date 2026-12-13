# V004 — QA and CI plan

## Observed QA

- **Pure-state behavior:** observed through 19 Node tests, including 360-frame forward/reverse/random order comparisons and a fresh-process hash match.
- **Validator behavior:** observed through seven Python unit tests. They use synthetic files and mocked ffprobe/ffmpeg responses, so they do not demonstrate that an actual MP4 or PNG decodes.
- **Visual and media QA:** unknown/not observed. No Remotion bundle, rendered frame, video, contact sheet, ffprobe output, decoded-frame count, or playback was produced. Do not infer visual quality from source code or state hashes.
- **Pixel determinism:** not measured. State hashes and pixel hashes are separate; this run has only the former.

## Inactive workflow proposal

Reviewable file: `12-visual-lab/infrastructure/V004/render-proposal.yml`. It is outside `.github/workflows/` and has not been activated. Proposed sequence on manually dispatched `main` only:

1. Run on a fresh `ubuntu-24.04` hosted runner with a 15-minute job cap, `contents: read`, checkout credential persistence disabled, and pinned action SHAs.
2. `npm ci --ignore-scripts --no-audit --no-fund` from the exact V004 package lock, then install the official Remotion browser in the ephemeral runner. The lock contains one postinstall declaration (`esbuild@0.28.1`); lifecycle scripts stay disabled and an esbuild transform smoke test checks that the locked platform binary works. No credentials, paid rendering service, artifact download, or cache are configured.
3. Run the 19 pure tests and TypeScript typecheck before rendering. Render with concurrency 1 and a 9-minute hard timeout.
4. Decode and extract frames 0, 179, and 359, create a contact sheet, then run `scripts/validate_output.py`. It checks 640×360, 30 fps, 360 decoded video frames, 12-second duration within one frame, video <=25 MB (25,000,000 bytes), total payload <=50 MB (50,000,000 bytes), file allowlist/no symlinks, image decoding, SHA-256 hashes, and state-only hash metadata.
5. The validator writes `GITHUB_OUTPUT` `pass=true` only after every check passes. Artifact upload uses `if: ${{ success() && steps.validate.outputs.pass == 'true' }}`. A failed install, test, typecheck, browser setup, render, keyframe/contact-sheet extraction, validation, or size check therefore skips upload. Upload path is restricted to V004 `outputs/`, with seven-day retention and `if-no-files-found: error`.

The upload action is pinned to the same reviewed SHA already used by the repository's B01 workflow. `actions/setup-node` uses the full [verified v7.1.0 commit SHA](https://github.com/actions/setup-node/commit/949feb2413d6458794dcd2491c4babbbce0c15c1). Remotion's documented [browser ensure command](https://www.remotion.dev/docs/docker) is used only in the ephemeral runner. The project has not run or paid for any hosted job; the Orchestrator should confirm the repository's Actions availability/quota before promotion.

## Promotion gate

Before activation, review the YAML and Python validator, confirm that the hosted runner provides `ffmpeg` and `ffprobe` (missing tools fail closed), run the proposal on reviewed `main`, inspect real manifest and artifacts, and visually inspect the contact sheet and full video. Do not call validator unit fixtures rendered-media evidence. No active workflow was edited by V004.
