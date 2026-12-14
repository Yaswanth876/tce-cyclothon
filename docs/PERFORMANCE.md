# Desktop performance baseline

See the [project performance guide](../PERFORMANCE.md) for mobile budgets and measurement instructions.

**Provisional production baseline** for `/` at revision `a685c3c`. The standard `npm run build` stopped at `src/components/ui/TargetCursor.tsx:361` with TS2554. The call supplies three arguments to a two-argument function. Next.js 16.4.6's split build skips that type check. Repeat with a standard build once it passes.

## Baseline log

| Date | Change | Perf score | LCP | TBT | CLS | First-load JS (raw) | Speed Index | Transfer | Requests |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 2026-12-14 | desktop | 59 | 1.594 s | 1,050 ms | 0.00479 | 1,334,842 B | 2.518 s | 7,370,147 B | 33 |

## Desktop targets

| Metric | Target | Median | Result |
|---|---:|---:|---|
| Performance | ≥ 90 | 59 | **Fail** |
| LCP | < 2.0 s | 1.594 s | Pass |
| TBT | < 150 ms | 1,050 ms | **Fail** |
| CLS | < 0.1 | 0.00479 | Pass |

## Lighthouse

Lighthouse 13.8.0 Desktop preset, simulated throttling, headless Chrome 159 on Windows, 1350×940, three separate launches against `http://127.0.0.1:3177/`. Each column uses its own median.

| Run | Score | LCP (ms) | TBT (ms) | CLS | Speed Index (ms) | Transfer (B) | Requests |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 59 | 1,653 | 1,050 | 0.00479 | 2,686 | 6,487,949 | 33 |
| 2 | 59 | 1,594 | 1,228 | 0.00479 | 2,518 | 9,337,782 | 33 |
| 3 | 61 | 1,566 | 877 | 0.00479 | 2,479 | 7,370,147 | 33 |

The longest load task in each run was attributed to the React DOM / Next app-router chunk `3iz8_hoapa1o_.js` (1,108, 1,113 and 936 ms). Lighthouse does not isolate the component responsible. Script evaluation accounted for a median 2,545 ms of main-thread work.

All three LCP elements were `#hero video` (`hero_loop.mp4`). Median observed phases were 27 ms TTFB, 93 ms resource load delay, 0 ms reported resource load duration and **692 ms render delay**. Render delays were 692, 691 and 3,061 ms. These observed phases are separate from simulated LCP. The zero duration does not describe the entire video download. Video transferred 6,295,519 B in the median transfer run, 85.4% of all bytes. Nine scripts transferred 389,153 B.

## Production routes and client bundles

```sh
npm run build -- --experimental-build-mode compile --analyze
npm run build -- --experimental-build-mode generate
npm run start -- --hostname 127.0.0.1 --port 3177
```

Final route table with uncompressed First Load JS from `.next/diagnostics/route-bundle-stats.json`. The CLI printed only route names and rendering mode.

| Route (app) | Rendering | First Load JS (B) |
|---|---|---:|
| / | ○ Static | 1,334,842 |
| /_not-found | ○ Static | 474,731 |
| /gallery | ○ Static | 474,731 |

Next's Turbopack analyzer ran via `--analyze`. Used `next analyze export` for the module graph. Analyzer hashes differed from production, so the table matches module contents to emitted files and ranks by actual file bytes. Modern Chrome skipped the legacy polyfill.

| Client chunk | Raw bytes | Packages and notable modules |
|---|---:|---|
| 3sbl4t8of3mae.js | 852,268 | three, gsap, lucide-react, @formkit/auto-animate, next, clsx, tailwind-merge and site components |
| 3iz8_hoapa1o_.js | 229,082 | next, bundled React DOM client and scheduler, app router |
| 2fuxlcqleg9x-.js | 169,875 | next, React Server Components browser client, router cache, @swc/helpers |
| 0cz1d0mv5g_q7.js | 112,594 | next legacy polyfill-nomodule |
| 3mwm0pfu8c8me.js | 29,913 | next, bundled React, navigation, @swc/helpers |
| 1t-n52vrrsx_k.js | 16,025 | next/link, FuzzyText |
| 0wj0noag-9_fs.js | 14,262 | next layout router, error boundary, back/forward cache |
| turbopack-2u1d16houkiyo.js | 9,974 | Turbopack browser runtime |
| 1elud1o77e445.js | 7,843 | next/link and URL helpers |
| 1pcw6gskne7pf.js | 5,600 | next global error UI and styles |

## Six-second scroll trace

Headless Chrome at 1440×900 with normal motion. After an eight-second warm-up, applied 4× CPU slowdown and Slow 4G (400 ms latency, 1.6 Mbps down, 750 kbps up). A requestAnimationFrame loop scrolled from 0 to 7,504 px, the page bottom. In six seconds Chrome recorded **191 DrawFrame events (31.8 FPS)** and **59 scroll updates (9.8/s)**. Compositor frames include draws between main-thread updates.

### Top five by cumulative main-thread callback time

Ranked by elapsed time inside outermost FunctionCall events on the renderer main thread. Times include nested work. These measure scroll costs and cannot be interpreted as potential TBT savings during navigation.

| Rank | Callback | Calls | Total (ms) |
|---:|---|---:|---:|
| 1 | MotionEnhancements intersection observer (line 211) | 25 | 847.4 |
| 2 | React scheduler work loop, minified z | 59 | 596.6 |
| 3 | TceMedal3D animate / Three.js render (line 306) | 8 | 562.4 |
| 4 | ScrollCyclistProgress syncFromScroll (line 95) | 119 | 544.1 |
| 5 | GSAP ticker, minified e | 55 | 490.0 |

### Five longest renderer main-thread tasks

Matched trace function positions to the production bundle. The callback column gives the largest individual JS call within each task. Tasks also include other work such as event dispatch, layout and paint.

| Start (s) | RunTask (ms) | Largest callback | Callback (ms) |
|---:|---:|---|---:|
| 1.323 | 537.5 | TceMedal3D animate, k at 349:60864 | 509.2 |
| 3.795 | 121.2 | GSAP ticker, e at 1:14101 | 35.6 |
| 2.748 | 115.1 | GSAP ticker, e at 1:14101 | 24.0 |
| 4.413 | 114.6 | GSAP ticker, e at 1:14101 | 54.7 |
| 4.745 | 112.7 | GSAP ticker, e at 1:14101 | 30.4 |

Local evidence from this run is in `.next/lh1.json` through `.next/lh3.json`, `.next/desktop-trace.json` and `.next/graph.jsonl`. These ignored files may be cleared by a rebuild.
