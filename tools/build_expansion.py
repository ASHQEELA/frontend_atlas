"""Generate the Engineering expansion: hub, 19 module pages and the labs page.
Source data comes from tools/expansion_source.json (parsed from the research addendum).
Run: python3 tools/build_expansion.py"""
import json
import re
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from pagekit import page, write, esc, ROOT  # noqa: E402

SRC = json.loads((Path(__file__).resolve().parent / 'expansion_source.json').read_text(encoding='utf-8'))
MODS = SRC['modules']
TRACKS = SRC['tracks']
REFS = {r['id']: r for r in SRC['refs']}
REVIEWED = '17 December 2026'
BASE = 'pages/learn/expansion/'


def clean(s):
    """Plain punctuation for site copy."""
    return s.replace(' \u2014 ', ', ').replace('\u2014', ', ').replace(' & ', ' and ').replace('&', 'and')


PREFIX = {'A1': 'JS-RUNTIME', 'A2': 'BROWSER-RENDER', 'A3': 'CSS-ARCH', 'A4': 'TS-TYPES', 'B1': 'STATE-MACHINE', 'B2': 'DIST-UI',
          'B3': 'API-CONTRACT', 'C1': 'BUILD-SYS', 'C2': 'CICD-RELEASE', 'C3': 'OBSERVE', 'D1': 'TEST-ARCH', 'D2': 'SEC-ENG',
          'D3': 'A11Y-VERIFY', 'E1': 'PWA-OFFLINE', 'E2': 'GRAPHICS', 'E3': 'AI-UI', 'F1': 'DESIGN-ENG', 'F2': 'ANALYTICS', 'F3': 'TEAM-GOV'}
# Priority groups from section 9 of the addendum.
PRIORITY = {}
for m in 'A1 A2 A4 B1 B2 C1 C2 C3 D1 D2 D3'.split():
    PRIORITY[m] = 'P0'
for m in 'A3 B3 E1 F1 F2 F3'.split():
    PRIORITY[m] = 'P1'
for m in 'E2 E3'.split():
    PRIORITY[m] = 'P2'
PRIO_TEXT = {'P0': 'Essential engineering depth', 'P1': 'Strong professional differentiator', 'P2': 'Specialization path'}
# Suggested prerequisites follow the learning sequence in section 6. This is our reading of that sequence.
PREREQ = {'A1': [], 'A2': ['A1'], 'A4': [], 'A3': ['A2'], 'B1': ['A1', 'A4'], 'B2': ['A1', 'B1'], 'B3': ['B2', 'A4'],
          'C1': ['A4'], 'C2': ['C1'], 'C3': ['A2', 'C2'], 'D1': ['C1'], 'D2': ['B3'], 'D3': ['A3'], 'E1': ['A1', 'B2'],
          'E2': ['A2'], 'E3': ['B2', 'D2'], 'F1': ['A3', 'D3'], 'F2': ['C3'], 'F3': ['D1']}
REFMAP = {'A1': ['R1', 'R2'], 'A2': ['R3', 'R4', 'R5', 'R23', 'R24'], 'A3': ['R25', 'R3'], 'A4': ['R6'], 'B1': ['R7', 'R8', 'R9', 'R10'],
          'B2': ['R9', 'R10', 'R13'], 'B3': ['R9', 'R13'], 'C1': ['R11', 'R12'], 'C2': ['R12', 'R22'], 'C3': ['R5', 'R17'],
          'D1': ['R13', 'R14', 'R15', 'R16'], 'D2': ['R20', 'R21', 'R22', 'R27', 'R28'], 'D3': ['R14', 'R18', 'R19'],
          'E1': ['R23', 'R24'], 'E2': ['R26'], 'E3': ['R29', 'R20'], 'F1': ['R18'], 'F2': [], 'F3': []}
