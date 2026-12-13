# V004 — Primitive catalog

Source of truth: `12-visual-lab/infrastructure/V004/src/motion.ts`. Every primitive is a pure function of its explicit arguments. Frame intervals are `[start, end)`; when the interval has at least two frames, `end - 1` maps to progress 1. A one-frame interval is a discrete visible pose at progress 1. Frame and range arguments must be integers; invalid bounds and non-finite values throw `RangeError` rather than silently producing NaN.

| Primitive | Contract and useful intent | Boundary / fallback |
| --- | --- | --- |
| `clamp(value,min,max)` | Bound a scalar; defaults to `[0,1]`. | Finite values and `min <= max`; invalid range throws. |
| `normalizeProgress(frame,start,end)` | Convert a frame to clamped progress on `[start,end)`. | `start >= 0`, `end > start`; `end-1` is 1; before start is 0. |
| `lerp(a,b,t)` | Interpolate scalar values. | Clamps `t`; endpoints return `a` and `b`. |
| `smoothstep(t)`, `smootherstep(t)` | Cubic or quintic ease with zero endpoint velocity (and acceleration for quintic). | Clamp input; endpoints fixed. |
| `easeInCubic(t)`, `easeOutCubic(t)`, `easeInOutCubic(t)` | Common cubic timing shapes. | Clamp input; no global aesthetic default is implied. |
| `springResponse(frame, config)` | Analytic unit-step response for under-, critical-, or over-damping; time is `frame/fps`. | Integer frame; positive mass, stiffness and fps; non-negative damping; output may overshoot. |
| `staggerProgress(frame,start,duration,index,stepFrames)` | Shared duration with explicit item frame offsets. | Duration >= 1; index/step are non-negative integers; one-frame item is discrete. |
| `cubicPoint(segment,t)` | Evaluate one cubic Bézier in authored coordinate units. | Clamps `t`; all four control points must be finite. |
| `approximateArcLength(segment,steps)` | Polyline estimate of a cubic length. | Positive integer steps; default 64. This is approximate, not exact integration. |
| `sampleCubicByLength(segment,t,steps)` | Deterministic lookup-table sample by approximate traveled distance. | Positive integer steps; default 128; constant paths return their constant point. |
| `morphCubicPath(from,to,t)` | Pointwise morph of compatible cubic paths. | Equal, non-empty segment counts required; no implicit topology repair. |
| `cubicPathToSvg(path)` | Serialize cubic segments with coordinates rounded to 0.001. | Non-empty path and finite coordinates required. |
| `strokeReveal(progress)` | Clamp a normalized trim/reveal amount. | `[0,1]`; renderer applies it to path length. |
| `translate(x,y)` / `scale(x,y)` / `rotate(degrees)` | Build explicit transform channels in pixel-like scene units, unitless scale, degrees. | All finite. Zero scale is allowed for a collapsed pose; negative scale mirrors. |
| `opacity(value)` | Clamp opacity to `[0,1]`. | Non-finite input throws. |
| `seededUint32(seed,key)` / `seededUnit(seed,key)` | Random-access xorshift-derived value for a stable seed/key pair. | No mutable generator cursor; independent of call order. |
| `parallaxOffset(cameraDelta,depth)` | Invert camera delta scaled by normalized layer depth. | `depth` must be in `[0,1]`; camera delta finite. |
| `composeChannels(base,writes)` | Combine explicit property contributions. One `replace` maximum, then canonical writer-sorted multiplies and adds. | Duplicate writer/channel, invalid mode/value, multiple replace writers, or non-finite base/result throws. |
| `assertCausalOrder(cause,action,minDelay)` | Check event ordering in integer frames. | `action >= cause + minDelay`; negative delay is invalid. |

## Example

```ts
const p = normalizeProgress(frame, 12, 30);
const eased = easeOutCubic(p);
const x = lerp(40, 520, eased);
const channels = composeChannels({ x: 0 }, [
  { channel: "x", value: x, mode: "replace", writer: "packet-path" },
  { channel: "x", value: 8, mode: "add", writer: "focus-offset" },
]);
```

## Anti-patterns

- Do not substitute `Date`, `Math.random`, CSS keyframes, or mutable playback state for an explicit frame and seed.
- Do not treat `end` as an occupied frame, or assume one-frame spans can show an intermediate pose.
- Do not morph paths with unmatched segment topology or assign the same property from multiple uncoordinated writers.
- Do not use a pixel hash as a substitute for a pure-state hash; they measure different outputs.
- Do not infer visual quality or universality from these primitives. Tune motion to the shot intent and inspect an actual render before promotion.
