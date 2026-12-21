"""AI review, testing labs. Called from build_feature_pages.main()."""
from pagekit import page, esc


def code(i, text, label='Copy'):
    return f'<details class="code-block" open><summary class="sr-only">Code</summary><pre tabindex="0"><code id="{i}">{esc(text)}</code></pre><button type="button" data-copy="{i}">{label}</button> <span role="status" class="copy-status"></span></details>'


LABS = [
 ('vitest', 'Unit and component tests with Vitest', 'Test a component the way a person uses it. Query by role and label, not by class name.',
  ['npm i -D vitest jsdom @testing-library/dom @testing-library/user-event @testing-library/jest-dom'],
  [('vitest.config.ts', "import { defineConfig } from 'vitest/config';\n\nexport default defineConfig({\n  test: { environment: 'jsdom', setupFiles: ['./vitest.setup.ts'] },\n});\n"),
   ('vitest.setup.ts', "import '@testing-library/jest-dom/vitest';\n"),
   ('counter.test.ts', "import { screen } from '@testing-library/dom';\nimport userEvent from '@testing-library/user-event';\nimport { expect, test } from 'vitest';\nimport { mountCounter } from './counter';\n\ntest('adds one when the button is pressed', async () => {\n  document.body.innerHTML = '';\n  mountCounter(document.body);\n  await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }));\n  expect(screen.getByRole('status')).toHaveTextContent('1');\n});\n")],
  ['The test finds the button by role and name.', 'The test fails when you remove the accessible name.', 'npx vitest run passes in CI.'],
  'Querying by class name. The test then passes while the real control has no name.'),
 ('jest', 'The same test in Jest', 'Use Jest when your project already runs it. The Testing Library queries stay the same.',
  ['npm i -D jest jest-environment-jsdom @testing-library/dom @testing-library/user-event @testing-library/jest-dom'],
  [('jest.config.js', "module.exports = {\n  testEnvironment: 'jsdom',\n  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],\n};\n"),
   ('jest.setup.js', "require('@testing-library/jest-dom');\n")],
  ['npx jest runs the same assertions as the Vitest lab.', 'You can explain one reason to pick each runner.'],
  'Mixing ES modules and CommonJS without a transform. Check your Jest transform setup first.'),
 ('playwright-axe', 'End-to-end and accessibility tests with Playwright and axe', 'Run a real browser against your page and fail the build on detectable accessibility problems.',
  ['npm i -D @playwright/test @axe-core/playwright', 'npx playwright install'],
  [('tests/a11y.spec.ts', "import { test, expect } from '@playwright/test';\nimport AxeBuilder from '@axe-core/playwright';\n\nfor (const scheme of ['light', 'dark'] as const) {\n  test(`home has no detectable WCAG A and AA issues (${scheme})`, async ({ page }) => {\n    await page.emulateMedia({ colorScheme: scheme });\n    await page.goto('/');\n    const results = await new AxeBuilder({ page })\n      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])\n      .analyze();\n    expect(results.violations).toEqual([]);\n  });\n}\n"),
   ('tests/keyboard.spec.ts', "import { test, expect } from '@playwright/test';\n\ntest('the first tab stop is the skip link', async ({ page }) => {\n  await page.goto('/');\n  await page.keyboard.press('Tab');\n  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();\n});\n")],
  ['Both themes pass the axe check.', 'The keyboard test fails if you remove the skip link.', 'You also test with a keyboard and a screen reader by hand. Automated tools find only part of the issues.'],
  'Treating a green axe run as proof of accessibility.'),
 ('lighthouse-ci', 'Performance budgets with Lighthouse CI', 'Stop a slow change before it ships. Assert scores and Core Web Vitals on every pull request.',
  ['npm i -D @lhci/cli'],
  [('lighthouserc.json', '{\n  "ci": {\n    "collect": { "url": ["http://localhost:8080/"], "numberOfRuns": 3, "startServerCommand": "npx http-server -p 8080" },\n    "assert": {\n      "assertions": {\n        "categories:performance": ["error", { "minScore": 0.9 }],\n        "categories:accessibility": ["error", { "minScore": 0.95 }],\n        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],\n        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }]\n      }\n    },\n    "upload": { "target": "temporary-public-storage" }\n  }\n}\n')],
  ['npx lhci autorun fails when LCP goes above 2.5 seconds.', 'You run three times and use the median.', 'You know lab data differs from field data from real users.'],
  'Setting one run only. Single runs vary and cause false alarms.'),
 ('storybook', 'Component stories with Storybook', 'Document each state of a component and test it in isolation, including its accessibility.',
  ['npm create storybook@latest', 'npm i -D @storybook/addon-a11y'],
  [('Button.stories.ts', "import type { Meta, StoryObj } from '@storybook/html';\nimport { expect, userEvent, within } from 'storybook/test';\n\nconst meta = {\n  title: 'Actions/Button',\n  render: (args) => `<button type=\"button\" ${args.disabled ? 'disabled' : ''}>${args.label}</button>`,\n  args: { label: 'Save changes', disabled: false },\n} satisfies Meta<{ label: string; disabled: boolean }>;\nexport default meta;\n\ntype Story = StoryObj<typeof meta>;\nexport const Default: Story = {};\nexport const Disabled: Story = { args: { disabled: true } };\nexport const Pressed: Story = {\n  play: async ({ canvasElement }) => {\n    const button = within(canvasElement).getByRole('button', { name: 'Save changes' });\n    await userEvent.click(button);\n    await expect(button).toBeEnabled();\n  },\n};\n")],
  ['Every state in the component guide has a story.', 'The accessibility panel shows no violations.', 'The play function runs in the Storybook test runner.'],
  'Stories that show only the happy path.'),
 ('typescript', 'Type your component contract with TypeScript', 'Make impossible states impossible to write. Types catch wrong props before the browser does.',
  ['npm i -D typescript', 'npx tsc --init --strict'],
  [('button.types.ts', "export type ButtonVariant = 'primary' | 'secondary' | 'danger';\n\ntype Base = { variant?: ButtonVariant; children: string };\n\n/* An icon-only button must carry a label. */\nexport type ButtonProps =\n  | (Base & { iconOnly?: false; ariaLabel?: string })\n  | (Omit<Base, 'children'> & { iconOnly: true; ariaLabel: string });\n\nexport const defaults = { variant: 'primary' } satisfies Partial<Base>;\n"),
   ('package.json (script)', '{\n  "scripts": { "typecheck": "tsc --noEmit" }\n}\n')],
  ['npm run typecheck fails for an icon-only button with no ariaLabel.', 'Variants come from one union type.', 'CI runs the type check.'],
  'Using any to silence an error. Fix the type instead.'),
]