CAVEAT = {
    'A1': 'Teach the execution model before any tool shortcut. Debugger panels differ between browsers.',
    'A2': 'Stage names and thread details differ between browser engines. Teach the model, then confirm with DevTools.',
    'A3': 'Scroll-driven animation and view-transition styling need a support check and a fallback. Use the Browser support page.',
    'A4': 'Static types do not validate network data. Always pair types with runtime validation at trust boundaries.',
    'B1': 'Do not prescribe one global-state library for every app. Choose the state owner first.',
    'B2': 'Never retry a mutation without an idempotency plan. A retry can charge a customer twice.',
    'B3': 'Generated clients help only while the contract stays in version control and is tested in CI.',
    'C1': 'Explain the role of each tool. Rolldown, Vite and Webpack change fast, so check current support before teaching a command.',
    'C2': 'Keep preview secrets out of pull requests from forks. Test the rollback path, not only the deploy path.',
    'C3': 'Browser OpenTelemetry maturity varies. Verify library status and privacy rules before production adoption.',
    'D1': 'Automated accessibility checks are incomplete. A passing suite is evidence, not proof.',
    'D2': 'Use lab environments only. Never test systems without explicit authorization. Frontend checks are not authorization.',
    'D3': 'Scanners find only part of the issues. Keyboard and assistive technology review stay necessary.',
    'E1': 'Storage quota, install prompts and background APIs differ by browser and platform. Feature-detect everything.',
    'E2': 'WebGPU is not available everywhere. Feature-detect, offer a 2D fallback and respect reduced motion.',
    'E3': 'Model output is untrusted data. Validate structured output and enforce permissions on the server.',
    'F1': 'Treat AI-assisted design and code as a draft. Keep human review and a visual QA step.',
    'F2': 'Collect the least data that answers the question. Check consent and regional rules before instrumenting.',
    'F3': 'Engineering metrics must not become vanity numbers or tools for watching individuals.',
}
TOOL = {  # module -> (slug, tool name)
    'A1': ('event-loop', 'Event Loop Simulator'), 'A2': ('rendering', 'Rendering Pipeline Explorer'), 'B1': ('state-machine', 'State Machine Studio'),
    'B2': ('network', 'Network Failure Lab'), 'C1': ('bundle', 'Bundle Explorer'), 'C3': ('observability', 'Observability Lab'),
    'D3': ('a11y', 'Accessibility Pattern Lab'), 'E1': ('pwa', 'PWA Cache Lab'), 'E2': ('graphics', 'Graphics Capability Lab'),
    'E3': ('ai', 'AI Interaction Lab')}
TOOLS = [
    ('event-loop', 'Event Loop Simulator', 'A1', 'Synchronous code, promises, timers, queue steps and task ordering.', 'Runtime scheduling and async reasoning.'),
    ('rendering', 'Rendering Pipeline Explorer', 'A2', 'DOM and CSS changes, layout-affecting properties, paint and compositing triggers.', 'Browser rendering and performance diagnosis.'),
    ('state-machine', 'State Machine Studio', 'B1', 'States, events, guards, transitions and invalid transitions.', 'Explicit workflow modeling.'),
    ('network', 'Network Failure Lab', 'B2', 'Latency, dropped requests, out-of-order responses, retries and cancellation.', 'Distributed UI resilience.'),
    ('bundle', 'Bundle Explorer', 'C1', 'Imports, dependency graph, chunks, dynamic imports and bundle budgets.', 'Build tooling and code splitting.'),
    ('observability', 'Observability Lab', 'C3', 'Web Vitals, route errors, release tags and percentiles.', 'Production diagnosis and measurement.'),
    ('a11y', 'Accessibility Pattern Lab', 'D3', 'Keyboard navigation, focus, roles, names and announcements.', 'APG patterns and manual verification.'),
    ('pwa', 'PWA Cache Lab', 'E1', 'Cache strategies, offline mode, stale assets and update behavior.', 'Service worker and offline architecture.'),
    ('ai', 'AI Interaction Lab', 'E3', 'Streaming chunks, tool-call states, approvals and interrupted streams.', 'AI-native UI and user control.'),
    ('graphics', 'Graphics Capability Lab', 'E2', 'SVG, canvas, WebGL and WebGPU fallback choices and device capabilities.', 'Progressive enhancement and graphics trade-offs.'),
]
SEQUENCE = [
    ('1. Runtime foundations', 'A1, A2, A4', 'You can reason about execution, browser rendering and type safety.'),
    ('2. Architecture', 'B1, B2, B3, A3', 'You can model state and network failure before you scale UI structure.'),
    ('3. Delivery', 'C1, C2, C3', 'You can build, release, observe and recover an application.'),
    ('4. Verification', 'D1, D2, D3', 'You can test behavior, security and accessibility in a systematic way.'),
    ('5. Platform capabilities', 'E1, E2, E3', 'You can choose advanced browser capabilities and provide safe fallbacks.'),
    ('6. Product practice', 'F1, F2, F3', 'You can connect design, measurement and long-term maintenance.'),
]
CAPSTONES = [
    ('Production operations dashboard', 'Typed API contract, server-state cache, accessible tables, route-level metrics, tests, CI and a rollback plan.', 'A4, B1 to B3, C1 to C3, D1 to D3'),
    ('Offline-first field application', 'PWA installability, IndexedDB, queued writes, sync conflicts, data freshness and a privacy review.', 'B2, E1, D2, D3'),
    ('AI-assisted workflow console', 'Streaming, structured output, tool approval, cancellation, audit trail, accessibility and evaluation.', 'B1 to B3, C3, D2, D3, E3'),
    ('Interactive 3D product configurator', '3D scene, asset budget, 2D fallback, accessible controls, analytics and performance profiling.', 'A2, A3, C3, E2, F1, F2'),
    ('Frontend platform monorepo', 'Shared component package, build caching, type checks, visual tests, release pipeline and migration policy.', 'A4, C1, C2, D1, F3'),
    ('Secure account and identity portal', 'OIDC and OAuth flow, PKCE, session lifecycle, threat model, CSP, authorization boundaries and tests.', 'B3, C2, D1 to D3'),
]
SPEC = ['Learning objective: one observable capability, not a vague topic label.',
        'Prerequisites: concepts you must already understand.',
        'Concept explanation: plain language first, then professional-level internals.',
        'Architecture visual: a sequence, state, data-flow, rendering or trust-boundary diagram.',
        'Working example: a minimal implementation that exposes the core concept.',
        'Failure example: a realistic bug, performance issue, accessibility failure or security mistake.',
        'Debugging workflow: the exact tools and evidence to inspect.',
        'Trade-offs: when to use the technique, when not to, and the alternatives.',
        'Compatibility and caveats: browser support, framework version, security limits and fallbacks.',
        'Hands-on lab: a bounded task with expected output.',
        'Assessment: a scenario question, an implementation task and a rubric.',
        'References: primary docs, the specification, maintained tool docs and a review date.']
