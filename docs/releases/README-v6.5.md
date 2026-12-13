# Frontend Atlas — Edition 06.5

An illustrated, interactive encyclopedia of modern frontend design and engineering. Learn how web interfaces are structured, study common patterns, experiment with real controls, and review a project against a practical QA checklist.

## Features

- 14 numbered learning/reference topics, an overview, and a 24-item project review checklist.
- Original 25 illustrated section categories, now expanded with usage guidance, structure, design considerations, QA scenarios and copyable HTML snippets.
- Catalog search, category filters, saved guides and global chapter/guide search (`Ctrl+K` / `Cmd+K`, `/` for catalog search).
- Six expandable component groups and functional action/feedback demonstrations.
- Four interactive labs: responsive grid, form validation/async states, accessible disclosure and native dialog, and WCAG contrast calculator.
- Six-question knowledge check with explanations and local personal best.
- Browser-local bookmarks and review progress, with Markdown report export.
- Mobile navigation, keyboard focus, reduced-motion handling, improved reading sizes and responsive layouts.
- Reference links to MDN, W3C, web.dev, OWASP and Playwright.

## Edition 04 — Live Code Playground

- Open `playground.html` from the main navigation or choose **Edit in playground** on any component detail.
- Edit HTML, CSS and JavaScript with manual/automatic preview, console diagnostics, responsive viewport presets and focus mode.
- Load all 120 component templates or three starter experiments; save locally, import/export JSON and export standalone HTML.
- React and Tailwind copyable source references include runnable vanilla equivalents. No framework runtime or internet connection is needed for the playground itself.
- See `PHASE4.md` for workflow, security limitations, and actual test results.

## Quick start (Windows / VS Code)

1. Extract the ZIP and open the `frontend-design-encyclopedia` directory in VS Code.
2. In the terminal, run:

```powershell
py -m http.server 8000
```

3. Open `http://localhost:8000` in a modern browser. If `py` is not installed, use `python -m http.server 8000` or VS Code Live Server.

There is no application dependency installation or build command. Opening `index.html` directly also renders the reference content, but HTTP/HTTPS is recommended for reliable local storage and clipboard permissions.

## Vercel deployment

Push the directory's contents to a GitHub repository, import the repository into Vercel, select the Other framework preset and leave the build command unset. Serve the repository root (or select this folder as the root if it is nested). The included `vercel.json` enables clean URLs; no environment variables or backend are required. This ZIP has not been deployed to a public URL.

## Project structure

```text
frontend-design-encyclopedia/
├── index.html          # Original and expanded learning sections
├── styles.css          # Original editorial visual system
├── enhancements.css    # Edition 02 UI, responsive and accessibility refinements
├── guides.js           # 25 guide records and six quiz questions
├── script.js           # Search, dialogs, bookmarks, labs, quiz, checklist
├── favicon.svg         # Atlas mark
├── vercel.json         # Static hosting configuration
├── README.md
├── IMPROVEMENTS.md     # Audit and prioritized roadmap
└── tests/
    ├── browser_test.py # Playwright Chromium workflow tests
    └── results.txt     # Actual isolated run output
```

## Browser tests

From the project root:

```powershell
py -m pip install playwright
py -m playwright install chromium
py tests/browser_test.py
```

The suite starts an ephemeral local HTTP server. It uses installed Chromium if available, otherwise the Playwright-managed Chromium binary. `CHROMIUM_PATH` can override the executable. Tests cover catalog filters, dialogs, copy, local persistence, form recovery, contrast calculation, quiz scoring, export, mobile navigation and horizontal overflow at 320, 390, 768, 1024 and 1440 pixels.

**Validation scope:** In the authoring environment, managed Chromium policy prevented HTTP navigation. The isolated mode (`ATLAS_ISOLATED=1` on Linux/macOS; `$env:ATLAS_ISOLATED='1'` in PowerShell) embeds the local project content into a browser document and uses explicit storage, clipboard and download fixtures. The 33 passing checks are from this isolated mode, not a deployed site or full integration run. Run the normal mode on your own machine to verify the real browser APIs. No Lighthouse score, cross-browser certification or full WCAG audit is claimed.

