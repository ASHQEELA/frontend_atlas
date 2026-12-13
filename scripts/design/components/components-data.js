window.ATLAS_COMPONENTS = [
  {
    "id": "breadcrumbs",
    "name": "Breadcrumbs",
    "category": "Navigation",
    "purpose": "Show a page's location in a hierarchy.",
    "accessibility": "Label the navigation and mark the current page.",
    "mistake": "Do not link the current page unnecessarily.",
    "qa": "Verify ancestors and current-page announcement.",
    "html": "<nav aria-label=\"Breadcrumb\"><a href=\"#home\">Home</a> / <a href=\"#library\">Library</a> / <span aria-current=\"page\">Forms</span></nav>",
    "guide": {
      "parts": [
        "Ancestor links",
        "separator",
        "current location"
      ],
      "variants": "Full path or shortened path",
      "states": "Current page; focused ancestor",
      "decision": "Use for a hierarchy, not linear checkout steps."
    }
  },
  {
    "id": "primary-navigation",
    "name": "Primary navigation",
    "category": "Navigation",
    "purpose": "Expose the main destinations of a site.",
    "accessibility": "Use a named nav and ordinary links.",
    "mistake": "Do not use menu roles for ordinary site links.",
    "qa": "Tab through links and check active destination.",
    "html": "<nav aria-label=\"Primary\" class=\"row\"><strong>Atlas</strong><a href=\"#home\">Home</a><a href=\"#docs\" aria-current=\"page\">Docs</a><a href=\"#about\">About</a></nav>",
    "guide": {
      "parts": [
        "Brand",
        "destination links",
        "active marker"
      ],
      "variants": "Horizontal or stacked",
      "states": "Current destination; focus; narrow layout",
      "decision": "Keep top-level destinations stable and few."
    }
  },
  {
    "id": "sidebar-navigation",
    "name": "Sidebar navigation",
    "category": "Navigation",
    "purpose": "Group destinations in a persistent side panel.",
    "accessibility": "Use list structure and a descriptive navigation label.",
    "mistake": "Avoid nesting more levels than users can scan.",
    "qa": "Check current section and narrow-width reflow.",
    "html": "<nav aria-label=\"Workspace\" class=\"panel stack\"><strong>Workspace</strong><a href=\"#overview\" aria-current=\"page\">Overview</a><a href=\"#projects\">Projects</a><a href=\"#settings\">Settings</a></nav>",
    "guide": {
      "parts": [
        "Group heading",
        "links",
        "active indicator"
      ],
      "variants": "Expanded or compact",
      "states": "Current page; expanded group",
      "decision": "Use for recurring workspace destinations, not a one-screen site."
    }
  },
  {
    "id": "tabs",
    "name": "Tabs",
    "category": "Navigation",
    "purpose": "Switch between closely related content panels.",
    "accessibility": "Use a named tablist, selected state, associated panels and arrow-key navigation.",
    "mistake": "Do not hide essential steps in unrelated tabs.",
    "qa": "Use arrows, Home, End and Tab; verify the selected panel.",
    "html": "<div data-tabs><div role=\"tablist\" aria-label=\"Project views\" class=\"row\"><button role=\"tab\" id=\"tab-summary\" aria-selected=\"true\" aria-controls=\"panel-summary\">Summary</button><button role=\"tab\" id=\"tab-activity\" aria-selected=\"false\" aria-controls=\"panel-activity\" tabindex=\"-1\">Activity</button></div><div role=\"tabpanel\" class=\"panel\" id=\"panel-summary\" aria-labelledby=\"tab-summary\" tabindex=\"0\">3 active projects.</div><div role=\"tabpanel\" class=\"panel\" id=\"panel-activity\" aria-labelledby=\"tab-activity\" tabindex=\"0\" hidden>2 recent updates.</div></div>",
    "guide": {
      "parts": [
        "Tablist",
        "tab",
        "panel",
        "active indicator"
      ],
      "variants": "Horizontal or vertical",
      "states": "Selected; focused; inactive",
      "decision": "Use for peer panels, not mandatory sequential steps."
    }
  },
  {
    "id": "pagination",
    "name": "Pagination",
    "category": "Navigation",
    "purpose": "Move between numbered result pages.",
    "accessibility": "Label the navigation and expose the current page.",
    "mistake": "Do not reset filters during page changes.",
    "qa": "Check first and last page boundaries.",
    "html": "<nav aria-label=\"Pagination\" class=\"row\"><button disabled>Previous</button><a href=\"#p1\" aria-current=\"page\">1</a><a href=\"#p2\">2</a><a href=\"#p3\">3</a><a href=\"#p2\">Next</a></nav>",
    "guide": {
      "parts": [
        "Previous",
        "page links",
        "next"
      ],
      "variants": "Numbered or previous/next",
      "states": "Current; first; last",
      "decision": "Use when users need stable page positions."
    }
  },
  {
    "id": "mobile-navigation",
    "name": "Mobile navigation",
    "category": "Navigation",
    "purpose": "Reveal compact navigation when space is limited.",
    "accessibility": "Use a named disclosure with keyboard access.",
    "mistake": "Do not hide focus inside a closed panel.",
    "qa": "Open and close with keyboard at narrow widths.",
    "html": "<details class=\"panel\"><summary>Menu</summary><nav aria-label=\"Mobile primary\" class=\"stack\"><a href=\"#home\">Home</a><a href=\"#work\">Work</a><a href=\"#contact\">Contact</a></nav></details>",
    "guide": {
      "parts": [
        "Trigger",
        "disclosed links",
        "current page"
      ],
      "variants": "Disclosure or drawer",
      "states": "Closed; open; focus restored",
      "decision": "Keep destinations available without hover."
    }
  },
  {
    "id": "mega-menu",
    "name": "Mega menu",
    "category": "Navigation",
    "purpose": "Group numerous site destinations by topic.",
    "accessibility": "Use headings and links in a disclosure.",
    "mistake": "Avoid requiring hover to reveal destinations.",
    "qa": "Check groups, keyboard activation and mobile layout.",
    "html": "<details class=\"panel\" open><summary>Explore products</summary><div class=\"columns\"><div class=\"stack\"><strong>Design</strong><a href=\"#tokens\">Tokens</a><a href=\"#icons\">Icons</a></div><div class=\"stack\"><strong>Build</strong><a href=\"#forms\">Forms</a><a href=\"#layouts\">Layouts</a></div></div></details>",
    "guide": {
      "parts": [
        "Trigger",
        "group headings",
        "destination links"
      ],
      "variants": "Grouped columns or stacked lists",
      "states": "Closed; open; focus",
      "decision": "Use only when ordinary navigation cannot group many destinations."
    }
  },
  {
    "id": "table-of-contents",
    "name": "Table of contents",
    "category": "Navigation",
    "purpose": "Jump to headings in long documentation.",
    "accessibility": "Use a named nav and matching fragment targets.",
    "mistake": "Do not link to duplicate or missing IDs.",
    "qa": "Activate every anchor and verify its target.",
    "html": "<nav aria-label=\"On this page\"><strong>On this page</strong><ol><li><a href=\"#intro\">Introduction</a></li><li><a href=\"#setup\">Setup</a></li></ol></nav><h3 id=\"intro\">Introduction</h3><h3 id=\"setup\">Setup</h3>",
    "guide": {
      "parts": [
        "Heading links",
        "current section"
      ],
      "variants": "Inline or sticky",
      "states": "Active anchor; focus",
      "decision": "Use for long documents, not short screens."
    }
  },
  {
    "id": "stepper",
    "name": "Stepper",
    "category": "Navigation",
    "purpose": "Orient users in a multi-step process.",
    "accessibility": "Use an ordered list and aria-current=\"step\".",
    "mistake": "Do not communicate completed steps using color alone.",
    "qa": "Verify the current step and logical ordering.",
    "html": "<ol class=\"steps\"><li>✓ Account</li><li aria-current=\"step\"><strong>2. Details</strong></li><li>3. Review</li></ol>",
    "guide": {
      "parts": [
        "Step marker",
        "label",
        "current step"
      ],
      "variants": "Horizontal or vertical",
      "states": "Complete; current; upcoming; error",
      "decision": "Use when steps have a meaningful order."
    }
  },
  {
    "id": "skip-link",
    "name": "Skip link",
    "category": "Navigation",
    "purpose": "Allow keyboard users to bypass repetitive navigation.",
    "accessibility": "Make the link visible on focus and target main content.",
    "mistake": "Do not target an unfocusable or missing destination.",
    "qa": "Tab first, activate, and verify focus moves.",
    "html": "<a class=\"skip\" href=\"#main-content\">Skip to content</a><nav aria-label=\"Sample\"><a href=\"#one\">About</a></nav><main id=\"main-content\" tabindex=\"-1\"><h3>Main content</h3><p>Start reading here.</p></main>",
    "guide": {
      "parts": [
        "Focus-revealed link",
        "main target"
      ],
      "variants": "Single or multiple landmark shortcuts",
      "states": "Hidden visually; focused; activated",
      "decision": "Keep it first in keyboard order."
    }
  },
  {
    "id": "primary-button",
    "name": "Primary button",
    "category": "Actions",
    "purpose": "Trigger the main action on a screen.",
    "accessibility": "Use a native button with a clear action label.",
    "mistake": "Avoid competing primary actions.",
    "qa": "Check Enter, Space and activation feedback.",
    "html": "<button class=\"primary\" data-message=\"Changes saved.\">Save changes</button><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Label",
        "button surface",
        "feedback"
      ],
      "variants": "Text or icon plus text",
      "states": "Default; focus; pressed; disabled; pending",
      "decision": "Use one dominant action per decision region."
    },
    "framework": {
      "react": "function SaveButton({ busy, onSave }) { return <button type=\"button\" disabled={busy} onClick={onSave}>{busy ? \"Saving…\" : \"Save changes\"}</button>; }",
      "tailwind": "<button type=\"button\" class=\"rounded-md bg-green-900 px-4 py-3 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50\">Save changes</button>"
    }
  },
  {
    "id": "secondary-button",
    "name": "Secondary button",
    "category": "Actions",
    "purpose": "Offer a lower-priority alternative.",
    "accessibility": "Keep text contrast and focus visibility.",
    "mistake": "Do not style destructive actions as harmless alternatives.",
    "qa": "Compare hierarchy and check both actions.",
    "html": "<div class=\"row\"><button class=\"primary\" data-message=\"Saved.\">Save</button><button data-message=\"Draft kept.\">Keep draft</button></div><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Label",
        "boundary",
        "focus indicator"
      ],
      "variants": "Outline or neutral fill",
      "states": "Default; focus; pressed; disabled",
      "decision": "Use for alternatives that should not compete with the primary action."
    }
  },
  {
    "id": "icon-button",
    "name": "Icon button",
    "category": "Actions",
    "purpose": "Provide a compact action when a symbol is recognizable.",
    "accessibility": "Supply an accessible name independent of the icon.",
    "mistake": "Never rely on a bare icon alone.",
    "qa": "Inspect accessible name and keyboard activation.",
    "html": "<button aria-label=\"Add to favorites\" data-toggle aria-pressed=\"false\" data-on=\"★\" data-off=\"☆\">☆</button>",
    "guide": {
      "parts": [
        "Icon",
        "accessible name",
        "hit area"
      ],
      "variants": "With tooltip or visible label",
      "states": "Default; focus; pressed; disabled",
      "decision": "Use only for recognizable actions; otherwise add text."
    }
  },
  {
    "id": "link",
    "name": "Link",
    "category": "Actions",
    "purpose": "Navigate to another destination or document fragment.",
    "accessibility": "Use an href and meaningful link text.",
    "mistake": "Do not replace buttons with links for non-navigation actions.",
    "qa": "Check target, keyboard access and visited styling.",
    "html": "<a href=\"#reference\">Read the component reference</a><h3 id=\"reference\">Component reference</h3>",
    "guide": {
      "parts": [
        "Destination",
        "link text",
        "focus indicator"
      ],
      "variants": "Inline or standalone",
      "states": "Unvisited; visited; focus",
      "decision": "Use links for navigation rather than commands."
    }
  },
  {
    "id": "destructive-action",
    "name": "Destructive action",
    "category": "Actions",
    "purpose": "Warn before an irreversible or high-impact operation.",
    "accessibility": "Use explicit wording and confirmation where appropriate.",
    "mistake": "Do not make deletion the default action.",
    "qa": "Check cancel and confirm paths without accidental deletion.",
    "html": "<button class=\"danger\" data-open=\"confirm\">Delete draft</button><dialog id=\"confirm\" aria-labelledby=\"confirm-title\"><h3 id=\"confirm-title\">Delete this draft?</h3><p>This cannot be undone in the demo.</p><form method=\"dialog\"><button value=\"cancel\" autofocus>Cancel</button> <button class=\"danger\" value=\"delete\" data-message=\"Demo draft deleted.\">Delete</button></form></dialog><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Danger label",
        "confirmation",
        "recovery"
      ],
      "variants": "Confirm or reversible undo",
      "states": "Idle; confirmation; success; failure",
      "decision": "Match confirmation friction to actual consequence."
    }
  },
  {
    "id": "toggle-button",
    "name": "Toggle button",
    "category": "Actions",
    "purpose": "Turn a persistent option on or off.",
    "accessibility": "Keep the accessible name stable and update aria-pressed.",
    "mistake": "Do not change visual state without updating semantics.",
    "qa": "Toggle twice and inspect pressed state.",
    "html": "<button data-toggle aria-pressed=\"false\">Bold</button>",
    "guide": {
      "parts": [
        "Button",
        "label",
        "pressed state"
      ],
      "variants": "Text or icon toggle",
      "states": "Pressed; unpressed; disabled",
      "decision": "Keep the accessible name stable while pressed state changes."
    }
  },
  {
    "id": "button-group",
    "name": "Button group",
    "category": "Actions",
    "purpose": "Collect related actions in one compact control area.",
    "accessibility": "Name the group and give each button its own label.",
    "mistake": "Do not apply radio semantics to independent actions.",
    "qa": "Check each button and wrapping at small widths.",
    "html": "<div role=\"group\" aria-label=\"Text alignment\" class=\"row\"><button data-message=\"Left aligned\">Left</button><button data-message=\"Centered\">Center</button><button data-message=\"Right aligned\">Right</button></div><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Related buttons",
        "shared container"
      ],
      "variants": "Single selection or action group",
      "states": "Focused; selected; disabled",
      "decision": "Do not group unrelated actions merely to save space."
    }
  },
  {
    "id": "split-action",
    "name": "Split action",
    "category": "Actions",
    "purpose": "Pair a default action with alternative actions.",
    "accessibility": "Separate the main action and clearly named disclosure.",
    "mistake": "Avoid ambiguous arrow-only triggers.",
    "qa": "Activate the default and each alternative.",
    "html": "<div class=\"row\"><button class=\"primary\" data-message=\"Saved draft.\">Save draft</button><details><summary>More save options</summary><button data-message=\"Demo copy saved.\">Save a copy</button></details></div><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Default action",
        "disclosure",
        "alternatives"
      ],
      "variants": "Default plus menu",
      "states": "Closed; open; action chosen",
      "decision": "Use when one action is clearly most frequent."
    }
  },
  {
    "id": "floating-action",
    "name": "Floating action",
    "category": "Actions",
    "purpose": "Make a frequent creation action easy to reach.",
    "accessibility": "Give the control a name and avoid obscuring content.",
    "mistake": "Do not cover important content or controls.",
    "qa": "Check placement at narrow widths and keyboard access.",
    "html": "<div class=\"floating-area panel\"><p>Notes workspace</p><button class=\"primary floating\" aria-label=\"Create note\" data-message=\"New note started.\">＋</button></div><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Button",
        "icon/label",
        "anchored position"
      ],
      "variants": "Round or extended",
      "states": "Focus; pressed; disabled",
      "decision": "Avoid covering content or bottom navigation."
    }
  },
  {
    "id": "copy-button",
    "name": "Copy button",
    "category": "Actions",
    "purpose": "Copy a short value or code sample.",
    "accessibility": "Announce success only after the clipboard operation succeeds.",
    "mistake": "Do not silently claim copy worked if permission is denied.",
    "qa": "Test allowed and denied clipboard access.",
    "html": "<div class=\"row\"><input aria-label=\"Share code\" id=\"copy-value\" value=\"ATLAS-2026\" readonly><button data-copy=\"copy-value\">Copy</button></div><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Source value",
        "copy action",
        "status"
      ],
      "variants": "Inline or code toolbar",
      "states": "Ready; copied; failure",
      "decision": "Provide manual selection if clipboard access fails."
    }
  },
  {
    "id": "text-field",
    "name": "Text field",
    "category": "Forms and inputs",
    "purpose": "Collect a short free-form value.",
    "accessibility": "Use a visible label associated with the field.",
    "mistake": "Do not rely on placeholders as labels.",
    "qa": "Type, clear and submit representative text.",
    "html": "<label for=\"full\">Full name</label><input id=\"full\" name=\"full\" autocomplete=\"name\" placeholder=\"Alex Morgan\">",
    "guide": {
      "parts": [
        "Label",
        "input",
        "hint",
        "error"
      ],
      "variants": "Single-line or prefixed",
      "states": "Empty; focused; filled; invalid; disabled",
      "decision": "Use a persistent label, not placeholder alone."
    },
    "framework": {
      "react": "function NameField({ value, onChange }) { return <label>Name <input value={value} onChange={e => onChange(e.target.value)} autoComplete=\"name\" /></label>; }",
      "tailwind": "<label for=\"name\" class=\"block font-medium\">Name</label>\n<input id=\"name\" autocomplete=\"name\" class=\"mt-1 w-full rounded-md border border-gray-500 px-3 py-2 focus-visible:outline focus-visible:outline-2\" />"
    }
  },
  {
    "id": "email-field",
    "name": "Email field",
    "category": "Forms and inputs",
    "purpose": "Collect an email address with native input hints.",
    "accessibility": "Associate the label and use type=email.",
    "mistake": "Do not treat client validation as proof of ownership.",
    "qa": "Submit invalid and valid addresses.",
    "html": "<form data-demo-form><label for=\"email\">Email address</label><input id=\"email\" type=\"email\" autocomplete=\"email\" required><button>Continue</button><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Label",
        "email input",
        "error"
      ],
      "variants": "Contact or sign-in field",
      "states": "Empty; invalid; valid",
      "decision": "Browser syntax validation is not ownership verification."
    }
  },
  {
    "id": "password-field",
    "name": "Password field",
    "category": "Forms and inputs",
    "purpose": "Collect a secret with masked entry and optional reveal.",
    "accessibility": "Label both the field and reveal control.",
    "mistake": "Do not block paste or password managers.",
    "qa": "Reveal, hide and enter a value with keyboard.",
    "html": "<label for=\"pw\">Password</label><div class=\"row\"><input id=\"pw\" type=\"password\" autocomplete=\"current-password\"><button data-password=\"pw\" aria-pressed=\"false\">Show password</button></div>",
    "guide": {
      "parts": [
        "Label",
        "secret input",
        "reveal toggle"
      ],
      "variants": "Masked or revealed",
      "states": "Masked; visible; invalid",
      "decision": "Allow password managers and never log secrets."
    }
  },
  {
    "id": "textarea",
    "name": "Textarea",
    "category": "Forms and inputs",
    "purpose": "Collect multi-line content.",
    "accessibility": "Associate a visible label and provide any length limit.",
    "mistake": "Do not prevent resizing without a good reason.",
    "qa": "Enter multiple lines and test maximum length.",
    "html": "<label for=\"notes\">Project notes (200 characters max)</label><textarea id=\"notes\" rows=\"4\" maxlength=\"200\" placeholder=\"Describe the change…\"></textarea>",
    "guide": {
      "parts": [
        "Label",
        "multiline input",
        "hint"
      ],
      "variants": "Fixed minimum or resizable",
      "states": "Empty; filled; limit; invalid",
      "decision": "Use for longer text; avoid horizontal scrolling."
    }
  },
  {
    "id": "checkbox",
    "name": "Checkbox",
    "category": "Forms and inputs",
    "purpose": "Select independent options.",
    "accessibility": "Wrap or associate each checkbox with its label.",
    "mistake": "Do not use checkboxes for mutually exclusive choices.",
    "qa": "Toggle via label and Space.",
    "html": "<fieldset><legend>Notifications</legend><label><input type=\"checkbox\" checked> Email updates</label><label><input type=\"checkbox\"> Product news</label></fieldset>",
    "guide": {
      "parts": [
        "Control",
        "label",
        "optional hint"
      ],
      "variants": "Single or grouped",
      "states": "Unchecked; checked; mixed; disabled",
      "decision": "Use for independent choices, not exclusive options."
    },
    "framework": {
      "react": "function Choice({ checked, onChange }) { return <label><input type=\"checkbox\" checked={checked} onChange={e => onChange(e.target.checked)} /> Email updates</label>; }",
      "tailwind": "<label class=\"flex min-h-11 items-center gap-3\"><input type=\"checkbox\" class=\"h-5 w-5 accent-green-800\" /> Email updates</label>"
    }
  },
  {
    "id": "radio-group",
    "name": "Radio group",
    "category": "Forms and inputs",
    "purpose": "Choose exactly one option in a set.",
    "accessibility": "Group related inputs with fieldset and legend.",
    "mistake": "Do not give related radio inputs different names.",
    "qa": "Use arrow keys and verify one choice remains.",
    "html": "<fieldset><legend>Delivery method</legend><label><input type=\"radio\" name=\"delivery\" checked> Standard</label><label><input type=\"radio\" name=\"delivery\"> Express</label></fieldset>",
    "guide": {
      "parts": [
        "Legend",
        "mutually exclusive controls",
        "labels"
      ],
      "variants": "Stacked or inline",
      "states": "Unselected; selected; disabled",
      "decision": "Use when options are few and visible."
    }
  },
  {
    "id": "switch",
    "name": "Switch",
    "category": "Forms and inputs",
    "purpose": "Represent a binary setting that takes effect immediately.",
    "accessibility": "Use a checkbox with switch role and a stable name.",
    "mistake": "Do not use a switch for a multi-option selection.",
    "qa": "Toggle with Space and inspect checked state.",
    "html": "<label class=\"row\"><input type=\"checkbox\" role=\"switch\"> Enable notifications</label>",
    "guide": {
      "parts": [
        "Track",
        "thumb",
        "setting label"
      ],
      "variants": "On/off",
      "states": "Off; on; pending; failed",
      "decision": "Use for immediate settings, not form submission consent."
    }
  },
  {
    "id": "select",
    "name": "Select",
    "category": "Forms and inputs",
    "purpose": "Choose one item from a finite list.",
    "accessibility": "Give the native select a visible label.",
    "mistake": "Avoid giant ungrouped option lists.",
    "qa": "Select each option using keyboard.",
    "html": "<label for=\"region\">Region</label><select id=\"region\"><option>Asia Pacific</option><option>Europe</option><option>North America</option></select>",
    "guide": {
      "parts": [
        "Label",
        "native control",
        "choices"
      ],
      "variants": "Native or custom when justified",
      "states": "Closed; selected; invalid",
      "decision": "Prefer native select for ordinary lists."
    }
  },
  {
    "id": "range-slider",
    "name": "Range slider",
    "category": "Forms and inputs",
    "purpose": "Adjust a value within defined bounds.",
    "accessibility": "Expose the label, range and current value.",
    "mistake": "Do not require precision dragging for critical values.",
    "qa": "Check arrow keys, endpoints and value display.",
    "html": "<label for=\"volume\">Volume</label><input id=\"volume\" type=\"range\" min=\"0\" max=\"100\" value=\"50\" data-range=\"volume-out\"><output id=\"volume-out\" for=\"volume\">50</output>",
    "guide": {
      "parts": [
        "Label",
        "track",
        "thumb",
        "value"
      ],
      "variants": "Continuous or stepped",
      "states": "Focus; minimum; maximum",
      "decision": "Provide exact numeric input when precision matters."
    }
  },
  {
    "id": "date-input",
    "name": "Date input",
    "category": "Forms and inputs",
    "purpose": "Collect a calendar date.",
    "accessibility": "Label the native date input and explain constraints.",
    "mistake": "Do not assume every browser uses the same date format.",
    "qa": "Check valid dates and min/max constraints.",
    "html": "<label for=\"date\">Appointment date</label><input id=\"date\" type=\"date\" min=\"2026-01-01\" max=\"2027-12-31\">",
    "guide": {
      "parts": [
        "Label",
        "date field",
        "constraints"
      ],
      "variants": "Native picker or typed date",
      "states": "Empty; selected; invalid",
      "decision": "Clarify calendar and locale; validate on server."
    }
  },
  {
    "id": "search-field",
    "name": "Search field",
    "category": "Advanced inputs",
    "purpose": "Filter a collection by a query.",
    "accessibility": "Give the search input a label and announce result changes.",
    "mistake": "Do not hide the empty state.",
    "qa": "Try mixed case, no match and clearing.",
    "html": "<div data-filter-box><label for=\"query\">Search topics</label><input id=\"query\" type=\"search\" data-filter-input><ul><li data-filter-item>Design tokens</li><li data-filter-item>Forms</li><li data-filter-item>Accessibility</li></ul><p data-filter-count role=\"status\">3 matches</p></div>",
    "guide": {
      "parts": [
        "Label",
        "query",
        "clear",
        "results"
      ],
      "variants": "Instant or submit search",
      "states": "Empty; typing; no results; results",
      "decision": "Do not remove focus when results update."
    }
  },
  {
    "id": "autocomplete",
    "name": "Autocomplete",
    "category": "Advanced inputs",
    "purpose": "Suggest known values while allowing text entry.",
    "accessibility": "Label the input; native datalist support varies with assistive technology.",
    "mistake": "Do not assume suggestions validate submitted input.",
    "qa": "Type a prefix and try a custom value.",
    "html": "<label for=\"city\">City</label><input id=\"city\" list=\"cities\" autocomplete=\"address-level2\"><datalist id=\"cities\"><option value=\"Dhaka\"><option value=\"Tokyo\"><option value=\"Oslo\"></datalist>",
    "guide": {
      "parts": [
        "Input",
        "suggestions",
        "active option"
      ],
      "variants": "Native datalist or combobox",
      "states": "Closed; expanded; selected; no match",
      "decision": "Use when suggestions reduce typing, not as sole valid input unless required."
    }
  },
  {
    "id": "file-upload",
    "name": "File upload",
    "category": "Advanced inputs",
    "purpose": "Select local files for a workflow.",
    "accessibility": "Describe formats and size limits in visible text.",
    "mistake": "Do not rely on accept for server-side validation.",
    "qa": "Select a file and test cancel or invalid format in production.",
    "html": "<label for=\"file\">Upload an image</label><p class=\"muted\" id=\"file-help\">PNG or JPEG. Demo selects locally; no upload.</p><input type=\"file\" id=\"file\" accept=\"image/png,image/jpeg\" aria-describedby=\"file-help\">",
    "guide": {
      "parts": [
        "Label",
        "chooser",
        "file feedback"
      ],
      "variants": "Single or multiple files",
      "states": "Empty; selected; rejected; uploading",
      "decision": "Validate size and type on the server."
    }
  },
  {
    "id": "number-input",
    "name": "Number input",
    "category": "Advanced inputs",
    "purpose": "Collect a bounded numeric quantity.",
    "accessibility": "Label units and configure min, max and step.",
    "mistake": "Do not use number input for postal codes or IDs.",
    "qa": "Check limits, decimal values and typed input.",
    "html": "<label for=\"qty\">Quantity (1–10)</label><input id=\"qty\" type=\"number\" min=\"1\" max=\"10\" step=\"1\" value=\"1\">",
    "guide": {
      "parts": [
        "Label",
        "numeric field",
        "bounds"
      ],
      "variants": "Stepper or numeric input",
      "states": "Empty; min; max; invalid",
      "decision": "Do not use number inputs for identifiers or postal codes."
    }
  },
  {
    "id": "color-picker",
    "name": "Color picker",
    "category": "Advanced inputs",
    "purpose": "Select a color value.",
    "accessibility": "Label the control and show its text value.",
    "mistake": "Do not use color as the only communication channel.",
    "qa": "Change color and confirm the hexadecimal value updates.",
    "html": "<label for=\"color\">Accent color</label><input id=\"color\" type=\"color\" value=\"#536c3c\" data-range=\"color-out\"><output id=\"color-out\" for=\"color\">#536c3c</output>",
    "guide": {
      "parts": [
        "Label",
        "picker",
        "visible value"
      ],
      "variants": "Native or swatch choices",
      "states": "Selected; focus",
      "decision": "Provide textual color value; do not rely on color alone."
    }
  },
  {
    "id": "time-input",
    "name": "Time input",
    "category": "Advanced inputs",
    "purpose": "Collect a local time of day.",
    "accessibility": "State the timezone when it affects the decision.",
    "mistake": "Do not assume local time includes a date or timezone.",
    "qa": "Try boundary times and browser locale differences.",
    "html": "<label for=\"time\">Start time (local)</label><input id=\"time\" type=\"time\" value=\"09:30\">",
    "guide": {
      "parts": [
        "Label",
        "time control",
        "hint"
      ],
      "variants": "Native or typed",
      "states": "Empty; selected; invalid",
      "decision": "Specify timezone separately where needed."
    }
  },
  {
    "id": "multi-select",
    "name": "Multi-select",
    "category": "Advanced inputs",
    "purpose": "Choose several options from a set.",
    "accessibility": "Explain platform selection behavior or prefer checkboxes for small sets.",
    "mistake": "Do not require modifier keys without instructions.",
    "qa": "Select multiple values and deselect one.",
    "html": "<label for=\"skills\">Skills (select multiple)</label><p id=\"multi-help\" class=\"muted\">Use Ctrl or Command when needed.</p><select id=\"skills\" multiple size=\"3\" aria-describedby=\"multi-help\"><option>HTML</option><option>CSS</option><option>JavaScript</option></select>",
    "guide": {
      "parts": [
        "Option labels",
        "selected values",
        "clear"
      ],
      "variants": "Checkboxes or multi-select",
      "states": "None; some; all; disabled",
      "decision": "Use visible checkboxes when choices are manageable."
    }
  },
  {
    "id": "input-with-prefix",
    "name": "Input with prefix",
    "category": "Advanced inputs",
    "purpose": "Clarify the unit or context of an input.",
    "accessibility": "Include the unit in the label or description.",
    "mistake": "Do not rely on an unannounced visual prefix.",
    "qa": "Check the value and unit with a screen reader.",
    "html": "<label for=\"price\">Budget (USD)</label><div class=\"row\"><span aria-hidden=\"true\">$</span><input id=\"price\" type=\"number\" min=\"0\" step=\"0.01\" value=\"25\"></div>",
    "guide": {
      "parts": [
        "Label",
        "prefix",
        "input",
        "unit"
      ],
      "variants": "Currency or unit suffix",
      "states": "Empty; filled; invalid",
      "decision": "Keep unit outside editable value and in accessible name or hint."
    }
  },
  {
    "id": "field-error",
    "name": "Field error",
    "category": "Advanced inputs",
    "purpose": "Explain what is invalid and how to fix it.",
    "accessibility": "Connect the error with aria-describedby and mark invalid fields.",
    "mistake": "Do not communicate errors only with a red border.",
    "qa": "Check error wording and association.",
    "html": "<label for=\"invalid-email\">Email</label><input id=\"invalid-email\" type=\"email\" value=\"alex@\" aria-invalid=\"true\" aria-describedby=\"email-error\"><p class=\"error\" id=\"email-error\">Enter a complete email address.</p>",
    "guide": {
      "parts": [
        "Field",
        "error message",
        "recovery hint"
      ],
      "variants": "Inline or summary plus inline",
      "states": "Invalid; corrected",
      "decision": "Do not signal invalidity only with red."
    }
  },
  {
    "id": "form-validation",
    "name": "Form validation",
    "category": "Advanced inputs",
    "purpose": "Prevent submission of incomplete or invalid input.",
    "accessibility": "Use native constraints and provide meaningful feedback.",
    "mistake": "Do not clear valid fields after an error.",
    "qa": "Submit empty, invalid and valid values.",
    "html": "<form data-demo-form><label for=\"user\">Username</label><input id=\"user\" required minlength=\"3\" aria-describedby=\"user-help\"><small id=\"user-help\">At least 3 characters.</small><button class=\"primary\">Submit</button><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Fields",
        "submit",
        "error summary"
      ],
      "variants": "Inline and submission validation",
      "states": "Idle; invalid; submitting; success",
      "decision": "Use server validation as authority."
    }
  },
  {
    "id": "card",
    "name": "Card",
    "category": "Containers and overlays",
    "purpose": "Group related content into a scannable unit.",
    "accessibility": "Use a heading and meaningful link text.",
    "mistake": "Do not nest conflicting clickable controls.",
    "qa": "Check reading order and link focus.",
    "html": "<article class=\"panel\"><span class=\"tag\">Guide</span><h3>Design foundations</h3><p>Learn how to structure an interface.</p><a href=\"#guide\">Read the guide</a></article>",
    "guide": {
      "parts": [
        "Container",
        "heading",
        "content",
        "action"
      ],
      "variants": "Informational or actionable",
      "states": "Default; focus if actionable",
      "decision": "Avoid nested conflicting click targets."
    },
    "framework": {
      "react": "function Card({ title, children }) { return <article><h2>{title}</h2><div>{children}</div></article>; }",
      "tailwind": "<article class=\"rounded-lg border border-gray-300 bg-white p-5\"><h2 class=\"text-lg font-semibold\">Project</h2><p class=\"mt-2 text-gray-700\">Project details</p></article>"
    }
  },
  {
    "id": "accordion",
    "name": "Accordion",
    "category": "Containers and overlays",
    "purpose": "Reveal optional sections on demand.",
    "accessibility": "Use native details and summary or properly managed buttons.",
    "mistake": "Do not hide urgent instructions by default.",
    "qa": "Expand and collapse via keyboard.",
    "html": "<div class=\"stack\"><details class=\"panel\"><summary>What is a design token?</summary><p>A named design decision.</p></details><details class=\"panel\"><summary>How do I use one?</summary><p>Reference a reusable CSS variable.</p></details></div>",
    "guide": {
      "parts": [
        "Heading trigger",
        "panel",
        "indicator"
      ],
      "variants": "Single or multiple open",
      "states": "Expanded; collapsed; focus",
      "decision": "Use for optional detail, not essential hidden information."
    },
    "framework": {
      "react": "function Disclosure({ title, children }) { return <details><summary>{title}</summary><div>{children}</div></details>; }",
      "tailwind": "<details class=\"rounded-md border border-gray-300 p-4\"><summary class=\"cursor-pointer font-semibold\">Shipping details</summary><p class=\"mt-3\">Delivery options appear at checkout.</p></details>"
    }
  },
  {
    "id": "modal-dialog",
    "name": "Modal dialog",
    "category": "Containers and overlays",
    "purpose": "Interrupt the workflow for a focused decision.",
    "accessibility": "Use a native dialog, accessible name and focus restoration.",
    "mistake": "Do not allow interacting with the background while modal.",
    "qa": "Open, Escape, close and verify focus return.",
    "html": "<button data-open=\"modal\">Open dialog</button><dialog id=\"modal\" aria-labelledby=\"modal-title\"><h3 id=\"modal-title\">Review changes</h3><p>Confirm your sample settings.</p><form method=\"dialog\"><button autofocus>Close</button></form></dialog>",
    "guide": {
      "parts": [
        "Title",
        "dialog",
        "backdrop",
        "close/action"
      ],
      "variants": "Confirmation or short task",
      "states": "Closed; open; focus trapped; restored",
      "decision": "Avoid modal interruptions for routine feedback."
    }
  },
  {
    "id": "drawer",
    "name": "Drawer",
    "category": "Containers and overlays",
    "purpose": "Reveal contextual content from the edge of the screen.",
    "accessibility": "Use a named dialog if the drawer blocks the main workflow.",
    "mistake": "Do not leave background controls interactive in modal mode.",
    "qa": "Check Escape, scrolling and focus return.",
    "html": "<button data-open=\"drawer\">Open filters</button><dialog id=\"drawer\" class=\"drawer\" aria-labelledby=\"drawer-title\"><h3 id=\"drawer-title\">Filters</h3><label><input type=\"checkbox\"> Available now</label><form method=\"dialog\"><button autofocus>Done</button></form></dialog>",
    "guide": {
      "parts": [
        "Trigger",
        "edge panel",
        "close"
      ],
      "variants": "Modal or nonmodal",
      "states": "Closed; open; focus",
      "decision": "Use when context is useful; clarify modal behavior."
    }
  },
  {
    "id": "popover",
    "name": "Popover",
    "category": "Containers and overlays",
    "purpose": "Show lightweight contextual controls without blocking the page.",
    "accessibility": "Use an appropriately named trigger and native popover when supported.",
    "mistake": "Do not use a popover for urgent blocking decisions.",
    "qa": "Toggle, click outside and press Escape.",
    "html": "<button popovertarget=\"pop\">Display options</button><div id=\"pop\" popover class=\"panel\"><label><input type=\"checkbox\"> Compact view</label></div>",
    "guide": {
      "parts": [
        "Trigger",
        "contextual content",
        "dismissal"
      ],
      "variants": "Native or managed",
      "states": "Closed; open; dismissed",
      "decision": "Use for lightweight content, not lengthy workflows."
    }
  },
  {
    "id": "tooltip",
    "name": "Tooltip",
    "category": "Containers and overlays",
    "purpose": "Explain an unfamiliar control with short supplementary text.",
    "accessibility": "Provide essential instructions as visible or accessible text; show on focus as well as hover.",
    "mistake": "Do not put interactive content inside a tooltip.",
    "qa": "Focus the trigger and verify the description.",
    "html": "<div class=\"tip-wrap\"><button aria-describedby=\"tip\">ⓘ Help</button><span id=\"tip\" role=\"tooltip\" class=\"tip\">Opens the help center in the real product.</span></div>",
    "guide": {
      "parts": [
        "Trigger",
        "brief description",
        "tooltip"
      ],
      "variants": "Focus/hover hint",
      "states": "Hidden; visible; dismissed",
      "decision": "Never place essential interactive content in a tooltip."
    }
  },
  {
    "id": "panel",
    "name": "Panel",
    "category": "Containers and overlays",
    "purpose": "Separate a coherent area of a page.",
    "accessibility": "Use a heading to make the region understandable.",
    "mistake": "Avoid excessive nested borders.",
    "qa": "Check visual grouping and heading order.",
    "html": "<section class=\"panel\" aria-labelledby=\"panel-title\"><h3 id=\"panel-title\">Account preferences</h3><label><input type=\"checkbox\" checked> Weekly digest</label></section>",
    "guide": {
      "parts": [
        "Region heading",
        "content",
        "optional actions"
      ],
      "variants": "Flat or bordered",
      "states": "Static; loading if dynamic",
      "decision": "Use boundaries to clarify grouping, not decorate everything."
    }
  },
  {
    "id": "divider",
    "name": "Divider",
    "category": "Containers and overlays",
    "purpose": "Separate thematic or visual groups.",
    "accessibility": "Use hr for a meaningful thematic break.",
    "mistake": "Do not use a divider as the only grouping cue.",
    "qa": "Check spacing and reading sequence.",
    "html": "<p>Personal information</p><hr><p>Security preferences</p>",
    "guide": {
      "parts": [
        "Rule",
        "surrounding groups"
      ],
      "variants": "Horizontal or vertical",
      "states": "Static",
      "decision": "Use spacing first when separation is already clear."
    }
  },
  {
    "id": "disclosure",
    "name": "Disclosure",
    "category": "Containers and overlays",
    "purpose": "Reveal a single optional block of information.",
    "accessibility": "Use native details with a descriptive summary.",
    "mistake": "Do not make the summary an unlabeled icon.",
    "qa": "Toggle and verify content is available only when open.",
    "html": "<details><summary>Show technical details</summary><p>Request ID: demo-001</p></details>",
    "guide": {
      "parts": [
        "Summary",
        "hidden content",
        "indicator"
      ],
      "variants": "Native details or button",
      "states": "Collapsed; expanded",
      "decision": "Use for one optional block, not a navigation menu role."
    }
  },
  {
    "id": "resizable-pane",
    "name": "Resizable pane",
    "category": "Containers and overlays",
    "purpose": "Let users change the space available to a region.",
    "accessibility": "Offer keyboard-operable size controls as an alternative to drag.",
    "mistake": "Do not allow resizing until content becomes unusable.",
    "qa": "Adjust size using arrows and check bounds.",
    "html": "<label for=\"pane-size\">Panel width (%)</label><input type=\"range\" id=\"pane-size\" min=\"35\" max=\"100\" value=\"65\" data-pane=\"pane\"><div class=\"panel\" id=\"pane\" style=\"width:65%\">Adjustable preview</div>",
    "guide": {
      "parts": [
        "Content regions",
        "resize handle",
        "size controls"
      ],
      "variants": "Horizontal or vertical",
      "states": "Minimum; maximum; resizing",
      "decision": "Provide keyboard and button alternatives to drag."
    }
  },
  {
    "id": "data-table",
    "name": "Data table",
    "category": "Data display",
    "purpose": "Present comparable values in rows and columns.",
    "accessibility": "Use caption and header cells with scope.",
    "mistake": "Do not use a table for purely visual layout.",
    "qa": "Check header associations and narrow-screen access.",
    "html": "<div class=\"table-wrap\"><table><caption>Project activity</caption><thead><tr><th scope=\"col\">Project</th><th scope=\"col\">Status</th></tr></thead><tbody><tr><th scope=\"row\">Atlas</th><td>Active</td></tr><tr><th scope=\"row\">Studio</th><td>Paused</td></tr></tbody></table></div>",
    "guide": {
      "parts": [
        "Caption",
        "headers",
        "rows",
        "cells"
      ],
      "variants": "Simple or sortable",
      "states": "Empty; loading; sorted; selection",
      "decision": "Use a table for comparisons, not page layout."
    }
  },
  {
    "id": "badge",
    "name": "Badge",
    "category": "Data display",
    "purpose": "Label a status or category in compact form.",
    "accessibility": "Include readable text rather than color alone.",
    "mistake": "Avoid badge overload.",
    "qa": "Check label contrast and long status names.",
    "html": "<span class=\"tag\">Published</span> <span class=\"tag neutral\">Draft</span>",
    "guide": {
      "parts": [
        "Short status text",
        "surface"
      ],
      "variants": "Semantic or neutral",
      "states": "Static; changed status",
      "decision": "Use words in addition to color."
    }
  },
  {
    "id": "avatar",
    "name": "Avatar",
    "category": "Data display",
    "purpose": "Represent a person or identity.",
    "accessibility": "Provide a nearby name; decorative initials can be hidden.",
    "mistake": "Do not rely on an unexplained image alone.",
    "qa": "Check missing-image fallback and long names.",
    "html": "<div class=\"row\"><span class=\"avatar\" aria-hidden=\"true\">AM</span><div><strong>Alex Morgan</strong><br><small>Designer</small></div></div>",
    "guide": {
      "parts": [
        "Image or initials",
        "identity label"
      ],
      "variants": "Individual or group",
      "states": "Image loaded; fallback",
      "decision": "Never use an unlabeled avatar as sole identity information."
    }
  },
  {
    "id": "list",
    "name": "List",
    "category": "Data display",
    "purpose": "Display a collection of related items.",
    "accessibility": "Use ul or ol for genuine lists.",
    "mistake": "Do not build lists from unrelated div elements.",
    "qa": "Check item count and nested list order.",
    "html": "<ul><li>Review layout</li><li>Check keyboard flow</li><li>Verify errors</li></ul>",
    "guide": {
      "parts": [
        "List container",
        "items",
        "optional actions"
      ],
      "variants": "Ordered or unordered",
      "states": "Empty; populated",
      "decision": "Choose ordered lists only when sequence matters."
    }
  },
  {
    "id": "timeline",
    "name": "Timeline",
    "category": "Data display",
    "purpose": "Communicate chronological events.",
    "accessibility": "Use ordered items and readable dates.",
    "mistake": "Do not convey time only through positioning.",
    "qa": "Check chronological order and missing dates.",
    "html": "<ol class=\"timeline\"><li><time datetime=\"2026-12-10\">Dec 10</time><strong> Draft created</strong></li><li><time datetime=\"2026-12-12\">Dec 12</time><strong> Review complete</strong></li></ol>",
    "guide": {
      "parts": [
        "Time label",
        "event",
        "connector"
      ],
      "variants": "Vertical or horizontal",
      "states": "Past; present; upcoming",
      "decision": "Use explicit dates and order, not color alone."
    }
  },
  {
    "id": "tree-disclosure",
    "name": "Tree disclosure",
    "category": "Data display",
    "purpose": "Explore hierarchical items without a full ARIA tree widget.",
    "accessibility": "Use nested lists and native disclosures for this simpler pattern.",
    "mistake": "Do not add tree roles without implementing tree keyboard behavior.",
    "qa": "Expand folders and check nested reading order.",
    "html": "<details open><summary>src</summary><ul><li><details><summary>components</summary><ul><li>Button.js</li><li>Card.js</li></ul></details></li><li>index.html</li></ul></details>",
    "guide": {
      "parts": [
        "Nested lists",
        "branch trigger",
        "item"
      ],
      "variants": "Native nested disclosures",
      "states": "Expanded; collapsed",
      "decision": "Use full tree roles only if implementing the full keyboard model."
    }
  },
  {
    "id": "bar-chart",
    "name": "Bar chart",
    "category": "Data display",
    "purpose": "Compare quantities across categories.",
    "accessibility": "Include the values in accessible text.",
    "mistake": "Do not encode differences only in color or bar lengths.",
    "qa": "Compare labels with values and baseline.",
    "html": "<figure><figcaption>Tasks completed</figcaption><div class=\"chart-row\">Design <meter min=\"0\" max=\"10\" value=\"7\">7</meter> 7</div><div class=\"chart-row\">Build <meter min=\"0\" max=\"10\" value=\"4\">4</meter> 4</div></figure>",
    "guide": {
      "parts": [
        "Category",
        "bar",
        "value",
        "axis/context"
      ],
      "variants": "Horizontal or vertical",
      "states": "Static; filtered",
      "decision": "Include numeric equivalents and a sensible baseline."
    }
  },
  {
    "id": "metric-card",
    "name": "Metric card",
    "category": "Data display",
    "purpose": "Summarize a key indicator with context.",
    "accessibility": "Expose the metric name, value and comparison in text.",
    "mistake": "Do not present an unexplained number or trend.",
    "qa": "Check units, comparison period and extreme values.",
    "html": "<article class=\"panel\"><small>Weekly active users</small><strong class=\"metric\">1,248</strong><p>Up 8% from last week (sample)</p></article>",
    "guide": {
      "parts": [
        "Metric label",
        "value",
        "comparison"
      ],
      "variants": "Single value or trend",
      "states": "Loading; available; unavailable",
      "decision": "Do not show invented change percentages."
    }
  },
  {
    "id": "code-block",
    "name": "Code block",
    "category": "Data display",
    "purpose": "Present formatted source code.",
    "accessibility": "Use pre and code, with scroll access for long lines.",
    "mistake": "Do not rely on syntax color for meaning.",
    "qa": "Check indentation and horizontal scrolling.",
    "html": "<pre tabindex=\"0\"><code>&lt;button type=\"button\"&gt;Save&lt;/button&gt;</code></pre>",
    "guide": {
      "parts": [
        "Code text",
        "language",
        "optional copy"
      ],
      "variants": "Inline or block",
      "states": "Static; copied",
      "decision": "Preserve whitespace and provide scroll access."
    }
  },
  {
    "id": "description-list",
    "name": "Description list",
    "category": "Data display",
    "purpose": "Pair terms with definitions or properties.",
    "accessibility": "Use dl, dt and dd appropriately.",
    "mistake": "Do not use it for unrelated layout columns.",
    "qa": "Check term-definition association.",
    "html": "<dl class=\"facts\"><dt>Version</dt><dd>3.0</dd><dt>License</dt><dd>Project-specific</dd><dt>Status</dt><dd>Ready for review</dd></dl>",
    "guide": {
      "parts": [
        "Term",
        "description",
        "grouping"
      ],
      "variants": "Stacked or aligned",
      "states": "Static",
      "decision": "Use for facts and definitions rather than tabular comparisons."
    }
  },
  {
    "id": "alert",
    "name": "Alert",
    "category": "Feedback and states",
    "purpose": "Communicate an important message in context.",
    "accessibility": "Use role=alert for newly inserted urgent messages; static alerts need readable text.",
    "mistake": "Do not overuse assertive announcements.",
    "qa": "Check severity text and meaningful instructions.",
    "html": "<div class=\"notice warn\"><strong>Warning</strong><p>Your session will expire soon. Save your work.</p></div>",
    "guide": {
      "parts": [
        "Message",
        "severity",
        "optional action"
      ],
      "variants": "Inline or banner",
      "states": "Visible; dismissed",
      "decision": "Reserve assertive announcements for urgent changes."
    }
  },
  {
    "id": "toast",
    "name": "Toast",
    "category": "Feedback and states",
    "purpose": "Acknowledge a transient action without blocking the screen.",
    "accessibility": "Announce non-urgent updates in a status region.",
    "mistake": "Do not put essential recovery instructions only in a disappearing toast.",
    "qa": "Trigger feedback and verify it is announced.",
    "html": "<button data-message=\"Settings saved successfully.\">Save settings</button><p role=\"status\" data-status class=\"notice\"></p>",
    "guide": {
      "parts": [
        "Message",
        "optional dismissal",
        "live region"
      ],
      "variants": "Success or failure",
      "states": "Hidden; visible; dismissed",
      "decision": "Avoid putting essential recovery only in a timed toast."
    }
  },
  {
    "id": "progress-bar",
    "name": "Progress bar",
    "category": "Feedback and states",
    "purpose": "Show measurable progress toward completion.",
    "accessibility": "Give progress a label and expose its value.",
    "mistake": "Do not fabricate progress for indeterminate operations.",
    "qa": "Check 0, intermediate and complete values.",
    "html": "<label for=\"progress\">Upload progress</label><progress id=\"progress\" max=\"100\" value=\"65\">65%</progress><p>65% complete (sample)</p>",
    "guide": {
      "parts": [
        "Label",
        "track",
        "value"
      ],
      "variants": "Determinate or indeterminate",
      "states": "Zero; partial; complete",
      "decision": "Only show percentages for measurable progress."
    },
    "framework": {
      "react": "function Progress({ value, max }) { return <label>Upload progress <progress value={value} max={max} /></label>; }",
      "tailwind": "<label for=\"progress\" class=\"block font-medium\">Upload progress</label><progress id=\"progress\" value=\"40\" max=\"100\" class=\"h-4 w-full accent-green-800\">40%</progress>"
    }
  },
  {
    "id": "skeleton",
    "name": "Skeleton",
    "category": "Feedback and states",
    "purpose": "Indicate the shape of content while it loads.",
    "accessibility": "Hide decorative blocks and provide a readable loading message.",
    "mistake": "Do not show a skeleton indefinitely.",
    "qa": "Check replacement on success and error in production.",
    "html": "<p role=\"status\">Loading profile (example)</p><div class=\"panel stack\" aria-hidden=\"true\"><div class=\"skeleton\" style=\"width:45%\"></div><div class=\"skeleton\"></div><div class=\"skeleton\" style=\"width:75%\"></div></div>",
    "guide": {
      "parts": [
        "Placeholder shapes",
        "loading context",
        "real content"
      ],
      "variants": "Card or list placeholder",
      "states": "Loading; content; error",
      "decision": "Match actual layout and handle failure."
    }
  },
  {
    "id": "spinner",
    "name": "Spinner",
    "category": "Feedback and states",
    "purpose": "Indicate an operation with unknown duration.",
    "accessibility": "Provide text and respect reduced-motion preferences.",
    "mistake": "Do not use animation alone to communicate loading.",
    "qa": "Check reduced motion and readable loading text.",
    "html": "<div class=\"row\" role=\"status\"><span class=\"spinner\" aria-hidden=\"true\"></span> Loading results (example)…</div>",
    "guide": {
      "parts": [
        "Indicator",
        "loading label"
      ],
      "variants": "Inline or centered",
      "states": "Pending; stopped",
      "decision": "Do not spin forever; provide timeout/recovery."
    }
  },
  {
    "id": "empty-state",
    "name": "Empty state",
    "category": "Feedback and states",
    "purpose": "Explain why a list has no content and what to do next.",
    "accessibility": "Give a clear heading and meaningful action.",
    "mistake": "Do not use the same state for an error and a truly empty list.",
    "qa": "Verify first-use and filtered-empty scenarios.",
    "html": "<div class=\"panel centered\"><h3>No saved guides</h3><p>Save a guide to see it here.</p><a href=\"#browse\">Browse guides</a></div>",
    "guide": {
      "parts": [
        "Explanation",
        "optional next action"
      ],
      "variants": "First-use or filtered empty",
      "states": "Empty; populated",
      "decision": "Distinguish no data from no search matches."
    },
    "framework": {
      "react": "function EmptyState({ onCreate }) { return <section><h2>No projects yet</h2><p>Create a project to begin.</p><button type=\"button\" onClick={onCreate}>Create project</button></section>; }",
      "tailwind": "<section class=\"rounded-lg border border-dashed border-gray-400 p-6 text-center\"><h2 class=\"text-xl font-semibold\">No projects yet</h2><p class=\"mt-2\">Create a project to begin.</p><button class=\"mt-4 rounded-md bg-green-900 px-4 py-3 text-white\" type=\"button\">Create project</button></section>"
    }
  },
  {
    "id": "error-state",
    "name": "Error state",
    "category": "Feedback and states",
    "purpose": "Explain a failed operation and offer recovery.",
    "accessibility": "Keep useful context and announce newly displayed errors.",
    "mistake": "Do not blame the user for a server failure.",
    "qa": "Simulate failure and retry.",
    "html": "<div class=\"notice warn\"><strong>Could not load results</strong><p>Check your connection and retry.</p><button data-message=\"Demo retry succeeded.\">Retry</button><p role=\"status\" data-status></p></div>",
    "guide": {
      "parts": [
        "Error explanation",
        "retry",
        "support path"
      ],
      "variants": "Inline or full region",
      "states": "Failure; retrying; recovered",
      "decision": "Preserve user input and explain recovery."
    }
  },
  {
    "id": "success-state",
    "name": "Success state",
    "category": "Feedback and states",
    "purpose": "Confirm a completed action.",
    "accessibility": "Provide a clear message and appropriate next step.",
    "mistake": "Do not claim success before the operation completes.",
    "qa": "Check message and follow-up navigation.",
    "html": "<div class=\"notice\"><strong>✓ Profile updated</strong><p>Your changes have been saved in this sample state.</p></div>",
    "guide": {
      "parts": [
        "Confirmation",
        "summary",
        "next action"
      ],
      "variants": "Inline or page",
      "states": "Completed; next step",
      "decision": "Only claim success after confirmation."
    }
  },
  {
    "id": "status-indicator",
    "name": "Status indicator",
    "category": "Feedback and states",
    "purpose": "Communicate current availability or system state.",
    "accessibility": "Pair the colored dot with a text label.",
    "mistake": "Do not use red and green without textual distinction.",
    "qa": "Check offline and online labels in high contrast.",
    "html": "<span class=\"row\"><span class=\"dot\" aria-hidden=\"true\"></span> Online</span><span class=\"row\"><span class=\"dot offline\" aria-hidden=\"true\"></span> Offline</span>",
    "guide": {
      "parts": [
        "Status dot",
        "textual state"
      ],
      "variants": "Inline or badge",
      "states": "Available; unavailable; unknown",
      "decision": "Do not rely on dot color alone."
    }
  },
  {
    "id": "inline-notification",
    "name": "Inline notification",
    "category": "Feedback and states",
    "purpose": "Place task-specific feedback near the relevant control.",
    "accessibility": "Use readable text and a live region for changes.",
    "mistake": "Do not move feedback far from the triggering action.",
    "qa": "Check proximity and message updates.",
    "html": "<label for=\"notify\">Display name</label><input id=\"notify\" value=\"Alex\"><button data-message=\"Display name saved in demo.\">Update</button><p class=\"muted\" role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Message",
        "affected region",
        "action"
      ],
      "variants": "Information or warning",
      "states": "Visible; dismissed",
      "decision": "Place feedback near the relevant task."
    }
  },
  {
    "id": "hero",
    "name": "Hero",
    "category": "Layout and content",
    "purpose": "Introduce the page's main proposition and action.",
    "accessibility": "Use a descriptive heading and meaningful link.",
    "mistake": "Do not overwhelm the hero with multiple competing calls to action.",
    "qa": "Check heading hierarchy and narrow-width wrapping.",
    "html": "<section class=\"hero-demo\"><small>DESIGN FOR EVERYONE</small><h2>Build better interfaces.</h2><p>Learn reusable frontend patterns.</p><a class=\"primary link-button\" href=\"#start\">Start learning</a></section>",
    "guide": {
      "parts": [
        "Heading",
        "supporting copy",
        "primary action",
        "visual"
      ],
      "variants": "Split or centered",
      "states": "Static; media unavailable",
      "decision": "Prioritize the proposition over decorative imagery."
    }
  },
  {
    "id": "feature-grid",
    "name": "Feature grid",
    "category": "Layout and content",
    "purpose": "Present a short set of benefits or capabilities.",
    "accessibility": "Use headings and logical reading order.",
    "mistake": "Do not make every feature a competing CTA.",
    "qa": "Check wrapping with uneven text lengths.",
    "html": "<div class=\"columns\"><article class=\"panel\"><h3>Accessible</h3><p>Keyboard friendly.</p></article><article class=\"panel\"><h3>Responsive</h3><p>Adaptable layouts.</p></article><article class=\"panel\"><h3>Reusable</h3><p>Consistent patterns.</p></article></div>",
    "guide": {
      "parts": [
        "Section heading",
        "feature labels",
        "descriptions"
      ],
      "variants": "Two or three columns",
      "states": "Static; responsive",
      "decision": "Group benefits by user goal, not arbitrary symmetry."
    }
  },
  {
    "id": "responsive-grid",
    "name": "Responsive grid",
    "category": "Layout and content",
    "purpose": "Arrange content in adaptable columns.",
    "accessibility": "Preserve DOM reading order at every breakpoint.",
    "mistake": "Do not visually reorder content in ways that confuse focus order.",
    "qa": "Test 320px and wide viewport widths.",
    "html": "<div class=\"columns\"><div class=\"panel\">One</div><div class=\"panel\">Two</div><div class=\"panel\">Three</div><div class=\"panel\">Four</div></div>",
    "guide": {
      "parts": [
        "Grid container",
        "items",
        "gaps"
      ],
      "variants": "Auto-fit or explicit tracks",
      "states": "Narrow; wide",
      "decision": "Choose breakpoints based on content fit."
    },
    "framework": {
      "react": "function Grid({ items }) { return <ul style={{display:\"grid\",gridTemplateColumns:\"repeat(auto-fit,minmax(min(180px,100%),1fr))\",gap:16}}>{items.map(item => <li key={item.id}>{item.title}</li>)}</ul>; }",
      "tailwind": "<ul class=\"grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3\"><li>First</li><li>Second</li><li>Third</li></ul>"
    }
  },
  {
    "id": "media-object",
    "name": "Media object",
    "category": "Layout and content",
    "purpose": "Combine an image or icon with descriptive content.",
    "accessibility": "Provide text alternatives when media conveys information.",
    "mistake": "Do not let decorative media duplicate the accessible name.",
    "qa": "Test long text and small widths.",
    "html": "<article class=\"row\"><span class=\"avatar\" aria-hidden=\"true\">✦</span><div><h3>Pattern spotlight</h3><p>Design tokens improve consistency.</p></div></article>",
    "guide": {
      "parts": [
        "Visual",
        "text body",
        "optional link"
      ],
      "variants": "Inline or stacked",
      "states": "Image loaded; fallback",
      "decision": "Ensure image and text relationship is clear."
    }
  },
  {
    "id": "call-to-action",
    "name": "Call to action",
    "category": "Layout and content",
    "purpose": "Guide users toward a meaningful next step.",
    "accessibility": "Use a link for navigation or button for an action.",
    "mistake": "Do not use vague labels like click here.",
    "qa": "Check destination and keyboard access.",
    "html": "<section class=\"hero-demo\"><h3>Ready to build?</h3><p>Explore the component library.</p><a class=\"primary link-button\" href=\"#components\">Browse components</a></section>",
    "guide": {
      "parts": [
        "Action label",
        "context",
        "destination"
      ],
      "variants": "Inline or full section",
      "states": "Focus; activated",
      "decision": "Use a specific verb and avoid competing actions."
    }
  },
  {
    "id": "testimonial",
    "name": "Testimonial",
    "category": "Layout and content",
    "purpose": "Present attributed customer or participant feedback.",
    "accessibility": "Use blockquote and readable attribution.",
    "mistake": "Do not invent endorsements for real products.",
    "qa": "Check attribution and long quotation wrapping.",
    "html": "<figure class=\"panel\"><blockquote>“A clear interface makes a complex task easier.”</blockquote><figcaption>— Fictional sample reviewer</figcaption></figure>",
    "guide": {
      "parts": [
        "Quote",
        "attribution",
        "optional context"
      ],
      "variants": "Single or collection",
      "states": "Static",
      "decision": "Use authentic permissioned quotes in production."
    }
  },
  {
    "id": "pricing-card",
    "name": "Pricing card",
    "category": "Layout and content",
    "purpose": "Explain a plan's cost, interval and benefits.",
    "accessibility": "State billing interval in text and name each CTA.",
    "mistake": "Do not hide fees or imply a fictional offer is real.",
    "qa": "Check billing units and plan comparison.",
    "html": "<article class=\"panel\"><h3>Starter (sample)</h3><strong class=\"metric\">$12 <small>/ month</small></strong><ul><li>3 projects</li><li>Community support</li></ul><button class=\"primary\" data-message=\"Sample plan selected.\">Choose Starter</button><p role=\"status\" data-status></p></article>",
    "guide": {
      "parts": [
        "Plan",
        "price",
        "interval",
        "inclusions",
        "action"
      ],
      "variants": "Monthly or annual",
      "states": "Selected; unavailable",
      "decision": "State billing interval and total cost clearly."
    }
  },
  {
    "id": "faq-section",
    "name": "FAQ section",
    "category": "Layout and content",
    "purpose": "Answer common questions with optional detail.",
    "accessibility": "Use descriptive summaries and readable answer text.",
    "mistake": "Do not hide essential policy information inside FAQ only.",
    "qa": "Check all questions using keyboard.",
    "html": "<section><h3>Frequently asked questions</h3><details><summary>Does the demo require an account?</summary><p>No account is needed.</p></details><details><summary>Can I use it offline?</summary><p>After saving the local files.</p></details></section>",
    "guide": {
      "parts": [
        "Question",
        "answer",
        "disclosure"
      ],
      "variants": "Expanded or accordion",
      "states": "Open; closed",
      "decision": "Do not hide core policy information only in FAQ."
    }
  },
  {
    "id": "footer",
    "name": "Footer",
    "category": "Layout and content",
    "purpose": "Provide supporting navigation and ownership information.",
    "accessibility": "Label footer navigation and use meaningful link labels.",
    "mistake": "Do not bury important policies in tiny low-contrast text.",
    "qa": "Check link grouping and wrapping.",
    "html": "<footer class=\"panel\"><strong>Atlas Studio</strong><nav aria-label=\"Footer\" class=\"row\"><a href=\"#privacy\">Privacy</a><a href=\"#terms\">Terms</a><a href=\"#contact\">Contact</a></nav><small>© 2026 Sample Studio</small></footer>",
    "guide": {
      "parts": [
        "Supporting links",
        "ownership",
        "legal"
      ],
      "variants": "Compact or multi-column",
      "states": "Static; focus",
      "decision": "Keep key navigation and contact paths available."
    }
  },
  {
    "id": "article-preview",
    "name": "Article preview",
    "category": "Layout and content",
    "purpose": "Summarize editorial content before opening it.",
    "accessibility": "Use a heading, date and distinct link text.",
    "mistake": "Do not make all links read simply more.",
    "qa": "Check long titles and date formatting.",
    "html": "<article class=\"panel\"><small><time datetime=\"2026-12-12\">December 12, 2026</time> · Design</small><h3>Build accessible forms</h3><p>A short guide to labels, errors and recovery.</p><a href=\"#article\">Read about accessible forms</a></article>",
    "guide": {
      "parts": [
        "Title",
        "summary",
        "metadata",
        "link"
      ],
      "variants": "Card or list row",
      "states": "Static; image fallback",
      "decision": "Make title a meaningful destination link."
    }
  },
  {
    "id": "sign-in-form",
    "name": "Sign-in form",
    "category": "Authentication and account",
    "purpose": "Collect account credentials for authentication.",
    "accessibility": "Use username and current-password autocomplete values.",
    "mistake": "Do not expose credentials in logs or URLs.",
    "qa": "Check empty fields and failed authentication in a real backend.",
    "html": "<form data-demo-form><label for=\"login-email\">Email</label><input id=\"login-email\" type=\"email\" autocomplete=\"username\" required><label for=\"login-pw\">Password</label><input id=\"login-pw\" type=\"password\" autocomplete=\"current-password\" required><button class=\"primary\">Sign in (demo)</button><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Identifier",
        "password",
        "submit",
        "recovery"
      ],
      "variants": "Password or federated",
      "states": "Idle; invalid; pending; authenticated",
      "decision": "Server owns authentication; never store secrets locally."
    }
  },
  {
    "id": "registration-form",
    "name": "Registration form",
    "category": "Authentication and account",
    "purpose": "Collect the minimum information to create an account.",
    "accessibility": "Explain requirements and use new-password autocomplete.",
    "mistake": "Do not demand unnecessary personal information.",
    "qa": "Check validation, duplicate accounts and consent in production.",
    "html": "<form data-demo-form><label for=\"reg-email\">Email</label><input id=\"reg-email\" type=\"email\" autocomplete=\"email\" required><label for=\"reg-pass\">Password (12 characters minimum)</label><input id=\"reg-pass\" type=\"password\" autocomplete=\"new-password\" minlength=\"12\" required><button class=\"primary\">Create demo account</button><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Required fields",
        "terms",
        "submit"
      ],
      "variants": "Single or multi-step",
      "states": "Invalid; pending; completed",
      "decision": "Collect minimum necessary data and verify identity server-side."
    }
  },
  {
    "id": "password-reset",
    "name": "Password reset",
    "category": "Authentication and account",
    "purpose": "Start a recovery process without exposing account existence.",
    "accessibility": "Label the email field and provide generic confirmation.",
    "mistake": "Do not disclose whether an address exists.",
    "qa": "Check known and unknown addresses return equivalent responses in production.",
    "html": "<form data-demo-form data-form-message=\"Demo: if an account exists, recovery instructions would be sent.\"><h3>Reset password</h3><label for=\"reset-email\">Email</label><input id=\"reset-email\" type=\"email\" required><button>Request reset (demo)</button><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Identifier",
        "submit",
        "neutral feedback"
      ],
      "variants": "Email link or recovery workflow",
      "states": "Idle; submitted; expired",
      "decision": "Avoid revealing whether an account exists."
    }
  },
  {
    "id": "verification-code",
    "name": "Verification code",
    "category": "Authentication and account",
    "purpose": "Collect a short code for identity verification.",
    "accessibility": "Use one labeled field and allow paste.",
    "mistake": "Do not require separate inputs or block paste.",
    "qa": "Paste a six-digit value and test wrong length.",
    "html": "<form data-demo-form><label for=\"otp\">Six-digit verification code</label><input id=\"otp\" autocomplete=\"one-time-code\" inputmode=\"numeric\" pattern=\"[0-9]{6}\" maxlength=\"6\" required><button>Verify format</button><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Label",
        "code field",
        "resend"
      ],
      "variants": "Single field or segmented",
      "states": "Empty; invalid; expired; accepted",
      "decision": "Allow paste; server enforces expiry and one-time use."
    }
  },
  {
    "id": "profile-summary",
    "name": "Profile summary",
    "category": "Authentication and account",
    "purpose": "Show identity and key account details.",
    "accessibility": "Provide a heading and descriptive edit action.",
    "mistake": "Do not reveal sensitive account details by default.",
    "qa": "Check long names and missing avatar.",
    "html": "<section class=\"panel\"><div class=\"row\"><span class=\"avatar\" aria-hidden=\"true\">AM</span><div><h3>Alex Morgan</h3><p>Member since 2026</p></div></div><a href=\"#edit\">Edit profile</a></section>",
    "guide": {
      "parts": [
        "Identity",
        "metadata",
        "edit action"
      ],
      "variants": "Compact or expanded",
      "states": "Loading; available; unavailable",
      "decision": "Expose only necessary profile details."
    }
  },
  {
    "id": "account-menu",
    "name": "Account menu",
    "category": "Authentication and account",
    "purpose": "Expose account-related destinations.",
    "accessibility": "Use a named disclosure with links and a separate sign-out button.",
    "mistake": "Do not put irreversible operations behind vague labels.",
    "qa": "Open and tab through every option.",
    "html": "<details class=\"panel\"><summary>Alex · Account</summary><div class=\"stack\"><a href=\"#profile\">Profile</a><a href=\"#security\">Security</a><button data-message=\"Demo signed out.\">Sign out</button></div></details><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Trigger",
        "account links",
        "sign-out"
      ],
      "variants": "Disclosure or menu",
      "states": "Closed; open; signed out",
      "decision": "Keep sign-out available and labeled."
    }
  },
  {
    "id": "preference-settings",
    "name": "Preference settings",
    "category": "Authentication and account",
    "purpose": "Let users adjust ordinary account preferences.",
    "accessibility": "Group related settings with labels and a legend.",
    "mistake": "Do not silently discard changes.",
    "qa": "Change settings and verify save feedback.",
    "html": "<form data-demo-form><fieldset><legend>Preferences</legend><label><input type=\"checkbox\" checked> Weekly summary</label><label><input type=\"checkbox\"> Product tips</label></fieldset><button>Save preferences</button><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Setting labels",
        "controls",
        "saved status"
      ],
      "variants": "Immediate or explicit save",
      "states": "Changed; saved; failure",
      "decision": "Tell users when settings take effect."
    }
  },
  {
    "id": "consent-choices",
    "name": "Consent choices",
    "category": "Authentication and account",
    "purpose": "Allow meaningful selection of optional permissions.",
    "accessibility": "Give clear labels and an equally available reject option.",
    "mistake": "Do not preselect optional consent or use manipulative styling.",
    "qa": "Verify optional choices default off and reject is available.",
    "html": "<section class=\"panel\"><h3>Privacy preferences</h3><p>Choose optional analytics for this demo.</p><label><input type=\"checkbox\"> Allow analytics</label><div class=\"row\"><button data-message=\"Optional analytics rejected.\">Reject optional</button><button data-message=\"Demo preferences saved.\">Save choices</button></div><p role=\"status\" data-status></p></section>",
    "guide": {
      "parts": [
        "Purpose",
        "optional choices",
        "save"
      ],
      "variants": "Granular or category-based",
      "states": "Unset; accepted; rejected",
      "decision": "Make refusal as easy as acceptance."
    }
  },
  {
    "id": "session-timeout-notice",
    "name": "Session timeout notice",
    "category": "Authentication and account",
    "purpose": "Warn users before a session expires.",
    "accessibility": "Provide readable timing and a way to extend when possible.",
    "mistake": "Do not rely solely on an inaccessible countdown.",
    "qa": "Check extend action and expired session recovery.",
    "html": "<div class=\"notice warn\"><strong>Session expires soon (sample)</strong><p>You have 2 minutes remaining.</p><button data-message=\"Demo session extended.\">Extend session</button><p role=\"status\" data-status></p></div>",
    "guide": {
      "parts": [
        "Expiry warning",
        "extend",
        "sign out"
      ],
      "variants": "Inline or dialog",
      "states": "Warning; extended; expired",
      "decision": "Use actual server session timing, not a cosmetic timer."
    }
  },
  {
    "id": "access-denied",
    "name": "Access denied",
    "category": "Authentication and account",
    "purpose": "Explain unavailable access and next steps.",
    "accessibility": "Use a clear heading and link to a relevant next action.",
    "mistake": "Do not expose sensitive permission details.",
    "qa": "Check unauthorized access is actually enforced server-side in production.",
    "html": "<section class=\"panel\"><h3>Access restricted</h3><p>This workspace requires permission.</p><a href=\"#request\">Request access</a></section>",
    "guide": {
      "parts": [
        "Explanation",
        "recovery or request access"
      ],
      "variants": "Inline or full page",
      "states": "Denied; request submitted",
      "decision": "Do not disclose protected resources or imply UI is authorization."
    }
  },
  {
    "id": "product-card",
    "name": "Product card",
    "category": "Commerce",
    "purpose": "Summarize a product's essential details.",
    "accessibility": "Name the product, price and specific action.",
    "mistake": "Do not use unlabeled product links or hidden fees.",
    "qa": "Check price, availability and long titles.",
    "html": "<article class=\"panel\"><div class=\"product-art\" aria-hidden=\"true\">◫</div><h3>Studio notebook</h3><p>$18 · In stock (sample)</p><button data-message=\"Sample notebook added.\">Add notebook to cart</button><p role=\"status\" data-status></p></article>",
    "guide": {
      "parts": [
        "Image",
        "title",
        "price",
        "action"
      ],
      "variants": "Grid or list",
      "states": "Available; unavailable",
      "decision": "Show real pricing and meaningful product links."
    }
  },
  {
    "id": "product-gallery",
    "name": "Product gallery",
    "category": "Commerce",
    "purpose": "Show alternative product views.",
    "accessibility": "Use named controls and text alternatives for meaningful images.",
    "mistake": "Do not require swiping to access views.",
    "qa": "Switch every view with keyboard.",
    "html": "<div class=\"switchviews\"><div class=\"product-art\" data-view-panel>Front view (illustration)</div><fieldset><legend>Product view</legend><label><input type=\"radio\" name=\"product-view\" checked data-view value=\"Front view (illustration)\"> Front</label><label><input type=\"radio\" name=\"product-view\" data-view value=\"Side view (illustration)\"> Side</label></fieldset></div>",
    "guide": {
      "parts": [
        "Main image",
        "thumbnails",
        "controls"
      ],
      "variants": "Grid or carousel",
      "states": "Selected; loading; failed",
      "decision": "Provide keyboard navigation and meaningful image alternatives."
    }
  },
  {
    "id": "quantity-stepper",
    "name": "Quantity stepper",
    "category": "Commerce",
    "purpose": "Adjust the number of items within stock bounds.",
    "accessibility": "Name the increment and decrement buttons and expose the current quantity.",
    "mistake": "Do not allow negative values or stock overflow.",
    "qa": "Try decrement at 1 and increment at maximum.",
    "html": "<div class=\"row\"><button data-step=\"-1\" data-target=\"count\" aria-label=\"Decrease quantity\">−</button><input id=\"count\" type=\"number\" aria-label=\"Quantity\" min=\"1\" max=\"10\" value=\"1\"><button data-step=\"1\" data-target=\"count\" aria-label=\"Increase quantity\">+</button></div>",
    "guide": {
      "parts": [
        "Minus",
        "value",
        "plus",
        "bounds"
      ],
      "variants": "Stepper or input",
      "states": "Minimum; maximum; changed",
      "decision": "Server must enforce stock and quantity limits."
    }
  },
  {
    "id": "shopping-cart",
    "name": "Shopping cart",
    "category": "Commerce",
    "purpose": "Show selected items and quantities before purchase.",
    "accessibility": "Use explicit item names, quantities and prices.",
    "mistake": "Do not hide the final cost or remove items without feedback.",
    "qa": "Check totals and removal logic in a real cart.",
    "html": "<section class=\"panel\"><h3>Shopping cart (sample)</h3><div class=\"row between\"><span>Notebook × 2</span><strong>$36</strong></div><div class=\"row between\"><span>Shipping</span><span>$4</span></div><hr><div class=\"row between\"><strong>Total</strong><strong>$40</strong></div></section>",
    "guide": {
      "parts": [
        "Line items",
        "quantity",
        "totals",
        "checkout"
      ],
      "variants": "List or drawer",
      "states": "Empty; populated; update failed",
      "decision": "Revalidate totals and availability server-side."
    }
  },
  {
    "id": "order-summary",
    "name": "Order summary",
    "category": "Commerce",
    "purpose": "Confirm the charges and items in an order.",
    "accessibility": "Expose subtotal, tax, shipping and total as text.",
    "mistake": "Do not surprise users with charges after confirmation.",
    "qa": "Recalculate the sample amounts and verify currency.",
    "html": "<dl class=\"facts panel\"><dt>Subtotal</dt><dd>$36.00</dd><dt>Shipping</dt><dd>$4.00</dd><dt>Tax (sample)</dt><dd>$2.00</dd><dt><strong>Total</strong></dt><dd><strong>$42.00</strong></dd></dl>",
    "guide": {
      "parts": [
        "Line items",
        "subtotal",
        "charges",
        "total"
      ],
      "variants": "Compact or detailed",
      "states": "Estimated; confirmed",
      "decision": "Do not hide fees or imply estimated totals are final."
    }
  },
  {
    "id": "coupon-field",
    "name": "Coupon field",
    "category": "Commerce",
    "purpose": "Apply an optional discount code.",
    "accessibility": "Label the field and provide clear success or failure feedback.",
    "mistake": "Do not erase the cart if a coupon is invalid.",
    "qa": "Try valid, invalid and blank codes in production.",
    "html": "<form data-demo-form data-form-message=\"Demo only: code received, no discount calculated.\"><label for=\"coupon\">Discount code</label><div class=\"row\"><input id=\"coupon\" required><button>Apply</button></div><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Label",
        "code",
        "apply",
        "feedback"
      ],
      "variants": "Inline or disclosure",
      "states": "Empty; pending; accepted; rejected",
      "decision": "Server validates eligibility and expiry."
    }
  },
  {
    "id": "address-form",
    "name": "Address form",
    "category": "Commerce",
    "purpose": "Collect delivery address information.",
    "accessibility": "Use meaningful labels and address autocomplete hints.",
    "mistake": "Do not assume every country has a postal code.",
    "qa": "Check international addresses and optional fields.",
    "html": "<form data-demo-form><label for=\"street\">Street address</label><input id=\"street\" autocomplete=\"street-address\" required><label for=\"locality\">City</label><input id=\"locality\" autocomplete=\"address-level2\" required><label for=\"postal\">Postal code (if applicable)</label><input id=\"postal\" autocomplete=\"postal-code\"><button>Continue</button><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Address fields",
        "labels",
        "region",
        "submit"
      ],
      "variants": "Localized or manual entry",
      "states": "Incomplete; valid; rejected",
      "decision": "Avoid forcing a single country's address format."
    }
  },
  {
    "id": "delivery-options",
    "name": "Delivery options",
    "category": "Commerce",
    "purpose": "Choose a shipping method with cost and timing.",
    "accessibility": "Use radio labels containing service and price.",
    "mistake": "Do not hide delivery cost in a tooltip.",
    "qa": "Change selection and verify order summary in production.",
    "html": "<fieldset><legend>Shipping method (sample)</legend><label><input type=\"radio\" name=\"ship\" checked> Standard · $4 · 3–5 days</label><label><input type=\"radio\" name=\"ship\"> Express · $12 · 1–2 days</label></fieldset>",
    "guide": {
      "parts": [
        "Methods",
        "prices",
        "dates",
        "selection"
      ],
      "variants": "Radio list or cards",
      "states": "Selected; unavailable",
      "decision": "Display delivery estimates as estimates."
    }
  },
  {
    "id": "rating-display",
    "name": "Rating display",
    "category": "Commerce",
    "purpose": "Show a score and number of reviews.",
    "accessibility": "Provide a textual equivalent for star icons.",
    "mistake": "Do not imply sample reviews are authentic.",
    "qa": "Check decimal ratings and zero-review state.",
    "html": "<div class=\"row\"><span class=\"stars\" aria-hidden=\"true\">★★★★☆</span><strong>4.0 out of 5</strong><small>(12 fictional reviews)</small></div>",
    "guide": {
      "parts": [
        "Score",
        "scale",
        "review count"
      ],
      "variants": "Text or stars plus text",
      "states": "No reviews; rated",
      "decision": "Never fabricate reviews or hide sample size."
    }
  },
  {
    "id": "order-tracking",
    "name": "Order tracking",
    "category": "Commerce",
    "purpose": "Explain the current stage of fulfillment.",
    "accessibility": "Use an ordered list and text statuses.",
    "mistake": "Do not imply a package has shipped without evidence.",
    "qa": "Check state changes and delayed delivery messages.",
    "html": "<section class=\"panel\"><h3>Order #DEMO-42</h3><ol class=\"timeline\"><li>✓ Confirmed</li><li aria-current=\"step\"><strong>Preparing shipment</strong></li><li>Not yet dispatched</li></ol></section>",
    "guide": {
      "parts": [
        "Stages",
        "current status",
        "timestamps"
      ],
      "variants": "Timeline or stepper",
      "states": "Pending; in transit; delivered; exception",
      "decision": "Use verified order data and explain delays."
    }
  },
  {
    "id": "dashboard-summary",
    "name": "Dashboard summary",
    "category": "Application and workspace",
    "purpose": "Show important workspace metrics at a glance.",
    "accessibility": "Label each metric and provide units or context.",
    "mistake": "Do not overload the overview with unrelated numbers.",
    "qa": "Compare each sample metric with its source.",
    "html": "<section class=\"columns\"><article class=\"panel\"><small>Open tasks</small><strong class=\"metric\">12</strong></article><article class=\"panel\"><small>Completed</small><strong class=\"metric\">8</strong></article><article class=\"panel\"><small>Blocked</small><strong class=\"metric\">2</strong></article></section>",
    "guide": {
      "parts": [
        "Metric labels",
        "values",
        "period"
      ],
      "variants": "Grid or prioritized summary",
      "states": "Loading; data; stale; empty",
      "decision": "Display context and avoid decorative metrics."
    }
  },
  {
    "id": "kanban-board",
    "name": "Kanban board",
    "category": "Application and workspace",
    "purpose": "Group work by workflow stage.",
    "accessibility": "Provide a non-drag method for changing status.",
    "mistake": "Do not make drag-and-drop the only interaction.",
    "qa": "Change a task status using keyboard and verify the destination.",
    "html": "<div data-board><div class=\"columns\"><section class=\"panel\" data-stage=\"todo\"><h3>To do</h3><article class=\"panel\" data-task>Audit forms<label for=\"stage\">Move task</label><select id=\"stage\" data-kanban><option value=\"todo\">To do</option><option value=\"doing\">In progress</option><option value=\"done\">Done</option></select></article></section><section class=\"panel\" data-stage=\"doing\"><h3>In progress</h3></section><section class=\"panel\" data-stage=\"done\"><h3>Done</h3></section></div><p role=\"status\" data-status></p></div>",
    "guide": {
      "parts": [
        "Columns",
        "cards",
        "movement controls"
      ],
      "variants": "Drag or select stage",
      "states": "Queued; in progress; done",
      "decision": "Provide non-drag alternatives and handle failed saves."
    }
  },
  {
    "id": "activity-feed",
    "name": "Activity feed",
    "category": "Application and workspace",
    "purpose": "Display recent workspace events in order.",
    "accessibility": "Include actor, action and time in text.",
    "mistake": "Do not rely on avatars to identify actors.",
    "qa": "Check chronological ordering and long messages.",
    "html": "<ol class=\"timeline\"><li><strong>Alex</strong> reviewed the guide <small>10 min ago</small></li><li><strong>Sam</strong> created a task <small>1 hour ago</small></li></ol>",
    "guide": {
      "parts": [
        "Actor",
        "event",
        "time"
      ],
      "variants": "Chronological or grouped",
      "states": "Empty; new events; stale",
      "decision": "Distinguish event time from display time."
    }
  },
  {
    "id": "notification-center",
    "name": "Notification center",
    "category": "Application and workspace",
    "purpose": "Collect actionable updates without interrupting work.",
    "accessibility": "Distinguish unread status using text.",
    "mistake": "Do not use color or an unlabeled dot alone.",
    "qa": "Mark an item read and verify status changes.",
    "html": "<section class=\"panel\"><h3>Notifications</h3><p>New comment on Design review</p><button data-toggle aria-pressed=\"false\">Mark as read</button></section>",
    "guide": {
      "parts": [
        "Trigger",
        "notification list",
        "actions"
      ],
      "variants": "Panel or page",
      "states": "Unread; read; empty",
      "decision": "Do not mark all read merely by opening unless expected."
    }
  },
  {
    "id": "chat-message",
    "name": "Chat message",
    "category": "Application and workspace",
    "purpose": "Present a conversation with sender and message context.",
    "accessibility": "Expose author and message text in reading order.",
    "mistake": "Do not rely on left/right alignment alone to identify senders.",
    "qa": "Check long messages and keyboard access.",
    "html": "<section class=\"stack\" aria-label=\"Sample conversation\"><article class=\"bubble\"><strong>Sam</strong><p>Ready for review?</p></article><article class=\"bubble mine\"><strong>You</strong><p>Yes, sending the draft.</p></article></section>",
    "guide": {
      "parts": [
        "Sender",
        "message",
        "time",
        "delivery status"
      ],
      "variants": "Incoming or outgoing",
      "states": "Sending; delivered; failed",
      "decision": "Expose failure and retry without duplicating messages."
    }
  },
  {
    "id": "message-composer",
    "name": "Message composer",
    "category": "Application and workspace",
    "purpose": "Let users compose and submit a message.",
    "accessibility": "Give the textarea and send action visible names.",
    "mistake": "Do not send a message while the user is composing IME text.",
    "qa": "Check blank input and successful sample submission.",
    "html": "<form data-demo-form data-form-message=\"Demo: message accepted locally; nothing was sent.\"><label for=\"message\">Message</label><textarea id=\"message\" required rows=\"3\"></textarea><button class=\"primary\">Send demo message</button><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Input",
        "send",
        "optional attachments"
      ],
      "variants": "Single or multiline",
      "states": "Empty; sending; failed",
      "decision": "Retain drafts and prevent accidental duplicate sends."
    }
  },
  {
    "id": "calendar-agenda",
    "name": "Calendar agenda",
    "category": "Application and workspace",
    "purpose": "Show upcoming events by date and time.",
    "accessibility": "Expose dates and timezone context in text.",
    "mistake": "Do not use color alone for event types.",
    "qa": "Verify event order and timezone labels.",
    "html": "<section class=\"panel\"><h3>Saturday, December 12</h3><ul><li><time datetime=\"2026-12-12T09:00\">09:00</time> · Design review</li><li><time datetime=\"2026-12-12T14:30\">14:30</time> · QA sync</li></ul><small>Local time (sample)</small></section>",
    "guide": {
      "parts": [
        "Date group",
        "event",
        "time"
      ],
      "variants": "List or day view",
      "states": "Empty; events; conflict",
      "decision": "Show timezone and all-day semantics."
    }
  },
  {
    "id": "filter-panel",
    "name": "Filter panel",
    "category": "Application and workspace",
    "purpose": "Narrow a list using several criteria.",
    "accessibility": "Group filters with legends and provide a reset action.",
    "mistake": "Do not make resetting filters difficult.",
    "qa": "Select multiple filters and reset them.",
    "html": "<form data-demo-form><fieldset><legend>Status</legend><label><input type=\"checkbox\"> Active</label><label><input type=\"checkbox\"> Archived</label></fieldset><div class=\"row\"><button>Apply demo filters</button><button type=\"reset\">Reset</button></div><p role=\"status\" data-status></p></form>",
    "guide": {
      "parts": [
        "Filter controls",
        "active values",
        "reset"
      ],
      "variants": "Sidebar or disclosure",
      "states": "Default; active; no results",
      "decision": "Keep filter state visible and reset predictable."
    }
  },
  {
    "id": "file-list",
    "name": "File list",
    "category": "Application and workspace",
    "purpose": "Present files with relevant metadata.",
    "accessibility": "Give actions file-specific names.",
    "mistake": "Do not show only an unexplained file icon.",
    "qa": "Check long filenames and keyboard actions.",
    "html": "<ul class=\"file-list\"><li><strong>design-guide.pdf</strong> <small>240 KB</small> <button data-message=\"Sample preview requested.\">Preview design guide</button></li><li><strong>tokens.json</strong> <small>8 KB</small></li></ul><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Filename",
        "type",
        "size",
        "action"
      ],
      "variants": "List or table",
      "states": "Empty; loading; available",
      "decision": "Authorize downloads on the server."
    }
  },
  {
    "id": "bulk-selection",
    "name": "Bulk selection",
    "category": "Application and workspace",
    "purpose": "Enable operations on multiple rows.",
    "accessibility": "Name each checkbox and state the selection count.",
    "mistake": "Do not perform destructive bulk changes without review.",
    "qa": "Select, deselect and verify the count.",
    "html": "<div data-selection><fieldset><legend>Select projects</legend><label><input type=\"checkbox\" data-item> Atlas</label><label><input type=\"checkbox\" data-item> Studio</label><label><input type=\"checkbox\" data-item> Library</label></fieldset><p role=\"status\" data-selection-count>0 selected</p></div>",
    "guide": {
      "parts": [
        "Row checkboxes",
        "selection count",
        "action"
      ],
      "variants": "Visible page or explicit all results",
      "states": "None; partial; all",
      "decision": "Make selection scope and destructive consequences explicit."
    }
  },
  {
    "id": "image-figure",
    "name": "Image figure",
    "category": "Media and interaction",
    "purpose": "Provide an illustration with accompanying context.",
    "accessibility": "Use meaningful alt text for informative images and a caption when useful.",
    "mistake": "Do not repeat surrounding text unnecessarily in alt text.",
    "qa": "Check text alternatives with images unavailable.",
    "html": "<figure class=\"panel\"><svg viewBox=\"0 0 160 65\" role=\"img\" aria-labelledby=\"art-title\" width=\"160\"><title id=\"art-title\">Two green hills beneath a circle representing the sun</title><circle cx=\"125\" cy=\"15\" r=\"12\" fill=\"#d5ae42\"/><path d=\"M0 65L48 10L98 65M60 65L112 24L160 65\" fill=\"#738b52\"/></svg><figcaption>Sample landscape illustration.</figcaption></figure>",
    "guide": {
      "parts": [
        "Image",
        "alternative text",
        "caption"
      ],
      "variants": "Inline or full width",
      "states": "Loaded; unavailable",
      "decision": "Caption and alt text have different roles."
    }
  },
  {
    "id": "carousel-alternative",
    "name": "Carousel alternative",
    "category": "Media and interaction",
    "purpose": "Let users choose between featured content panels.",
    "accessibility": "Give users direct manual control; this example does not auto-rotate.",
    "mistake": "Do not force timing or swipe-only interactions.",
    "qa": "Switch panels and verify selected state.",
    "html": "<div class=\"switchviews\"><div class=\"panel hero-demo\" data-view-panel>Slide 1: Design basics</div><fieldset><legend>Choose slide</legend><label><input type=\"radio\" name=\"slide\" data-view value=\"Slide 1: Design basics\" checked> 1</label><label><input type=\"radio\" name=\"slide\" data-view value=\"Slide 2: Layout patterns\"> 2</label><label><input type=\"radio\" name=\"slide\" data-view value=\"Slide 3: Forms\"> 3</label></fieldset></div>",
    "guide": {
      "parts": [
        "Selection controls",
        "visible panel"
      ],
      "variants": "Manual tabs or list",
      "states": "Current; previous; next",
      "decision": "Avoid forced autoplay and hidden focus."
    }
  },
  {
    "id": "video-transcript",
    "name": "Video transcript",
    "category": "Media and interaction",
    "purpose": "Provide an accessible text alternative alongside video content.",
    "accessibility": "Supply captions for real video and a readable transcript.",
    "mistake": "Do not claim a transcript replaces every media accessibility need.",
    "qa": "Check caption accuracy and transcript access.",
    "html": "<section class=\"panel\"><div class=\"product-art\">Video placeholder · no media</div><details><summary>Read sample transcript</summary><p>Welcome. Today we explore interface components.</p></details></section>",
    "guide": {
      "parts": [
        "Media",
        "transcript",
        "optional captions"
      ],
      "variants": "Inline or linked",
      "states": "Available; unavailable",
      "decision": "Transcript does not replace synchronized captions when required."
    }
  },
  {
    "id": "audio-transcript",
    "name": "Audio transcript",
    "category": "Media and interaction",
    "purpose": "Provide equivalent text for recorded audio.",
    "accessibility": "Make the transcript available near the real player.",
    "mistake": "Do not require sound to understand essential information.",
    "qa": "Check transcript completeness.",
    "html": "<section class=\"panel\"><h3>Audio lesson (placeholder)</h3><details><summary>Read transcript</summary><p>Start with a clear heading, then organize related controls.</p></details></section>",
    "guide": {
      "parts": [
        "Audio",
        "transcript",
        "controls"
      ],
      "variants": "Inline or download",
      "states": "Playing; paused; ended",
      "decision": "Provide equivalent spoken content and meaningful sounds."
    }
  },
  {
    "id": "drag-and-drop-alternative",
    "name": "Drag-and-drop alternative",
    "category": "Media and interaction",
    "purpose": "Allow reordering without requiring pointer dragging.",
    "accessibility": "Offer explicit keyboard-operable move buttons.",
    "mistake": "Do not make dragging the only way to reorder.",
    "qa": "Move first and last items and verify order.",
    "html": "<ol data-reorder><li>Research <button data-move=\"-1\" aria-label=\"Move Research up\">↑</button> <button data-move=\"1\" aria-label=\"Move Research down\">↓</button></li><li>Design <button data-move=\"-1\" aria-label=\"Move Design up\">↑</button> <button data-move=\"1\" aria-label=\"Move Design down\">↓</button></li><li>Test <button data-move=\"-1\" aria-label=\"Move Test up\">↑</button> <button data-move=\"1\" aria-label=\"Move Test down\">↓</button></li></ol><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Items",
        "reorder controls",
        "feedback"
      ],
      "variants": "Drag plus move buttons",
      "states": "Selected; moved; boundary",
      "decision": "Ensure keyboard users can achieve the same order."
    }
  },
  {
    "id": "theme-switch",
    "name": "Theme switch",
    "category": "Media and interaction",
    "purpose": "Allow users to select a light or dark appearance.",
    "accessibility": "Use a clearly named toggle with state semantics.",
    "mistake": "Do not break contrast in either theme.",
    "qa": "Toggle twice and inspect readable colors.",
    "html": "<button data-theme aria-pressed=\"false\">Dark appearance</button><p>Preview text adapts to the selected theme.</p>",
    "guide": {
      "parts": [
        "Theme label",
        "toggle",
        "preference"
      ],
      "variants": "Light/dark or system",
      "states": "Light; dark; system",
      "decision": "Check contrast in each theme independently."
    }
  },
  {
    "id": "keyboard-shortcut-hint",
    "name": "Keyboard shortcut hint",
    "category": "Media and interaction",
    "purpose": "Explain a shortcut alongside a visible action.",
    "accessibility": "Keep the button usable without the shortcut.",
    "mistake": "Do not override browser shortcuts without considering conflicts.",
    "qa": "Activate the button and check the documented shortcut in production.",
    "html": "<div class=\"row\"><button data-message=\"Demo search opened.\">Search</button><span class=\"muted\">Example shortcut: <kbd>Ctrl</kbd> + <kbd>K</kbd> (not bound here)</span></div><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Visible action",
        "shortcut text"
      ],
      "variants": "Inline or menu",
      "states": "Static; focused action",
      "decision": "Shortcuts supplement, not replace, controls."
    }
  },
  {
    "id": "tag-editor",
    "name": "Tag editor",
    "category": "Media and interaction",
    "purpose": "Display editable tags in a compact collection.",
    "accessibility": "Give each remove control a distinct accessible name.",
    "mistake": "Do not require tiny unlabeled close icons.",
    "qa": "Remove a tag and verify feedback.",
    "html": "<div class=\"row\"><span class=\"tag\">Design <button data-remove aria-label=\"Remove Design tag\">×</button></span><span class=\"tag\">QA <button data-remove aria-label=\"Remove QA tag\">×</button></span></div><p role=\"status\" data-status></p>",
    "guide": {
      "parts": [
        "Tag list",
        "remove controls",
        "input"
      ],
      "variants": "Free text or predefined",
      "states": "Empty; adding; duplicate; removed",
      "decision": "Announce changes and support keyboard deletion deliberately."
    }
  },
  {
    "id": "character-counter",
    "name": "Character counter",
    "category": "Media and interaction",
    "purpose": "Help users stay within a text length constraint.",
    "accessibility": "Keep the limit visible; avoid announcing every keystroke.",
    "mistake": "Do not truncate input silently without explaining the limit.",
    "qa": "Enter characters to the limit and delete them.",
    "html": "<label for=\"bio\">Short bio (80 characters max)</label><textarea id=\"bio\" maxlength=\"80\" rows=\"3\" data-counter=\"remaining\"></textarea><output id=\"remaining\" for=\"bio\">80 characters remaining</output>",
    "guide": {
      "parts": [
        "Text field",
        "count",
        "limit hint"
      ],
      "variants": "Remaining or used",
      "states": "Empty; near limit; at limit",
      "decision": "Avoid announcing every keystroke unnecessarily."
    }
  },
  {
    "id": "print-action",
    "name": "Print action",
    "category": "Media and interaction",
    "purpose": "Offer a printable version of reference content.",
    "accessibility": "Use a labeled button and readable print styles in production.",
    "mistake": "Do not open printing unexpectedly.",
    "qa": "Check print preview and cancellation in a real browser.",
    "html": "<article class=\"panel\"><h3>Reference note</h3><p>Print controls should preserve important content.</p><button data-message=\"Printing is disabled inside this isolated demo.\">Print note (demo)</button><p role=\"status\" data-status></p></article>",
    "guide": {
      "parts": [
        "Print button",
        "printable region"
      ],
      "variants": "Browser print or export",
      "states": "Ready; print dialog",
      "decision": "Provide a usable print stylesheet; do not claim printing completed."
    }
  }
];