GUARD = ['Do not call every heuristic a law. Explain scope, evidence and exceptions.',
         'Do not teach a framework-specific implementation as a browser standard.',
         'Do not teach WebGPU, View Transitions or other newer APIs without a browser support and fallback note.',
         'Do not imply browser telemetry is uniformly production-mature. Verify library status and privacy limits.',
         'Do not treat frontend validation as authorization. Server-side checks stay essential.',
         'Do not teach AI output as executable or trusted content.',
         'Do not measure accessibility only with automated scanners. Include keyboard and assistive technology review.',
         'Do not use synthetic performance results as a substitute for field data.',
         'Do not add an interactive demo unless it teaches a concept and has reset, keyboard support and reduced-motion behavior.']
METHOD = ['Primary sources first: standards, browser documentation, framework maintainers, security standards and official tool docs.',
          'Version awareness: every lesson carries a last-reviewed date and compatibility notes.',
          'Normative rules and heuristics are labeled differently. A WCAG criterion is testable. A UX law needs context.',
          'Concepts come before tool workflows. Tools demonstrate principles.',
          'Security exercises run in lab environments only, never against systems you are not authorized to test.',
          'Performance claims prefer field evidence. Lab tests diagnose. Real-user data shows real devices and networks.']

M = {m['id']: m for m in MODS}
for m in MODS:
    m['slug'] = m['id'].lower()
    m['prefix'] = PREFIX[m['id']]
    m['prio'] = PRIORITY[m['id']]
    m['lessons'] = [clean(x) for x in m['lessons']]
    m['ids'] = [f"{m['prefix']}-{i:02d}" for i in range(1, len(m['lessons']) + 1)]
TOTAL = sum(len(m['lessons']) for m in MODS)
ORDER = [m['id'] for m in MODS]


def link(mid, label=None):
    return f'<a href="{M[mid]["slug"]}.html">{esc(label or mid)}</a>'


def nav_crumb(extra):
    return f'<nav class="crumbs" aria-label="Breadcrumb"><a href="../../../index.html">Home</a> / <a href="index.html">Engineering track</a> / {extra}</nav>'


