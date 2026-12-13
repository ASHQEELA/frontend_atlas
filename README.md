# Frontend Atlas — v8.0 (Advanced Learning Management)

An illustrated, interactive encyclopedia of frontend design and engineering. v8.0 adds a browser-local learning dashboard, six course paths, 44 assessment questions, six rubric-based assignments, study notes, backup and an opt-in offline pack. The v7.0 Quality Inspector remains available. Existing curriculum, tools and storage formats are retained.

## Run locally (Windows / VS Code)

Extract the ZIP to a new folder and open `frontend-design-encyclopedia` in VS Code. From the project root:

```powershell
py tools/serve.py --port 8000
```

Open http://localhost:8000/ or http://localhost:8000/pages/start.html. The supplied Python standard-library server serves static files and redirects older flat page addresses to the new paths. No database, API key, Node.js runtime or package install is needed. If `py` is unavailable, use `python` instead.

`py -m http.server 8000` and VS Code Live Server still work for current links, but do not implement legacy redirects. Opening HTML directly can render the static content; storage/clipboard and cross-page handoff behavior are most reliable over HTTP/HTTPS. The homepage retains the existing optional Google Fonts requests.

## Source navigation

```text
frontend-design-encyclopedia/
├── index.html                  # original homepage
├── README.md
├── vercel.json                 # hosting and legacy redirects
├── pages/
│   ├── start.html              # learning hub, search and progress
│   ├── learn/
│   │   ├── academy.html        # personal learning dashboard
│   │   ├── curriculum.html
│   │   ├── lessons.html
│   │   ├── architecture.html
│   │   ├── modules/            # 22 module pages
│   │   └── lessons/            # 45 lesson pages
│   ├── design/                 # components, principles, review, tokens
│   ├── build/                  # builder and code playground
│   │   └── motion/             # gallery and motion engineering studio
│   └── quality/                # inspector, defensive security curriculum and labs
├── scripts/
│   ├── core/                   # shared storage, navigation, route map
│   ├── home/                   # atlas, guides and learning hub
│   ├── learn/                  # learning state and indexes
│   │   └── architecture/       # architecture engine and index
│   ├── design/
│   │   ├── components/         # 120 components and preview assets
│   │   └── tokens/             # design-system engine and UI
│   ├── build/
│   │   ├── builder/
│   │   ├── playground/
│   │   └── motion/
│   └── quality/                # inspector engine, preview and controller
├── styles/                     # core, home, learn, design, build, quality
├── assets/icons/               # favicon and future visual assets
├── data/                       # structured curriculum and reference data
├── labs/                       # local defensive policy models
├── docs/releases/              # release history, migration notes
├── tests/                      # current tests, legacy suites, history
└── tools/                      # development server, route sync, legacy tools
```

## Main entry points

| Area | Current path |
|---|---|
| Home | `/` |
| Start here | `/pages/start.html` |
| Learning dashboard | `/pages/learn/academy.html` |
| Curriculum | `/pages/learn/curriculum.html` |
| Lessons | `/pages/learn/lessons.html` |
| Architecture | `/pages/learn/architecture.html` |
| Components | `/pages/design/components.html` |
| Principles | `/pages/design/principles.html` |
| Design review | `/pages/design/design-review.html` |
| Design system | `/pages/design/design-system.html` |
| Builder | `/pages/build/builder.html` |
| Playground | `/pages/build/playground.html` |
| Motion gallery | `/pages/build/motion/motion.html` |
| Motion studio | `/pages/build/motion/motion-studio.html` |
| Quality inspector | `/pages/quality/inspector.html` |
| Security | `/pages/quality/security.html` |
| Security labs | `/pages/quality/security-labs.html` |

## Maintain the project

- HTML links and asset references are relative to the physical HTML file, including nested lessons. In-page anchors stay unchanged.
- `tools/layout-map.json` records each original file's current location; `scripts/core/routes.js` resolves stable page IDs for dynamic navigation. Lesson and curriculum indexes retain logical IDs deliberately so existing localStorage keys do not change.
- When relocating a page, update the layout map, relative HTML links, and its `atlas-root` meta tag, then run `py tools/sync_routes.py` to refresh the JS route map and Vercel redirects. Update page count assertions if adding pages. Run the layout and browser checks after changes.
- Previous content-generator scripts in `tools/legacy/` are retained for reference. They expect the old flat layout; do not run them in the new root. Edit canonical files directly until a new structured content generator is implemented.
- Historical regression suites that assume the flat layout live in `tests/legacy/`. Use the disposable adapter, e.g. `py tools/legacy_workspace.py v65_test.py`. The adapter tests a reconstructed flat view, not actual nested navigation.

