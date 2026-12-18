"""Generate the Modern CSS track: index page plus ten lessons. Run: python3 tools/build_modern_css.py"""
import json
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from pagekit import page, write, esc, srcdoc  # noqa: E402

BASE = ('<style>body{font:16px/1.5 system-ui,sans-serif;margin:16px;color:#2A2118;background:#FFFDF8}'
        'button,input,textarea,select{font:inherit;color:#2A2118}'
        'button{padding:10px 16px;border:1px solid #85775F;border-radius:8px;background:#fff;cursor:pointer}</style>')
MDN = 'https://developer.mozilla.org/en-US/docs/Web/'

L = []


def lesson(**k):
    L.append(k)


lesson(
    slug='anchor-positioning', title='Anchor positioning', baseline=['anchor-positioning'], minutes=12,
    lead='Place a tooltip, menu or popover next to the element that opens it, with CSS only. No scroll listeners and no position maths.',
    solves='Tooltips and menus used to need JavaScript to measure the trigger, then flip when the viewport edge got in the way. Anchor positioning moves that job into CSS.',
    demo=BASE + '''<style>body{min-height:200px}#b{anchor-name:--info}
.tip{position-anchor:--info;position-area:bottom span-right;inset:auto;margin:8px 0 0;padding:10px 12px;border:1px solid #85775F;border-radius:8px;background:#fff;max-width:16rem;position-try-fallbacks:flip-block}</style>
<button id="b" popovertarget="tip">Delivery info</button>
<div id="tip" class="tip" popover>Orders over ৳1,500 ship free inside Dhaka.</div>''',
    how=['Name the anchor with anchor-name: --info on the trigger.',
         'Point the positioned element at it with position-anchor: --info.',
         'Choose a side with position-area: bottom span-right. The box sits below the trigger and starts at its left edge. Add margin for the gap.',
         'Add position-try-fallbacks: flip-block so the box flips above when there is no room below.',
         'Pair it with the popover attribute. The browser handles open, close, Escape and light dismiss.'],
    fallback='Wrap the rules in @supports (position-area: bottom span-right). Without support the popover opens centred in the viewport, which is still usable. Keep the trigger label and content clear so the fallback works.',
    mistakes=['Using a tooltip for content a keyboard or touch user needs. Use a popover or inline text instead.',
              'Forgetting inset: auto. The popover default of inset: 0 fights position-area.',
              'Skipping fallbacks and letting the box clip at the viewport edge.'],
    practice='Build a three-item menu that opens below its button and flips above when the button sits at the bottom of the viewport. Test with the keyboard.',
    quiz=dict(q='Which property links a positioned box to its trigger?', o=['position-anchor', 'anchor-name on the box', 'popover-target'], a=0,
              e='position-anchor goes on the positioned box and names the anchor. anchor-name goes on the trigger.'),
    mdn=MDN + 'CSS/CSS_anchor_positioning',
)
lesson(
    slug='has-selector', title='The :has() selector', baseline=['has'], minutes=10,
    lead='Style a parent from its children. Highlight a selected card, react to focus inside a field, or change a layout when a child exists.',
    solves='CSS could only look down the tree. Selecting a parent meant JavaScript that toggled classes. :has() lets the parent react to what it contains.',
    demo=BASE + '''<style>.plans{display:grid;gap:10px;max-width:22rem}
.plan{display:flex;gap:10px;align-items:center;padding:12px 14px;border:2px solid #DDD2BE;border-radius:10px;background:#fff;cursor:pointer}
.plan:has(input:checked){border-color:#2E5233;background:#E3EBD6}
.plan:has(input:focus-visible){outline:3px solid #1B4F9C;outline-offset:2px}</style>
<div class="plans" role="radiogroup" aria-label="Plan">
<label class="plan"><input type="radio" name="p" checked><span><strong>Free</strong><br>1 project</span></label>
<label class="plan"><input type="radio" name="p"><span><strong>Team</strong><br>10 projects</span></label>
<label class="plan"><input type="radio" name="p"><span><strong>Studio</strong><br>Unlimited</span></label></div>''',
    how=['Write the parent selector, then :has() with a relative selector: .plan:has(input:checked).',
         'Use :has(> img) to match only direct children.',
         'Use :has(+ .error) on a label to react to a following sibling.',
         'Keep selectors short. Long :has() chains on large pages cost layout time.'],
    fallback='Use @supports selector(:has(a)) for the enhanced style. Keep the native radio visible so the choice still shows without the highlight.',
    mistakes=['Hiding the native input and losing the focus ring. Style the parent for focus-visible as well.',
              'Using :has() on html or body with a broad condition. It forces wide style recalculation.',
              'Relying on the highlight alone. Keep a checked control the user can see.'],
    practice='Make a form field group turn its border red when it contains an input that is invalid after interaction. Combine :has() with :user-invalid.',
    quiz=dict(q='What does .card:has(img) select?', o=['Every img inside a card', 'A card that contains an img', 'A card that comes after an img'], a=1,
              e=':has() selects the element before the colon when its relative selector matches. Here the card is selected.'),
    mdn=MDN + 'CSS/:has',
)
lesson(
    slug='scope-rule', title='The @scope rule', baseline=['scope'], minutes=10,
    lead='Limit styles to one part of the page and stop them before a nested part. Less specificity fighting, fewer long class names.',
    solves='Global CSS leaks. Naming schemes and heavy specificity were the fix. @scope makes the boundary part of the language.',
    demo=BASE + '''<style>@scope (.promo) to (.promo-footer){:scope{background:#E3EBD6;padding:12px;border-radius:10px;margin-bottom:10px}
a{color:#2E5233;font-weight:700}h3{margin:0 0 6px}}
a{color:#7A4F0F}</style>
<section class="promo"><h3>Spring sale</h3><p>Read the <a href="#">terms</a>.</p>
<div class="promo-footer"><a href="#">Unsubscribe</a> (outside the scope limit, uses the page link colour)</div></section>''',
    how=['@scope (.promo) { ... } applies rules only inside .promo.',
         'Add a lower boundary with to (.promo-footer). Styles stop there. This is a donut scope.',
         ':scope inside the block means the root of the scope.',
         'Rules inside a scope win ties by proximity, so you need less specificity.'],
    fallback='Without support the rules do not apply. Use @supports at-rule(@scope) where available, or keep a class-based version for older engines until your support table allows removing it.',
    mistakes=['Treating @scope like Shadow DOM. Outer styles still reach inside unless you set a lower boundary.',
              'Nesting scopes deeply. One level per component is enough.',
              'Forgetting that a scope root can be matched by a selector list.'],
    practice='Scope a card component so its link styles do not reach the comment widget nested inside it.',
    quiz=dict(q='What does the "to (.promo-footer)" part do?', o=['Moves the footer', 'Sets a lower boundary where scoped styles stop', 'Selects the footer'], a=1,
              e='The to clause defines the scope limit. Elements inside it are excluded from the scoped rules.'),
    mdn=MDN + 'CSS/@scope',
)
lesson(
    slug='starting-style', title='@starting-style and entry animations', baseline=['starting-style'], minutes=12,
    lead='Animate an element as it appears, including popovers, dialogs and elements that switch from display: none, with CSS transitions.',
    solves='Transitions need a before-state. A new element has none, so it appeared instantly. @starting-style supplies the first style.',
    demo=BASE + '''<style>body{min-height:160px}
.panel{margin:auto;padding:14px 16px;border:1px solid #85775F;border-radius:10px;background:#fff;opacity:0;transform:translateY(-6px);
transition:opacity .2s ease,transform .2s ease,display .2s allow-discrete,overlay .2s allow-discrete}
.panel:popover-open{opacity:1;transform:none}
@starting-style{.panel:popover-open{opacity:0;transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){.panel{transition:none;transform:none}}</style>
<button popovertarget="p">Show notice</button><div id="p" class="panel" popover>Saved. Your draft is up to date.</div>''',
    how=['Write the normal end style, for example .panel:popover-open { opacity: 1 }.',
         'Inside @starting-style repeat the selector with the first frame: opacity: 0.',
         'Add transition for display and overlay with allow-discrete so exit animations run too.',
         'Wrap motion in prefers-reduced-motion and keep the state change clear without it.'],
    fallback='Without support the panel simply appears. That is a fine result, so no fallback code is needed.',
    mistakes=['Animating width, height or top. Stay with opacity and transform.',
              'Forgetting allow-discrete and wondering why the exit does not animate.',
              'Long durations. Entries of 150 to 250 ms feel responsive.'],
    practice='Animate a dialog in and out with a fade and a 8px lift. Disable the movement when reduced motion is on.',
    quiz=dict(q='Why is @starting-style needed?', o=['A new element has no earlier style to transition from', 'It makes animations faster', 'It replaces @keyframes'], a=0,
              e='Transitions start from a previous computed style. @starting-style defines it for the first frame.'),
    mdn=MDN + 'CSS/@starting-style',
)
lesson(
    slug='light-dark-and-oklch', title='light-dark(), oklch() and color-mix()', baseline=['light-dark', 'oklch', 'color-mix'], minutes=14,
    lead='Build themes from one set of rules. Pick colours by perceived lightness and mix tints without a preprocessor.',
    solves='Dark mode meant a second block of variables. Hex scales were uneven. These functions keep both themes next to each other and make scales predictable.',
    demo=BASE + '''<style>:root{color-scheme:light dark}
body{background:light-dark(#FBF7EE,#17130E);color:light-dark(#2A2118,#F3EBDD)}
.brand{--brand:oklch(42% .08 145);background:var(--brand);color:#fff;border-color:var(--brand)}
.tint{background:color-mix(in oklch,var(--brand,oklch(42% .08 145)) 18%,white);color:#2A2118;padding:10px 12px;border-radius:8px;margin-top:12px;display:inline-block}</style>
<button id="l">Light</button> <button id="d">Dark</button> <button class="brand">Primary action</button>
<div class="tint">A tint mixed from the brand colour</div>
<script>var r=document.documentElement.style;document.getElementById('l').onclick=function(){r.colorScheme='light'};document.getElementById('d').onclick=function(){r.colorScheme='dark'}</script>''',
    how=['Set color-scheme: light dark on :root. light-dark() reads it.',
         'Write each themed colour once: light-dark(#FBF7EE, #17130E).',
         'oklch(L C H) keeps lightness steady across hues. Change L for a scale.',
         'color-mix(in oklch, brand 18%, white) makes tints from one source colour.',
         'A manual toggle sets color-scheme on the root element.'],
    fallback='Declare a plain colour first, then the light-dark() line. Browsers that ignore the second line keep the first.',
    mistakes=['Calling light-dark() without color-scheme set. It then always returns the light value.',
              'Trusting a colour by eye. Compute contrast for both themes.',
              'Using light-dark() for non-colour values. It accepts colours.'],
    practice='Theme a card with one custom-property block using light-dark(). Build a 5-step tint scale with color-mix and check each text pair for 4.5:1.',
    quiz=dict(q='What must be set for light-dark() to switch?', o=['color-scheme including both light and dark', 'A data-theme attribute only', 'A media query for print'], a=0,
              e='light-dark() follows the used colour scheme. Without both schemes allowed it returns the light value.'),
    mdn=MDN + 'CSS/color_value/light-dark',
)
lesson(
    slug='field-sizing', title='field-sizing for auto-growing fields', baseline=['field-sizing'], minutes=8,
    lead='Let a textarea or input grow with its content. No resize observers and no scrollHeight scripts.',
    solves='Auto-growing textareas needed JavaScript that measured text on every keystroke.',
    demo=BASE + '''<style>textarea{field-sizing:content;min-height:3lh;max-height:8lh;width:100%;box-sizing:border-box;padding:8px;border:1px solid #85775F;border-radius:8px;background:#fff}
.tag{field-sizing:content;min-width:6ch;padding:6px 10px;border:1px solid #85775F;border-radius:999px;background:#fff}</style>
<label for="n"><strong>Note</strong></label><textarea id="n" placeholder="Type several lines. The field grows."></textarea>
<p><label for="t">Tag </label><input id="t" class="tag" value="design"></p>''',
    how=['Set field-sizing: content on textarea, input or select.',
         'Bound the growth with min-height: 3lh and max-height: 8lh. The lh unit tracks line height.',
         'Past the maximum the field scrolls. Keep that visible.',
         'For inputs add min-width in ch so an empty field stays clickable.'],
    fallback='Unsupported browsers keep the normal fixed size. Add a small script autosize only if your audience needs it, and remove it when support allows.',
    mistakes=['Leaving no max-height. A long paste can push the page far down.',
              'Dropping the label because the field looks like plain text.',
              'Forgetting a minimum so the empty field is hard to hit.'],
    practice='Make a comment box that grows to 8 lines, then scrolls. Check 200% zoom.',
    quiz=dict(q='Which unit keeps min-height tied to the text size?', o=['px', 'lh', 'vw'], a=1,
              e='lh equals the computed line height of the element, so 3lh is three lines.'),
    mdn=MDN + 'CSS/field-sizing',
)
lesson(
    slug='container-style-queries', title='Container style queries', baseline=['container-style-queries', 'container-queries'], minutes=12,
    lead='Change a component by the value of a custom property on its container. Variants without extra classes on every child.',
    solves='Size queries answer how wide. Style queries answer what kind. A container can declare a tone and its children react.',
    demo=BASE + '''<style>.wrap{container-name:card;--tone:calm}.wrap.alert{--tone:alert}
.card{padding:12px 14px;border:2px solid #85775F;border-radius:10px;background:#fff;margin-top:10px}
@container card style(--tone: alert){.card{border-color:#B02A2A;background:#FFF3F3}.card strong::before{content:"Alert: "}}</style>
<button id="t">Toggle tone</button>
<div class="wrap" id="w"><div class="card"><strong>Payment</strong><br>We could not confirm your bKash payment.</div></div>
<script>document.getElementById('t').onclick=function(){document.getElementById('w').classList.toggle('alert')}</script>''',
    how=['Set a custom property on the container: --tone: alert.',
         'Query it with @container card style(--tone: alert).',
         'Name the container with container-name so the query targets it.',
         'Combine with size queries: @container card (min-width: 30rem).'],
    fallback='Provide a default look without the query. Style queries on custom properties only add variants.',
    mistakes=['Using style queries for normal properties. Custom properties are the supported use.',
              'Colour as the only signal. Add text or an icon, as the demo does.',
              'Forgetting the container name when several containers nest.'],
    practice='Build a status banner with calm, warning and alert tones set by one property. Add an icon and text to each.',
    quiz=dict(q='What does a style query read?', o=['The computed value of a custom property on the container', 'The viewport width', 'The element tag name'], a=0,
              e='Style queries compare computed custom property values on the container.'),
    mdn=MDN + 'CSS/CSS_containment/Container_size_and_style_queries',
)
lesson(
    slug='viewport-and-line-units', title='Viewport units and line units', baseline=['dvh', 'lh'], minutes=9,
    lead='Size full-screen sections correctly on phones and tie spacing to text with lh and rlh.',
    solves='100vh ignored the mobile address bar, so content hid under it. Dynamic units fix that. Line units keep icons and spacing in step with text.',
    demo=BASE + '''<style>p{line-height:1.6;max-width:26rem}.row{display:flex;gap:.5rem;align-items:flex-start}
.ico{height:1lh;width:1lh;flex:none;border-radius:50%;background:#2E5233}.note{padding-block:.5lh}</style>
<div class="row"><span class="ico" aria-hidden="true"></span><p class="note">The dot is exactly one line high. Change the font size and both follow. Padding of 0.5lh scales with the text too.</p></div>''',
    how=['svh is the small viewport, with browser bars shown. Use it for content that must stay visible.',
         'lvh is the large viewport, bars hidden. dvh follows the bars as they change.',
         'Use min-height: 100svh for hero sections and 100dvh for app shells that resize.',
         '1lh equals the element line height. 1rlh equals the root line height.'],
    fallback='Declare min-height: 100vh first, then min-height: 100dvh. Older browsers keep the first line.',
    mistakes=['Using 100vh for a hero and hiding the button behind the browser bar.',
              'Animating dvh. It changes as the user scrolls and can cause layout jumps.',
              'Setting fixed pixel icon sizes next to scalable text.'],
    practice='Build a hero with a headline and one button. Confirm the button is visible on a phone with the address bar shown.',
    quiz=dict(q='Which unit stays safe when mobile browser bars are visible?', o=['lvh', 'svh', 'vmax'], a=1,
              e='svh uses the smallest viewport, so content sized to it is never hidden by the bars.'),
    mdn=MDN + 'CSS/length',
)
lesson(
    slug='open-and-user-invalid', title=':open and :user-invalid', baseline=['open', 'user-invalid'], minutes=8,
    lead='Style open details and dialogs by state, and show form errors only after the person has interacted.',
    solves=':invalid shows errors on page load, before anyone typed. :user-invalid waits for interaction. :open replaces attribute selectors and classes.',
    demo=BASE + '''<style>details{border:1px solid #DDD2BE;border-radius:8px;padding:8px 12px;background:#fff;margin-bottom:14px}
details:open>summary{color:#2E5233;font-weight:700}
label{display:block;margin:8px 0 4px}input{padding:8px;border:2px solid #85775F;border-radius:8px;width:14rem;background:#fff}
.a:invalid{border-color:#B02A2A}.b:user-invalid{border-color:#B02A2A}</style>
<details><summary>Shipping details</summary><p>Delivery takes 2 to 4 days.</p></details>
<label for="a">Email, :invalid (red at once)</label><input id="a" class="a" type="email" required>
<label for="b">Email, :user-invalid (red after you leave it)</label><input id="b" class="b" type="email" required>''',
    how=['details:open and dialog:open match the open state. No class toggling.',
         ':user-invalid matches an invalid field after the user changed it or tried to submit.',
         'Pair the red border with a text message and an icon. Colour alone is not enough.',
         'Keep server validation. Browser checks are a convenience.'],
    fallback='Without :user-invalid support the field shows no error style. Keep your own validation message logic so errors still appear.',
    mistakes=['Showing red borders on an empty required field the moment the page loads.',
              'Removing the message and trusting the border.',
              'Skipping server-side checks.'],
    practice='Add :user-invalid styling and a linked error message to the email field. Test with keyboard and a screen reader.',
    quiz=dict(q='When does :user-invalid start matching?', o=['On page load', 'After the user interacts with an invalid field', 'Only on submit'], a=1,
              e='It waits for user interaction, which avoids errors on untouched fields.'),
    mdn=MDN + 'CSS/:user-invalid',
)
lesson(
    slug='subgrid', title='Subgrid for aligned cards', baseline=['subgrid'], minutes=10,
    lead='Make nested content line up across sibling cards. Titles, text and prices align without fixed heights.',
    solves='Cards with different text lengths pushed buttons out of line. Fixed heights broke on zoom. Subgrid lets children share the parent rows.',
    demo=BASE + '''<style>.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.card{display:grid;grid-row:span 3;grid-template-rows:subgrid;gap:6px;padding:10px;border:1px solid #DDD2BE;border-radius:8px;background:#fff}
.card h3{margin:0;font-size:1rem}.card p{margin:0;font-size:.9rem}.price{font-weight:700;color:#2E5233}</style>
<div class="cards"><div class="card"><h3>Basic plan</h3><p>Short text.</p><span class="price">৳ 499</span></div>
<div class="card"><h3>Team plan with a much longer title</h3><p>Longer text that wraps over several lines in a narrow card.</p><span class="price">৳ 1,499</span></div>
<div class="card"><h3>Studio</h3><p>Medium text here.</p><span class="price">৳ 2,999</span></div></div>''',
    how=['Make the parent a grid and let each card span the rows it needs: grid-row: span 3.',
         'Set grid-template-rows: subgrid on the card so its children use the parent rows.',
         'All cards then share row heights. Prices sit on one line.',
         'The same idea works for columns with grid-template-columns: subgrid.'],
    fallback='Without subgrid the cards stack their own rows. Layout stays readable, only alignment is lost.',
    mistakes=['Forgetting grid-row: span N, so the card occupies one row.',
              'Setting fixed card heights instead.',
              'Nesting subgrid more than needed.'],
    practice='Build a pricing row where buttons align on one line even when the feature lists differ in length.',
    quiz=dict(q='What does grid-template-rows: subgrid do?', o=['Creates new rows inside the card', 'Uses the parent grid rows for the card children', 'Hides extra rows'], a=1,
              e='The card adopts the row tracks of its parent so children align across siblings.'),
    mdn=MDN + 'CSS/CSS_grid_layout/Subgrid',
)


