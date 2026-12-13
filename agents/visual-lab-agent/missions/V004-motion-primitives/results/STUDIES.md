# V004 — Six geometric motion studies

All studies are original, authored geometric experiments. They use no external image or font files. They are small proofs of individual movement ideas, not six templates or six production video formats.

| Study | Source / frames | Intent | Counterexample | Variant to compare |
| --- | --- | --- | --- | --- |
| Weight and anticipation | `weightAnticipationState`; 30f | A compact lift precedes a decisive drop, a contact squash, and damped settling. The shadow tightens as the object approaches its ground plane. | Same-size up/down travel at constant speed, no contact, no settling. | Compare less anticipation and a higher damping ratio while keeping landing time fixed. |
| Reaction and settle | `reactionSettleState`; 30f | A token reaches the tile at local f=13; tile compression begins at the contact frame and relaxes toward rest. | Receiver reacts before contact or snaps instantly to its resting scale. | Compare a delayed one-frame response with the immediate contact response without changing arrival. |
| Parallax layers | `parallaxStudyState`; 30f | A single camera delta moves far, middle, and near layers by 0.18, 0.52, and 0.90 depth factors. | Move every layer equally, flattening the depth cue. | Compare the same depth ordering with narrower versus wider depth spread. |
| Compatible cubic morph | `morphStudyState`; 30f | Four corresponding cubic segments move from a rounded loop toward a diamond contour; topology remains stable. | Interpolate unrelated path strings or add/remove path commands mid-morph. | Compare a linear contour morph with a smoothstep-timed morph while preserving the same geometry. |
| Staggered echo | `staggerStudyState`; 5 items | Five echo marks share a duration and use a fixed 4-frame onset offset plus stable seed accents. | Per-item `Math.random()` delays that change with order or rerender. | Compare 4-frame and 6-frame offsets with all other parameters fixed. |
| Layered choreography | `layeredChoreographyState`; 180f continuous | Three 60-frame beats hand focus packet → route → destination while background parallax, path reveal, packet, and echoes overlap. Destination response follows the local frame-120 arrival event; rest begins at f=160. | Turning every beat into a cut, moving every layer together, or activating destination before arrival. | Compare the same plan with a slower route reveal and a later rest onset; keep event order fixed. |

## Living-shot timing

- **Beat 1 `[0,60)`:** packet leads and carries the focus; background drifts at a shallow parallax depth.
- **Beat 2 `[60,120)`:** route line draws while the packet continues; focus hands to the route and stagger echoes begin.
- **Beat 3 `[120,180)`:** the destination responds after arrival and takes focus; the packet, route, echoes, and parallax remain layered. The final 20 frames hold rest.

These names and variants define experiments, not universal timing quotas. No render was produced, so the intended visual outcome has not been observed or scored.