def refs_list(ids):
    if not ids:
        return '<p>No source from the register applies yet. Add a primary source before this module is written in full.</p>'
    return '<ul class="law-src">' + ''.join(
        f'<li><a href="{esc(REFS[i]["url"])}" rel="noopener">{esc(clean(REFS[i]["title"]))}</a> <span class="exp-fine">({i}) {esc(clean(REFS[i]["use"]))}</span></li>' for i in ids) + '</ul>'


def module_page(m):
    i = ORDER.index(m['id'])
    prev = M[ORDER[i - 1]] if i else None
    nxt = M[ORDER[i + 1]] if i < len(ORDER) - 1 else None
    pre = ', '.join(link(p, f'{p} {clean(M[p]["title"])}') for p in PREREQ[m['id']]) or 'None. You can start here.'
    items = ''.join(
        f'<li class="exp-lesson"><label><input type="checkbox" data-lesson="{lid}"> <span class="exp-lid">{lid}</span> <span>{esc(t)}</span></label></li>'
        for lid, t in zip(m['ids'], m['lessons']))
    tool = ''
    if m['id'] in TOOL:
        s, n = TOOL[m['id']]
        tool = f'<section><h2>Hands-on tool</h2><p>Try the <a href="labs.html#{s}">{esc(n)}</a> to practise the core idea of this module in your browser.</p></section>'
    pn = '<nav class="exp-pn" aria-label="Module navigation">'
    pn += f'<a href="{prev["slug"]}.html" rel="prev">&larr; {prev["id"]} {esc(clean(prev["title"]))}</a>' if prev else '<span></span>'
    pn += f'<a href="{nxt["slug"]}.html" rel="next">{nxt["id"]} {esc(clean(nxt["title"]))} &rarr;</a>' if nxt else '<span></span>'
    pn += '</nav>'
    body = f'''{nav_crumb(esc(m["id"]))}<p class="eyebrow">ENGINEERING TRACK {m["track"]} / {esc(clean(TRACKS[m["track"]]).upper())}</p>
<h1>{m["id"]}. {esc(clean(m["title"]))}</h1>
<ul class="exp-meta"><li><strong>Priority:</strong> {m["prio"]} ({PRIO_TEXT[m["prio"]]})</li><li><strong>Lessons:</strong> {len(m["lessons"])}</li><li><strong>Content status:</strong> outline, lab and outcome ready</li><li><strong>Source snapshot:</strong> {REVIEWED}</li></ul>
<p class="learn-lead">{esc(clean(m["why"]))}</p>
<div class="exp-progress" role="group" aria-label="Module progress"><progress id="mod-bar" value="0" max="{len(m["lessons"])}" aria-label="Lessons studied"></progress> <span id="mod-count" role="status">0 of {len(m["lessons"])} studied</span></div>
<section><h2>Prerequisites</h2><p>{pre}</p><p class="exp-fine">Suggested order, read from the learning sequence. You do not need to finish a specialist track before you build a project.</p></section>
<section><h2>Lesson inventory</h2><p>Each lesson has a canonical ID, so a later addition never repeats a topic. Tick a lesson when you have studied it.</p><ol class="exp-lessons">{items}</ol></section>
<section><h2>Practical lab</h2><p>{esc(clean(m["lab"]))}</p></section>
<section><h2>Competency outcome</h2><p>{esc(clean(m["outcome"]))}</p><label class="exp-self"><input type="checkbox" id="outcome" data-outcome="{m["id"]}"> I can show this outcome in a project.</label></section>
{tool}
<section><h2>Caveats</h2><div class="note-box"><p>{esc(CAVEAT[m["id"]])}</p></div></section>
<section><h2>Sources</h2>{refs_list(REFMAP[m["id"]])}<p class="exp-fine">Recheck every link and support matrix before you rely on a lesson. Last reviewed {REVIEWED}.</p></section>
{pn}'''
    return page(f'{BASE}{m["slug"]}.html', f'{m["id"]} {clean(m["title"])}', body, scripts=['scripts/learn/expansion/expansion.js'], data_scripts=['scripts/learn/expansion/expansion-data.js'])


