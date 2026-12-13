# V004 experimental motion laboratory

This is an isolated, non-production TypeScript/React/Remotion proof of concept. The renderer calls a renderer-independent pure motion module and a set of authored geometric studies. Composition target: 640×360, 30 fps, 360 frames (12 seconds), no external fonts or audio.

## Local deterministic tests

The pure TypeScript tests use Node's built-in test runner and type stripping; they do not install packages or launch a browser:

```powershell
node --experimental-strip-types --test 12-visual-lab/infrastructure/V004/src/motion.test.ts 12-visual-lab/infrastructure/V004/src/studies.test.ts
```

## Remotion candidate

`package.json` pins the proposed dependency graph exactly. No dependency installation or lockfile was produced on this host because V004 had no disposable isolated executor available. See `render-proposal.yml` for an inactive workflow proposal; it lives outside `.github/workflows/` and is not enabled.

Once a reviewed disposable runner is provided, reproduce with `npm ci`, run `npm test`, then render with the exact commands and fail-closed gates in the proposal. Do not treat this source tree as evidence of a Remotion render.