## Data and privacy

The site does not require an account, API key, server or database. Saved guides, checklist marks and quiz best scores are stored in local storage under `atlas.v2.*` on the current browser origin. Clearing site data removes them. If local storage is unavailable, the current page still works without persistence. The sample form simulates submission and never sends an email or network request. Snippets are teaching examples, not complete backend integrations. Optional Google Fonts requests require an internet connection; system fonts are used as fallback.

## Edition 03 — Component encyclopedia

Open **120 components** from the main atlas header, or visit `http://localhost:8000/components.html`.

The new catalog contains 120 individual patterns in 12 categories, with 10 per category: Navigation, Actions, Forms and inputs, Advanced inputs, Containers and overlays, Data display, Feedback and states, Layout and content, Authentication and account, Commerce, Application and workspace, and Media and interaction.

Each detail view has a shareable hash URL (for example `components.html#modal-dialog`), example preview, usage guidance, accessibility guidance, a common mistake, a QA scenario, related patterns, previous/next navigation, and code export. Search by name or topic, filter by category and study state, save favorites and mark patterns studied. The catalog's `Ctrl+K` / `Cmd+K` focuses its search; the main atlas search also finds component records.

The preview is a sandboxed iframe with scripts and local form-event handling, without same-origin access. A restrictive CSP prevents network resource loads and form destinations. Examples use fictional data and are educational, not live commerce, account creation, messaging or uploads. Some examples are static representations (e.g. shopping cart, audio transcript); interactive examples use native controls or shared JavaScript. Do not enter real credentials or personal information. Copy individual HTML/CSS/JS or select **Standalone HTML file** to copy a complete document; the download action exports the same standalone document. The shared CSS and JS cover multiple component patterns, so the full example may include unused rules. Clipboard permission can require a manual copy fallback.

Component favorites and study progress are stored separately under `atlas.v3.*`; the existing `atlas.v2.*` keys remain unchanged. There is no backend or cloud synchronization. Data persists only in the current browser/origin if storage is available.

### New files

| File | Purpose |
|---|---|
| `components.html` | Catalog and deep-linked component detail views |
| `component-library.css` | Responsive library design |
| `component-library.js` | Search, filtering, routing, local learning state, exports |
| `components-data.js` | Generated catalog of 120 records |
| `data/components.txt` | Editable source of the component records |
| `preview-assets.js` | Shared preview styling and behavior |
| `tools/build_catalog.py` | Rebuild the generated data after editing the source |
| `tests/component_test.py` | New Playwright browser checks |
| `tests/component-results.txt` | Actual Phase 3 test output |

### Tests

Install the test-only dependency and browser, then run both suites:

```powershell
py -m pip install playwright
py -m playwright install chromium
py tests/browser_test.py
py tests/component_test.py
```

In restricted environments set `$env:ATLAS_ISOLATED = '1'` before running the suites. This uses real Chromium rendering, with local storage, clipboard and downloads mocked, instead of normal HTTP navigation. The normal HTTP navigation attempt was blocked by the execution environment. See the two results files. This is not a formal WCAG conformance audit; assistive-technology and cross-browser testing remain future work.

### Future phase

Phase 4 is now implemented; see the Edition 04 section and `PHASE4.md`.

**Edition 03 measured test results:** 33 main-atlas checks and 44 component-library checks passed (77 total). The latter includes rendering all 120 example documents. Both runs used the isolated mode described above.

## Edition 04 testing

With Playwright and Chromium installed as above, run `py tests/playground_test.py` in addition to the existing two suites. In restricted environments use `$env:ATLAS_ISOLATED = "1"`. Actual results: 46 new checks + 77 regression checks = 123 passed in isolated Chromium. Normal HTTP navigation was blocked in this environment. Edition 05 is now implemented; see below.

## Edition 05 — Visual website builder

Open `http://localhost:8000/builder.html` or select **Website builder** in the navigation. Compose pages from 12 section types and four starter layouts, edit text, page colors, fonts, spacing and alignment, drag/reorder layers, duplicate/delete sections and undo/redo changes. Preview fluid, mobile, tablet or desktop layouts. Save websites locally, export HTML/CSS or editable JSON, and open generated code in the playground.

