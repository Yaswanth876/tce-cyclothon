# Performance Guide

## Targets (mobile, Lighthouse "Mobile" preset, production build)
| Metric | Target |
|---|---|
| LCP | < 2.5 s |
| INP | < 200 ms |
| CLS | < 0.1 |
| Total Blocking Time | < 200 ms |
| First-load JS | as low as possible; record the number and only let it go down |
| Hero + above-the-fold transfer | < 1 MB |

## How to measure (always the same way)
1. `npm run build && npm run start`
2. Chrome incognito, DevTools > Lighthouse > Mobile, run 3 times, take the median.
3. DevTools > Performance, CPU 4x slowdown, Slow 4G. Record a scroll from top to bottom.
4. Check bundle composition with the analyzer for this Next version
   (see `node_modules/next/dist/docs/`; try `npx next experimental-analyze`).
5. Paste results into the table below. Never claim an improvement without numbers.

## Baseline log
| Date | Change | Perf score (mobile) | LCP | TBT | CLS | First-load JS |
|---|---|---|---|---|---|---|
| 2026-12-15 | Before mobile effect changes | 76 | 3.651 s | 533.5 ms | 0 | 769,520 B |
| 2026-12-15 | Desktop-only effects and scroll updates | 99 | 1.224 s | 109.5 ms | 0 | 647,436 B |

### Mobile production measurements, 15 December 2026

Each column uses the median of three fresh, incognito Chrome 159 launches against the local production homepage. Lighthouse 13.8.0 used the mobile preset at 412×823 with simulated throttling. First-load JS sums uncompressed script resource sizes in the network audit. Total initial transfer fell from 464,044 B to 416,312 B.

| Build | Performance runs | LCP runs (ms) | TBT runs (ms) |
|---|---|---|---|
| Before | 76, 76, 66 | 3603, 3651, 4381 | 533.5, 515, 677.5 |
| After | 100, 99, 99 | 1222, 1241, 1224 | 59, 109.5, 133.5 |

The baseline already excluded GridScan and video on phones. All three final audits identified the plain “Pedal against Drugs” headline as LCP. Mobile requests excluded the shader, Three.js, animated headline, poster and video.

A separate 390×844 Chrome test used 4× CPU slowdown and Slow 4G. A six-second scripted scroll covered the initially measured page range, which reached 89% after deferred sections expanded. React DevTools commit instrumentation recorded eight Navbar updates before and zero after. Animation frame callbacks averaged 32.0/s before and 59.6/s after, with 24 and zero intervals over 50 ms respectively. These single-run measurements sample callback timing on an emulated phone. Physical device frame rates can differ.

## Historical cost centres (original audit findings)
1. `ui/GridScan` — fixed full-screen WebGL2 shader with bloom passes, runs continuously behind the whole page.
2. Hero video — `preload="auto"`, no poster, same file for all devices.
3. `TceMedal3D` — three.js bundled eagerly; four 2048x2048 canvas textures; WebGL context created even when the section is off-screen.
4. `ScrollCyclistProgress` — 5 `setState` calls per frame on scroll, re-renders a large SVG each time.
5. Hero `<h1>` (`StrokeText`) — SVG is `visibility:hidden` until JS, fonts and `getBBox` finish. Delays LCP.
6. `MotionEnhancements` — MutationObserver on `document.body` plus an observer per text element; hides content until JS reveals it.
7. Fonts — Poppins loads 5 weights while many tokens map every weight to 400.
8. Unused dependencies/components inflate install and risk bundle bloat.

## Techniques to use
- `next/dynamic` with `ssr:false` (inside a client wrapper) for GridScan, medal, certificate iframe.
- Mount-on-visible using IntersectionObserver, not just pause-on-hidden.
- `content-visibility: auto` + `contain-intrinsic-size` on below-the-fold sections.
- `preconnect` to the video/image CDN. Serve a smaller video via CDN transformations.
- Refs + `style.transform` / CSS variables instead of React state for scroll-linked UI.
