"""Generate browser-support, challenges, review and accessibility-law pages. Run: python3 tools/build_feature_pages.py"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from pagekit import page, write  # noqa: E402
import build_more_pages as more  # noqa: E402


def support():
    body = '''<p class="eyebrow">LEARN / REFERENCE</p><h1>Browser support</h1>
<p class="learn-lead">Baseline tells you when a web feature works in all major browsers. Newly available means every core browser supports it. Widely available means it has done so for 30 months.</p>
<div class="note-box"><p>Statuses were checked on 17 December 2026. Features marked "Date rule" use the 30 month rule from the date they became newly available. Confirm on <a href="https://webstatus.dev/">Web Platform Status</a> before you ship.</p></div>
<div class="filters" id="bs-status" role="group" aria-label="Filter by status"><button type="button" aria-pressed="true" data-v="all">All</button><button type="button" aria-pressed="false" data-v="widely">Widely available</button><button type="button" aria-pressed="false" data-v="newly">Newly available</button><button type="button" aria-pressed="false" data-v="limited">Limited</button></div>
<div class="filters" id="bs-group" role="group" aria-label="Filter by type"><button type="button" aria-pressed="true" data-v="all">All types</button><button type="button" aria-pressed="false" data-v="CSS">CSS</button><button type="button" aria-pressed="false" data-v="HTML and APIs">HTML and APIs</button></div>
<p id="bs-count" role="status"></p>
<div class="tbl-wrap"><table class="tbl"><caption class="sr-only">Feature support status</caption><thead><tr><th scope="col">Feature</th><th scope="col">Status</th><th scope="col">Since</th><th scope="col">Basis</th><th scope="col">Learn</th></tr></thead><tbody id="bs-body"></tbody></table></div>
<noscript><p>This table needs JavaScript. See <a href="https://webstatus.dev/">Web Platform Status</a>.</p></noscript>'''
    return page('pages/learn/browser-support.html', 'Browser support', body, scripts=['scripts/learn/browser-support.js'], data_scripts=['scripts/core/baseline-data.js'])


def challenges():
    body = '''<p class="eyebrow">BUILD / PRACTICE</p><h1>Challenges</h1>
<p class="learn-lead">Fix real markup and styles. Each challenge runs automated checks in a sandboxed preview. Your progress stays in this browser.</p>
<div class="ch-top"><p id="ch-count" role="status"></p><progress id="ch-bar" value="0" max="20" aria-label="Challenges solved"></progress><button type="button" class="btn-quiet" id="ch-reset-all">Clear progress</button></div>
<div class="filters" id="ch-levels" role="group" aria-label="Filter by level"></div>
<div class="ch-layout">
  <nav aria-label="Challenges"><ol id="ch-list" class="ch-list"></ol></nav>
  <section class="ch-work" aria-labelledby="ch-title">
    <p class="eyebrow" id="ch-level"></p>
    <h2 id="ch-title"></h2>
    <p id="ch-goal"></p>
    <p class="ch-why"><strong>Why it matters.</strong> <span id="ch-why"></span></p>
    <label for="ch-code" class="ch-lab">Your code (HTML, CSS and JavaScript)</label>
    <textarea id="ch-code" class="ch-code" spellcheck="false" autocomplete="off" autocapitalize="off" rows="14"></textarea>
    <p class="ch-tabrow"><input type="checkbox" id="ch-tabtrap"> <label for="ch-tabtrap">Tab key inserts spaces (off keeps keyboard navigation)</label></p>
    <div class="ch-actions"><button type="button" class="btn-primary" id="ch-run">Run checks</button><button type="button" class="btn-quiet" id="ch-hintbtn">Show hint</button><button type="button" class="btn-quiet" id="ch-solbtn">Show solution</button><button type="button" class="btn-quiet" id="ch-reset">Reset code</button></div>
    <p id="ch-hint" class="note-box" hidden></p>
    <p id="ch-summary" class="ch-summary" role="status"></p>
    <ul id="ch-results" class="ch-results"></ul>
    <p id="ch-note" class="ch-notep"></p>
    <details id="ch-sol-wrap" class="ch-sol" hidden><summary>Solution</summary><pre><code id="ch-sol"></code></pre><button type="button" class="btn-quiet" id="ch-usesol">Load solution and run</button></details>
    <h3>Preview</h3>
    <div id="ch-preview" class="ch-preview"></div>
  </section>
</div>
<noscript><p>Challenges need JavaScript.</p></noscript>'''
    return page('pages/build/challenges.html', 'Challenges', body, scripts=['scripts/build/challenges/challenges.js'], data_scripts=['scripts/build/challenges/challenges-data.js'])


def review():
    body = '''<p class="eyebrow">LEARN / PRACTICE</p><h1>Review queue</h1>
<p class="learn-lead">Short daily review brings back what you studied. Questions you miss return tomorrow. Questions you answer correctly return after 3, 7, 14 and 30 days.</p>
<section id="rv-intro" aria-label="Today"><div id="rv-stats" class="rv-stats"></div><p id="rv-empty" class="note-box" hidden></p><div class="ch-actions"><button type="button" class="btn-primary" id="rv-start">Start today's review</button><button type="button" class="btn-quiet" id="rv-reset">Clear schedule</button></div><p class="ch-notep">Up to 10 new questions appear each day. Your schedule stays in this browser.</p></section>
<section id="rv-session" class="rv-card" hidden aria-label="Review session"><p id="rv-progress" role="status"></p><p class="eyebrow" id="rv-mod"></p><fieldset class="rv-fs"><legend id="rv-prompt"></legend><div id="rv-options" class="rv-options"></div></fieldset><div class="ch-actions"><button type="button" class="btn-primary" id="rv-check" disabled>Check answer</button><button type="button" class="btn-primary" id="rv-next" hidden>Next question</button></div><div id="rv-feedback" class="rv-feedback" role="status" hidden></div></section>
<section id="rv-done" class="rv-card" hidden aria-label="Session complete"><h2>Session complete</h2><p id="rv-done-text"></p><button type="button" class="btn-primary" id="rv-done-btn">Back to overview</button></section>
<noscript><p>The review queue needs JavaScript.</p></noscript>'''
    return page('pages/learn/review.html', 'Review queue', body, scripts=['scripts/learn/review.js'], data_scripts=['scripts/learn/academy-data.js', 'scripts/learn/question-bank.js'])


def law():
    btns = lambda items: ''.join(f'<button type="button" aria-pressed="{"true" if i == 0 else "false"}" data-v="{v}">{t}</button>' for i, (v, t) in enumerate(items))
    body = f'''<p class="eyebrow">QUALITY / ACCESSIBILITY LAW</p><h1>Accessibility law and standards</h1>
<p class="learn-lead">Learn what the European Accessibility Act asks for, check your site against every WCAG 2.2 A and AA criterion, and write the documents your team needs.</p>
<div class="note-box"><p>This page is education and not legal advice. Ask a qualified lawyer how the law applies to your product and market.</p></div>
<nav class="academy-jump" aria-label="On this page"><a href="#timeline">Timeline</a><a href="#criteria">WCAG 2.2 criteria</a><a href="#statement">Statement generator</a><a href="#report">Conformance report</a></nav>
<section id="timeline" aria-labelledby="t-h"><h2 id="t-h">Timeline</h2>
<ol class="law-tl">
<li><strong>28 June 2025</strong><span>The European Accessibility Act applies. Covered products and services sold in the EU must meet its accessibility requirements. Enforcement is real, and Deque reports that cases already exist.</span></li>
<li><strong>24 August 2026</strong><span>The EU adopted EN 301 549 version 4.1.1. It moves the technical reference from WCAG 2.1 AA to WCAG 2.2 AA.</span></li>
<li><strong>2 September 2026</strong><span>EN 301 549 v4.1.1 was published. It carries legal effect only after the EU cites it in the Official Journal.</span></li>
<li><strong>Q4 2027 and later</strong><span>WCAG 3.0 is still a working draft. A candidate recommendation is expected around Q4 2027 and a final version no earlier than 2028. Keep building to WCAG 2.2 AA.</span></li>
</ol>
<h3>Exemption to know</h3>
<p>Microenterprises that provide services are exempt from the service requirements. A microenterprise has fewer than 10 staff and an annual turnover or balance sheet total of 2 million euros or less. Product makers do not get this exemption. Check your own status with a lawyer.</p></section>
<section id="criteria" aria-labelledby="c-h"><h2 id="c-h">WCAG 2.2 level A and AA</h2>
<p>There are 55 criteria at these levels: 31 at A and 24 at AA. Six are new in 2.2. Criterion 4.1.1 Parsing was removed.</p>
<div class="filters" id="wc-level" role="group" aria-label="Filter by level">{btns([("all","All levels"),("A","Level A"),("AA","Level AA")])}</div>
<div class="filters" id="wc-p" role="group" aria-label="Filter by principle">{btns([("all","All principles"),("Perceivable","Perceivable"),("Operable","Operable"),("Understandable","Understandable"),("Robust","Robust")])}</div>
<div class="wc-tools"><label for="wc-q">Search criteria</label><input id="wc-q" type="search" autocomplete="off"><label class="wc-chk"><input type="checkbox" id="wc-new"> Show only the 6 new in 2.2</label></div>
<p id="wc-count" role="status"></p><div id="wc-list"></div></section>
<section id="statement" aria-labelledby="s-h"><h2 id="s-h">Accessibility statement generator</h2>
<p>Fill in the form. The statement updates as you type. Edit the result before you publish it, and make sure every claim is true.</p>
<div class="st-grid"><div class="st-form">
<label for="st-org">Organisation name</label><input id="st-org" autocomplete="organization">
<label for="st-site">Website name or address</label><input id="st-site">
<label for="st-std">Standard</label><select id="st-std"><option>WCAG 2.2 level AA</option><option>WCAG 2.1 level AA</option></select>
<label for="st-status">Conformance status</label><select id="st-status"><option value="partial">Partially conforms</option><option value="full">Fully conforms</option><option value="none">Does not yet conform</option></select>
<label for="st-issues">Known limitations (one per line)</label><textarea id="st-issues" rows="4"></textarea>
<label for="st-email">Contact email</label><input id="st-email" type="email" autocomplete="email">
<label for="st-resp">Reply time</label><input id="st-resp" value="5 working days">
<label for="st-date">Assessment date</label><input id="st-date" type="date">
</div><div><label for="st-fmt">Output format</label><select id="st-fmt"><option value="html">HTML</option><option value="md">Markdown</option></select>
<label for="st-out">Statement</label><textarea id="st-out" rows="16" readonly></textarea>
<div class="ch-actions"><button type="button" class="btn-primary" id="st-copy">Copy</button><button type="button" class="btn-quiet" id="st-dl">Download file</button></div></div></div></section>
<section id="report" aria-labelledby="r-h"><h2 id="r-h">Conformance report template</h2>
<p>Record a result and a note for each criterion. Your entries stay in this browser. Export to Markdown or CSV when you finish.</p>
<label for="rp-title">Report title</label><input id="rp-title" value="Accessibility conformance report">
<p id="rp-sum" role="status"></p>
<div class="ch-actions"><button type="button" class="btn-primary" id="rp-md">Export Markdown</button><button type="button" class="btn-quiet" id="rp-csv">Export CSV</button><button type="button" class="btn-quiet" id="rp-clear">Clear all</button></div>
<div class="tbl-wrap"><table class="tbl"><caption class="sr-only">Conformance results for 55 WCAG 2.2 criteria</caption><thead><tr><th scope="col">Criterion</th><th scope="col">Level</th><th scope="col">Result</th><th scope="col">Notes</th></tr></thead><tbody id="rp-body"></tbody></table></div></section>
<h2>Sources</h2><ul class="law-src"><li><a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2, W3C</a></li><li><a href="https://www.w3.org/WAI/WCAG22/Understanding/">Understanding WCAG 2.2, W3C</a></li><li><a href="https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en">European Accessibility Act, European Commission</a></li></ul>
<noscript><p>The explorer, generator and report need JavaScript.</p></noscript>'''
    return page('pages/quality/accessibility-law.html', 'Accessibility law and standards', body, scripts=['scripts/quality/accessibility-law.js'], data_scripts=['scripts/quality/wcag-data.js'])


def main():
    write('pages/learn/browser-support.html', support())
    write('pages/build/challenges.html', challenges())
    write('pages/learn/review.html', review())
    write('pages/quality/accessibility-law.html', law())
    write('pages/quality/testing-labs.html', more.labs())
    write('pages/quality/ai-review.html', more.ai_review())
    write('pages/whats-new.html', more.whats_new())
    write('pages/certificate.html', more.certificate())
    import build_expansion
    build_expansion.main()
    print('feature pages built')


if __name__ == '__main__':
    main()
