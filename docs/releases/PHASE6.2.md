# Frontend Atlas v6.2 — Detailed curriculum and master references

Built cumulatively on the v6.1 ZIP. Static HTML/CSS/JS, no runtime installation or backend. Run `py -m http.server 8000` from this folder and visit `/lessons.html`, `/curriculum.html`, `/motion.html`, `/principles.html`, `/design-review.html`, `/security.html` or `/security-labs.html`.

## Coverage of the 26-page master specification

| Requirement | v6.2 delivery | Limits |
|---|---|---|
| Original 22 modules and 40 motion patterns | Retained module overviews, existing tools and motion entries | Module overviews remain distinct from authored lessons |
| Individual curriculum expansion | 33 authored lessons across all 22 modules; structured data, deep links, concept maps, examples, exercises, rubrics, assessments and source pointers; 26 isolated HTML previews | Not an exhaustive lesson for every subtopic; snippets are educational, not all are standalone or fully integration-tested |
| Pages 20–21: two principles lists | All 39 reference entries, search, bookmark/studied state, evaluation prompts and cross-links to overlapping motion/principles where appropriate | Some overlaps are conceptual, not exact equivalents; no claim of universal UX laws |
| Pages 21–22: distinctive website effects | All 20 new entries in the Motion Playground (41–60), opt-in replay, code, reset, stop, supported parameter controls and reduced motion | CSS/SVG/WAAPI teaching illustrations; no production WebGL, shader assets or full 3D engine; before/after is synthetic artwork; some effects share reusable rendering primitives |
| Pages 22–23: 20 UI design tips | All 20 rules, contrasting before/after text examples and persistent review state | Not 20 pixel-accurate live visual comparisons |
| Pages 23–25: 20 defensive security topics | All 20 risk and mitigation entries, searchable and bookmarkable, OWASP links | Defensive education only, no live-target exploits |
| Page 25: 8 safe practice labs | 8 browser policy-decision scenarios plus 8 offline Python policy models/tests | Not a real proxy, database, identity provider, parser, network service or load-testing infrastructure. Real lab evidence remains an exercise deliverable |
| Page 26: separate modes and combined scope | Learning library, principles, design review, security and motion pages; 60 motion entries total; two-technique/default timing comparison | Actual cross-browser, device, assistive-technology and animation-fidelity evaluation remains |

Reference wording is extracted from the supplied DOCX tables in `data/master-references-v62.json`. The authored lessons are in `data/lessons-v62.json` and two pipe-delimited source files. References are official-documentation pointers; individual sources have not all been reviewed for currency. Selected pointers checked against search results: MDN Web Animations API and reduced motion, W3C WCAG 2.2 and labeling controls, OWASP Input Validation, Authentication and REST Security cheat sheets. No external libraries are needed for the new pages. Progress is browser-local and is not synced. Existing module progress key is unchanged; new lesson and review progress uses `atlas.lessons.v62`.

## Verification and reproduction

- `python tests/curriculum_motion_v62_test.py`: updated v6.1 curriculum and motion regression suite, 109 checks passed in isolated Chromium. The original v6.1 test has old fixed catalogue counts; use the updated script instead.
- `python tests/v62_test.py`: all-in-one new feature test. The initial run timed out after 90 successful assertions, including all 33 lesson assessments, 20 reduced-motion advanced examples and normal examples 41–51. The remaining feature checks ran in `tests/v62_remaining_test.py`: normal examples 52–60, slider, comparison, source copy and stop passed; an initial 320px overflow assertion failed. This was fixed and `tests/v62_responsive_test.py` passed all 28 checks (21 responsive width assertions, six catalogue counts and no uncaught errors on the tested pages). Original logs retained for traceability; do not add their overlapping counts as a cumulative total.
- `python tests/defensive_policy_test.py`: 8 offline Python unit tests passed.
- Static local file references: 1,338 resolved, zero missing in the checked learning pages. JavaScript syntax checks passed for motion, learning and search.
- Main-page regression: the actual localhost navigation attempt was blocked by the administrator; `ATLAS_ISOLATED=1 python tests/browser_test.py` passed all 33 checks after updating its fixture to include the new search data.
- Browser checks used isolated Chromium rendering and storage/clipboard fixtures, not full HTTP integration. Previous release test logs remain historical and were not all rerun. No formal WCAG audit, full external link check, or real-device testing completed.

## Regeneration and next steps

The generated static output is ready to serve. To regenerate the new curriculum from a fresh v6.1 base, copy `data/lessons-v62*.txt`, `tools/build_v62.py`, `tools/upgrade_motion_v62.py`, `tools/advanced-cases.txt` and new CSS/JS into that base and run the build tools with the master DOCX. These are one-time upgrade generators, not idempotent build steps; generated pages also contain subsequent QA fixes and navigation integrations. For normal content edits, edit the structured files and corresponding generated pages; a fully idempotent build pipeline is future work.

Next: v6.3 architecture visualizer, detailed annotated visuals, deeper lesson-by-lesson content and citations. v6.4 production-quality advanced motion, GSAP/Motion/Lottie and physical-device profiling. v6.5 component API and specialist lessons. Phase 7 quality inspector remains planned.