def lesson_page(i, d):
    n = len(L)
    prev_l = L[i - 1] if i else None
    next_l = L[i + 1] if i < n - 1 else None
    chips = ''.join(f'<span data-baseline="{b}"></span>' for b in d['baseline'])
    demo_src = d['demo'].strip()
    q = d['quiz']
    opts = ''.join(f'<li><label><input type="radio" name="q" value="{k}"> {esc(o)}</label></li>' for k, o in enumerate(q['o']))
    body = f'''<p class="eyebrow">MODERN CSS / LESSON {i + 1} OF {n} / {d['minutes']} MIN</p><h1>{esc(d['title'])}</h1>
<p class="learn-lead">{esc(d['lead'])}</p>
<div class="bl-row">{chips}</div>
<p><a href="index.html">&larr; Modern CSS track</a> · <a href="../browser-support.html">Browser support</a></p>
<div class="learn-actions"><button type="button" id="studied" aria-pressed="false" data-lesson="{d['slug']}">Mark studied</button><span id="studied-status" role="status"></span></div>
<div class="v62-reading feat-article">
<section><h2>What it solves</h2><p>{esc(d['solves'])}</p></section>
<section><h2>Live demo</h2><iframe class="demo-frame" title="Live demo: {esc(d['title'])}" loading="lazy" sandbox="allow-scripts" srcdoc="{srcdoc(demo_src)}"></iframe>
<details class="code-block"><summary>View and copy the source</summary><pre><code id="src">{esc(demo_src)}</code></pre><button type="button" data-copy="src">Copy source</button> <span role="status" class="copy-status"></span></details></section>
<section><h2>How it works</h2><ol>{''.join(f'<li>{esc(x)}</li>' for x in d['how'])}</ol></section>
<section><h2>Fallback and support</h2><p>{esc(d['fallback'])}</p></section>
<section><h2>Common mistakes</h2><ul>{''.join(f'<li>{esc(x)}</li>' for x in d['mistakes'])}</ul></section>
<section><h2>Practice</h2><p>{esc(d['practice'])}</p></section>
<section><h2>Knowledge check</h2><form class="quiz" data-answer="{q['a']}" data-explain="{esc(q['e'])}"><fieldset><legend>{esc(q['q'])}</legend><ul class="plain">{opts}</ul></fieldset><button type="submit">Check answer</button><p class="quiz-result" role="status"></p></form></section>
<section><h2>Further reading</h2><p><a href="{d['mdn']}">MDN reference</a> · <a href="https://webstatus.dev/">Web Platform Status</a></p></section></div>
<nav class="cl-prevnext" aria-label="Lessons">{f'<a href="css-{prev_l["slug"]}.html">&larr; {esc(prev_l["title"])}</a>' if prev_l else '<span></span>'}{f'<a href="css-{next_l["slug"]}.html">{esc(next_l["title"])} &rarr;</a>' if next_l else '<a href="index.html">Back to the track</a>'}</nav>'''
    return page(f'pages/learn/modern-css/css-{d["slug"]}.html', d['title'], body,
                scripts=['scripts/learn/modern-css.js'], data_scripts=['scripts/core/baseline-data.js'])


