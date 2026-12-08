# 05 — Storyboards (written spec)

The visual storyboards are on the design canvas (link in the README). This file is the
written version for developers: what each scene shows, how it moves, and what it is for.

> **v2 copy note.** The scene structure below still holds, but the words changed. Use
> [07 — BrandScript and copy](07-brandscript-and-copy.md) for all copy, and the canvas for the
> current layouts. In short: x.store says "Second hand. First class." and never says "donated";
> S08 is now **About x.store** (quality and sourcing story). x.org is about builders, not clothes:
> O02 is **The Plan** (three steps), O08 is **Be the reason someone builds**.

---

## x.store: "Second hand. First class."

Black ground. The clothes are the heroes. Every screen has one job.

| # | Scene | What you see | Motion / interaction | Job |
|---|---|---|---|---|
| S01 | **Curtain** | Pure black. One yellow tag swings in on a string, reading `X-0001 · FIRST CLASS`. A mono counter: `2,481 PIECES · 1 OF 1 EACH` | Tag drops in with a pendulum swing (1.2s), then the screen wipes upward into the Aisle. Skippable; plays once per session | Set the mood in 2 seconds |
| S02 | **The Aisle** (home) | A single chrome rail across the screen with garments on identical hangers, drifting slowly right-to-left. Behind them, ghosted giant type: `THE AISLE`. Top: minimal nav (`x.store` · Rails · Donate · Bag). Bottom: yellow ticker | Continuous drift; scroll or drag to speed up/scrub; hover pauses and lifts one piece. Mobile: vertical swipe, one garment per screen | Browsing as a feeling, not a grid |
| S03 | **Lift** | One garment lifted, others dimmed to 30%. Its yellow tag swings forward: `X-0412 · ₦4,500 · M · Linen shirt`. Back of tag: `= 3 HRS OF AI PM TRAINING` | Hover/tap lifts (12px) and swings the tag; tap the tag to flip; tap the garment to open | Price + purpose in one glance |
| S04 | **The Piece** (item page) | Full-height garment on black (left 60%). Right: giant mono price, `1 OF 1` badge, size/measurements, condition grade, **donor note** ("Wore this to my first interview — Amaka, Yaba"), **what it funds**, `ADD TO BAG` (yellow) | Image swaps front/back/detail on scroll. Add to bag starts a 10:00 hold timer | Remove doubt, tell the story, convert |
| S05 | **Rails** (collections) | Stacked full-width rails, each a mini-aisle with a huge label: `FRIDAY DROP`, `OFFICE`, `OWAMBE`, `DENIM`, `UNDER ₦3K`, `LAST RAIL ₦1,000`. A markdown-ladder legend | Each rail drifts at its own speed; hover a label to see its count | Navigation without a menu |
| S06 | **Bag & Checkout** | Two-column: items with hold timers left; right: subtotal, delivery (Lagos dispatch / pickup), **Round up for a scholar** toggle (+₦250 / ₦500 / ₦1,000), `PAY WITH PAYSTACK` | Timers tick; round-up animates the impact line ("+1 hour of mentoring") | Low-friction pay; add-on giving |
| S07 | **Receipt = Ledger** | Big headline `YOU JUST FUNDED 4 HOURS.` A receipt rendered as a ledger: tag → amount → mission sweep → Cohort 01. Share card. `Follow Cohort 01 on x.org →` | Lines print in one by one; the share card generates | Turn buyers into believers, and bridge to x.org |
| S08 | **Give Clothes** | Headline `CLEAR YOUR WARDROBE. FUND A FUTURE.` 3 steps (Drop off · Book a pickup · Run a drive). What we accept / don't. Store address, map, hours | Step numbers count; form slides in | Keep supply flowing |
| S09 | **Mobile** | Three phones: Aisle (vertical), Lift (tag sheet), Piece | Swipe up = next garment; long-press = lift; tap tag = flip | ~80% of traffic is mobile |

## x.org: "Second life for clothes. First chance for people."

White ground. People are the heroes. Giant black words with yellow highlight bars.

| # | Scene | What you see | Motion / interaction | Job |
|---|---|---|---|---|
| O01 | **Hero** | Full-bleed portrait of a young Nigerian scholar at a laptop (black-and-white, one yellow element). Over it: `SECOND LIFE FOR CLOTHES.` / `FIRST CHANCE FOR PEOPLE.` with a yellow bar wiping behind "FIRST CHANCE". Two buttons: `SPONSOR A SCHOLAR` (yellow), `SHOP x.store` (outline) | Words rise line by line; bar wipes; the portrait slowly zooms (Ken Burns, 1.03) | Emotion first, then two clear paths |
| O02 | **The Loop** | A big horizontal loop diagram: Donate → Sort → Sell → Fund → Train → Place → Pay it forward, with one yellow tag that travels the loop | Scroll-pinned: the tag moves station to station as you scroll | Explain the model in 10 seconds |
| O03 | **Faces** | Large portrait cards of scholars and mentors: name, track, a one-line quote, "from → to" (e.g. *Pharmacy grad → AI Product Manager*) | Horizontal drag gallery; hovering a card shows the quote | Make it human; talent, not charity cases |
| O04 | **Programs** | 4 tracks as giant numbered rows (01 AI PRODUCT MANAGEMENT …). Under each: weeks, format, outcome. The cohort timeline: Learn 8 wks → Build 2 → Place 12 (paid) | Rows expand on click; the timeline fills as you scroll | Show the programme is real and structured |
| O05 | **The Ledger** | Black section inside the white site. Huge mono numbers: `₦ RAISED`, `MISSION SHARE %`, `SCHOLARS FUNDED`, `PLACED`. A live feed of recent tags: `X-0412 → ₦1,125 → COHORT 01` | Numbers count up; the feed scrolls like a departure board | Radical transparency = trust |
| O06 | **Apply** | `YOUR FIRST CHANCE STARTS HERE.` Who it's for, what you get (training, mentor, **paid** placement, First Day Fit), dates, `APPLY FOR COHORT 01` | Checklist ticks in | Convert talent |
| O07 | **Partners** | `HOST A SCHOLAR. GET A BUILDER.` 3 ways to partner: Host a placement · Co-fund stipends · Run a wardrobe drive. Partner logo wall (placeholders) | Logo wall drifts like the rail | Recruit placement hosts and funders |
| O08 | **Give** | Split screen: left black `GIVE CLOTHES` → x.store donate; right yellow `GIVE MONEY`: ₦5k / ₦50k / ₦450k = "a whole scholar", monthly toggle | The amount changes the impact line live | The dual donation funnel |
| O09 | **Mobile** | Three phones: Hero, Loop (vertical), Ledger | Sticky bottom bar: Donate · Apply | Mobile-first reality |

---

## Shared moments that tie the two sites

- The **ticker** appears on both, with the same numbers.
- The **yellow tag** is the item card (store) and the impact unit (org).
- **Receipt → x.org/ledger** and **x.org Faces → "Shop the rail that funded them"** link the
  two sites in both directions.
- **First Day Fit**: a scholar's story page shows the outfit they wore on day one, with the tag code.
