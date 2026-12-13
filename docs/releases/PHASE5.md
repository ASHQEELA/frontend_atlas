# Edition 05 — Visual website builder

## Release scope
A cumulative release of the static Frontend Atlas. All previous pages and storage keys are retained. Open `builder.html` using the main navigation, component library, playground, or global atlas search.

- 12 section types: navigation, hero, features, statistics, text, portfolio grid, pricing, quote, FAQ, call to action, contact form, footer.
- 4 starters: product landing page, creative portfolio, service business, blank.
- Click a block to append; drag to a layer to insert before it, or drag to the canvas to append. Drag layers to reorder. The inspector also offers up/down controls, duplicate and delete, so touch and keyboard users need not drag.
- Edit headings, text, labels, lists, button destinations, section spacing/alignment/background. Page settings include accent/background/text colors, font family, content width and corner radius. Changes commit when the field loses focus or its value changes. Use the layer list to select a section.
- Isolated iframe with fluid, 375, 768 and 1280 CSS pixel viewport modes; clean preview hides selection outlines. The generated CSS has a responsive grid and narrow-screen navigation. Fixed viewports scroll inside the canvas.
- Undo/redo up to 80 changes; keyboard shortcuts Ctrl/Cmd+S (save), Ctrl/Cmd+Z (undo), Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y (redo) when not editing a field. A fresh/imported/opened project starts a fresh history.
- Save up to 20 local websites, up to 60 sections each. Browser storage quota may impose a lower practical limit. Export editable JSON for backup, import a prior builder JSON, or export standalone HTML with embedded CSS and a separate stylesheet. The source panel copies body HTML or CSS. No bundler or external runtime needed.
- Open in playground transfers generated HTML/CSS through same-tab session storage. Save the builder project first if you want to retain it. Code changes in the playground do not round-trip to the visual builder. Alternatively copy/paste the source.

## Design and safety choices
The builder is section-based, not a free-position pixel editor. Desktop drag-and-drop is supplemented by click and keyboard-accessible buttons. Projects contain structured text and validated tokens rather than arbitrary executable markup; exported text is HTML-escaped and imported records are validated. The visual iframe uses an empty sandbox permission list, and generated HTML does not execute JavaScript. The example contact form is explicitly disabled and does not send data. Placeholder portfolio cards, pricing, metrics, and quote text must be replaced before publishing. Navigation label presets map to common section types; button destinations can be selected in the inspector. No image upload, real forms, payment, cloud storage, multi-page routing, external integrations, or automatic accessibility conformance is included. Custom color combinations should be checked for contrast. Existing Google Fonts requests on the atlas may still use the internet.

## Testing
Install Playwright and Chromium, then from the project root:

```powershell
py -m pip install playwright
py -m playwright install chromium
py tests/browser_test.py
py tests/component_test.py
py tests/playground_test.py
py tests/builder_test.py
```

In the authoring environment normal localhost HTTP navigation was blocked by Chromium administrative policy. Final runs used `ATLAS_ISOLATED=1` (PowerShell: `$env:ATLAS_ISOLATED='1'`), with inline documents and explicit storage, download, clipboard and handoff fixtures. The drag tests dispatch HTML5 drag events with a DataTransfer object; real pointer/touch drag behavior is not certified. Responsive viewport checks use actual iframe dimensions. Final results: 33 main checks, 44 component checks, 46 playground checks, 49 builder checks, 172 total. One parallel playground run hit a transient viewport assertion; a subsequent standalone run passed. Native pointer automation also initially failed with a scrolled layout; event-level tests pass and real-device drag testing is still recommended. See `tests/phase5-regression-*.txt` and `tests/builder-results.txt`. No public deployment or full browser integration/WCAG audit performed.

## Next phase
Edition 06: design system generator — accessible color palettes, typography and spacing scales, border/radius/shadow tokens, live preview and CSS/JSON token export, with a handoff to builder and playground.
