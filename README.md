<div align="center">
  <img src="assets/icons/favicon.svg" alt="Frontend Atlas logo" width="72" height="72" />
  <h1>Frontend Atlas</h1>
  <p><strong>Learn. Design. Build. Test.</strong></p>
  <p>An interactive encyclopedia for frontend design, engineering and quality assurance.</p>
  <p>
    <a href="https://frontendatlas-eight.vercel.app/">Live website</a> ·
    <a href="https://frontendatlas-eight.vercel.app/pages/start.html">Start learning</a> ·
    <a href="https://frontendatlas-eight.vercel.app/pages/learn/academy.html">Learning dashboard</a> ·
    <a href="https://github.com/ASHQEELA/frontend_atlas/issues">Report an issue</a>
  </p>
  <p>
    <img alt="Version 8.0.0" src="https://img.shields.io/badge/version-8.0.0-344b2c?style=flat-square" />
    <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" />
    <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=flat-square&logo=css&logoColor=white" />
    <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
    <img alt="Static site" src="https://img.shields.io/badge/architecture-static-344b2c?style=flat-square" />
    <img alt="Hosted on Vercel" src="https://img.shields.io/badge/hosted_on-Vercel-000000?style=flat-square&logo=vercel" />
  </p>
</div>

[![Frontend Atlas home page](docs/screenshots/home.png)](https://frontendatlas-eight.vercel.app/)

## Overview

Frontend Atlas connects the principles behind usable interfaces with the practical work of implementing, reviewing and maintaining them. It combines a visual reference library, structured curriculum, interactive development tools and quality inspection in a single browser-based workspace.

Rather than prescribing one design style or framework, Atlas explains **what a pattern does, why it matters, when to use it, how to implement it and how to verify it**. Learners can move from a concept to a working example, customize the example, and review the resulting interface.

**Current documented release:** v8.0.0 — Advanced Learning Management. The deployed site may advance independently of this documentation.

## Contents

- [Platform at a glance](#platform-at-a-glance)
- [Features and screenshots](#features-and-screenshots)
- [Curriculum](#curriculum)
- [Getting started](#getting-started)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Data, privacy and offline learning](#data-privacy-and-offline-learning)
- [Testing and quality](#testing-and-quality)
- [Deployment and releases](#deployment-and-releases)
- [Maintenance](#maintenance)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [References and license](#references-and-license)

## Platform at a glance

| Learn | Design | Build | Test |
| --- | --- | --- | --- |
| 22 curriculum modules | 120 component patterns | Visual website builder | 8 inspection categories |
| 45 standalone lessons | 25 illustrated section guides | HTML/CSS/JS playground | 20 defensive security topics |
| 6 role-based learning paths | 39 UX principle entries | 60 motion demonstrations | 8 local security exercises |
| 44 assessment questions | 20 design-review rules | 8 motion engineering sections | Exportable QA reports |
| 6 practical assignments | Design token studio | 15 architecture labs | Responsive preview measurements |

Counts describe the v8.0 source release; they are not usage analytics or claims of certification. The 39 UX entries include overlapping principles from the reference curriculum.

Atlas is intended for frontend learners, UI/UX designers, frontend engineers, design-system builders, SQA engineers and technical teams. The site is usable without an account; no mandatory subscription, AI API or backend is part of v8.0.

## Features and screenshots

> Screenshot note: the images in this README are captures of the actual v8.0 HTML, CSS and JavaScript rendered in Chromium at a 1440 × 1000 desktop viewport. Direct navigation to the public deployment was unavailable to the capture environment, so the local project was rendered with inlined assets and browser-storage fixtures. External fonts may differ from the deployed website. Screenshots use demo content and a fresh learning state, not real user records.

### 1. Academy — structured learning

[Open the learning dashboard](https://frontendatlas-eight.vercel.app/pages/learn/academy.html)

![Learning dashboard showing course selection and progress](docs/screenshots/learning-dashboard.png)

Choose a path, discover the next unread lesson, track studied content, take practice assessments and save study notes. Six self-reviewed assignments connect course material to the development tools. Results include answer feedback and local attempt history. Learning records can be exported and merged from a JSON backup.

| Learning path | Focus |
| --- | --- |
| Frontend foundations | Web concepts, visual foundations and accessible layouts |
| UI/UX designer | User journeys, hierarchy, components, tokens and motion |
| Frontend developer | CSS, browser behavior, architecture, APIs, testing and deployment |
| Advanced engineer | State, resilience, performance, security and production |
| Design-system builder | Token architecture, reusable components and documentation |
| Frontend QA engineer | Functional behavior, accessibility, security and quality review |

Assessment questions are for self-study. Assignment completion uses a rubric and evidence notes; it is not automated code grading or an accredited qualification.

### 2. Curriculum and architecture

| [Curriculum](https://frontendatlas-eight.vercel.app/pages/learn/curriculum.html) | [Architecture labs](https://frontendatlas-eight.vercel.app/pages/learn/architecture.html) |
| --- | --- |
| ![Curriculum module navigation](docs/screenshots/curriculum.png) | ![Architecture lab showing atomic design](docs/screenshots/architecture-lab.png) |

The curriculum offers module overviews and standalone lessons with learning objectives, implementation examples, exercises, knowledge checks and references. Fifteen architecture labs cover topics such as the CSS box model, Grid and Flexbox, browser rendering, state ownership, accessibility focus, network waterfalls, API requests and CI/CD. Labs include real CSS demonstrations and clearly identified educational simulations.

### 3. Component encyclopedia

[Browse 120 components](https://frontendatlas-eight.vercel.app/pages/design/components.html)

![Searchable component catalog](docs/screenshots/component-library.png)

Explore 12 categories, filter by learning status, bookmark examples and open an individual component for purpose, conceptual anatomy, variants, interaction states, HTML API guidance, accessibility and QA scenarios.

![Primary button preview and implementation source](docs/screenshots/component-detail.png)

The component inspector provides theme, density, accent and viewport settings. Copy HTML, shared CSS or JavaScript, export standalone examples, or open a component in the playground. Eight selected components include React and Tailwind reference snippets. Some examples illustrate a pattern without implementing a full production workflow.

### 4. Design system studio

[Create a design system](https://frontendatlas-eight.vercel.app/pages/design/design-system.html)

![Token studio with palette controls and live preview](docs/screenshots/design-system.png)

Generate an 11-shade brand palette, independently configure light and dark color roles, define typography and spacing scales, and customize elevation, borders and radii. Preview styled components and check selected WCAG contrast pairs. Export CSS custom properties, JSON tokens and Tailwind CSS v3 configuration, or transfer supported theme settings into the visual builder. Palette generation is deterministic, not AI-based.

### 5. Visual website builder and code playground

| [Website builder](https://frontendatlas-eight.vercel.app/pages/build/builder.html) | [Code playground](https://frontendatlas-eight.vercel.app/pages/build/playground.html) |
| --- | --- |
| ![Visual builder with section palette, canvas and inspector](docs/screenshots/website-builder.png) | ![HTML CSS and JavaScript editor with live counter preview](docs/screenshots/code-playground.png) |

**Website builder:** compose pages from 12 section types using drag-and-drop or alternative controls; customize page styling, content and section properties; reorder, duplicate and remove sections; undo/redo changes; preview responsive layouts; save projects locally and export HTML, CSS or JSON. Four starter layouts are available. Generated sites can be transferred to the playground or inspector. Contact forms are demonstrations without backend submission.

**Code playground:** edit HTML, CSS and JavaScript, run isolated previews, inspect console messages, change viewport width, save experiments and import/export project files. All 120 component patterns can be opened for customization. React and Tailwind examples are reference code, not a live framework compiler. The execution sandbox is intended for trusted educational experiments.

### 6. Motion gallery and engineering studio

| [Motion Playground](https://frontendatlas-eight.vercel.app/pages/build/motion/motion.html) | [Motion Engineering Studio](https://frontendatlas-eight.vercel.app/pages/build/motion/motion-studio.html) |
| --- | --- |
| ![Motion gallery with filterable patterns and preview controls](docs/screenshots/motion-playground.png) | ![Motion studio timeline and keyframes](docs/screenshots/motion-studio.png) |

The gallery includes 40 core techniques and 20 advanced effects, with isolated previews, configurable timing, replay/reset, comparison, reduced-motion alternatives and source export. Selected advanced effects are simplified CSS, SVG or Web Animations API illustrations rather than full WebGL production implementations.

The studio covers timeline sequencing, cubic Bézier curves, spring physics, scroll behavior, canvas particles, frame callback measurement, SVG/vector exploration and framework integration guidance. GSAP, Motion for React and Lottie are teaching references; the site does not bundle their full runtimes. Frame intervals are measured locally and are not equivalent to Core Web Vitals or GPU profiling.

### 7. Frontend Quality Inspector

[Inspect frontend source](https://frontendatlas-eight.vercel.app/pages/quality/inspector.html)

![Quality Inspector with sample source loaded](docs/screenshots/quality-inspector.png)

Inspect pasted/imported HTML, CSS and JavaScript, or transfer source from the builder or playground. Review categorized findings with evidence, recommended fixes, priority, review status and notes. Measure simplified layouts at 320, 375, 768, 1024 and 1440 px, then export reports as JSON, Markdown or through browser print/PDF.

The inspector checks selected structural, accessibility, SEO, responsive, form, design consistency, performance and security patterns. It does **not** execute supplied JavaScript, load external assets in its preview, crawl arbitrary live websites, run Lighthouse or certify standards compliance. Static findings are review candidates rather than proof of vulnerabilities. Manual verification is essential.

### 8. Principles, design review and security

| Workspace | What it teaches |
| --- | --- |
| [Principles & heuristics](https://frontendatlas-eight.vercel.app/pages/design/principles.html) | 39 entries on UX psychology, interaction and motion principles |
| [Design review](https://frontendatlas-eight.vercel.app/pages/design/design-review.html) | 20 practical UI rules with before/after guidance and a saved review checklist |
| [Security curriculum](https://frontendatlas-eight.vercel.app/pages/quality/security.html) | 20 defensive risk classes and mitigation concepts |
| [Security labs](https://frontendatlas-eight.vercel.app/pages/quality/security-labs.html) | Eight authorized local practice exercises and Python policy models |

Design heuristics are starting points, not universal rules. Security exercises use synthetic data and local models; do not test systems without permission. The exercises are not an actual production proxy, database or authentication environment.

## Curriculum

The 22 modules retain their stable numbering and are connected to relevant lessons, reference material and tools.

| # | Module | # | Module |
| --- | --- | --- | --- |
| 01 | Frontend foundations | 12 | Forms and complex workflows |
| 02 | UX and information architecture | 13 | Accessibility engineering |
| 03 | Visual design principles | 14 | Performance engineering |
| 04 | Website anatomy and page sections | 15 | Frontend security |
| 05 | UI component encyclopedia | 16 | SEO and discoverability |
| 06 | Interaction and state design | 17 | Testing and debugging |
| 07 | Design systems | 18 | Deployment and production |
| 08 | CSS layout and responsive engineering | 19 | Advanced frontend patterns |
| 09 | Browser internals | 20 | Specialized interfaces |
| 10 | Frontend architecture | 21 | Practical projects and assessments |
| 11 | Data and API integration | 22 | Motion and interaction design |

Eight specialist tracks additionally cover UX writing, identity, localization, offline experiences, real-time interfaces, analytics, privacy and data-heavy interfaces. Standalone lesson coverage is expanding; not every subtopic in every module has a full individual lesson yet.

## Getting started

### Use the hosted site

Visit **[frontendatlas-eight.vercel.app](https://frontendatlas-eight.vercel.app/)**. Start with the [tool directory](https://frontendatlas-eight.vercel.app/pages/start.html) or the [Academy](https://frontendatlas-eight.vercel.app/pages/learn/academy.html). Use `Ctrl + K` on the main atlas to search for a topic or tool.

### Run locally

Requirements: a modern browser, Git if cloning, and Python 3 for the supplied development server. Node.js and Playwright are optional test dependencies only.

```powershell
git clone https://github.com/ASHQEELA/frontend_atlas.git
cd frontend_atlas
py tools/serve.py --port 8000
```

On macOS/Linux, or if the Windows `py` launcher is not installed:

```bash
python3 tools/serve.py --port 8000
```

Open [http://localhost:8000/](http://localhost:8000/). The supplied server handles old URL redirects and nested routes. A basic static server (`python -m http.server 8000`) also works for current paths but does not implement the legacy redirects. Prefer HTTP/HTTPS to opening files directly because storage, clipboard and tool handoffs depend on browser origin behavior.

There is **no application dependency installation, build step, database or API key** required for this release. Git's object format is inherited when cloning; use a Git client compatible with the repository's actual format.

### Entry points

All paths below are relative to the project root and can be opened on localhost or the deployed site.

| Area | Entry point |
| --- | --- |
| Atlas | [`index.html`](index.html) |
| Start here | [`pages/start.html`](pages/start.html) |
| Academy | [`pages/learn/academy.html`](pages/learn/academy.html) |
| Curriculum | [`pages/learn/curriculum.html`](pages/learn/curriculum.html) |
| Individual lessons | [`pages/learn/lessons.html`](pages/learn/lessons.html) |
| Architecture | [`pages/learn/architecture.html`](pages/learn/architecture.html) |
| Components | [`pages/design/components.html`](pages/design/components.html) |
| Principles | [`pages/design/principles.html`](pages/design/principles.html) |
| Design review | [`pages/design/design-review.html`](pages/design/design-review.html) |
| Design tokens | [`pages/design/design-system.html`](pages/design/design-system.html) |
| Builder | [`pages/build/builder.html`](pages/build/builder.html) |
| Playground | [`pages/build/playground.html`](pages/build/playground.html) |
| Motion gallery | [`pages/build/motion/motion.html`](pages/build/motion/motion.html) |
| Motion studio | [`pages/build/motion/motion-studio.html`](pages/build/motion/motion-studio.html) |
| Inspector | [`pages/quality/inspector.html`](pages/quality/inspector.html) |
| Security | [`pages/quality/security.html`](pages/quality/security.html) |
| Security exercises | [`pages/quality/security-labs.html`](pages/quality/security-labs.html) |

## Technology stack

| Layer | Technology / responsibility |
| --- | --- |
| Presentation | Semantic HTML5, native CSS, Grid, Flexbox, responsive styles |
| Interaction | Vanilla JavaScript, DOM APIs and browser events |
| Visual engineering | SVG, Canvas, Web Animations API, CSS transitions and keyframes |
| Preview isolation | Sandboxed iframes and restricted inspector previews |
| Persistence | Browser localStorage, sessionStorage for selected handoffs, JSON exports |
| Offline | Opt-in Service Worker and Cache Storage |
| Content | Structured JSON, JavaScript indexes, static HTML lessons |
| Development | Python standard-library HTTP server and utilities |
| Verification | Python, Node.js and Playwright/Chromium test suites |
| Deployment | Vercel static hosting and redirect configuration |

The core site does not depend on React, Tailwind, GSAP or a frontend bundler at runtime. These technologies appear in selected educational references and export formats. The homepage may request optional external fonts.

## Architecture

The static multi-page architecture separates presentation, feature controllers, reusable engines, data and shared utilities. It keeps deployment simple while allowing different tools to evolve independently.

```mermaid
flowchart TD
    User[Browser user] --> Site[Static HTML pages]
    Site --> Learn[Learn: Academy and curriculum]
    Site --> Design[Design: Components and tokens]
    Site --> Build[Build: Builder, playground and motion]
    Site --> Quality[Test: Quality inspector and security]
    Learn --> Core[Shared routing, navigation and storage]
    Design --> Core
    Build --> Core
    Quality --> Core
    Learn --> Data[Local structured curriculum]
    Design --> Data
    Core --> Storage[(Browser storage)]
    Build --> Frame[Sandboxed development preview]
    Quality --> SafeFrame[Restricted inspection preview]
    Learn --> Offline[Opt-in static offline cache]
```

### Tool interoperability

```mermaid
flowchart LR
    Components --> Playground
    Tokens --> Builder
    Tokens --> Playground
    Builder --> Playground
    Builder --> Inspector
    Playground --> Inspector
    Inspector --> Reports[JSON / Markdown / Print]
    Playground --> Source[HTML / JSON]
    Builder --> Source
```

These diagrams show logical dependencies and handoffs, not a backend network or database topology. Handoffs are one-way where implemented; playground edits do not synchronize back into the visual builder.

## Project structure

```text
frontend_atlas/
├── index.html                    # Illustrated atlas homepage
├── README.md
├── vercel.json                   # Hosting configuration and legacy redirects
├── atlas-offline.js              # Opt-in service worker
├── assets/
│   └── icons/                    # Site branding
├── pages/
│   ├── start.html                # Entry hub and search
│   ├── learn/
│   │   ├── academy.html
│   │   ├── curriculum.html
│   │   ├── lessons.html
│   │   ├── architecture.html
│   │   ├── modules/              # 22 module pages
│   │   └── lessons/              # 45 standalone lessons
│   ├── design/                   # Component, UX and token workspaces
│   ├── build/
│   │   └── motion/               # Motion gallery and engineering studio
│   └── quality/                  # Inspector and security workspaces
├── scripts/
│   ├── core/                     # Shared routes, navigation, storage
│   ├── home/                     # Home, guides and hub logic
│   ├── learn/                    # Learning, assessment and offline logic
│   │   └── architecture/
│   ├── design/
│   │   ├── components/
│   │   └── tokens/
│   ├── build/
│   │   ├── builder/
│   │   ├── playground/
│   │   └── motion/
│   └── quality/                  # Inspector engine, preview and UI
├── styles/                       # Feature-specific and shared CSS
├── data/                         # Structured learning/reference data
├── labs/                         # Defensive Python policy models
├── docs/
│   ├── releases/                 # Version notes and migration history
│   └── screenshots/              # README captures (not offline pack assets)
├── tests/
│   ├── history/                  # Recorded results and limitations
│   └── legacy/                   # Historical regression suites
└── tools/                        # Server, route sync and content utilities
```

## Data, privacy and offline learning

- **Local learning:** lesson completion and bookmarks use `atlas.lessons.v62`; Academy records use `atlas.academy.v8`. Notes, assignments and up to 100 assessment attempts remain in the current browser. No account or cross-device sync is implemented.
- **Backup:** export JSON before clearing storage or importing another backup. Import merges completion/bookmark flags, deduplicates attempts and replaces matching notes and assignment evidence. The backup does not cover every development tool's saved state, and the two storage-key writes are not transactional.
- **Origin:** changing protocol, hostname or port changes the storage origin. Keep the same URL to preserve local progress. Local browser data can be lost when storage is cleared or evicted.
- **Offline learning:** download the pack from Academy over HTTPS or localhost. The v8.0 manifest contains 142 static resources (~1.75 MB uncompressed). It prefers network responses and falls back to cached resources. External links and remote assets still need internet. It caches public static files, not personal learning records. Real offline installation and navigation should be verified on the intended browser.
- **Inspector:** source is not automatically uploaded or permanently stored by the inspector. Preview scripts are disabled, external resources are omitted, and exported evidence may contain identifiers. Never paste credentials or sensitive production data into educational tools.
- **Language:** dashboard headings and navigation have partial Bangla support; most controls and curriculum materials remain English.

## Testing and quality

The v8.0 release includes automated checks for application logic, layout, defensive policies, local server routing and browser interaction. Tests are split by feature to support regression verification.

### Run automated checks

From the repository root (replace `py` with `python3` where appropriate):

```powershell
py tests/layout_test.py
py tests/server_test.py
py tests/defensive_policy_test.py
node tests/design_engine_test.cjs
node tests/motion_engine_test.cjs
node tests/academy_engine_test.cjs
node tests/offline_pack_test.cjs
```

For browser tests, install the optional development dependency:

```powershell
py -m pip install playwright
py -m playwright install chromium
py tests/nested_browser_test.py
py tests/navigation_test.py
py tests/inspector_test.py
py tests/academy_isolated_test.py
py tests/academy_test.py
```

### Recorded v8.0 results

| Suite | Passed | Evidence |
| --- | ---: | --- |
| Academy isolated Chromium | 38 | [Log](tests/history/v8-academy-results.txt) |
| Academy logic | 11 | [Log](tests/history/v8-engine-results.txt) |
| Offline service-worker model | 13 | [Log](tests/history/v8-offline-model-results.txt) |
| Layout validation | 5 | [Log](tests/history/v8-layout-results.txt) |
| HTTP server | 5 | [Log](tests/history/v8-server-results.txt) |
| Design token regression | 18 | [Log](tests/history/v8-design-regression.txt) |
| Motion engine regression | 16 | [Log](tests/history/v8-motion-regression.txt) |
| Defensive security policies | 8 | [Log](tests/history/v8-security-regression.txt) |
| **Total recorded checks** | **114** | [Release notes](docs/releases/PHASE8.0.md) |

These are the recorded release results, not a live CI status or newly rerun full suite. Real HTTP Chromium navigation was blocked in the release environment ([recorded blocker](tests/history/v8-http-browser-blocked.txt)). Isolated browser fixtures and modeled service-worker tests are not a substitute for end-to-end deployment tests, real-device touch testing, screen-reader testing or offline installation in a real browser. No WCAG certification, security certification or performance score is claimed.

## Deployment and releases

The project is currently hosted on [Vercel](https://frontendatlas-eight.vercel.app/). To create a separate deployment, import the repository into Vercel and configure it as a static website:

| Setting | Value |
| --- | --- |
| Framework preset | Other |
| Root directory | Repository root |
| Build command | No custom build command |
| Install command | No custom install command |
| Output directory | No override |
| Environment variables | None required for v8.0 |

Keep `vercel.json` in the root. The v8.0 configuration retains 166 temporary legacy redirects and explicit `.html` routes. Use the nested URLs for new links. With Git integration and automatic deployment enabled, a push to the configured production branch triggers a deployment. Verify the resulting preview/production URL before announcing a release.

### Existing checkout update

Commit or back up local modifications before applying a release overlay. Preserve the existing `.git` directory and Git object format. Extract the overlay at repository root, review the changes and test locally. Do not run `git init` again.

```powershell
git status
git diff --stat
git add .
git commit -m "Release v8.0 - Advanced Learning Management"
git push origin main
```

For a new release, create an annotated tag **after** committing the correct code. If the tag already exists, do not recreate or force it.

```powershell
git tag -a v8.0.0 -m "Frontend Atlas v8.0.0 - Advanced Learning Management" -m "Adds role-based learning paths, assessments, study notes, assignments, backup and opt-in offline learning."
git push origin v8.0.0
```

## Maintenance

- Keep page IDs, component IDs, lesson IDs and storage keys stable. For a page move, update [`tools/layout-map.json`](tools/layout-map.json), relative HTML references and the `atlas-root` metadata; run `py tools/sync_routes.py` to regenerate routing and hosting redirects.
- Edit feature-specific scripts and styles rather than adding unrelated logic to the root. Keep the engine and UI controller separate where practical.
- When public learning resources change, update the cache version consistently in `tools/build_offline_pack.py` and `scripts/learn/academy-offline.js`, then run `py tools/build_offline_pack.py`. Test cache installation, refresh and removal over localhost/HTTPS. README screenshots belong in `docs/screenshots/` so they are not added to the offline manifest by the asset generator.
- Archived generators in `tools/legacy/` expect the original flat project structure; do not run them against the reorganized root. Historical tests can use the disposable adapter (`py tools/legacy_workspace.py v65_test.py`). This does not test actual nested navigation.
- Update release documentation, content references and relevant tests with each change. For lesson contributions, explain purpose, use/avoid guidance, implementation, accessibility, verification, exercise and sources. Keep performance and security claims grounded in evidence.

## Roadmap

| Version | Milestone | Status |
| --- | --- | --- |
| 1.0–3.0 | Atlas reference, interactive QA, component encyclopedia | Implemented |
| 4.0–6.0 | Code playground, visual builder, design tokens | Implemented |
| 6.1–6.3 | Curriculum, motion expansion, architecture visualizer | Implemented |
| 6.4–6.5 | Motion engineering, component depth and usability | Implemented |
| 6.5.1 | Feature-based directory and routing refactor | Implemented |
| 7.0 | Frontend Quality Inspector | Implemented |
| 8.0 | Advanced Learning Management | Current documented release |
| 9.0 | Contextual frontend assistant and optional AI integration | Planned |
| 10.0 | Complete frontend engineering platform | Planned |

The next release is planned to introduce contextual learning assistance, component recommendations, code explanation, QA support and optional AI-provider integration with explicit data-sharing controls. Full curriculum translation, deeper lesson coverage, automatic grading, cloud accounts and real-world cross-browser verification remain open work; none is represented as finished functionality.

Read the [release history](docs/releases/) for technical details, including [v6.5.1 restructuring](docs/releases/PHASE6.5.1.md), [v7.0 inspector](docs/releases/PHASE7.0.md) and [v8.0 Academy](docs/releases/PHASE8.0.md).

## Contributing

Suggestions for lessons, accessibility, component examples, test coverage and documentation are welcome through the [issue tracker](https://github.com/ASHQEELA/frontend_atlas/issues), subject to repository access and the owner's permissions.

1. Create a branch from the current development baseline (`git switch -c feature/your-change`).
2. Make focused changes in the appropriate feature folder and add or update tests.
3. Verify the change locally, including relevant mobile and keyboard interactions.
4. Commit the change with a meaningful message, push the branch and open a pull request with screenshots, reproduction steps and test evidence where relevant.

For bug reports, include the affected page, browser/OS, steps to reproduce, expected and actual behavior, and screenshots or logs. Avoid publishing personal data, credentials or security exploit details in public issues.

## References and license

Frontend Atlas draws on established web platform documentation and design/engineering practices. Useful primary references include:

- [MDN Web Docs](https://developer.mozilla.org/) — HTML, CSS, JavaScript and browser APIs
- [WHATWG HTML Standard](https://html.spec.whatwg.org/) — web platform semantics
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) — accessibility requirements and patterns
- [web.dev](https://web.dev/) — frontend performance and engineering
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) — defensive engineering
- [React](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/docs), [GSAP](https://gsap.com/docs/v3/) and [Motion](https://motion.dev/docs/react) — optional framework references

**Repository:** [ASHQEELA/frontend_atlas](https://github.com/ASHQEELA/frontend_atlas)  
**Live project:** [Frontend Atlas](https://frontendatlas-eight.vercel.app/)

**License:** No license file is present in the supplied v8.0 snapshot. A public repository does not automatically grant an open-source license. The repository owner should select and publish a license before granting redistribution or reuse rights. Third-party names and documentation remain the property of their respective owners.

---

<div align="center">
  <strong>Frontend Atlas — purpose, design, implementation and verification.</strong>
  <br />
  <a href="https://frontendatlas-eight.vercel.app/">Explore the Atlas</a>
</div>