def labs():
    secs = ''
    toc = ''
    for k, (i, title, goal, cmds, files, done, fail) in enumerate(LABS, 1):
        toc += f'<li><a href="#{i}">{esc(title)}</a></li>'
        fl = ''.join(f'<h4>{esc(n)}</h4>' + code(f'{i}-{j}', c) for j, (n, c) in enumerate(files))
        secs += f'''<article class="lab" id="{i}"><h2>{k}. {esc(title)}</h2><p>{esc(goal)}</p><h3>Install</h3>{code(i + '-cmd', chr(10).join(cmds))}<h3>Files</h3>{fl}<h3>You are done when</h3><ul>{''.join(f'<li>{esc(d)}</li>' for d in done)}</ul><p class="note-box"><strong>Common failure.</strong> {esc(fail)}</p></article>'''
    body = f'''<p class="eyebrow">QUALITY / TESTING LABS</p><h1>Testing and tooling labs</h1>
<p class="learn-lead">Six short labs that put a safety net under your interface. Each lab has install commands, working files and a finish line. Copy the files into a project to try them.</p>
<div class="note-box"><p>Tool versions change. Check each tool's documentation for the current install steps before you copy these files into a project.</p></div>
<h2>Labs</h2><ol class="lab-toc">{toc}</ol>{secs}
<h2>Sources</h2><ul class="law-src"><li><a href="https://vitest.dev/">Vitest</a></li><li><a href="https://jestjs.io/">Jest</a></li><li><a href="https://testing-library.com/">Testing Library</a></li><li><a href="https://playwright.dev/">Playwright</a></li><li><a href="https://github.com/dequelabs/axe-core-npm/tree/develop/packages/playwright">axe-core Playwright</a></li><li><a href="https://googlechrome.github.io/lighthouse-ci/">Lighthouse CI</a></li><li><a href="https://storybook.js.org/">Storybook</a></li><li><a href="https://www.typescriptlang.org/">TypeScript</a></li></ul>'''
    return page('pages/quality/testing-labs.html', 'Testing and tooling labs', body, scripts=['scripts/core/copy-buttons.js'])


