"""Engineering track: pages, progress, filters and the ten labs. Run: python3 -I tests/expansion_test.py"""
import json
import pathlib
import sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
BASE = (ROOT / 'pages/learn/expansion').as_uri()
ok = 0
errors = []


def check(cond, msg):
    global ok
    if not cond:
        print('FAIL', msg)
        sys.exit(1)
    ok += 1


src = json.loads((ROOT / 'tools/expansion_source.json').read_text(encoding='utf-8'))
check(len(src['modules']) == 19, '19 modules in source')
for m in src['modules']:
    check((ROOT / f'pages/learn/expansion/{m["id"].lower()}.html').exists(), f'page for {m["id"]}')
    check(m['lab'] and m['outcome'] and len(m['lessons']) >= 8, f'{m["id"]} has lab, outcome and lessons')

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1100, 'height': 900})
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)

    # Hub: progress and filters
    pg.goto(BASE + '/index.html')
    check(pg.locator('.exp-card').count() == 19, 'hub lists 19 cards')
    pg.click('.exp-filter[data-f="prio"][data-v="P2"]')
    check(pg.locator('.exp-card:not([hidden])').count() == 2, 'P2 filter shows E2 and E3')
    pg.click('#exp-clear')
    check(pg.locator('.exp-card:not([hidden])').count() == 19, 'clear shows all')
    pg.click('.exp-filter[data-f="track"][data-v="C"]')
    check(pg.locator('.exp-card:not([hidden])').count() == 3, 'track C has 3 modules')

    # Module: progress persists and the hub reads it
    pg.goto(BASE + '/a1.html')
    boxes = pg.locator('input[data-lesson]')
    check(boxes.count() == 8, 'A1 has 8 lessons')
    boxes.nth(0).check(); boxes.nth(1).check()
    check(pg.inner_text('#mod-count') == '2 of 8 studied', 'module count text')
    pg.reload()
    pg.wait_for_function("document.querySelectorAll('input[data-lesson]:checked').length === 2")
    check(boxes.nth(1).is_checked(), 'progress persists after reload')
    pg.goto(BASE + '/index.html')
    check('2 of 8 studied' in pg.inner_text('[data-prog="A1"]'), 'hub shows A1 progress')
    check(pg.inner_text('#all-count').startswith('2 of 192'), 'hub total progress')

    # Labs
    def lab(t):
        pg.goto(BASE + '/labs.html#' + t)
        pg.wait_for_timeout(200)
        return pg.locator(f'#{t}')

    L = lab('event-loop')
    pg.click('#lab-event-loop button:has-text("Run to end")')
    check('A D C B' in pg.inner_text('#lab-event-loop output'), 'event loop output order A D C B')
    pg.select_option('#el-ex', 'timers')
    pg.click('#lab-event-loop button:has-text("Run to end")')
    check('start end T1 P-in-T1 T2' in pg.inner_text('#lab-event-loop output'), 'promise inside timer runs before next timer')
    pg.click('#lab-event-loop button:has-text("Reset")')
    check('no output' in pg.inner_text('#lab-event-loop output'), 'event loop reset')

    lab('rendering')
    pg.click('label:has(code:text-is("transform")) input')
    txt = pg.inner_text('#lab-rendering .exp-pipe')
    check('Layout skipped' in txt.replace('\n', '') or 'skipped' in txt, 'transform skips layout')
    pg.click('#lab-rendering button:has-text("Run the test")')
    check('Interleaved' in pg.inner_text('#lab-rendering [role=status] >> nth=-1'), 'thrash test prints result')

    lab('state-machine')
    for ev in ['FETCH', 'FAIL', 'RETRY', 'FAIL', 'RETRY', 'FAIL', 'RETRY', 'FAIL', 'RETRY']:
        pg.click(f'#lab-state-machine .exp-row button:text-is("{ev}")')
    check('guard' in pg.inner_text('#lab-state-machine .exp-log'), 'retry guard blocks fourth retry')
    pg.click('#lab-state-machine .exp-row button:text-is("Reset")')
    pg.click('#lab-state-machine .exp-row button:text-is("SUCCESS")')
    check('not allowed' in pg.inner_text('#lab-state-machine .exp-log'), 'SUCCESS while idle rejected')

    lab('bundle')
    check('Over budget' in pg.inner_text('#lab-bundle [role=status]'), 'bundle starts over budget')
    for t in ['dynamic import()', 'dynamic import()', 'named functions']:
        pass
    boxes = pg.locator('#lab-bundle input[type=checkbox]')
    for i in range(3):
        boxes.nth(i).check()
    check('Pass' in pg.inner_text('#lab-bundle [role=status]'), 'bundle passes with all three changes')

    lab('observability')
    check(pg.locator('#lab-observability tbody tr').count() == 4, 'four routes')
    pg.select_option('#ob-rel', '1.9.0')
    co = pg.inner_text('#lab-observability tbody tr:last-child')
    check('Poor' in co or 'Needs' in co, '/checkout is not Good in 1.9.0')
    pg.select_option('#ob-rel', '1.8.0')
    check('Good' in pg.inner_text('#lab-observability tbody tr:last-child'), '/checkout is Good in 1.8.0')

    lab('a11y')
    pg.locator('#lab-a11y [role=tab]').nth(0).focus()
    pg.keyboard.press('ArrowRight')
    check(pg.locator('#lab-a11y [role=tab][aria-selected=true]').inner_text() == 'Billing', 'arrow key selects next tab')
    pg.keyboard.press('End')
    check(pg.locator('#lab-a11y [role=tab][aria-selected=true]').inner_text() == 'Security', 'End key selects last tab')
    check(pg.locator('#lab-a11y .fake-tab[tabindex]').count() == 0, 'div tabs are not focusable')

    lab('pwa')
    pg.click('#lab-pwa button:has-text("Request app.js")')
    pg.click('#lab-pwa button:has-text("Deploy a new version")')
    pg.click('#lab-pwa button:has-text("Request app.js")')
    check('old code' in pg.inner_text('#lab-pwa .exp-log'), 'cache first serves stale code')
    pg.select_option('#pw-s', 'network-first')
    pg.click('#lab-pwa button:has-text("Request app.js")')
    check('Network first: fetched v2' in pg.inner_text('#lab-pwa .exp-log'), 'network first gets v2')

    lab('ai')
    pg.click('#lab-ai button:has-text("Ask the assistant")')
    pg.wait_for_selector('#lab-ai button:has-text("Approve")', timeout=8000)
    check('<img src=x' in pg.inner_text('#lab-ai .exp-chat'), 'model markup shown as text')
    check(pg.locator('#lab-ai .exp-chat img').count() == 0, 'no element was created from model output')
    pg.click('#lab-ai button:has-text("Approve")')
    pg.wait_for_function("document.querySelector('#lab-ai').innerText.includes('succeeded')", timeout=4000)
    pg.click('#lab-ai button:text-is("Reset")')
    pg.click('#lab-ai button:has-text("Ask, then lose connection")')
    pg.wait_for_function("document.querySelector('#lab-ai').innerText.includes('Connection lost')", timeout=4000)
    check(True, 'interrupted stream reported')

    lab('graphics')
    check('Canvas 2D' in pg.inner_text('#lab-graphics table'), 'graphics table lists Canvas 2D')
    pg.select_option('#gx-u', 'product')
    check('fallback' in pg.inner_text('#lab-graphics [role=status]').lower() or 'show' in pg.inner_text('#lab-graphics [role=status]'), 'product viewer names a fallback')

    lab('network')
    pg.fill('#nl-q', 're')
    pg.wait_for_timeout(1500)
    check('"re"' in pg.inner_text('#lab-network .exp-grid2'), 'network lab returns results')
    check(not errors, f'no page errors: {errors[:2]}')
    b.close()
print(f'Engineering track: {ok} checks passed.')
