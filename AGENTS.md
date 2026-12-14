<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# TCE Cyclothon 2027 — Agent Guide

Single-page event site for TCE Cyclothon ("Pedal Against Drugs"), Thiagarajar College of Engineering, Madurai.
The majority of visitors are on mid-range Android phones over mobile data. **Mobile performance is the top priority.**

Read this file fully before any task. Then read the docs it points to for the task type.

## Stack (confirm versions in package.json)
- Next.js 16 App Router, React 19, TypeScript (strict), `cacheComponents` enabled
- Tailwind CSS 4 (tokens in `src/app/globals.css`, `@theme inline`)
- GSAP (`MotionEnhancements`), three.js (`TceMedal3D`), custom WebGL2 (`ui/GridScan`)
- Path alias: `@/*` -> `src/*`

## Commands
- `npm run dev` — development only. NEVER measure performance here.
- `npm run build && npm run start` — the only valid place to measure performance.
- `npm run lint` — must pass before reporting a task done.

## Project map
- `src/app/page.tsx` — page composition (section order lives here)
- `src/components/*Section.tsx` — page sections; `src/components/ui/*` — visual effects
- `src/data/eventConfig.ts` — SINGLE SOURCE OF TRUTH for event facts (date, routes, kit, sponsors)
- `src/data/faqData.ts`, `src/data/galleryData.ts` — content data
- `public/images/*` — static assets
- `docs/` — PERFORMANCE.md, MOBILE-UX.md, TASKS.md, PROMPTS.md

## Priorities (strict order)
1. Correctness of event facts (dates, distances, contacts)
2. Mobile performance (see docs/PERFORMANCE.md budgets)
3. Mobile UX (see docs/MOBILE-UX.md)
4. Desktop polish

## Hard rules
- Mobile-first: write base styles for 360-390px, then enhance with `sm:`/`md:`/`lg:`.
- Heavy effects (WebGL, video, 3D, scroll choreography) must be gated: desktop width, fine pointer,
  no `prefers-reduced-motion`, no `saveData`. Load them with `next/dynamic` and mount lazily.
- Prefer Server Components. Add `"use client"` only to the smallest leaf that needs state or effects.
- Never call `setState` on every scroll or animation frame. Use refs and direct DOM/CSS-variable updates.
- Animate only `transform` and `opacity`. Do not animate layout properties (height, top, width).
- Images: `next/image` with accurate `sizes`; `priority` only for the LCP image. Videos need `poster` and `preload="metadata"`.
- Do not add a dependency without stating its size cost and why an existing one cannot do the job.
- Event facts (date, flag-off time, distances, phone numbers, registration URL) come ONLY from `eventConfig.ts`. Never hardcode them in a component or in `layout.tsx` metadata.
- Do not edit copy, dates or contact details unless the task says so.
- Accessibility: touch targets >= 44px, body text >= 14px, labels/captions >= 12px, visible focus states,
  respect `prefers-reduced-motion`, keep contrast >= 4.5:1.
- Use design tokens from `globals.css` (`--brand-*`, `ui-card`, `ui-button`). No new raw hex colors.

## Known traps
- `scripts/build_50_photos.py` and `scripts/update_gallery_with_photos.py` OVERWRITE `src/data/galleryData.ts` with old captions. Do not run them.
- `scripts/verify-*.js` are stale and use Windows-specific paths. Do not treat them as a test suite.
- Unused/legacy components may exist (`InteractiveBmxCyclist`, `RouteJourneySection`, `TceCyclothonTshirt3D`, `PreviousCyclothonGallery`, `GalleryArchiveGrid`). Confirm with a grep before deleting; never delete in the same change as a feature.

## Working protocol (every task)
1. Read the relevant files and the matching doc in `docs/`.
2. Write a plan of 3-5 bullets BEFORE editing. If the task is ambiguous, ask one question.
3. One concern per change. No drive-by refactors, no formatting-only churn.
4. Verify: `npm run lint`, `npm run build`, then check at 390x844 and 1440x900. For performance tasks, record before/after numbers.
5. Report: files changed, what was verified and how, risks, and anything you chose NOT to do.

## Definition of done
- Lint and build pass with no new warnings.
- No horizontal scroll at 360px width.
- No new layout shift; no content hidden until JS runs.
- Performance tasks: before/after metrics included in the report.
- Behaviour with `prefers-reduced-motion` checked.
