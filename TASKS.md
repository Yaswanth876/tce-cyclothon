# Task Backlog (give ONE task at a time to an agent)

Each task: goal, approach, acceptance criteria. Log metrics in docs/PERFORMANCE.md.

## P0 — Performance (do first)
| ID | Task | Acceptance criteria |
|---|---|---|
| P0-1 | Record baseline (Lighthouse mobile x3 + bundle report) | Table filled in PERFORMANCE.md |
| P0-2 | Gate `GridScan`: client wrapper, `next/dynamic` ssr:false, render only on width >= 1024, fine pointer, no reduced-motion, no saveData. Mobile gets a static CSS grid background or none | No WebGL canvas on mobile; desktop unchanged; GridScan chunk not in initial JS |
| P0-3 | Hero video: add `poster`, `preload="metadata"`, smaller mobile source, skip on saveData/reduced-motion, `preconnect` to Cloudinary | Mobile hero transfer < 1 MB; LCP element is the poster or text |
| P0-4 | Medal 3D: dynamic import, mount only after first intersection, 1024 textures on mobile, share one bump texture, anisotropy 4, unmount WebGL context when far off-screen | three.js not in initial JS; no WebGL context before the Kit section nears the viewport |
| P0-5 | `ScrollCyclistProgress`: remove per-frame `setState`; update via refs/CSS variables; simple bar on mobile | React DevTools Profiler shows no re-render on scroll |
| P0-6 | Hero h1: server-rendered visible text first; enhance with StrokeText only on desktop; stack the headline on mobile | h1 visible in first paint without JS; no CLS |

## P1 — Performance (next)
| ID | Task | Acceptance criteria |
|---|---|---|
| P1-1 | Simplify `MotionEnhancements` on mobile (CSS reveal or disable text reveals); remove body-wide MutationObserver | Content visible without JS; lower TBT |
| P1-2 | Font audit: load only used Poppins weights; resolve weight-token mapping | Fewer font files; no FOUT jump |
| P1-3 | `content-visibility: auto` on below-fold sections with intrinsic sizes | No scroll-anchoring jumps; lower rendering time |
| P1-4 | Remove unused dependencies/components after grep confirmation (`@react-three/fiber`, `@react-three/drei`, legacy components) | Build passes; install size reduced |
| P1-5 | Header: fixed height (no 84 -> 80 shift), drop `backdrop-blur` on mobile | CLS 0 on scroll |
| P1-6 | Replace `vh` with `svh`/`dvh` for hero | No jump when browser bar collapses |

## P2 — Mobile UX
| ID | Task | Acceptance criteria |
|---|---|---|
| P2-1 | Always-visible compact Register button in mobile header (or sticky bottom bar) | Reachable from any scroll position |
| P2-2 | Route dialog as bottom sheet on mobile | Swipe/close works; safe-area padding |
| P2-3 | FAQ chips: single-row horizontal scroll; smaller search field | No wrapping chips on 360 px |
| P2-4 | Raise tiny text (10-11 px) to >= 12 px | Grep finds no `text-[10px]`/`text-[11px]` |
| P2-5 | Scrollbars: keep hidden on touch, restore on desktop | Desktop shows scrollbar |

## P3 — Content correctness
| ID | Task | Acceptance criteria |
|---|---|---|
| P3-1 | One event date. `layout.tsx` says 7 Feb 2027; footer countdown and hero say 14 Feb 2027. Move to `eventConfig.ts` and import everywhere | Single source; confirm real date with organizers first |
| P3-2 | History card says "20.2 KM Adults"; rest of site says 21 KM Men | Consistent distances |
| P3-3 | Replace placeholder phone numbers and registration URL (`#contact-maps`) | Real data only |
