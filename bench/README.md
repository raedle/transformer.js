# Benchmarks

```
npm run bench                    measure, print a table
npm run bench -- --save NAME     write bench/results/NAME.json
npm run bench -- --against NAME  compare against a saved run
```

Drives the built UMD bundle in headless Chromium via Playwright, with frame-rate
limiting and vsync disabled — otherwise rAF pacing dominates anything touching a frame.

## Reading the numbers

**Noise floor is ±4%**, established by running an identical build twice. Treat anything
under ~5% as no result. One exception: `manyActive.N50` has ~11% variance — it showed
+11% across three separate configurations including a no-op revert, so ignore changes
below ~15% there.

`K` is transformer nesting depth, `N` element count, `M` passive descendants.

## Experiment log

Each proposal was implemented, measured against the previous saved run, and kept or
reverted on the evidence. Verdicts:

| # | Proposal | Verdict | Effect |
|---|---|---|---|
| 5 | Specialized affine math | **KEPT** | 20×–100× |
| 2+3 | Cached conversions + dirty versions | **KEPT** | −13% at K=1, −54% at K=64 |
| 6 | Allocation control | **REJECTED** | ≈0 on gestures, −10 to −13% on init |
| 4/8 | Batching + culling | **NOT PURSUED** | target shrank 65×; no case left |
| 9 | Group transforms | **ALREADY TRUE** | flat in M at baseline |

### Exp 1 — specialized affine math (proposal 5) · KEPT

Six plain numbers instead of DOMMatrix through the transform stack.

```
drag.K1            59.40 ->   2.95 us/frame   -95.0%   (20x)
drag.K64         2195.05 ->  38.15 us/frame   -98.3%   (58x)
delta.K32        1061.26 ->  10.36 us/call    -99.0%  (102x)
manyActive.N500 16662.50 -> 262.50 us/frame   -98.4%   (63x)
init.N4000        137.70 ->  38.50 ms         -72.0%
```

Bigger than the ~10× predicted, because two effects compound: the multiply is 189×
cheaper, and the pivot conjugation `C·T·C⁻¹` collapses analytically to a translation-
column shift, needing no temporaries where the DOMMatrix version allocated three
matrices per call.

### Exp 2 — cached delta conversion (proposals 2+3) · KEPT

Version-keyed cache over the composed inverse.

```
delta.K32        10.54 ->  0.94 us/call   -91.1%
drag.K64         38.15 -> 17.45 us/frame  -54.3%
drag.K1           3.10 ->  2.70 us/frame  -12.9%
```

Earns its keep at depth. At realistic nesting it is 29% of an already-small number,
since Exp 1 had taken `drag.K5` from 194 µs to 5 µs.

### Exp 3 — allocation control (proposal 6) · REJECTED

Two changes, measured together and then separately:

- **Lazy `elementMatrix`**: −13% on drag, **+10% on init**. The drag win is largely a
  benchmark artifact — `updateElement` resolves its promise *with* `elementMatrix`, so
  in production it materializes once per frame regardless.
- **Reused hierarchy buffer**: **neutral** on drag (+1.9%, within noise), **−13% on
  init**, and it makes the public `getTransformHierarchy()` hand out a buffer that
  mutates under the caller.

Both halves regress bulk init and neither reliably helps a real gesture. Reverted. The
absolute stake was 0.24 µs per frame — 0.003% of a frame budget — against retained
per-transformer memory and an API footgun.

### Exp 4 — batching and culling (proposals 4/8) · NOT PURSUED

Exp 1 shrank the target 65× (`manyActive.N500`: 16,662 → 235 µs). Measured directly
with real DOM writes:

```
N=2000 all moving simultaneously:  compose 1.38 ms + styleWrite 0.73 ms = 2.11 ms/frame
```

13% of a 60 fps budget for 2000 elements moving at once — there is no throughput
problem left to solve. There is also nothing to dedupe *across* transformers: each
writes its own element's style, and the per-move path performs zero geometry reads, so
there is no read-after-write thrash either.

**Caveat: this harness measures JavaScript, not paint or compositing.** Culling's real
value for thousands of moving elements is likely in the rasteriser, which these numbers
say nothing about. The proposals' remaining merit is `transaction()` ergonomics and the
Canvas/WebGL offload path — a different rendering backend, not a speed-up of this one.

### Proposal 9 — group transforms · ALREADY TRUE

`groupMove` is flat in descendant count, and was flat at baseline too:

```
groupMove.M10   2.40 us/frame
groupMove.M100  2.40 us/frame
groupMove.M1000 2.30 us/frame
```

Moving a bound parent is already O(1) in descendants because that is simply how CSS
transforms work. Nothing to add.

## Cumulative

Baseline → now, on the two scenarios that matter most:

```
drag.K1          59.40 ->  2.60 us/frame   23x
drag.K64       2195.05 -> 16.70 us/frame  131x
init.N4000      137.70 -> 37.60 ms         3.7x
```
