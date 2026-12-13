# V001 lab setup infrastructure

This directory contains only the engine-neutral setup for V001. It does not install or execute a video engine and does not change any active workflow.

## Reproduce locally

From the repository root, using Python 3.10+ (the implementation uses only the standard library):

```powershell
python -B 12-visual-lab/infrastructure/V001/inventory.py --output agents/visual-lab-agent/missions/V001-lab-setup/results/ENVIRONMENT.json
python -B 12-visual-lab/infrastructure/V001/generate_b03.py --check
python -B 12-visual-lab/infrastructure/V001/validate_fixtures.py
python -B -m unittest discover -s 12-visual-lab/infrastructure/V001/tests -v
python -B -m unittest discover -s tests -v
```

The inventory avoids recording hostnames, user names, local executable paths, IPs, environment dumps, tokens, or credentials. It makes no network requests. The validator prints fixture hashes and writes a report only when `--report` is supplied. The B03 generator materializes a fixed xorshift32 input array; `--check` compares its canonical JSON bytes after text decoding without rewriting the fixture.

## B01–B04 inputs

`fixtures/B01.json` through `fixtures/B04.json` are written from the R001 experiment plan. `B03_positions.json` is a fixed PRNG result generated from seed 709. Every fixture stays at 1920×1080 and 30 fps with half-open frame intervals. B02 deliberately has no font selection or file. B04 specifies a 300-frame, 10-second timeline and 48 kHz mono synthetic audio; no PCM samples or rendered media are committed.

All cases are data specifications. There are no renderer adapters, timing loops, shaders, browser screenshots, or artistic outputs in this directory. Smoke output uses a separate 640×360, 2-second profile and is deleted after verification.

## Dependencies and automation

`proposed-dependencies.json` records candidate versions, upstream sources, license notes, and gates. It is a plan, not a lockfile or installation request. `workflow-proposal.yml` is deliberately outside `.github/workflows/`; GitHub cannot activate it from this location. It proposes manual checks with read-only contents permission and a tightly allowlisted JSON artifact. Do not activate it until the orchestration review approves the environment, action pins, cost/quota, and security gates.

The local inventory is not a CI runner specification. Any later runner must record its own image, Python, CPU/RAM/disk, browser, FFmpeg build, limits, and artifact run metadata.
