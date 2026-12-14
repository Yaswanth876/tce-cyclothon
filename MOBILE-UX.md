# Mobile UX Guide

Design target: 360x740 and 390x844, one-handed use, outdoor light, mobile data.

## Principles
1. Primary action is always reachable: a visible "Register" button in the header or a sticky bottom bar.
2. One idea per screen-height. Short headings, short paragraphs.
3. Thumb zone: key actions in the lower half; no tiny targets (>= 44x44 px).
4. Content before decoration. Effects are optional; text and CTAs render without JS.
5. No horizontal scroll except deliberate, visible carousels.

## Checklist per section
| Section | Check |
|---|---|
| Header | <= 64 px tall on mobile; Register visible without opening the menu; no height change on scroll |
| Hero | Uses `svh`/`dvh`; headline readable (>= 32 px effective); date + CTA visible without scrolling |
| Mission | Stats grid readable; pledge card CTA full width |
| Route | Dialog behaves as a bottom sheet on mobile; map pinch/zoom not blocked |
| Rider kit | Medal usable without scroll hijack; thumbnails scroll horizontally with visible hint |
| Gallery | 2 columns, lazy images, no jumpy re-layout on "Load more" |
| FAQ | Category chips scroll horizontally on one line; search input not oversized |
| Contact | Tap-to-call and tap-to-email work; real numbers only |
| Footer | Countdown fits at 360 px |

## Typography and tokens
- Body >= 14 px (16 px preferred), captions >= 12 px. Avoid `text-[10px]` and `text-[11px]`.
- `globals.css` currently maps all font-weight tokens to 300/400. Decide deliberately: either keep a light-only
  look (then load only the weights used) or restore 600/700 for headings and labels.
- Muted text must keep >= 4.5:1 contrast.

## Testing
- Chrome DevTools device mode: 360x740, 390x844, 768x1024; also test a real Android phone.
- Check: no horizontal overflow, tap targets, keyboard focus, reduced-motion, slow 4G.