PATTERNS = [
 ('Clickable div', 'AI often builds a button as a div with a click handler.', '<div class="btn" onclick="save()">Save</div>', '<button type="button" class="btn">Save</button>', 'No role, no keyboard focus, no Enter or Space.'),
 ('Placeholder as label', 'Fields look neat and have no label.', '<input placeholder="Email">', '<label for="e">Email</label><input id="e" type="email" autocomplete="email">', 'The name disappears while typing.'),
 ('Icon button with no name', 'Icons appear alone.', '<button>✕</button>', '<button type="button" aria-label="Close">✕</button>', 'Screen readers announce just "button".'),
 ('Removed focus outline', 'A reset removes the ring for a cleaner look.', 'button { outline: none }', 'button:focus-visible { outline: 3px solid #1B4F9C; outline-offset: 2px }', 'Keyboard users lose their place (WCAG 2.4.7).'),
 ('Pale grey text', 'Soft grey for secondary text.', 'color: #9ca3af on white (2.5:1)', 'color: #595959 on white (7:1)', 'Fails 4.5:1 (WCAG 1.4.3).'),
 ('Skipped heading levels', 'Headings chosen by size.', '<h1>…</h1><h4>…</h4>', '<h1>…</h1><h2>…</h2>', 'Breaks outline navigation.'),
 ('Zoom disabled', 'A copied viewport tag blocks pinch zoom.', '<meta name="viewport" content="width=device-width, user-scalable=no">', '<meta name="viewport" content="width=device-width, initial-scale=1">', 'Blocks low-vision users (WCAG 1.4.4).'),
 ('transition: all', 'One line animates everything.', 'transition: all .3s', 'transition: transform .2s, opacity .2s', 'Animates layout properties and costs frames.'),
 ('No reduced-motion rule', 'Animations with no opt-out.', '@keyframes pulse {…} /* nothing else */', '@media (prefers-reduced-motion: reduce) { * { animation: none } }', 'Motion can cause discomfort.'),
 ('Hard-coded colours everywhere', 'Many hex values and no tokens.', 'color:#4f46e5; background:#eef2ff; …', 'color: var(--action-primary)', 'A theme change means a hundred edits.'),
 ('Placeholder content', 'Lorem ipsum and "John Doe" ship by accident.', '<p>Lorem ipsum dolor sit amet</p>', '<p>Your order ships in 2 to 3 days.</p>', 'Real content shows real layout problems.'),
 ('Default AI look', 'Purple to blue gradient hero and three identical cards.', 'background: linear-gradient(135deg, #667eea, #764ba2)', 'A palette taken from the brand and a layout with one clear focus', 'Looks generic and often has weak contrast.'),
]