def card(m):
    return (f'<li class="exp-card" data-track="{m["track"]}" data-prio="{m["prio"]}" data-mod="{m["id"]}">'
            f'<a href="{m["slug"]}.html"><span class="exp-id">{m["id"]}</span> <strong>{esc(clean(m["title"]))}</strong></a>'
            f'<span class="exp-chips"><span class="exp-chip">{m["prio"]}</span><span class="exp-chip">{len(m["lessons"])} lessons</span></span>'
            f'<span class="exp-fine" data-prog="{m["id"]}" data-total="{len(m["lessons"])}">0 of {len(m["lessons"])} studied</span></li>')


def hub():
    groups = ''
    for t, name in TRACKS.items():
        groups += f'<section class="exp-track" data-track-group="{t}"><h3>Track {t}. {esc(clean(name))}</h3><ul class="exp-cards">{"".join(card(m) for m in MODS if m["track"] == t)}</ul></section>'
    chips_t = ''.join(f'<button type="button" class="exp-filter" data-f="track" data-v="{t}" aria-pressed="false">Track {t}</button>' for t in TRACKS)
    chips_p = ''.join(f'<button type="button" class="exp-filter" data-f="prio" data-v="{p}" aria-pressed="false">{p}</button>' for p in ('P0', 'P1', 'P2'))
    seq = ''.join(f'<tr><th scope="row">{a}</th><td>{" then ".join(link(x.strip()) for x in b.split(","))}</td><td>{esc(c)}</td></tr>' for a, b, c in SEQUENCE)
    caps = ''.join(f'<tr><th scope="row">{esc(a)}</th><td>{esc(b)}</td><td>{esc(c)}</td></tr>' for a, b, c in CAPSTONES)
    tools = ''.join(f'<li><a href="labs.html#{s}"><strong>{esc(n)}</strong></a> <span class="exp-fine">({link(mid)})</span><br>{esc(a)} Teaches: {esc(b)}</li>' for s, n, mid, a, b in TOOLS)
    refs = ''.join(f'<tr><th scope="row">{r["id"]}</th><td><a href="{esc(r["url"])}" rel="noopener">{esc(clean(r["title"]))}</a></td><td>{esc(clean(r["use"]))}</td></tr>' for r in SRC['refs'])
    prio = ''.join(f'<tr><th scope="row">{p} {PRIO_TEXT[p]}</th><td>{", ".join(link(k) for k in PRIORITY if PRIORITY[k] == p)}</td></tr>' for p in ('P0', 'P1', 'P2'))
    body = f'''<p class="eyebrow">LEARN / ENGINEERING TRACK</p><h1>Engineering track</h1>
<p class="learn-lead">The core curriculum teaches the interface. This track teaches the engineering behind it: how code runs, how apps hold state and handle failure, how you ship, test, secure and observe them, and how you use modern browser capabilities with safe fallbacks.</p>
<ul class="exp-stats"><li><strong>{len(MODS)}</strong> modules</li><li><strong>{TOTAL}</strong> lessons</li><li><strong>{len(TRACKS)}</strong> tracks</li><li><strong>{len(TOOLS)}</strong> labs</li><li><strong>{len(CAPSTONES)}</strong> capstones</li></ul>
<div class="exp-progress" role="group" aria-label="Overall progress"><progress id="all-bar" value="0" max="{TOTAL}" aria-label="All lessons studied"></progress> <span id="all-count" role="status">0 of {TOTAL} lessons studied</span></div>
<div class="note-box"><p>Content status: every module has its lesson inventory, practical lab, competency outcome and sources. Full lesson text follows the 12 part specification below and is not written for every lesson yet. The ten labs are complete and run in your browser.</p></div>
<nav class="academy-jump" aria-label="On this page"><a href="#modules">Modules</a><a href="#sequence">Sequence</a><a href="#labs">Labs</a><a href="#capstones">Capstones</a><a href="#spec">Lesson spec</a><a href="#sources">Sources</a></nav>
<section id="modules"><h2>Modules</h2>
<div class="exp-filters" role="group" aria-label="Filter modules"><span class="exp-fine">Track</span> {chips_t} <span class="exp-fine">Priority</span> {chips_p} <button type="button" class="btn-quiet" id="exp-clear">Clear filters</button></div>
<p id="exp-shown" role="status" class="exp-fine">Showing all {len(MODS)} modules.</p>{groups}
<h3>What to study first</h3><div class="tbl-wrap"><table class="tbl"><caption class="sr-only">Module priority</caption><thead><tr><th scope="col">Priority</th><th scope="col">Modules</th></tr></thead><tbody>{prio}</tbody></table></div>
<p>If time is short, study P0 first. Do not treat every advanced module as required for every frontend role. Graphics, PWA and AI-native modules are specializations that depend on your product.</p></section>
<section id="sequence"><h2>Recommended sequence</h2><div class="tbl-wrap"><table class="tbl"><caption class="sr-only">Learning sequence</caption><thead><tr><th scope="col">Phase</th><th scope="col">Order</th><th scope="col">Exit gate</th></tr></thead><tbody>{seq}</tbody></table></div></section>
<section id="labs"><h2>Interactive labs</h2><p>Each lab has an explanation, an experiment surface, a Reset button and a task that proves you understood. <a href="labs.html">Open all labs</a>.</p><ul class="plain-list">{tools}</ul></section>
<section id="capstones"><h2>Capstone projects</h2><div class="tbl-wrap"><table class="tbl"><caption class="sr-only">Capstone projects</caption><thead><tr><th scope="col">Capstone</th><th scope="col">Engineering evidence you produce</th><th scope="col">Modules used</th></tr></thead><tbody>{caps}</tbody></table></div></section>
<section id="method"><h2>How the research was done</h2><ul class="plain-list">{"".join(f"<li>{esc(x)}</li>" for x in METHOD)}</ul><p class="exp-fine">This is a curriculum-level review. It is not a systematic literature review. Recheck support matrices and release notes before you publish a lesson.</p></section>
<section id="spec"><h2>The 12 part lesson specification</h2><ol class="plain-list">{"".join(f"<li>{esc(x)}</li>" for x in SPEC)}</ol></section>
<section id="guardrails"><h2>Editorial guardrails</h2><ul class="plain-list">{"".join(f"<li>{esc(x)}</li>" for x in GUARD)}</ul></section>
<section id="sources"><h2>Source register</h2><p class="exp-fine">Snapshot {REVIEWED}. Review fast-changing tool and API lessons every 6 months.</p><div class="tbl-wrap"><table class="tbl"><caption class="sr-only">Source register</caption><thead><tr><th scope="col">ID</th><th scope="col">Source</th><th scope="col">Use in the curriculum</th></tr></thead><tbody>{refs}</tbody></table></div></section>
<noscript><p>Filters and progress need JavaScript. All modules are listed above.</p></noscript>'''
    return page(f'{BASE}index.html', 'Engineering track', body, scripts=['scripts/learn/expansion/expansion.js'], data_scripts=['scripts/learn/expansion/expansion-data.js'])


