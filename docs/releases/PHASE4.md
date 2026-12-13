# Edition 04 — Live Code Playground

## Scope

A cumulative release based on Edition 03, retaining all 25 guides, 120 component records, labs, quizzes, bookmarks, checklist and learning state. A new standalone `playground.html` workspace provides editable HTML body fragments, CSS and JavaScript with a sandboxed preview, manual or debounced auto-run, console messages and errors, responsive viewports and focus mode. All 120 components and three starters are selectable; each component detail also links directly to its source in the editor. Global search includes the playground.

## Usage

- Start the static site with `py -m http.server 8000` and open `http://localhost:8000/playground.html`.
- Select a starter or component and click Load template. Edit each of the three code tabs. Use Run code or Ctrl/Cmd+Enter; Auto-run updates after a 450 ms pause.
- Choose mobile (375 px), tablet (768 px), desktop (1280 px), custom (280–1920 px), or fit. Wide frames scroll within the preview instead of scaling the page.
- Inspect logs, warnings, syntax and runtime errors and unhandled promises. Filter or clear the latest 200 messages.
- Save experiments explicitly (up to 30, browser quota permitting); Ctrl/Cmd+S also saves. Open or delete saved entries. Reset restores the last loaded/saved source. Unsaved changes trigger a confirmation on replacement or page leave where supported.
- Export standalone HTML for browser viewing or JSON for editable backup. Import the versioned JSON format, not arbitrary HTML files. Only import and run trusted code.
- The React and Tailwind reference snippets can be copied to an appropriately configured external project; their vanilla equivalents run offline here. No JSX compiler, Tailwind runtime, or package manager is included.

## Implementation and limits

The native textarea editor supports keyboard tab switching, indentation and cursor position, not Monaco-style highlighting, autocomplete or linting. HTML is a body fragment rather than a complete document; put scripts in the JS panel. Preview uses an opaque-origin `sandbox="allow-scripts"` iframe and restrictive content security policy. Network fetch, external resource loads, form submission, nested frames, popups and parent DOM access are restricted; data images are allowed. Frame navigation and resource-exhaustion scripts are not fully preventable. Stop preview is not a guaranteed interrupt for a tight infinite loop. The sandbox is not a security boundary suitable for hostile code. Do not enter real secrets. Exported HTML contains executable user code and runs as a normal standalone document, outside the preview iframe. Local storage is not encrypted or cloud-synced; the user is responsible for exports and backups.

## Verification

Actual isolated Chromium results: 46 playground checks + 33 main atlas checks + 44 component checks = 123 passed. See `tests/playground-results.txt`, `tests/phase4-regression-main.txt` and `tests/phase4-regression-components.txt`. Tests used inlined local assets and mocked storage/clipboard/download APIs; exported HTML itself was rendered in Chromium, and actual iframe sandbox and CSP behavior were tested. Normal localhost HTTP navigation was attempted and blocked by the environment (`net::ERR_BLOCKED_BY_ADMINISTRATOR`); full HTTP integration, Firefox/WebKit, real storage/downloads and formal accessibility testing remain unverified. No deployment was performed.

## Next phase

Edition 05: visual page builder with a section palette, drag-and-drop and keyboard reordering, configurable properties, responsive preview, undo/redo, saved layouts, and HTML/CSS export. Reuse the existing catalog and playground for editing generated markup.