def ai_review():
    rows = ''.join(f'<tr><th scope="row">{esc(n)}</th><td>{esc(w)}</td><td><code>{esc(b)}</code></td><td><code>{esc(g)}</code></td><td>{esc(y)}</td></tr>' for n, w, b, g, y in PATTERNS)
    steps = ['Run it. Look at the page at 320 px and 1280 px.', 'Press Tab through the whole page. Check that focus is visible and the order makes sense.', 'Turn the CSS off in your head: is the HTML a real outline with headings and landmarks?', 'Use the audit tool below on the source.', 'Zoom to 200 percent and turn on dark mode.', 'Open the Network panel. Check for unexpected packages, scripts and requests.', 'Read every string. Replace placeholder and vague text.', 'Run axe and a keyboard test. Fix what they find, then retest.', 'Ask the model to explain each ARIA attribute it added. Remove any you cannot justify.', 'Commit only code you understand.']
    prompts = ['Use native elements first. Do not use div for buttons or links.', 'Label every form control with a visible label and set autocomplete.', 'Use CSS variables from the tokens I paste. No hard-coded colours.', 'Meet WCAG 2.2 AA. List the success criteria you checked.', 'Add :focus-visible styles and a prefers-reduced-motion rule.', 'Use realistic content in English for a Dhaka audience. No lorem ipsum.']
    body = f'''<p class="eyebrow">QUALITY / AI-GENERATED UI</p><h1>Review AI-generated UI</h1>
<p class="learn-lead">AI writes interface code fast and gets common details wrong. Use this routine to catch them before they ship.</p>
<h2>Why this matters</h2>
<ul class="plain-list"><li>The Stack Overflow 2025 survey found 80 percent of developers use AI tools.</li><li>Trust in AI output fell from 40 percent to 29 percent.</li><li>66 percent say they spend more time fixing code that is almost right.</li></ul>
<p>Treat generated code as a draft from a fast junior colleague. You own the result.</p>
<nav class="academy-jump" aria-label="On this page"><a href="#routine">Review routine</a><a href="#patterns">Common failures</a><a href="#audit">Audit pasted code</a><a href="#prompts">Better prompts</a></nav>
<section id="routine"><h2>A ten step review routine</h2><ol class="plain-list">{''.join(f'<li>{esc(s)}</li>' for s in steps)}</ol></section>
<section id="patterns"><h2>Twelve failures to look for</h2><div class="tbl-wrap"><table class="tbl"><caption class="sr-only">Common failures in AI-generated interface code</caption><thead><tr><th scope="col">Pattern</th><th scope="col">What happens</th><th scope="col">Typical output</th><th scope="col">Fix</th><th scope="col">Why it matters</th></tr></thead><tbody>{rows}</tbody></table></div></section>
<section id="audit"><h2>Audit pasted code</h2>
<p>Paste HTML with optional style and script tags. The tool reads it as text and never runs it. It checks for the patterns above. It cannot measure colour contrast or run your scripts. For a deeper pass use the <a href="inspector.html">Quality inspector</a>.</p>
<label for="au-src" class="ch-lab">Source code</label><textarea id="au-src" class="ch-code" rows="12" spellcheck="false" autocomplete="off"></textarea>
<div class="ch-actions"><button type="button" class="btn-primary" id="au-run">Audit code</button><button type="button" class="btn-quiet" id="au-ex">Load an example</button><button type="button" class="btn-quiet" id="au-md" disabled>Copy report</button></div>
<p id="au-sum" role="status"></p><ol id="au-out" class="au-out"></ol></section>
<section id="prompts"><h2>Prompts that reduce rework</h2><ul class="plain-list">{''.join(f'<li>{esc(p)}</li>' for p in prompts)}</ul></section>
<h2>Sources</h2><ul class="law-src"><li><a href="https://survey.stackoverflow.co/2025/ai">Stack Overflow Developer Survey 2025, AI</a></li><li><a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</a></li></ul>
<noscript><p>The audit tool needs JavaScript.</p></noscript>'''
    return page('pages/quality/ai-review.html', 'Review AI-generated UI', body, scripts=['scripts/quality/ai-review.js'])


