# Curriculum and Motion expansion — v6.1

This cumulative upgrade is based on `docs/Frontend_Atlas_Curriculum_Blueprint_v2_Motion_Playground.docx` and preserves the v6.0 runtime, 120 components, code playground, builder, and design studio. It is an incremental implementation of the blueprint, not a claim that all proposed lessons or acceptance criteria are complete. No backend or cloud account system was added.

## Implemented

- All 22 curriculum module titles and original topic scopes; 22 individually addressable static module overview pages with focused explanation, a practical exercise, reference, example and two-option knowledge check. These are introductory module overviews, not fully expanded lessons for every topic.
- All eight specialist tracks (49 topic titles). Individual specialist lessons are still a content backlog.
- Five role-based ordered learning sequences and module filters; search; bookmarks and progress using localStorage. Progress is local and can be lost when storage is cleared.
- 41 searchable glossary terms, a reference library and 15 compact conceptual maps (not the fully annotated visual diagrams required by the final blueprint).
- All 40 named motion patterns, with runnable or explicitly illustrative previews in sandboxed iframes. CSS, SVG, Web Animations API and a native View Transition API example with feature detection. Examples include finite transitions, status text, replay, stop, reset, reduced motion and default timing comparison. Controls for timing, delay, easing, intensity, direction and start trigger apply where supported; scroll/gesture/native API patterns use technique-specific behavior. Compare mode compares current and default settings of the same pattern, not arbitrary pairs. Standalone source is the actual iframe document, including the shared demonstration engine. Source download and clipboard require browser support; copy has a manual fallback.
- Motion foundation topics, the seven motion tokens, seven technology descriptions and six practical project exercises from the blueprint. External animation libraries (GSAP, Motion for React, Lottie) are described, not installed or executed.
- Navigation from earlier tools and global search hooks for module and motion records. Static overview content and the motion catalogue are readable without JavaScript.

## Verification

See `tests/curriculum-motion-results.txt` and `tests/blueprint-regression-*.txt` for the current run. The new suite covers both normal/reduced motion rendering for each pattern, search, local state, quiz, comparison, code copy, replay/reset/stop and outer viewport widths. Previous suites were rerun in isolated Chromium. HTTP navigation to localhost was blocked by the environment, so the checks use injected documents and storage/clipboard fixtures. These checks do not prove animation fidelity, full keyboard or assistive technology conformance, physical touch behavior, cross-browser behavior, or production deployment. The standalone code examples in module lessons are illustrative snippets, not a full tested application each. External resource URLs are curated reference starting points; full source link/date review remains outstanding.

## Remaining blueprint work

| Blueprint requirement | Status / next step |
|---|---|
| 22 modules and specialist catalogue | Module overviews and full topic list exist; write the complete individual lessons with the standard template, deeper examples and prerequisites. |
| Lesson template and evidence | Overview structure, example and quiz implemented; add detailed anatomy, explicit accessibility/responsive/performance sections and authoritative per-lesson sources with reviewed dates. |
| Component documentation | Existing 120 component library retained; expand all component lessons to cover the full new specification. |
| Visual teaching | 15 compact maps; create detailed, annotated SVG diagrams and an interactive architecture visualizer. |
| Pattern comparison | Existing patterns and motion default comparison; build comparative UI pattern lessons and two-technique motion comparison. |
| Motion playground | All named demos present; some are intentionally illustrative (gooey reveal, simulated route/shared element, parallax, approximate spring, tab and image transition). Improve fidelity, technique-specific controls, per-pattern lesson rubrics and examples of GSAP/Motion/Lottie. |
| Accessibility and quality | Reduced motion and semantic controls included; full WCAG audit and cross-browser/device verification remain outstanding. |
| Quality inspector | The previously planned v7.0 quality inspector is not implemented by this curriculum expansion. |

## Run

From project root: `py -m http.server 8000` (Windows) or `python3 -m http.server 8000`. Open `http://localhost:8000/curriculum.html` or `http://localhost:8000/motion.html`. No runtime packages needed. For regenerating content only, install python-docx, then run `python tools/build_curriculum.py docs/Frontend_Atlas_Curriculum_Blueprint_v2_Motion_Playground.docx` followed by `python tools/enrich_curriculum.py`. The enrichment step expects freshly generated pages; do not run it twice without regeneration.

For tests, install Python Playwright and Chromium, then run `python tests/curriculum_motion_test.py`. The suite explicitly uses isolated Chromium. For legacy tests use their existing documented commands. Vercel configuration remains unchanged; no public deployment was made.
