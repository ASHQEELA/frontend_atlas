# Frontend Atlas v6.5 — Advanced component documentation and usability

## Run

Extract the complete cumulative project and open the `frontend-design-encyclopedia` folder. Run `py -m http.server 8000` (or `python -m http.server 8000`) and visit `http://localhost:8000/start.html`. The original homepage remains at `/index.html`. Existing static Vercel configuration is unchanged; not deployed publicly.

## Implemented

- A start hub with four suggested role-based starting points, grouped tool directory, search across all existing indexes, filtering by content type, progressive result loading, and local study/bookmark counts. Continue prioritizes the first bookmarked unread lesson, then the first unread lesson in catalogue order; it is not an adaptive recommendation engine.
- Shared grouped navigation (Learn, Design, Build, Quality) on 77 secondary pages, including active-location cues, native keyboard-accessible disclosures, escape and outside-click dismissal. The homepage retains its chapter sidebar and gains a Start learning link and a Start here destination. Navigation remains available without JavaScript; search and progress require JavaScript.
- A static contents list on all 41 individual lessons, readable without JavaScript, and a mobile category select in the component library.
- Pattern-specific conceptual anatomy (numbered parts), documented variants/states, decision guidance, HTML elements and attribute names extracted from actual markup, responsive and accessibility checks, avoid/prefer comparisons for all 120 components. Existing live previews, QA scenarios, bookmarks and code examples are preserved.
- Preview theme, density and accent selectors, reset and matching standalone HTML/CSS exports. The preview's initial dark theme sets the body class; CSS-only users must set the class as indicated in the exported CSS. Some patterns do not contain controls affected by density or accent. The inspector changes styles, not arbitrary component-specific props; state support depends on the actual demonstration.
- Eight React and eight Tailwind reference snippets: primary button, text field, checkbox, card, accordion, responsive grid, progress bar, and empty state. These are reference code, not a framework compilation environment; the code is not separately compiled.
- Eight new individual specialist lessons: localization-ready copy; passkeys and account recovery; locale formatting and RTL; cache strategy and stale data; presence and reconnect; analytics taxonomy and privacy-aware experimentation; consent preference centers; and bulk actions and export scope. Each includes a concept map, exercise, quiz, implementation snippet and official reading pointer. Link availability and complete source reviews are pending.
- Refactoring: shared navigation stylesheet and progressive-enhancement script, existing AtlasCore used for the component storage keys, structured guidance and specialist content inputs, shared start hub indexes. Original URLs, component IDs, examples, and storage keys are unchanged. One-time content migration tools are retained for reference and are not intended to be rerun on this already-upgraded tree. No full architecture rewrite.

## Tests actually executed in v6.5

| Suite | Result |
|---|---|
| `tests/v65_test.py` | 57/57 isolated Chromium checks |
| `tests/v65_navigation_isolated.py` | 51/51 isolated Chromium checks, including 45 width checks across 15 pages |
| `tests/component_test.py` | 44/44 isolated regression checks, including all 120 preview renders |
| `tests/browser_test.py` | 34/34 isolated homepage regression checks |
| `tests/defensive_policy_test.py` | 8/8 Python policy checks |
| JavaScript syntax | 26 root JS files pass `node --check` |
| Package/local link check | All 194 v6.4 files retained; 2,745 local page-file references resolved; no missing shared navigation anchors |

Run Python test scripts with Playwright/Chromium installed. Set `ATLAS_ISOLATED=1` for the two historical browser regression scripts when HTTP navigation is blocked. Tests in this release use inline real page assets, mocked storage/clipboard and Chromium, not real HTTP navigation. The attempted intercepted HTTP navigation test (`tests/v65_navigation_test.py`) was blocked with ERR_BLOCKED_BY_ADMINISTRATOR; its log is retained. The first component rerun after markup serialization missed CSS due to a brittle test fixture; canonical stylesheet markup was restored and all 44 checks then passed. Historical test logs from prior releases are not counted as fresh tests. Full real-server navigation, physical touch, cross-browser and screen reader tests remain pending. No claim of WCAG compliance or formal usability study is made.

## Remaining work

- Component-specific property and state controls and annotated preview diagrams for every pattern; framework examples for the remaining 112 patterns; deeper source review and executable framework tests.
- Exhaustive specialist subtopic lessons, source verification and new interactive labs. The eight new lessons are not a complete specialist curriculum.
- Phase 7: a real frontend quality inspector for static HTML checks, issue severity, remediation, report export and builder/playground handoff. Keep measured browser data distinct from static rules.
