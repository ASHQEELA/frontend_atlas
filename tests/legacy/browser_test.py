"""Run with Python 3 + playwright and Chromium. No remote service is required."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import os, shutil

ROOT = Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
isolated = os.getenv('ATLAS_ISOLATED') == '1'
passed=[]
def ok(name, condition):
    assert condition, name
    passed.append(name); print('PASS:',name)
try:
  with sync_playwright() as p:
    executable = os.getenv('CHROMIUM_PATH') or shutil.which('chromium') or None
    browser = p.chromium.launch(executable_path=executable, args=['--no-sandbox'])
    context=browser.new_context(viewport={'width':1440,'height':900}, reduced_motion='reduce', permissions=['clipboard-read','clipboard-write'])
    context.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    page=context.new_page(); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
    def load():
      global page
      if not isolated:
        page.goto(url,wait_until='domcontentloaded')
      else:
        # Test fixtures for browser APIs only; no HTTP navigation or real clipboard access.
        html=(ROOT/'index.html').read_text()
        import re
        html=re.sub(r'<link[^>]*https://fonts[^>]*>', '', html)
        html=re.sub(r'<link[^>]*favicon[^>]*>', '', html)
        for name in ['styles.css','enhancements.css']:
          html=html.replace(f'<link rel="stylesheet" href="{name}" />', '<style>'+ (ROOT/name).read_text()+'</style>')
        for name in ['components-data.js','guides.js','curriculum-index.js','lessons-index.js','motion-data.js','architecture-index.js','motion-studio-index.js','atlas-core.js','script.js']:
          html=html.replace(f'<script src="{name}"></script>', '<script>'+ (ROOT/name).read_text()+'</script>')
        prior=page.evaluate('window.__atlasTestStore || {}'); page.close(); page=context.new_page(); page.on('pageerror',lambda e:errors.append(str(e)))
        page.evaluate("""store => { window.__atlasTestStore = store; Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__atlasTestStore[k]??null,setItem:(k,v)=>window.__atlasTestStore[k]=v}}); Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>{window.__atlasTestClipboard=v},readText:async()=>window.__atlasTestClipboard}}); }""",prior)
        page.set_content(html,wait_until='domcontentloaded')
      page.wait_for_selector('.guide-actions')
    load()
    ok('25 guides and 24 checklist items',page.locator('.library-card').count()==25 and page.locator('#checklistItems input').count()==24)
    page.locator('[data-filter=commerce]').click(); ok('Category filter',page.locator('.library-card:visible').count()==3)
    page.locator('#catalogSearch').fill('zzznomatch');ok('Empty search state',page.locator('#noResults').is_visible())
    page.locator('#clearCatalog').click(); ok('Reset filters',page.locator('.library-card:visible').count()==25)
    page.locator('#guide-hero .save-guide').click(); page.locator('#savedFilter').click();ok('Saved-only filter',page.locator('.library-card:visible').count()==1)
    load();page.locator('#savedFilter').click();ok('Saved guide restores (storage mocked)' if isolated else 'Saved guide persists',page.locator('#guide-hero').is_visible() and page.locator('.library-card:visible').count()==1)
    page.locator('#guide-hero .guide-actions button').first.click();ok('Guide dialog',page.locator('#atlasDialog').is_visible() and 'Hero' in page.locator('#dialogTitle').inner_text())
    page.get_by_role('button',name='Copy HTML').click();page.wait_for_function("document.querySelector('.code-heading button').textContent.includes('Copied')");ok('Copy snippet (clipboard mocked)' if isolated else 'Copy snippet', '<h1' in page.evaluate('navigator.clipboard.readText()'))
    page.keyboard.press('Escape');ok('Dialog closes on Escape',not page.locator('#atlasDialog').is_visible())
    page.keyboard.press('Control+k');page.locator('#globalQuery').fill('checkout');ok('Global search matches guide',page.locator('.search-result').filter(has_text='Product detail & checkout').count()==1)
    page.locator('.search-result').filter(has_text='Product detail & checkout').click();ok('Global search opens guide', 'checkout' in page.locator('#dialogTitle').inner_text());page.keyboard.press('Escape');page.locator('#atlasDialog').wait_for(state='hidden')
    page.keyboard.press('Control+k');page.locator('#globalQuery').fill('performance waterfall');ok('Architecture global search link',page.locator('.search-result[href="architecture.html#waterfall"]').count()==1);page.locator('#dialogClose').click();page.locator('#atlasDialog').wait_for(state='hidden')
    page.locator('.component-disclosure summary').first.click();ok('Component disclosure',page.locator('.component-disclosure').first.get_attribute('open') is not None)
    page.locator('#demoInput').fill('Atlas test');page.locator('.demo-primary').click();ok('Playground feedback','Atlas test' in page.locator('#demoToast').inner_text())
    page.locator('#labSubmit').click();ok('Invalid form feedback',page.locator('#labEmail').get_attribute('aria-invalid')=='true')
    page.locator('#labEmail').fill('test@example.com');page.locator('#simulateError').check();page.locator('#labSubmit').click();page.wait_for_function("document.querySelector('#labFeedback').dataset.state==='error' && document.querySelector('#labFeedback').textContent.includes('network')");ok('Simulated async error',True)
    page.locator('#simulateError').uncheck();page.locator('#labSubmit').click();page.wait_for_function("document.querySelector('#labFeedback').dataset.state==='success'");ok('Successful retry',True)
    page.locator('[data-width="320"]').click();ok('Responsive sandbox','320px' in page.locator('#viewportValue').inner_text())
    page.locator('#fgColor').evaluate("e=>{e.value='#ffffff';e.dispatchEvent(new Event('input'))}");page.locator('#bgColor').evaluate("e=>{e.value='#ffffff';e.dispatchEvent(new Event('input'))}");ok('Contrast calculator','1.00:1' in page.locator('#contrastResult').inner_text() and 'Fail' in page.locator('#contrastResult').inner_text())
    for i,a in enumerate([1,0,2,1,0,2]): page.locator(f'input[name="question-{i}"][value="{a}"]').check()
    page.get_by_role('button',name='Check answers').click();ok('Quiz scoring','6/6' in page.locator('.quiz-score').inner_text());page.get_by_role('button',name='Try again').click();ok('Quiz retry and best score','6/6' in page.locator('#quizBody .lab-note').inner_text())
    page.locator('#checklistItems label').first.click();ok('Checklist progress','1 / 24' in page.locator('#progressText').inner_text())
    load();ok('Checklist restores (storage mocked)' if isolated else 'Checklist persistence',page.locator('#checklistItems input').first.is_checked())
    if not isolated:
      with page.expect_download() as d: page.locator('#exportChecklist').click()
      ok('Markdown report export','[x]' in Path(d.value.path()).read_text())
    else:
      page.evaluate("""() => { URL.createObjectURL = blob => {blob.text().then(text=>window.__atlasReport=text);return 'blob:example'}; HTMLAnchorElement.prototype.click = function(){}; }""")
      page.locator('#exportChecklist').click();page.wait_for_function("window.__atlasReport?.includes('[x]')");ok('Markdown report content (download mocked)',True)
    page.locator('#resetChecklist').click();ok('Checklist reset','0 / 24' in page.locator('#progressText').inner_text())
    for w in [320,390,768,1024,1440]:
      page.set_viewport_size({'width':w,'height':900});page.wait_for_timeout(100)
      overflow=page.evaluate('document.documentElement.scrollWidth - innerWidth');
      if overflow>1: print(page.evaluate("[...document.querySelectorAll('body *')].map(e=>({c:e.className,r:e.getBoundingClientRect().right,w:e.getBoundingClientRect().width})).filter(e=>e.r>innerWidth+1 && e.r<innerWidth+100 && e.w>0).sort((a,b)=>b.r-a.r).slice(0,15)"));
      ok(f'No page overflow at {w}px (delta {overflow})',overflow<=1)
    page.set_viewport_size({'width':390,'height':844});page.locator('#menuToggle').click();ok('Mobile menu opens',page.locator('#menuToggle').get_attribute('aria-expanded')=='true');page.keyboard.press('Escape');ok('Mobile menu Escape / inert',page.locator('#sidebar').evaluate('e=>e.inert'))
    page.set_viewport_size({'width':1440,'height':900});page.locator('#globalSearchTrigger').click();page.locator('#globalQuery').fill('Quantity stepper');ok('Phase 3 component search deep link',page.locator('.search-result').filter(has_text='Component · Quantity stepper').get_attribute('href')=='components.html#quantity-stepper');page.locator('#dialogClose').click()
    ok('No browser JavaScript errors',not errors)
    browser.close()
finally: server.shutdown()
print(f'\n{len(passed)} checks passed.')
