# 04 — Design System: "Black / White / Signal Yellow"

## Principle

**Black is the stage, white is the light, yellow is the tag.**
Yellow is never decoration. It always means *value*: a price, an action, an impact. If
something is yellow, it is either the thing you can do or the thing your money did.

| | x.store | x.org |
|---|---|---|
| Ground | **Black** (night, gallery, cinema) | **White** (daylight, people, hope) |
| Type | White on black | Black on white |
| Yellow role | Price tags, Add-to-bag, impact ticker | Highlight bars behind key words, Donate/Apply |
| Feel | A late-night gallery where the clothes walk past you | A documentary poster: faces, giant words |

They mirror each other, so a person crossing from store to org feels the same brand turned
inside out.

## Colour tokens

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0A0A0A` | Primary black: x.store ground, x.org type |
| `ink-2` | `#161616` | Raised surfaces on black (cards, sheets) |
| `ink-3` | `#2A2A2A` | Hairlines on black |
| `paper` | `#FFFFFF` | Primary white |
| `bone` | `#F3F2EE` | Secondary light ground (sections on x.org) |
| `signal` | `#FFD400` | **Signal Yellow**: the brand colour |
| `signal-deep` | `#E6BF00` | Hover/pressed on yellow |
| `smoke` | `#9A9A9A` | Secondary text on black (6.9:1 on ink) |
| `graphite` | `#595959` | Secondary text on white (7:1 on paper) |

### Contrast rules (non-negotiable)

- Black on yellow: ✅ about 14:1. **The default pairing for every yellow element.**
- Yellow on black: ✅ about 13:1. Fine for big numbers and prices.
- **Yellow text on white: ❌ never** (about 1.4:1). On white, yellow is only a *surface*:
  a highlight bar behind black text, or a filled button with black text.
- Nothing grey lighter than `smoke` on black, or than `graphite` on white.

## Typography

| Role | Font | Settings |
|---|---|---|
| **Display / Shout** | **Anton** (Google Fonts) | UPPERCASE, line-height 0.86–0.92, tracking −0.5% to 0. Sizes 96–320px desktop, 56–120px mobile |
| **Headline / UI bold** | **Archivo** 800–900 | Section heads, buttons, nav. Sentence or upper case |
| **Body** | **Inter** 400/500 | 16–18px, line-height 1.5 |
| **Tag / Data** | **JetBrains Mono** 500–700 | Prices, tag codes (`X-0412`), ledger numbers, tickers |

The display face is what "speaks to people": condensed, tall and loud, set huge, often
bleeding off the edge of the screen.

## Signature elements

1. **The Yellow Tag.** A price-tag shape (rectangle with a punched hole and a string) in
   Signal Yellow with mono type: tag code, price, size, and the impact line ("= 3 hrs of
   training"). Used physically in store, as the item card on x.store, and as the "what your
   gift does" unit on x.org.
2. **The Highlight Bar.** A yellow block sitting behind 1–3 words of a black headline, slightly
   offset (as if marked with a highlighter). The x.org signature.
3. **The Rail.** A thin horizontal line with hangers. On x.store it moves; on x.org it appears
   as a quiet divider, a reminder of where the money comes from.
4. **The Crossing X.** The logo mark: two bars crossing, one white/black (the garment's path),
   one yellow (the person's path). Lockups: **x.store** (`.store` in Mono) and **x.org**
   (`.org` in Mono).
5. **The Ticker.** A mono, all-caps live line: `₦ RAISED THIS WEEK ··· SCHOLARS FUNDED ···
   NEXT DROP FRI 7PM`.

## Layout and motion

- 12-column grid; 80px desktop margins, 20px on mobile. Lots of empty space: one idea per screen.
- Radii: **0** everywhere (hard edges, poster-like), except pill buttons on mobile tab bars.
- Motion vocabulary:
  - **Drift**: the aisle moves continuously at ~20px/s; it pauses on hover or touch.
  - **Lift**: a hovered garment rises 12px and its tag swings (a 6° pendulum, 600ms).
  - **Flip**: a tag flips to show its impact on the back.
  - **Wipe**: a highlight bar wipes left to right behind words as they enter (300ms).
  - **Count**: ledger numbers count up once when they come into view.
- `prefers-reduced-motion`: the aisle becomes a static, swipeable row; wipes and counts appear
  instantly.

## Photography direction

- **x.store:** garment only, on the X hanger, centred on matte black, soft top light, no
  mannequin. Consistency matters more than quality: every shot is identical in framing.
- **x.org:** real people, close and honest. Nigerian scholars, mentors and store staff at work:
  laptops, whiteboards, stand-ups, first days. Natural light, high contrast, often black-and-white
  with one yellow element (a tag, a lanyard, a sticky note). No stock-photo handshakes.

## Voice

Short. Direct. Warm, never pitying. Talk about **people as talent, not as cases**.
Say "builder" (and "designer", "PM"), never "beneficiary" or "scholarship case". Numbers over adjectives.
On x.store, sell quality ("hand-picked", "checked 12/12", "1 of 1"), never charity. On x.org,
the store is only ever "the engine": "powered by x.store".

## v2 additions: texture, glass, calmer headlines

- **Film grain** over x.org screens: SVG `feTurbulence` noise, 12–18% opacity, `multiply` on light
  grounds and `screen` (~10%) on black.
- **Halftone dots**: `radial-gradient` dots on a 12px grid, faded out with a radial mask. Used behind
  headlines and in corners, never under body text.
- **Glass panels** (light): white at 60–72% with `backdrop-filter: blur(20px) saturate(140%)`, a 1px
  white border and a soft shadow. Dark variant: #161616 at ~62%. Always place a yellow shape (sun or X)
  behind the glass so the blur has something to bend. Give a solid fallback for
  `prefers-reduced-transparency`.
- **Headline caps**: Anton maxes out at ~92px on desktop x.org (120px only for single short lines).
  Yellow highlight on a headline is a band (gradient from 16% to 80% of the line) so it never covers
  the lines above or below. Big shapes never sit behind nav or body copy.