NEW = [
 ('21 Dec 2026', 'Atlas 10.0', [
   'Engineering track: 19 modules and 192 lessons in six tracks. Runtime and platform, architecture, delivery, verification, modern capabilities and professional practice.',
   'Every module has a lesson inventory with canonical IDs, a practical lab, a competency outcome, prerequisites, caveats and sources. Full lesson text is still to come.',
   'Ten interactive labs: event loop, rendering pipeline, state machine, network failure, bundle explorer, observability, accessibility patterns, PWA cache, AI interaction and graphics capability.',
   'Learning sequence, priority groups, six capstone projects, the 12 part lesson specification and a 29 item source register with a review date.',
   'Dark mode fixes: native controls, lesson toggles, demo boxes and code blocks keep readable text in both themes.']),
 ('19 Dec 2026', 'Atlas 9.0', [
   'Modern CSS track with 10 lessons: anchor positioning, :has(), @scope, @starting-style, light-dark() and oklch(), field-sizing, container style queries, viewport and line units, :open and :user-invalid, subgrid.',
   'Baseline badges on lessons and a Browser support page with 23 features.',
   '20 checked challenges that run in a sandboxed preview.',
   'Review queue with spaced repetition and 66 new questions. Every module now has 5.',
   'Accessibility law page with the European Accessibility Act timeline, all 55 WCAG 2.2 A and AA criteria, a statement generator and a report template.',
   'AI-generated UI review routine and an Audit pasted code tool.',
   'Testing and tooling labs: Vitest, Jest, Playwright with axe, Lighthouse CI, Storybook and TypeScript.',
   'Vue, Svelte and web component code, a props table and TypeScript types for every component.',
   'Weekly goal. Pick 1 to 7 active days a week.',
   'Light Academia redesign, dark mode, command palette (Ctrl K) and a mobile tab bar.']),
]


def whats_new():
    items = ''.join(f'<section class="wn"><h2>{esc(v)} <small>{esc(d)}</small></h2><ul class="plain-list">{"".join(f"<li>{esc(x)}</li>" for x in L)}</ul></section>' for d, v, L in NEW)
    body = f'''<p class="eyebrow">RELEASE NOTES</p><h1>What's new</h1><p class="learn-lead">Every change to Frontend Atlas, newest first.</p>{items}<p><a href="https://github.com/ASHQEELA/frontend_atlas/issues/new" rel="noopener">Report a problem or suggest a topic</a></p>'''
    return page('pages/whats-new.html', "What's new", body)


def certificate():
    body = '''<p class="eyebrow">YOUR RECORD</p><h1>Self-study certificate</h1>
<p class="learn-lead">Print a record of what you completed on Frontend Atlas. Your progress is read from this browser.</p>
<div class="note-box"><p>This is a self-study record that you produce yourself. It is not accredited and no institution has verified it.</p></div>
<div class="no-print"><label for="cf-name" class="ch-lab">Your name</label><input id="cf-name" autocomplete="name" maxlength="80" class="cf-input"><div class="ch-actions"><button type="button" class="btn-primary" id="cf-print">Print or save as PDF</button></div><p id="cf-msg" role="status"></p></div>
<section id="cf" class="cf" aria-label="Certificate preview"><p class="eyebrow">FRONTEND ATLAS</p><h2>Certificate of self-study</h2><p>This record shows that</p><p class="cf-name" id="cf-n">Your name</p><p>completed the following activities on Frontend Atlas.</p><ul class="cf-list" id="cf-list"></ul><p class="cf-date" id="cf-date"></p><p class="cf-fine">Self-study record created in the learner's own browser. Not accredited. Not verified by any institution.</p></section>
<noscript><p>The certificate needs JavaScript to read your progress.</p></noscript>'''
    return page('pages/certificate.html', 'Self-study certificate', body, scripts=['scripts/core/certificate.js'])
