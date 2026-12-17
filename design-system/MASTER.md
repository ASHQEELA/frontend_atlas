# Frontend Atlas design system (v9.0 redesign)

Product: Frontend Atlas, a static reference and toolset for frontend design, engineering and QA.
Primary user: working designers and developers who need to find a pattern fast and copy it.
Category: documentation and developer tools. Lead laws: Pareto, Jakob, Hick, Tesler, Doherty, Parkinson.
Style: Light Academia (ivory paper, soft brown ink, forest green action, serif headings). Runner-up: Bento Box.
Language: English only. Plain, translatable strings.

## Decisions

- Find first. A search box and a task grid lead the home page (Pareto, Hick). Ctrl K or / opens a palette on every page.
- One navigation. Start, Learn, Design, Build, Quality. Same menu on all 84 pages and a 5-tab bar on phones (Jakob, Fitts).
- Resume. If a lesson is saved or studied, the header and home page show Continue (Zeigarnik, Goal-Gradient).
- Reading text is never below 13 px. Illustration internals stay small on purpose and are hidden from assistive tech.

## Colour (light / dark, contrast computed against the page background)

| Role | Light | Dark | Ratio |
| --- | --- | --- | --- |
| bg | #FBF7EE | #17130E | n/a |
| surface | #FFFDF8 | #201A13 | n/a |
| text | #2A2118 | #F3EBDD | 14.78 / 15.62 |
| text-2 | #54483A | #CFC3AF | 8.30 / 10.63 |
| text-muted | #675A49 | #B0A48F | 6.26 / 7.53 |
| control border | #85775F | #8F8068 | 4.09 / 4.80 (non-text needs 3) |
| primary | #2E5233 | #9CCB8A | white on primary 8.86, dark on primary 9.09 |
| accent text | #7A4F0F | #E0B462 | 6.65 / 9.57 |
| success, warning, error, info | #1F6B3A #8A4B08 #B02A2A #1F5F85 | #7BD39A #F0B35C #FF9A9A #86C5EA | all above 6.4 |
| focus ring | #1B4F9C | #8DB8FF | 7.43 / 9.18 |

Harmony: analogous (brown, olive, green) with one brass accent. Status colours always pair with text or an icon.

## Type

- Headings: Fraunces (variable, serif). Body and controls: Source Sans 3. Code and labels: DM Mono. All self-hosted WOFF2, Latin subset, font-display swap, metric-matched fallbacks.
- Habit font avoided: Inter. DM Sans and Manrope were replaced because they gave no hierarchy between headings and text.
- Scale: caption 13, body-sm 15, body 17, lead 20, h3 20, h2 24 to 32, h1 32 to 52, display 40 to 72 (clamp).
- Line height 1.6 for body, 1.15 for display. Max line length 75ch.

## Space, shape, motion

- 4 px scale (space-1 to space-8). Radius 6, 10, 16. Touch target 44 px (2.75 rem).
- Motion: personality is precise and quiet. 120 ms for presses, 200 ms for hovers and menus, 280 ms for the mobile drawer. Only transform, opacity and colour animate. prefers-reduced-motion removes all motion.

## Icons

Lucide paths (ISC), inline SVG, currentColor, 24 px canvas, 2 px stroke. Used: search, sun, moon, menu, arrow, learn, design, build, quality, start. No emoji. No text glyphs as icons.

## Components added

Shell header and menus, search pill, theme toggle, command palette (dialog, combobox pattern), resume chip and card, task cards, mobile tab bar.

## Theming rules

- Edit design-system/tokens.css first. styles/core/atlas-redesign.css only reads tokens.
- Legacy CSS was retokenized: neutral and green colours now use var(--bg), var(--surface), var(--text), var(--border) and related tokens.
- Code blocks stay dark in both themes. Website sample illustrations keep one light palette. Dark sections (checklist, footer) keep one dark palette.

## Known limits

- About 12 contrast nodes remain inside small sample illustrations on the home page (decorative mock text).
- Playground, builder and motion studio preview canvases were checked in light and dark at desktop width only.

## Licence register

| Asset | Source | Licence |
| --- | --- | --- |
| Fraunces, Source Sans 3, DM Mono | Fontsource packages from Google Fonts | SIL OFL 1.1 |
| Icons | Lucide | ISC |

## Decision log

- 2026-12-17: Redesign to Light Academia. Added tokens, shell script, redesign layer, command palette, dark mode, tab bar. Removed Google Fonts CDN.
