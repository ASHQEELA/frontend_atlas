# Frontend Atlas v7.0 — Frontend Quality Inspector

Base: the supplied v6.5.1 refactored archive. This release extends the existing feature-based architecture and retains previous page IDs, content, redirects and local storage keys.

## Features

- Local HTML or text import and paste; optional separate CSS and JavaScript editors. Source size limited to 400 KB (UTF-8) and 6,000 parsed elements. No server endpoint or account required. Full documents are recommended for metadata checks; fragments may produce document-level findings.
- Static checks for semantic structure, headings, IDs, labels, missing alt, ARIA ID references, name candidates, focus style, zoom restrictions, metadata, form behavior, fixed widths, image sizing, resource hints and selected defensive JavaScript/HTML patterns. Regex-based CSS/JS rules are review hints, not parsers or confirmed vulnerabilities.
- Five preview widths (320/375/768/1024/1440 CSS px); actual measured content width, candidate overflowing elements, small controls, simple solid-background text contrast and sampled typography/gap/color values. Layout sampling elapsed time is not page-load performance or Core Web Vitals. Design-token consistency is a heuristic, not a grade.
- Findings have category, suggested priority, evidence, fix, review status and editable note. Search/filter, paginate, export JSON or Markdown, and browser print/save as PDF. Notes are in-memory and exportable; changing preview width replaces measured findings and their notes. No automatic source persistence or report upload.
- Builder and playground transfer current HTML/CSS/JS through a consumed-once same-tab sessionStorage payload. Save projects before leaving; existing unsaved-work warnings remain. The playground transfers its editor source, not the exported bootstrap wrapper. Document-level findings for HTML fragments are expected.
- Integrated in Start here, global search, the homepage QA section and nested Quality menus. Old page IDs and saved data are not changed.

## Isolation and scope

The static engine parses HTML into an inert template. The layout preview is an allowlisted projection with escaped text and attributes, no executable user script, event handlers, external URLs in HTML attributes, SVG, frames or custom elements. The preview iframe is sandboxed without same-origin, form submission, popups or top navigation permissions. A restrictive CSP blocks external resource loads (including CSS URL attempts); only the generated nonce-authorized measurement script runs. The parent validates the message source, opaque origin and random run token. CSS is applied to the projection, not the parent page. Some visual behavior is intentionally removed. These controls reduce risk but are not a formal security certification; use authorized source only, avoid confidential information and do not treat the preview as a hostile-code execution service. Evidence and notes may contain identifying details; review exported reports before sharing.

Static markup checks and the layout preview do not establish WCAG compliance, accessibility-tree correctness, backend security, real site performance, or real-device behavior. Solid text contrast ignores complex backgrounds, overlapping content, pseudo-elements and many color formats; manually verify. Small-target checks do not evaluate spacing/other WCAG exceptions. External assets and JS-driven behavior are omitted; no URL crawler, Lighthouse integration, actual network waterfall or field Web Vitals included. No fabricated score is assigned. The original homepage optional Google Fonts links are unchanged.

## Source references

Reviewed as implementation guidance, not a standards-conformance audit:
- W3C, WCAG 2.2: https://www.w3.org/TR/WCAG22/
- MDN, template element: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/template
- MDN, iframe srcdoc: https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/srcdoc
- web.dev, Web Vitals: https://web.dev/articles/vitals
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org/

## Tests executed for this release

- 52 isolated Chromium inspector checks, including the problematic sample (375px viewport / 948px content, 18 findings including contrast), improved sample (zero implemented findings), security isolation, import/export, source transfer fixtures, mobile reflow and search.
- 70 existing nested-page Chromium regression checks.
- 5 layout validation and 5 HTTP server tests; 156 legacy redirect aliases.
- 18 design token checks, 16 motion engine checks, 8 defensive policy checks.

Total: 174 passed checks/tests across these suites. See `tests/history/v7-*-results.txt` for actual outputs. Initial tests exposed a zero-width preview timing race and a stale status on viewport changes; both were corrected and retested. An external CSS URL produced a browser request-attempt event with failure `csp`; no external request completed in that test. Normal localhost and intercepted HTTP browser navigation were blocked by the execution environment; browser tests therefore use inlined real assets and storage/download fixtures. Actual HTTP server tests ran separately. Real Vercel navigation, same-tab transfers on the deployed site, Firefox/Safari and assistive technology tests remain outstanding. No deployment or Git push was performed for this release.

## Update an existing Git repository

Keep `.git` and the existing SHA-256 repository intact. Copy only the extracted v7 files into the existing checkout (this release removes no previous files). Review `git status` and diffs, run locally, then commit and push to the branch linked to Vercel. The optional changed-files overlay is relative to the project root and is intended for an unchanged v6.5.1 base. Back up or commit local edits first; resolve any custom-file conflicts manually. Do not initialize Git again. See README for commands.
