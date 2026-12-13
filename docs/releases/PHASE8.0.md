# Frontend Atlas v8.0 — Advanced Learning Management

## What changed

- Dashboard at `/pages/learn/academy.html`: six ordered role-based tracks (beginner, UI/UX, frontend developer, advanced engineer, design systems, QA), lesson completion and bookmark counts, course progress, next unread lesson.
- 44 practice questions: two per module (22 reused module questions, 22 new scenario questions). Module, selected-course or all-module scope; feedback after submission, local attempt history. No certification or exam proctoring.
- Six practical assignments: responsive page, accessible form, API workflow, token system, motion kit and QA audit. Completion requires all rubric items and an evidence note; self-assessed, not automatic code grading.
- Four new standalone lessons: responsive images, test fixtures/negative cases, URL state, accessible live status. 45 total; all have personal note editors. New snippets have not received exhaustive browser compatibility or external source review.
- JSON export and merge of lesson progress and academy state; incoming matching notes and assignment evidence replace existing entries, study/bookmark booleans OR together, attempts deduplicate by ID. Export before import if you need rollback. Backup excludes other tool state. Writes to two localStorage keys are not transactional.
- Partial Bangla localization: dashboard main headings and jump links; English remains the language of lesson content, assessment questions and most controls.
- Opt-in service worker with generated static allowlist (142 files, approximately 1.75 MB uncompressed); no external requests or user data cached. HTTP responses are preferred when online; fallback is the bundled release. Remove/reinstall or update cache version if necessary. Requires secure context; browser storage may be evicted.
- Existing folder structure, previous lesson IDs, routes, code tools and storage keys preserved. Corrected Design Review links that incorrectly pointed at Inspector. Added new routes, nav links and search entry.

## Testing

Current release tests, not historical cumulative counts:

| Suite | Passing checks |
|---|---:|
| Academy isolated Chromium | 38 |
| Academy pure logic | 11 |
| Offline service-worker model (Node fixtures) | 13 |
| Layout and local path checks | 5 |
| Python HTTP server | 5 |
| Design token engine regression | 18 |
| Motion mathematics regression | 16 |
| Defensive policy regression | 8 |

The real Chromium HTTP integration test was attempted but failed to navigate due to `ERR_BLOCKED_BY_ADMINISTRATOR`. This is a test environment blocker, not a passing test. Isolated tests use localStorage and download fixtures; offline lifecycle is tested using a simulated service worker and cache. Real service-worker installation, offline reload, cross-browser and screen-reader testing remain outstanding. See `tests/history/v8-*.txt`. The test scripts for real HTTP and offline usage are included for local verification. No live deployment or GitHub push has been performed.

## Upgrade

Commit existing changes or back up first. Extract the changed-files upgrade into the existing repository root, preserving `.git`. No dependency or cloud configuration is necessary. Run `py tools/serve.py --port 8000` and open the learning dashboard. After review, commit/push and tag v8.0.0. No files should be deleted from the previous release. If local files were modified after v7.0, review changes before overwriting.

## Remaining roadmap

Full English/Bangla translations, finer-grained analytics, additional lesson depth, automated assignment grading and optional authenticated cloud synchronization are deferred. Cloud sync requires a separately configured identity/data backend with privacy rules; the static website remains usable as a guest. Next phase: v9.0 AI-powered Frontend Assistant.