def index_page():
    cards = ''.join(
        f'<li class="track-card"><a href="css-{d["slug"]}.html"><span class="num">{i + 1:02d}</span><h3>{esc(d["title"])}</h3><p>{esc(d["lead"])}</p>'
        f'<div class="bl-row">{"".join(f"<span data-baseline=\"{b}\" data-compact></span>" for b in d["baseline"][:1])}</div>'
        f'<span class="done" data-done="{d["slug"]}" hidden>Studied</span></a></li>' for i, d in enumerate(L))
    body = f'''<p class="eyebrow">MODERN CSS / {len(L)} LESSONS</p><h1>Modern CSS, one feature at a time</h1>
<p class="learn-lead">Each lesson has a live demo, copy-ready source, a fallback plan and a support badge. Roughly 10 minutes each.</p>
<p id="track-progress" role="status"></p>
<ol class="track-grid">{cards}</ol>
<p><a href="../browser-support.html">See browser support for every feature</a></p>'''
    return page('pages/learn/modern-css/index.html', 'Modern CSS track', body,
                scripts=['scripts/learn/modern-css.js'], data_scripts=['scripts/core/baseline-data.js'])


def main():
    write('pages/learn/modern-css/index.html', index_page())
    for i, d in enumerate(L):
        write(f'pages/learn/modern-css/css-{d["slug"]}.html', lesson_page(i, d))
    idx = [dict(id='css-' + d['slug'], title=d['title'], topics=d['lead'], url='pages/learn/modern-css/css-' + d['slug'] + '.html') for d in L]
    write('scripts/learn/modern-css-index.js', 'window.ATLAS_MODERN_CSS=' + json.dumps(idx, ensure_ascii=False) + ';\n')
    print('modern css pages:', len(L) + 1)


if __name__ == '__main__':
    main()