def labs():
    tabs = ''.join(f'<a href="#{s}" class="exp-tab" data-tool="{s}">{esc(n)}</a>' for s, n, *_ in TOOLS)
    secs = ''
    for s, n, mid, a, b in TOOLS:
        secs += (f'<section class="exp-tool" id="lab-{s}" aria-labelledby="h-{s}" hidden><h2 id="h-{s}">{esc(n)}</h2>'
                 f'<p class="exp-fine">Module {link(mid, mid + " " + clean(M[mid]["title"]))}. You work with: {esc(a)} You learn: {esc(b)}</p>'
                 f'<div class="exp-stage" data-stage="{s}"><noscript><p>This lab needs JavaScript. Read the module page for the same ideas.</p></noscript></div></section>')
    body = f'''{nav_crumb('Labs')}<p class="eyebrow">LEARN / ENGINEERING LABS</p><h1>Engineering labs</h1>
<p class="learn-lead">Ten small experiments. Change one thing, watch the result, then finish the task. Every lab has a Reset button and works with a keyboard. Nothing leaves your browser.</p>
<nav class="exp-tabs" aria-label="Labs">{tabs}</nav>{secs}'''
    return page(f'{BASE}labs.html', 'Engineering labs', body, scripts=['scripts/learn/expansion/labs.js'])


def main():
    write(f'{BASE}index.html', hub())
    for m in MODS:
        write(f'{BASE}{m["slug"]}.html', module_page(m))
    write(f'{BASE}labs.html', labs())
    ids = {m['id']: m['ids'] for m in MODS}
    write('scripts/learn/expansion/expansion-data.js', 'window.ATLAS_EXPANSION=' + json.dumps(ids, separators=(',', ':')) + ';\n')
    print(f'expansion built: {len(MODS)} modules, {TOTAL} lessons')


if __name__ == '__main__':
    main()
