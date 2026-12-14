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
| | baseline | | | | | |

## Known cost centres (audit findings)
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
