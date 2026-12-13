# v6.3 — Interactive Architecture Visualizer

## Scope
This cumulative edition starts from the v6.2 ZIP. It adds `architecture.html`, 15 interactive lab companions for the existing curriculum, and links from the associated module and individual lesson pages. The 33 existing individual lessons, 22 modules, 120 component patterns, 60 motion techniques and other v6.2 tools remain in the distribution. This phase adds companions rather than separate new standalone lesson documents.

## Learning coverage
- Atomic design: nested example component tree and highlighted levels.
- CSS box model: editable width/padding/border/margin and real CSS sizing.
- Grid vs Flexbox: item count, container width and distribution.
- Browser rendering: initial, width-change and possible optimized transform paths.
- Frontend data flow: shared quantity and derived views.
- State ownership: scenario classification with feedback.
- Responsive layout: width-controlled layout with illustrative content breakpoints.
- Design tokens: semantic role mapping and theme previews.
- Accessibility focus: native modal, initial focus, Escape and restoration.
- Performance waterfall: synthetic overlapping requests with early discovery and slower network.
- Testing pyramid: adjustable illustrative test allocation.
- CI/CD: healthy release, checks failure, rollback scenario.
- Authentication: valid, expired and rejected sign-in scenarios.
- API lifecycle: success, error, cancellation and bounded retry paths.
- Information architecture: task-specific routes through a simple sitemap.

Each lab contains explanatory stages, next/previous/reset controls for its walkthrough, an exercise, evidence prompt, knowledge check, related lesson and a further-reading URL. The reference links are learning pointers, not a claim of recent individual source review. Content and navigational anchors remain readable without JavaScript. Interactive controls require JavaScript. Lab progress is self-reported and stored locally in `atlas.architecture.v63`; earlier storage keys are unchanged. No accounts, backend or public deployment were added.

## Setup
From the extracted project root: `py -m http.server 8000`, then open `http://localhost:8000/architecture.html`. To regenerate the new lab catalogue and reciprocal links: `py tools/build_architecture.py`. Editable source content: `tools/architecture-content.json`. Generated index and data: `architecture-index.js`, `data/architecture.json`.

## Actual validation
- `py tests/architecture_test.py`: 156 checks passed in isolated Chromium; ordinary HTTP navigation was blocked. Includes all 15 walkthroughs and quizzes, real box measurements, layout modes, data ownership, theme mapping, focus restoration, failure routes, persistence fixture, filters, 60 width checks and a no-JavaScript check. The suite was rerun after adding the atomic tree.
- `py tests/architecture_search_test.py`: one targeted isolated Chromium check passed for the new Ctrl+K search integration.
- `node --check architecture.js` and `node --check script.js`: passed.
- Full main-site regression attempt timed out without producing a result. Prior release logs are retained as historical evidence, not newly executed tests. No claim of full regression success.
- HTTP end-to-end, real storage persistence, touch devices, cross-browser, assistive technology and formal accessibility audits remain unverified.

## Limitations
The API, authentication and deployment diagrams are deterministic scenario walkthroughs; they do not perform real requests, authenticate, build or deploy. Waterfall timings are synthetic, not measured Core Web Vitals. The browser rendering diagram simplifies browser internals; actual performance work requires profiling. The responsive layout lab uses JS-driven illustrative breakpoints, not a container-query implementation. No live architecture scanner is included. The full curriculum subtopic backlog remains open. Next: v6.4 advanced motion engineering (GSAP, Motion for React, Lottie, cleanup, reduced motion and deeper practical projects).
