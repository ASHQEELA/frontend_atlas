/* WCAG 2.2 level A and AA success criteria (55). 4.1.1 Parsing was removed in 2.2. Source: tools/wcag_data.py */
window.ATLAS_WCAG = [
{
"n": "1.1.1",
"name": "Non-text Content",
"level": "A",
"p": "Perceivable",
"asks": "Give every image, icon and control a text alternative that serves the same purpose.",
"fail": "An <img> of a sales chart with alt=\"chart\".",
"pass": "alt=\"Bar chart: sales rose from 120 orders in January to 340 in June\". Decorative images use alt=\"\".",
"new": false
},
{
"n": "1.2.1",
"name": "Audio-only and Video-only (Prerecorded)",
"level": "A",
"p": "Perceivable",
"asks": "Offer a transcript for audio-only content and a transcript or audio track for silent video.",
"fail": "A podcast page with no transcript.",
"pass": "A podcast with a full transcript below the player.",
"new": false
},
{
"n": "1.2.2",
"name": "Captions (Prerecorded)",
"level": "A",
"p": "Perceivable",
"asks": "Add captions to prerecorded video with sound.",
"fail": "A product demo with speech and no captions.",
"pass": "Synchronised captions that include speaker names and key sounds.",
"new": false
},
{
"n": "1.2.3",
"name": "Audio Description or Media Alternative (Prerecorded)",
"level": "A",
"p": "Perceivable",
"asks": "Describe visual information in prerecorded video, or provide a text alternative.",
"fail": "A tutorial says 'click here' while the screen shows the button.",
"pass": "The narrator says 'click the blue Save button' or a transcript describes the action.",
"new": false
},
{
"n": "1.2.4",
"name": "Captions (Live)",
"level": "AA",
"p": "Perceivable",
"asks": "Caption live audio in synchronised media.",
"fail": "A live webinar with no captions.",
"pass": "Live captions from a captioner or a reviewed automatic service.",
"new": false
},
{
"n": "1.2.5",
"name": "Audio Description (Prerecorded)",
"level": "AA",
"p": "Perceivable",
"asks": "Provide audio description for prerecorded video.",
"fail": "A film clip where key action is silent and undescribed.",
"pass": "An extra audio track that describes key visual events.",
"new": false
},
{
"n": "1.3.1",
"name": "Info and Relationships",
"level": "A",
"p": "Perceivable",
"asks": "Expose structure in code: headings, lists, tables, labels and groups.",
"fail": "A bold div styled as a heading. A table made of divs.",
"pass": "<h2>, <ul>, <th scope>, <label for> and <fieldset> with <legend>.",
"new": false
},
{
"n": "1.3.2",
"name": "Meaningful Sequence",
"level": "A",
"p": "Perceivable",
"asks": "Keep the reading order in the source correct when styles are removed.",
"fail": "CSS order puts the price before the product name for screen readers.",
"pass": "DOM order matches the visual reading order.",
"new": false
},
{
"n": "1.3.3",
"name": "Sensory Characteristics",
"level": "A",
"p": "Perceivable",
"asks": "Do not rely on shape, colour, size or position alone in instructions.",
"fail": "Press the green button on the right.",
"pass": "Press the Save button (green, on the right).",
"new": false
},
{
"n": "1.3.4",
"name": "Orientation",
"level": "AA",
"p": "Perceivable",
"asks": "Do not lock the view to portrait or landscape unless essential.",
"fail": "A banking app that works only in portrait.",
"pass": "Layout adapts to both orientations.",
"new": false
},
{
"n": "1.3.5",
"name": "Identify Input Purpose",
"level": "AA",
"p": "Perceivable",
"asks": "Use autocomplete tokens on fields that collect personal data.",
"fail": "A name field with autocomplete=\"off\".",
"pass": "autocomplete=\"given-name\", \"email\", \"postal-code\".",
"new": false
},
{
"n": "1.4.1",
"name": "Use of Color",
"level": "A",
"p": "Perceivable",
"asks": "Never use colour as the only way to show information.",
"fail": "Required fields are red with no other cue.",
"pass": "Red text plus an asterisk and the word Required.",
"new": false
},
{
"n": "1.4.2",
"name": "Audio Control",
"level": "A",
"p": "Perceivable",
"asks": "Let people pause or mute audio that plays for more than 3 seconds.",
"fail": "A video autoplays with sound and has no controls.",
"pass": "Autoplay is muted, or a visible pause control exists.",
"new": false
},
{
"n": "1.4.3",
"name": "Contrast (Minimum)",
"level": "AA",
"p": "Perceivable",
"asks": "Text needs 4.5:1 contrast. Large text needs 3:1.",
"fail": "#999 text on white (2.85:1).",
"pass": "#595959 text on white (7:1).",
"new": false
},
{
"n": "1.4.4",
"name": "Resize Text",
"level": "AA",
"p": "Perceivable",
"asks": "Text must scale to 200 percent without loss of content or function.",
"fail": "Fixed-height boxes clip text at 200 percent zoom.",
"pass": "Use rem units and flexible containers.",
"new": false
},
{
"n": "1.4.5",
"name": "Images of Text",
"level": "AA",
"p": "Perceivable",
"asks": "Use real text instead of pictures of text.",
"fail": "A banner with the offer baked into a JPEG.",
"pass": "Live HTML text over a background image.",
"new": false
},
{
"n": "1.4.10",
"name": "Reflow",
"level": "AA",
"p": "Perceivable",
"asks": "Content must fit a 320 px wide viewport without two-way scrolling.",
"fail": "A fixed 600 px table forces sideways scrolling on a phone.",
"pass": "Responsive layout. Data tables may scroll in their own region.",
"new": false
},
{
"n": "1.4.11",
"name": "Non-text Contrast",
"level": "AA",
"p": "Perceivable",
"asks": "Interface parts and meaningful graphics need 3:1 contrast.",
"fail": "A light grey input border (1.5:1).",
"pass": "An input border of #6B6B6B or darker.",
"new": false
},
{
"n": "1.4.12",
"name": "Text Spacing",
"level": "AA",
"p": "Perceivable",
"asks": "Content must survive user text-spacing overrides.",
"fail": "Text overflows a fixed-height button when line height is 1.5.",
"pass": "Containers grow with their text.",
"new": false
},
{
"n": "1.4.13",
"name": "Content on Hover or Focus",
"level": "AA",
"p": "Perceivable",
"asks": "Hover and focus content must be dismissible, hoverable and persistent.",
"fail": "A tooltip vanishes when the pointer moves onto it.",
"pass": "The tooltip stays until dismissed with Escape or focus moves.",
"new": false
},
{
"n": "2.1.1",
"name": "Keyboard",
"level": "A",
"p": "Operable",
"asks": "Every function works with a keyboard.",
"fail": "A dropdown that opens only on mouse hover.",
"pass": "Buttons and links, with Enter and Space support.",
"new": false
},
{
"n": "2.1.2",
"name": "No Keyboard Trap",
"level": "A",
"p": "Operable",
"asks": "Focus must never get stuck.",
"fail": "A widget captures Tab and offers no exit.",
"pass": "Tab and Shift+Tab leave the widget. Modals close with Escape.",
"new": false
},
{
"n": "2.1.4",
"name": "Character Key Shortcuts",
"level": "A",
"p": "Operable",
"asks": "Single-key shortcuts need a way to turn off or remap, or work only on focus.",
"fail": "Pressing S anywhere starts search and breaks speech input.",
"pass": "Shortcuts use a modifier key or can be disabled in settings.",
"new": false
},
{
"n": "2.2.1",
"name": "Timing Adjustable",
"level": "A",
"p": "Operable",
"asks": "Let people extend, adjust or turn off time limits.",
"fail": "A session ends after 5 minutes with no warning.",
"pass": "A warning appears and lets the person extend by at least 20 seconds, ten times.",
"new": false
},
{
"n": "2.2.2",
"name": "Pause, Stop, Hide",
"level": "A",
"p": "Operable",
"asks": "Moving or auto-updating content longer than 5 seconds needs a control.",
"fail": "A carousel that rotates forever.",
"pass": "A visible pause button.",
"new": false
},
{
"n": "2.3.1",
"name": "Three Flashes or Below Threshold",
"level": "A",
"p": "Operable",
"asks": "Nothing flashes more than three times in one second.",
"fail": "A strobing animation.",
"pass": "A gentle fade.",
"new": false
},
{
"n": "2.4.1",
"name": "Bypass Blocks",
"level": "A",
"p": "Operable",
"asks": "Provide a way to skip repeated blocks.",
"fail": "Every page forces 40 tab stops through the menu.",
"pass": "A 'Skip to content' link and landmarks.",
"new": false
},
{
"n": "2.4.2",
"name": "Page Titled",
"level": "A",
"p": "Operable",
"asks": "Each page has a descriptive title.",
"fail": "<title>Untitled</title> on every page.",
"pass": "<title>Checkout | Shop name</title>.",
"new": false
},
{
"n": "2.4.3",
"name": "Focus Order",
"level": "A",
"p": "Operable",
"asks": "Focus moves in a meaningful order.",
"fail": "Positive tabindex values send focus to the footer first.",
"pass": "Natural DOM order.",
"new": false
},
{
"n": "2.4.4",
"name": "Link Purpose (In Context)",
"level": "A",
"p": "Operable",
"asks": "A link's purpose is clear from its text or context.",
"fail": "'Click here' and 'Read more' repeated ten times.",
"pass": "'Read the 2026 annual report'.",
"new": false
},
{
"n": "2.4.5",
"name": "Multiple Ways",
"level": "AA",
"p": "Operable",
"asks": "Offer more than one way to find a page.",
"fail": "Pages reachable only through the menu.",
"pass": "Menu plus search plus a sitemap.",
"new": false
},
{
"n": "2.4.6",
"name": "Headings and Labels",
"level": "AA",
"p": "Operable",
"asks": "Headings and labels describe their topic or purpose.",
"fail": "A heading that says 'Section 1'.",
"pass": "A heading that says 'Delivery options'.",
"new": false
},
{
"n": "2.4.7",
"name": "Focus Visible",
"level": "AA",
"p": "Operable",
"asks": "Keyboard focus is always visible.",
"fail": "outline: none with no replacement.",
"pass": ":focus-visible { outline: 3px solid #1B4F9C; outline-offset: 2px }.",
"new": false
},
{
"n": "2.4.11",
"name": "Focus Not Obscured (Minimum)",
"level": "AA",
"p": "Operable",
"asks": "A focused control is not fully hidden by other content.",
"fail": "A sticky cookie banner covers the focused button.",
"pass": "scroll-padding-top and bottom keep focus clear of sticky bars.",
"new": true
},
{
"n": "2.5.1",
"name": "Pointer Gestures",
"level": "A",
"p": "Operable",
"asks": "Offer a single-pointer alternative to multi-point or path gestures.",
"fail": "Pinch is the only way to zoom a map.",
"pass": "Plus and minus buttons beside the map.",
"new": false
},
{
"n": "2.5.2",
"name": "Pointer Cancellation",
"level": "A",
"p": "Operable",
"asks": "Actions fire on release, so people can abort.",
"fail": "A button that fires on pointerdown.",
"pass": "Fire on click (up event).",
"new": false
},
{
"n": "2.5.3",
"name": "Label in Name",
"level": "A",
"p": "Operable",
"asks": "The accessible name contains the visible label text.",
"fail": "Visible 'Search' with aria-label=\"Find products\".",
"pass": "aria-label=\"Search products\".",
"new": false
},
{
"n": "2.5.4",
"name": "Motion Actuation",
"level": "A",
"p": "Operable",
"asks": "Provide a control alternative to shaking or tilting.",
"fail": "Shake to undo with no button.",
"pass": "An Undo button as well.",
"new": false
},
{
"n": "2.5.7",
"name": "Dragging Movements",
"level": "AA",
"p": "Operable",
"asks": "Provide a non-dragging alternative to drag actions.",
"fail": "Reordering a list only by drag and drop.",
"pass": "Move up and Move down buttons.",
"new": true
},
{
"n": "2.5.8",
"name": "Target Size (Minimum)",
"level": "AA",
"p": "Operable",
"asks": "Targets are at least 24 by 24 CSS pixels, with exceptions.",
"fail": "Icon buttons of 16 px with no spacing.",
"pass": "Buttons of 44 px, or 24 px with enough spacing.",
"new": true
},
{
"n": "3.1.1",
"name": "Language of Page",
"level": "A",
"p": "Understandable",
"asks": "Set the page language.",
"fail": "<html> with no lang attribute.",
"pass": "<html lang=\"en\">.",
"new": false
},
{
"n": "3.1.2",
"name": "Language of Parts",
"level": "AA",
"p": "Understandable",
"asks": "Mark passages in another language.",
"fail": "A Bangla quote inside English text with no markup.",
"pass": "<span lang=\"bn\">...</span>.",
"new": false
},
{
"n": "3.2.1",
"name": "On Focus",
"level": "A",
"p": "Understandable",
"asks": "Focus alone never triggers a change of context.",
"fail": "A menu item navigates when it receives focus.",
"pass": "Navigate only on activation.",
"new": false
},
{
"n": "3.2.2",
"name": "On Input",
"level": "A",
"p": "Understandable",
"asks": "Changing a control does not trigger an unexpected change.",
"fail": "Selecting a country submits the form.",
"pass": "A visible Continue button.",
"new": false
},
{
"n": "3.2.3",
"name": "Consistent Navigation",
"level": "AA",
"p": "Understandable",
"asks": "Repeated navigation keeps the same order.",
"fail": "The menu order changes between pages.",
"pass": "Same order on every page.",
"new": false
},
{
"n": "3.2.4",
"name": "Consistent Identification",
"level": "AA",
"p": "Understandable",
"asks": "The same function has the same label everywhere.",
"fail": "'Search' on one page and 'Find' on another.",
"pass": "One name for one function.",
"new": false
},
{
"n": "3.2.6",
"name": "Consistent Help",
"level": "A",
"p": "Understandable",
"asks": "Put help in the same place on every page.",
"fail": "A Contact link in the header on some pages and the footer on others.",
"pass": "Help in the same position on each page.",
"new": true
},
{
"n": "3.3.1",
"name": "Error Identification",
"level": "A",
"p": "Understandable",
"asks": "Name the field and describe the error in text.",
"fail": "A red border only.",
"pass": "'Enter an 11-digit phone number' beside the field with aria-describedby.",
"new": false
},
{
"n": "3.3.2",
"name": "Labels or Instructions",
"level": "A",
"p": "Understandable",
"asks": "Give each input a label and instructions.",
"fail": "A placeholder as the only label.",
"pass": "A visible <label> and a format hint.",
"new": false
},
{
"n": "3.3.3",
"name": "Error Suggestion",
"level": "AA",
"p": "Understandable",
"asks": "Suggest how to fix a detected error.",
"fail": "'Invalid input'.",
"pass": "'Use the format name@example.com'.",
"new": false
},
{
"n": "3.3.4",
"name": "Error Prevention (Legal, Financial, Data)",
"level": "AA",
"p": "Understandable",
"asks": "Allow review, correction or reversal of important submissions.",
"fail": "A payment submitted with no confirmation.",
"pass": "A review step and a cancel window.",
"new": false
},
{
"n": "3.3.7",
"name": "Redundant Entry",
"level": "A",
"p": "Understandable",
"asks": "Do not ask for the same information twice in a process.",
"fail": "Retyping the shipping address as billing address.",
"pass": "A 'Same as shipping' checkbox.",
"new": true
},
{
"n": "3.3.8",
"name": "Accessible Authentication (Minimum)",
"level": "AA",
"p": "Understandable",
"asks": "Do not require a cognitive test to log in, unless an alternative exists.",
"fail": "Paste blocked on a password field. A puzzle CAPTCHA only.",
"pass": "Allow paste and password managers. Offer email link or passkey.",
"new": true
},
{
"n": "4.1.2",
"name": "Name, Role, Value",
"level": "A",
"p": "Robust",
"asks": "Every control exposes name, role and state.",
"fail": "A div acting as a toggle with no role.",
"pass": "<button aria-pressed>, <input type=checkbox>.",
"new": false
},
{
"n": "4.1.3",
"name": "Status Messages",
"level": "AA",
"p": "Robust",
"asks": "Announce status messages without moving focus.",
"fail": "A 'Saved' toast not exposed to screen readers.",
"pass": "role=\"status\" on the message container.",
"new": false
}
];
