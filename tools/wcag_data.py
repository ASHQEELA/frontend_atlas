"""WCAG 2.2 level A and AA criteria. Run: python3 tools/wcag_data.py -> scripts/quality/wcag-data.js"""
import json
from pathlib import Path
P = {'1': 'Perceivable', '2': 'Operable', '3': 'Understandable', '4': 'Robust'}
# num, name, level, asks, fail, pass, isNew
R = [
("1.1.1","Non-text Content","A","Give every image, icon and control a text alternative that serves the same purpose.","An <img> of a sales chart with alt=\"chart\".","alt=\"Bar chart: sales rose from 120 orders in January to 340 in June\". Decorative images use alt=\"\".",0),
("1.2.1","Audio-only and Video-only (Prerecorded)","A","Offer a transcript for audio-only content and a transcript or audio track for silent video.","A podcast page with no transcript.","A podcast with a full transcript below the player.",0),
("1.2.2","Captions (Prerecorded)","A","Add captions to prerecorded video with sound.","A product demo with speech and no captions.","Synchronised captions that include speaker names and key sounds.",0),
("1.2.3","Audio Description or Media Alternative (Prerecorded)","A","Describe visual information in prerecorded video, or provide a text alternative.","A tutorial says 'click here' while the screen shows the button.","The narrator says 'click the blue Save button' or a transcript describes the action.",0),
("1.2.4","Captions (Live)","AA","Caption live audio in synchronised media.","A live webinar with no captions.","Live captions from a captioner or a reviewed automatic service.",0),
("1.2.5","Audio Description (Prerecorded)","AA","Provide audio description for prerecorded video.","A film clip where key action is silent and undescribed.","An extra audio track that describes key visual events.",0),
("1.3.1","Info and Relationships","A","Expose structure in code: headings, lists, tables, labels and groups.","A bold div styled as a heading. A table made of divs.","<h2>, <ul>, <th scope>, <label for> and <fieldset> with <legend>.",0),
("1.3.2","Meaningful Sequence","A","Keep the reading order in the source correct when styles are removed.","CSS order puts the price before the product name for screen readers.","DOM order matches the visual reading order.",0),
("1.3.3","Sensory Characteristics","A","Do not rely on shape, colour, size or position alone in instructions.","Press the green button on the right.","Press the Save button (green, on the right).",0),
("1.3.4","Orientation","AA","Do not lock the view to portrait or landscape unless essential.","A banking app that works only in portrait.","Layout adapts to both orientations.",0),
("1.3.5","Identify Input Purpose","AA","Use autocomplete tokens on fields that collect personal data.","A name field with autocomplete=\"off\".","autocomplete=\"given-name\", \"email\", \"postal-code\".",0),
("1.4.1","Use of Color","A","Never use colour as the only way to show information.","Required fields are red with no other cue.","Red text plus an asterisk and the word Required.",0),
("1.4.2","Audio Control","A","Let people pause or mute audio that plays for more than 3 seconds.","A video autoplays with sound and has no controls.","Autoplay is muted, or a visible pause control exists.",0),
("1.4.3","Contrast (Minimum)","AA","Text needs 4.5:1 contrast. Large text needs 3:1.","#999 text on white (2.85:1).","#595959 text on white (7:1).",0),
("1.4.4","Resize Text","AA","Text must scale to 200 percent without loss of content or function.","Fixed-height boxes clip text at 200 percent zoom.","Use rem units and flexible containers.",0),
("1.4.5","Images of Text","AA","Use real text instead of pictures of text.","A banner with the offer baked into a JPEG.","Live HTML text over a background image.",0),
("1.4.10","Reflow","AA","Content must fit a 320 px wide viewport without two-way scrolling.","A fixed 600 px table forces sideways scrolling on a phone.","Responsive layout. Data tables may scroll in their own region.",0),
("1.4.11","Non-text Contrast","AA","Interface parts and meaningful graphics need 3:1 contrast.","A light grey input border (1.5:1).","An input border of #6B6B6B or darker.",0),
("1.4.12","Text Spacing","AA","Content must survive user text-spacing overrides.","Text overflows a fixed-height button when line height is 1.5.","Containers grow with their text.",0),
("1.4.13","Content on Hover or Focus","AA","Hover and focus content must be dismissible, hoverable and persistent.","A tooltip vanishes when the pointer moves onto it.","The tooltip stays until dismissed with Escape or focus moves.",0),
("2.1.1","Keyboard","A","Every function works with a keyboard.","A dropdown that opens only on mouse hover.","Buttons and links, with Enter and Space support.",0),
("2.1.2","No Keyboard Trap","A","Focus must never get stuck.","A widget captures Tab and offers no exit.","Tab and Shift+Tab leave the widget. Modals close with Escape.",0),
("2.1.4","Character Key Shortcuts","A","Single-key shortcuts need a way to turn off or remap, or work only on focus.","Pressing S anywhere starts search and breaks speech input.","Shortcuts use a modifier key or can be disabled in settings.",0),
("2.2.1","Timing Adjustable","A","Let people extend, adjust or turn off time limits.","A session ends after 5 minutes with no warning.","A warning appears and lets the person extend by at least 20 seconds, ten times.",0),
("2.2.2","Pause, Stop, Hide","A","Moving or auto-updating content longer than 5 seconds needs a control.","A carousel that rotates forever.","A visible pause button.",0),
("2.3.1","Three Flashes or Below Threshold","A","Nothing flashes more than three times in one second.","A strobing animation.","A gentle fade.",0),
("2.4.1","Bypass Blocks","A","Provide a way to skip repeated blocks.","Every page forces 40 tab stops through the menu.","A 'Skip to content' link and landmarks.",0),
("2.4.2","Page Titled","A","Each page has a descriptive title.","<title>Untitled</title> on every page.","<title>Checkout | Shop name</title>.",0),
("2.4.3","Focus Order","A","Focus moves in a meaningful order.","Positive tabindex values send focus to the footer first.","Natural DOM order.",0),
("2.4.4","Link Purpose (In Context)","A","A link's purpose is clear from its text or context.","'Click here' and 'Read more' repeated ten times.","'Read the 2026 annual report'.",0),
("2.4.5","Multiple Ways","AA","Offer more than one way to find a page.","Pages reachable only through the menu.","Menu plus search plus a sitemap.",0),
("2.4.6","Headings and Labels","AA","Headings and labels describe their topic or purpose.","A heading that says 'Section 1'.","A heading that says 'Delivery options'.",0),
("2.4.7","Focus Visible","AA","Keyboard focus is always visible.","outline: none with no replacement.",":focus-visible { outline: 3px solid #1B4F9C; outline-offset: 2px }.",0),
("2.4.11","Focus Not Obscured (Minimum)","AA","A focused control is not fully hidden by other content.","A sticky cookie banner covers the focused button.","scroll-padding-top and bottom keep focus clear of sticky bars.",1),
("2.5.1","Pointer Gestures","A","Offer a single-pointer alternative to multi-point or path gestures.","Pinch is the only way to zoom a map.","Plus and minus buttons beside the map.",0),
("2.5.2","Pointer Cancellation","A","Actions fire on release, so people can abort.","A button that fires on pointerdown.","Fire on click (up event).",0),
("2.5.3","Label in Name","A","The accessible name contains the visible label text.","Visible 'Search' with aria-label=\"Find products\".","aria-label=\"Search products\".",0),
("2.5.4","Motion Actuation","A","Provide a control alternative to shaking or tilting.","Shake to undo with no button.","An Undo button as well.",0),
("2.5.7","Dragging Movements","AA","Provide a non-dragging alternative to drag actions.","Reordering a list only by drag and drop.","Move up and Move down buttons.",1),
("2.5.8","Target Size (Minimum)","AA","Targets are at least 24 by 24 CSS pixels, with exceptions.","Icon buttons of 16 px with no spacing.","Buttons of 44 px, or 24 px with enough spacing.",1),
("3.1.1","Language of Page","A","Set the page language.","<html> with no lang attribute.","<html lang=\"en\">.",0),
("3.1.2","Language of Parts","AA","Mark passages in another language.","A Bangla quote inside English text with no markup.","<span lang=\"bn\">...</span>.",0),
("3.2.1","On Focus","A","Focus alone never triggers a change of context.","A menu item navigates when it receives focus.","Navigate only on activation.",0),
("3.2.2","On Input","A","Changing a control does not trigger an unexpected change.","Selecting a country submits the form.","A visible Continue button.",0),
("3.2.3","Consistent Navigation","AA","Repeated navigation keeps the same order.","The menu order changes between pages.","Same order on every page.",0),
("3.2.4","Consistent Identification","AA","The same function has the same label everywhere.","'Search' on one page and 'Find' on another.","One name for one function.",0),
("3.2.6","Consistent Help","A","Put help in the same place on every page.","A Contact link in the header on some pages and the footer on others.","Help in the same position on each page.",1),
("3.3.1","Error Identification","A","Name the field and describe the error in text.","A red border only.","'Enter an 11-digit phone number' beside the field with aria-describedby.",0),
("3.3.2","Labels or Instructions","A","Give each input a label and instructions.","A placeholder as the only label.","A visible <label> and a format hint.",0),
("3.3.3","Error Suggestion","AA","Suggest how to fix a detected error.","'Invalid input'.","'Use the format name@example.com'.",0),
("3.3.4","Error Prevention (Legal, Financial, Data)","AA","Allow review, correction or reversal of important submissions.","A payment submitted with no confirmation.","A review step and a cancel window.",0),
("3.3.7","Redundant Entry","A","Do not ask for the same information twice in a process.","Retyping the shipping address as billing address.","A 'Same as shipping' checkbox.",1),
("3.3.8","Accessible Authentication (Minimum)","AA","Do not require a cognitive test to log in, unless an alternative exists.","Paste blocked on a password field. A puzzle CAPTCHA only.","Allow paste and password managers. Offer email link or passkey.",1),
("4.1.2","Name, Role, Value","A","Every control exposes name, role and state.","A div acting as a toggle with no role.","<button aria-pressed>, <input type=checkbox>.",0),
("4.1.3","Status Messages","AA","Announce status messages without moving focus.","A 'Saved' toast not exposed to screen readers.","role=\"status\" on the message container.",0),
]
assert len(R) == 55, len(R)
assert sum(1 for r in R if r[2] == 'A') == 31 and sum(1 for r in R if r[2] == 'AA') == 24
assert sum(r[6] for r in R) == 6
out = [{"n": r[0], "name": r[1], "level": r[2], "p": P[r[0][0]], "asks": r[3], "fail": r[4], "pass": r[5], "new": bool(r[6])} for r in R]
js = "/* WCAG 2.2 level A and AA success criteria (55). 4.1.1 Parsing was removed in 2.2. Source: tools/wcag_data.py */\nwindow.ATLAS_WCAG = " + json.dumps(out, ensure_ascii=False, indent=0) + ";\n"
Path(__file__).resolve().parents[1].joinpath('scripts/quality/wcag-data.js').write_text(js, encoding='utf-8')
print('55 criteria written; A=31 AA=24 new=6')
