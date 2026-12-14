# V005 experimental workspace

Disposable Remotion 4.0.549 / React 18.3.1 / TypeScript project for the V005 mission.

- `src/v004-corrections/` preserves the V004 source snapshot and its separate corrected state/presentation patch. The original V004 workspace is not edited.
- `src/typography/` contains Unicode-safe text units, fixed-run masks, motion functions, LAB-001 states and the 15-second composition.
- `fonts.lock.json` pins the official release URLs and versions. Font binaries are intentionally absent. Render is blocked until an approved ephemeral runner stages and hashes both archives and their selected web-font files, then the Orchestrator reviews and fills the expected digests.
- `ci/workflow-proposal.yml.example` is a review draft outside `.github/workflows/`; GitHub Actions does not activate it.

No renderer, font or npm dependencies were installed on the Windows host. See the V005 mission result reports for executed checks and limitations. [Mission brief](../../../agents/visual-lab-agent/missions/V005-kinetic-typography/MISSION.md).
