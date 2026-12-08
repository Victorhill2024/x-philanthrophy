# X — Philanthropy (working name)

**Second life for clothes. First chance for people.**

X is a Goodwill-style charity system for Nigeria. Donated clothes are sold cheaply and
beautifully on **x.store**. The surplus funds **x.org**: tech scholarships in AI product
management, product design, copywriting and applied AI, each with a mentor and a *paid*
internship at a partner organisation.

## Visual storyboards and design system

Design canvas (private until you share it):
**https://claude.ai/artifact/8wbWZt6bDbsrMD6YDKZMae**

Three pages: *Brand & System* (logo, colour/type, components, money loop),
*x.store storyboard* (S01–S09) and *x.org storyboard* (O01–O09).

## Docs

| # | Doc | What's in it |
|---|---|---|
| 01 | [Concept](docs/01-concept.md) | The one-liner, taglines, the loop, the four big ideas, naming note |
| 02 | [Goodwill teardown](docs/02-goodwill-teardown.md) | How Goodwill really works, what to copy, what to change (with sources) |
| 03 | [System plan](docs/03-system-plan.md) | Legal structure, operations pipeline, unit economics, the ₦100 split, scholarship design, data model, tech stack, roadmap, KPIs, risks, open decisions |
| 04 | [Design system](docs/04-design-system.md) | Black / white / Signal Yellow tokens, contrast rules, type, signature elements, motion, photo direction, voice |
| 05 | [Storyboards (written)](docs/05-storyboards.md) | Scene-by-scene spec for both sites, for developers |
| 06 | [Image brief](docs/06-image-brief.md) | What to shoot or source for each picture slot |
| 07 | [BrandScript and copy (v2)](docs/07-brandscript-and-copy.md) | StoryBrand SB7 script, taglines, and the major copy for both sites. **Source of truth for words** |
| 08 | [Operator model (v3)](docs/08-operator-model.md) | Operator Partners fund and run locations; 25% → 30% of gross to x.org, split at payment; break-even maths; city choice; Operator Agreement |
| 09 | [Website copy (draft, for approval)](docs/09-website-copy.md) | Every word on both preview sites, page by page. Nothing is built until it's approved |

## The preview website

A Next.js site at the repo root with both sites, linked together:

| URL | Site |
|---|---|
| `/` | **x.org**: home, `/programmes`, `/apply`, `/partners` (incl. *Run x.store in your city*), `/donate`, `/ledger`, `/about` |
| `/store` | **x.store**: home with the moving aisle, `/store/shop`, `/store/piece/[id]`, `/store/bag`, `/store/confirmed`, `/store/stores`, `/store/about` |

Every page shows a *Concept preview · working name · not yet trading* bar. Forms and checkout
are preview-only: nothing is sent, stored or charged. Figures are targets or examples. Search
engines are told not to index it (`noindex`).

**Run locally:** `npm install && npm run dev` → http://localhost:3000

**Deploy (Vercel):** this repo (`Victorhill2024/x-philanthrophy`) is the one linked to Vercel. The original
`Philanthropy` repo uses git's SHA-256 format, which Vercel can't clone, so its history was converted here. The repo is linked to Vercel, which detects Next.js automatically
(`vercel.json` pins the framework, install and build commands). Every push to a branch gets
its own preview URL; merging to the production branch (usually `main`) updates the main URL.
Words come from `docs/09-website-copy.md`; piece data lives in `lib/pieces.ts`.