New files: `builder.html`, `builder.css`, `builder-data.js`, `builder.js`, `PHASE5.md`, `tests/builder_test.py` and phase 5 test logs. Local storage uses `atlas.v5.websites`; the one-time playground handoff uses `atlas.v5.playground` in session storage. Earlier storage keys are unchanged.

Run `py tests/builder_test.py` alongside all three earlier suites. Final isolated runs: 172 checks passed (49 builder + 123 regression checks). Native drag and normal HTTP integration have not been certified; see `PHASE5.md` for exact test limitations, workflow and scope. No public deployment or backend. Next: Edition 06 design system generator.

## Edition 06 — Design system studio

Open `http://localhost:8000/design-system.html`. Generate 11 brand shades and two independent semantic themes; customize nine typography steps, thirteen spacing steps, radius, border, elevation and content width; inspect interactive previews and seven contrast pairs per mode. Export CSS custom properties, Atlas token JSON, Tailwind v3 configuration and editable project JSON. Save up to 20 systems locally, apply the active six-setting theme to a website in the builder, or open the full token-powered sample in the playground. All existing features are retained.

See [PHASE6.md](PHASE6.md) for setup, detailed integration behavior and test limitations. Final checks: 18 Node engine + 47 isolated browser + 172 isolated regression = 237 checks passed. Normal HTTP browser navigation remains blocked in this environment. The builder handoff maps its existing six theme settings only; the playground receives the full dual-theme token CSS. No new runtime dependencies, backend or deployment. Next: Edition 07 frontend quality inspector.

## v6.1 — Curriculum & Motion expansion

This cumulative update adds `curriculum.html`, 22 static module overview pages, role-based learning paths, glossary, specialist topic catalogue and `motion.html` with all 40 motion patterns from the supplied blueprint. No backend is needed. See [BLUEPRINT-IMPLEMENTATION.md](BLUEPRINT-IMPLEMENTATION.md) for coverage, test evidence, limitations and the remaining content backlog. The previous v7 quality inspector remains a future phase.

## v6.2 — Curriculum expansion

See [PHASE6.2.md](PHASE6.2.md) for current coverage, testing and limitations (earlier sections describe historical releases). New routes: `lessons.html` (33 authored lessons), `principles.html` (39 reference entries), `design-review.html` (20 rules), `security.html` (20 defensive topics), `security-labs.html` (8 scenario exercises with optional offline Python models), and the expanded `motion.html` (60 techniques). Run `py -m http.server 8000` in this directory, then open `http://localhost:8000/lessons.html`. No backend or runtime dependencies. Test instructions and actual results are in PHASE6.2.md.

## v6.3 — Architecture Lab

Open `http://localhost:8000/architecture.html` after running the static server. Explore 15 interactive architecture companions with visual models, walkthroughs, scenarios, exercises, quizzes and local completion tracking. The homepage Ctrl+K search includes labs. See [PHASE6.3.md](PHASE6.3.md) for exact scope, generation instructions, actual test results and limitations. 156 isolated architecture checks and one targeted global search check passed. The full main-site regression attempt timed out; earlier logs remain historical. No backend or new runtime dependencies.

## v6.4 — Motion Engineering Studio

Open `motion-studio.html` for timeline editing, cubic Bézier curves, spring physics, scroll motion, Canvas particles, frame timing and vector playback. Framework snippets are reference integrations; no dependencies are needed to run native labs. See [PHASE6.4.md](PHASE6.4.md) for implementation decisions, tests and remaining work.


## v6.5 — Component documentation and usability

Open `start.html` for role-based starting points, cross-catalogue search, a tool directory and local learning progress. All 120 component records have pattern-specific anatomy, variants, states, and design guidance. Eight components include React/Tailwind reference snippets. The component inspector has theme, density and accent controls; standalone exports match these settings. Eight new specialist lessons bring the individual lesson count to 41. Shared grouped navigation and section links improve wayfinding. See [PHASE6.5.md](PHASE6.5.md) for scope, test results and limitations. No additional website runtime dependencies are required.