## Testing

```powershell
py tests/layout_test.py
py tests/server_test.py
py tests/defensive_policy_test.py
node tests/motion_engine_test.cjs
node tests/design_engine_test.cjs
```

For browser tests, install Playwright for Python and Chromium:

```powershell
py -m pip install playwright
py -m playwright install chromium
py tests/navigation_test.py
py tests/nested_browser_test.py
py tests/inspector_test.py
```

`navigation_test.py` tests actual HTTP browser navigation; `nested_browser_test.py` uses isolated Chromium with real nested source paths and inlined assets. The optional `--intercept` flag on the navigation test attempts route interception. Read `docs/releases/PHASE6.5.1.md` and `tests/history/v651-*` for recorded results and limitations.

## Deploy to Vercel

Use the repository root, Framework Preset **Other**, no build or install command, and no output-directory override. Keep `vercel.json` in the root. The configuration includes 166 temporary redirects covering the old `.html` and extensionless routes. `cleanUrls` is disabled to make the new explicit `.html` routes canonical. Vercel deployment has not been performed in this release. For other hosts, configure equivalent redirects if legacy URLs need to work.

## Upgrade safely

Extract to a new directory; do not overwrite the old project in place, because outdated root-level files would remain. Copy any personal changes manually after reviewing `tools/layout-map.json`. Browser progress is stored by origin; use the same protocol, hostname and port as before to retain localStorage. Existing IDs, keys and saved-project formats are unchanged. If you previously used `localhost`, keep using `localhost` rather than switching to `127.0.0.1` in the browser.

See [migration details](docs/releases/PHASE6.5.1.md) and the [previous README](docs/releases/README-v6.5.md) for historical functionality. See [v7.0 release notes](docs/releases/PHASE7.0.md) for new features and scope. See [v8.0 release notes](docs/releases/PHASE8.0.md) for the current release. Next: v9.0 — AI-powered Frontend Assistant.


## Upgrade the existing deployed Git checkout

Back up or commit personal changes first. Extract the v7 changed-files overlay at the existing repository root, or copy the contents of the cumulative project folder into the checkout (not an extra nested folder). Keep `.git` untouched. Review changes, then run:

```powershell
py tools/serve.py --port 8000
```

Open http://localhost:8000/pages/quality/inspector.html. After local testing:

```powershell
git status
git diff --stat
git add .
git commit -m "Release v8.0 - Advanced Learning Management"
git push origin main
```

If Vercel is linked to `main` with automatic deployments enabled, the push should trigger deployment. Verify the new route on the deployed site. No new environment variables or dependencies are required.

## Learning dashboard (v8.0)

Open `/pages/learn/academy.html`. Select a course, mark lessons studied on their individual pages, take a module/course/full assessment, complete assignment rubrics and save notes. Existing lesson bookmarks and completion use `atlas.lessons.v62`. New notes, assignment evidence, course choice, language choice and up to 100 recent attempts use `atlas.academy.v8`. The backup merges those two keys only; it does not back up builder, playground, components or all other tool data. Keep the same origin to preserve browser storage.

The dashboard includes Bangla section navigation and headings; lesson content and most controls remain English. No account or cloud sync is implemented.

Offline pack: choose Download offline pack over HTTPS or localhost. The versioned manifest is generated by `python tools/build_offline_pack.py` and caches public static files only. When releasing a new version, update the cache version in the generator and `scripts/learn/academy-offline.js`, then regenerate the pack. The offline pack uses network-first requests and the bundled fallback; remove/reinstall if storage is evicted. Test actual offline installation and navigation locally before relying on it.

Run tests: `node tests/academy_engine_test.cjs`, `node tests/offline_pack_test.cjs`, `python tests/academy_isolated_test.py`, `python tests/academy_test.py` (requires Playwright and Chromium), `python tests/layout_test.py`, `python tests/server_test.py`.
