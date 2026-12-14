# V008 — Living Shot experimental: A medida do encontro
Base main 12bee5da3e86e02be0ac249fc9652950ea9bafcf. Issue #42. Workspace isolated, not production engine. Eight delivery files in ../../../agents/visual-lab-agent/missions/V008-living-shots/results/. Historical fixtures untouched.
## Local executed path
Node22.16.0, global tsc5.8.3, Python3.13.5/CairoSVG2.8.2/Pillow12.3.0/NumPy2.3.5, FFmpeg7.1.5 Debian13. No external media/font/audio. SVG authored by code from the same TypeScript state consumed by proposed React adapter. Local environment lacked React/Remotion; npm registry and GitHub terminal DNS failed. Full Remotion install/typecheck/browser/render NOT run.
    tsc -p tsconfig.local.json
    node --experimental-strip-types --test scripts/test.mjs
    node --experimental-strip-types scripts/state-hash.mjs
    python scripts/render_local.py V0 0 0,120,239,300,359,450
    python scripts/render_local.py V0 1 0,120,239,300,359,450
    for v in V0 V1 V2 gallery choreography; do python scripts/render_local.py "$v" 1 all; done
    for v in V0 V1 V2; do python scripts/render_local.py "$v" 1 0,179,299,300,359,450,599; done
    python scripts/validate_local.py
    python scripts/check_pixels.py
Scripts use author-generated SVG only. Use disposable non-root workspace, bounded resources. Python assertions require normal interpreter, not -O. Binaries ignored. Manifest records actual local execution, not independent rerun.
## Proposed Remotion path
Package/lock inherited from V007 at base with root name/scripts changed, 297 package entries. Remotion/CLI4.0.549, React/DOM18.3.1, TypeScript5.7.3, exact dev pins; license/source in lock, personal-use ADR-0007. No acquisition locally. Once approved network available: npm ci --ignore-scripts --no-audit --no-fund; ./node_modules/.bin/remotion browser ensure; npm test; npm run typecheck; npm run render, render:v1, render:v2, render:camera, render:choreography. Adapter accepts only internally generated SVG markup; no user HTML. Inactive proposal under ci/, never activate without orchestrator. No claim this path compiled/rendered.
## Studies
Camera C01–20 row-major 4×5; C18 cut rival, C19 mask outside main Living Shot. Choreography gallery row-major C0,C1,C2,C3,C4,C5,C6,C7,C8,C9,C11, last empty. R002 480f geometry/time adapted; text unavailable, underline only, not equivalent full information. C10/C12 invalid data rejected, not rendered. K01–16 narrow analytic checks, not complete rig visual reproduction. Main original600f independent.
