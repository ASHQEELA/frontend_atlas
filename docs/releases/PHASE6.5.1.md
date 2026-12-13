# v6.5.1 — Project structure maintenance release

## Scope

Source: the user-uploaded `frontend-design-encyclopedia(1).zip`, containing 222 files. All original files are accounted for by `tools/layout-map.json`; previous documentation/test reports are archived rather than deleted. There are 78 HTML pages in the actual input (77 moved under `pages/`, with `index.html` left at root), including 22 modules and 41 individual lessons. The original 120-component, 60-motion, and 15-architecture-lab features remain in place. No Phase 7 functionality was added.

### Migration decisions

- Organize pages by user-facing domain: Learn, Design, Build, Quality. Organize JS by matching feature ownership and styles by domain.
- Keep structured data in its existing `data/` directory. Keep generated/source indexes in feature-specific JS folders and preserve their stable logical identifiers.
- Preserve relative static links, fragment anchors, localStorage/sessionStorage keys and import/export formats. Resolve dynamic search/handoff links through `AtlasRoutes.url` and a per-page root meta tag. No `<base>` tag is used because it could break local fragment navigation.
- Keep `index.html` at the root. No duplicate legacy pages are shipped. Python server and Vercel redirects support old `.html` and extensionless routes. Plain static servers require current URLs or equivalent redirects.
- Historical flat-layout generators and browser suites were separated. A temporary compatibility workspace can run historical suites; those tests do not establish nested routing. Current tests validate the new layout directly.
- Retain the original static architecture (HTML/CSS/JS). No build framework or backend introduced. The supplied server is for development only.

## Actual verification

| Check | Result |
|---|---|
| Layout tests | 5 passed; 222 original file mappings, 2,823 local relative references, 78 pages, JS syntax and redirect config |
| Python HTTP tests | 5 passed; all 154 alias redirects preserve query strings; nested HTML and assets served |
| Nested isolated Chromium | 70 checks passed, including 45 responsive checks on 15 pages, search and deep-link resolution, storage progress and lesson anchors |
| Historical v6.5 regression via temporary adapter | 57 checks passed |
| Motion mathematics / shared utilities | 16 checks passed |
| Design token engine | 18 checks passed |
| Defensive policy | 8 tests passed |

Total: 179 checks across those suites, counting each suite's reported checks (not counting the 2,823 references or 154 aliases as additional tests). Historical test reports are preserved and not included in this total.

## Limitations

Chromium HTTP navigation failed with `net::ERR_BLOCKED_BY_ADMINISTRATOR` for both localhost and intercepted atlas.test routes. Python HTTP requests to the actual local server succeeded. The isolated Chromium tests render actual nested source files and assets, validate computed destinations and check interactions but do not prove real browser navigation, browser redirect fragment retention, or cross-page sessionStorage handoff end-to-end. `tests/navigation_test.py` is included to run locally. Vercel redirects are statically validated, not tested against a deployed site. Full regression of every prior suite, cross-browser tests and formal accessibility review remain outstanding. The archived generators have not been rewritten for the nested layout. No UI redesign is included.

Run from a fresh directory with `py tools/serve.py --port 8000`. Keep the same browser origin as the earlier site to retain browser-local progress. See the root README for current paths and commands.
