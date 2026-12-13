# V004 — Implementation report

## Architecture

The prototype keeps four concerns separate:

1. `src/motion.ts` contains renderer-independent math, validation, and composition rules.
2. `src/studies.ts` contains deterministic frame state and study metadata; it does not import React or Remotion.
3. `src/Video.tsx` and `src/Root.tsx` provide the thin SVG/React/Remotion presentation layer.
4. `src/index.tsx` registers the Remotion root. `scripts/validate_output.py` validates only media produced by the separate render job and writes a media manifest after every gate succeeds.

No B01 fixture changes, production engine, asset services, or `.github/workflows/` changes are included.

## Composition plan

| Global frames | Duration | Content |
| --- | --- | --- |
| `[0,30)` | 1 s | Weight and anticipation |
| `[30,60)` | 1 s | Contact reaction and settle |
| `[60,90)` | 1 s | Three parallax depths |
| `[90,120)` | 1 s | Equal-topology cubic morph |
| `[120,300)` | 6 s | One uninterrupted living shot: packet, route, stagger echoes, parallax background, destination response, and focus handoff across three 60-frame beats |
| `[300,360)` | 2 s | Resolution and held rest |

Composition declaration: 640×360, 30 fps, 360 frames, 12 seconds. The live shot is 180 continuous frames. Its destination event is frame 120 in local shot time; the response starts on the next frame and a rest is held from local frame 160. There is no audio or downloaded font/image asset. SVG text uses the browser's generic Arial/sans-serif fallback; pixel stability across browser font environments has not been measured.

## Dependency decision

The selected candidate is [Remotion **4.0.549**](https://github.com/remotion-dev/remotion/releases/tag/v4.0.549), with `@remotion/cli` also pinned to **4.0.549**, React and React DOM **18.3.1**, TypeScript **5.7.3**, and exact type package pins in `package.json` and `package-lock.json`. Registry metadata was queried read-only: the CLI depends on the same Remotion version; Remotion and CLI accept React/React DOM `>=16.8.0`; CLI's Whisper WebGPU peer is optional and is not installed in the lock. React is MIT-licensed and TypeScript is Apache-2.0; Remotion's versioned [license file](https://github.com/remotion-dev/remotion/blob/v4.0.549/LICENSE.md) and applicable personal-use decision are recorded in the existing [ADR-0007](../../../../../09-decisions/ADR-0007.md). No separate commercial investigation was repeated.

The lockfile was generated using `npm install --package-lock-only --ignore-scripts --no-audit --no-fund`; no package code, browser, or lifecycle script was installed or executed. Inspection found one declared lifecycle script in the lock, `esbuild@0.28.1` (`postinstall: node install.js`), and exact optional platform binaries including `@esbuild/linux-x64@0.28.1`. The proposal disables lifecycle scripts and explicitly smoke-tests the locked esbuild transform before typechecking and rendering. `node_modules/` is absent. A real `npm ci` is proposed only on the ephemeral runner.

## Reproduction commands

From repository root:

```powershell
node --experimental-strip-types --test 12-visual-lab/infrastructure/V004/src/motion.test.ts 12-visual-lab/infrastructure/V004/src/studies.test.ts
node --experimental-strip-types 12-visual-lab/infrastructure/V004/scripts/state-hash.mjs
python -m unittest 12-visual-lab/infrastructure/V004/scripts/test_validate_output.py -v
```

From `12-visual-lab/infrastructure/V004/` after an Orchestrator-approved ephemeral setup only:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npx remotion browser ensure
npm test
npm run typecheck
timeout --kill-after=30s 9m npm run render
```

The render command uses one worker and writes only to ignored `outputs/`. No command above that requires Remotion was executed in this mission.
