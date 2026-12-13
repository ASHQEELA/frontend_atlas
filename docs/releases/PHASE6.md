# Edition 06 — Design System Studio

## Run

From this folder run `py -m http.server 8000` (Windows) or `python3 -m http.server 8000` and open `http://localhost:8000/design-system.html`. No runtime packages or accounts are required. Navigation and main atlas search link to the studio. Existing pages, storage keys and Vercel configuration are retained.

## Workflow

1. Name a design system and choose one of four starter palettes: Forest, Ocean, Plum or Ember. Loading a palette replaces the seed and both modes' editable color roles, preserving typography and sizing. New system resets all settings.
2. Pick a brand seed. Eleven RGB-blended shades (50–950) update immediately. Generate accent roles derives the light and dark accent from shades 600 and 300. This is deterministic generation, not AI or perceptually uniform color modeling.
3. Select Light or Dark and edit background, surface, text and accent separately. The system derives on-accent, muted, outline and subtle roles; the on-accent label selects black or white for higher contrast. Other role combinations can fail contrast and must be reviewed.
4. Select a font stack, base font size, one of eight modular ratios, line height, spacing unit, radius, border width, elevation and content width. The studio previews nine font sizes and thirteen spacing steps. The sample uses the complete tokens and includes interactive buttons, theme switching, an input and a link. Set viewport to fit, 320, 768 or 1200 CSS pixels; fixed-width canvases scroll if necessary.
5. Review seven role-pair contrast checks in each mode, then test custom colors. Relative luminance follows the WCAG 2.x sRGB formula. Checks apply unrounded ratios and distinguish AA/AAA normal and large text and a 3:1 non-text contrast target. These are color-pair checks, not a claim of WCAG compliance. The audit does not evaluate actual text size, opacity, focus states, border presence, images or full page semantics.
6. Export CSS custom properties, a structured Atlas token JSON document or a Tailwind CSS v3 CommonJS configuration. Tailwind references the CSS variables and requires the CSS export plus a separate Tailwind build. The JSON token format is Atlas-specific, not certified DTCG format. Use **Export project** to back up editable settings; token JSON and project JSON are different formats.
7. Send the active theme to the builder. On arrival, optionally open an existing saved website, then select **Apply pending design theme**. The handoff sets accent, background, text, font, width and radius, retains sections, and can be undone. The builder has a single theme, so it does not receive the complete light/dark token system, typography scale, spacing, borders or shadow tokens. Export CSS or use the playground for those.
8. Open the themed playground demo. Both mode definitions, all tokens, sample HTML and theme-toggle JS load as a new editable experiment. Save it to keep it. There is no reverse synchronization.
9. Save up to 20 local systems. Use the saved-project list to open/delete them. Ctrl/Cmd+S saves; unsaved changes prompt before navigation. Project JSON imports are validated, bounded to 1 MB and stripped of unrecognized fields. Storage is local to the browser origin. Export backups for transfers.

## Implementation

- `design-system.html`: accessible form controls, token gallery, role audit, preview, exports and saved projects.
- `design-system.css`: responsive workspace using the original Atlas visual identity.
- `design-system-data.js`: pure token engine and sample source, usable in a browser or Node.
- `design-system.js`: state, project persistence, validation, rendering and handoffs.
- Storage: `atlas.v6.designs` localStorage; `atlas.v6.builder` and `atlas.v6.playground` sessionStorage, consumed on successful application/open.
- Preview sandbox has scripts enabled without same-origin access and a restrictive CSP. Project color, numeric and font fields are validated; project names are displayed as text. This is a learning tool, not a security-certified application.

## Validation

`node tests/design_engine_test.cjs` — 18 checks passed.

Install test-only dependencies: `py -m pip install playwright` then `py -m playwright install chromium`. Run `py tests/design_system_test.py`, `py tests/browser_test.py`, `py tests/component_test.py`, `py tests/playground_test.py`, and `py tests/builder_test.py`. On Windows use `$env:ATLAS_ISOLATED='1'` for the isolated fallback; on Linux/macOS prefix the commands with `ATLAS_ISOLATED=1`. `CHROMIUM_PATH` can point to an installed browser.

Final results: 47 new isolated Chromium checks plus 172 isolated regression checks and 18 Node engine checks, 237 checks total. Normal HTTP navigation was attempted and blocked with ERR_BLOCKED_BY_ADMINISTRATOR; see `tests/design-http-attempt.txt`. Isolated browser mode inlines page files and uses storage/clipboard/download fixtures; real HTTP integration, cross-browser testing, touch device testing and formal accessibility auditing remain outstanding. A responsive-grid assertion in the old playground suite failed twice before waiting for two animation frames after resizing; the final suite passed without changing the assertion or playground viewport functionality. The design preview tablet-width check also needed the same layout wait. Earlier failed regression logs are retained for transparency. This project has not been publicly deployed.
