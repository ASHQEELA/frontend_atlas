"""Phase 3 browser tests. Set ATLAS_ISOLATED=1 when local navigation is blocked."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import os, shutil, re
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/components.html'
isolated=os.getenv('ATLAS_ISOLATED')=='1'
checks=[]
def ok(name,condition):
 assert condition,name
 checks.append(name);print('PASS:',name,flush=True)
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium') or None,args=['--no-sandbox'])
  context=browser.new_context(viewport={'width':1440,'height':900},permissions=['clipboard-read','clipboard-write'],reduced_motion='reduce')
  page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  def load():
   global page
   if not isolated:page.goto(url,wait_until='domcontentloaded')
   else:
    prior=page.evaluate('window.__store || {}');page.close();page=context.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
    page.evaluate('''store=>{window.__store=store;Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v}});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>window.__clip=v,readText:async()=>window.__clip}})}''',prior)
    html=(ROOT/'components.html').read_text();html=re.sub(r'<link[^>]*favicon[^>]*>', '', html)
    for n in ['styles.css','component-library.css','atlas-usability.css']:html=html.replace(f'<link rel="stylesheet" href="{n}">','<style>'+ (ROOT/n).read_text()+'</style>')
    for n in ['components-data.js','preview-assets.js','atlas-core.js','component-library.js']:html=html.replace(f'<script src="{n}"></script>','<script>'+ (ROOT/n).read_text()+'</script>')
    page.set_content(html,wait_until='domcontentloaded')
   page.wait_for_selector('.cl-tile')
  def go(id):
   page.evaluate('(id)=>location.hash=id',id);page.wait_for_function('(id)=>!document.getElementById("detail-view").hidden && location.hash==="#"+id && document.querySelector("iframe").title.includes("example")',arg=id)
   page.wait_for_function('(id)=>document.querySelector("#detail-title").textContent===ATLAS_COMPONENTS.find(x=>x.id===id).name',arg=id)
  def frame():return page.frame_locator('#component-preview')
  load();ok('120 unique documented patterns',page.evaluate('ATLAS_COMPONENTS.length===120 && new Set(ATLAS_COMPONENTS.map(x=>x.id)).size===120 && ATLAS_COMPONENTS.every(x=>x.html&&x.qa&&x.accessibility&&x.mistake)'))
  ok('12 categories of 10 patterns',page.evaluate('new Set(ATLAS_COMPONENTS.map(x=>x.category)).size===12 && [...new Set(ATLAS_COMPONENTS.map(x=>x.category))].every(c=>ATLAS_COMPONENTS.filter(x=>x.category===c).length===10)'))
  ok('120 visible catalog cards',page.locator('.cl-tile').count()==120)
  page.locator('[data-category="Commerce"]').click();ok('Category filter',page.locator('.cl-tile').count()==10)
  page.locator('#component-search').fill('quantity');ok('Combined search/category filter',page.locator('.cl-tile').count()>=1 and page.get_by_role('link',name='Quantity stepper').is_visible())
  page.locator('#component-search').fill('zzz-no-match');ok('Empty state',page.locator('#empty-state').is_visible());page.locator('#empty-reset').click();ok('Reset filters',page.locator('.cl-tile').count()==120)
  page.locator('#component-search').fill('Primary button');page.get_by_role('link',name='Primary button',exact=True).click();page.wait_for_selector('#detail-title:visible');ok('Detail deep link',page.evaluate('location.hash')=='#primary-button')
  page.locator('#save-component').click();page.locator('#study-component').click();ok('Bookmark and study state',page.locator('#save-component').get_attribute('aria-pressed')=='true' and page.locator('#study-component').get_attribute('aria-pressed')=='true')
  ok('HTML source shown','data-message' in page.locator('#component-code').inner_text());page.locator('#code-format').select_option('full');ok('Standalone includes CSS and JS',all(x in page.locator('#component-code').inner_text() for x in ['<!doctype html>','<style>','<script>','Save changes']))
  page.locator('#copy-source').click();page.wait_for_function('document.querySelector("#copy-status").textContent!==""');ok('Copy code '+('(clipboard mocked)' if isolated else ''),'Copied' in page.locator('#copy-status').inner_text())
  if isolated:
   page.evaluate('''()=>{URL.createObjectURL=blob=>{blob.text().then(t=>window.__download=t);return 'blob:example'};HTMLAnchorElement.prototype.click=function(){}}''');page.locator('#download-example').click();page.wait_for_function('window.__download?.includes("Save changes")');ok('Standalone download payload (download mocked)',True)
  else:
   with page.expect_download() as dl:page.locator('#download-example').click()
   ok('Standalone download','Save changes' in Path(dl.value.path()).read_text())
  ok('Preview sandbox isolated from parent origin', 'allow-same-origin' not in page.locator('#component-preview').get_attribute('sandbox'))
  frame().get_by_role('button',name='Save changes').click();ok('Live button behavior',frame().locator('[data-status]').inner_text()=='Changes saved.')
  page.locator('#reset-preview').click();frame().get_by_role('button',name='Save changes').wait_for();ok('Preview reset',frame().locator('[data-status]').inner_text()=='')
  page.locator('#preview-width').select_option('320px');page.wait_for_function('document.querySelector("#component-preview").style.width==="320px"');page.wait_for_timeout(120);print('Preview dimensions:',page.locator('#component-preview').evaluate('e=>({w:e.getBoundingClientRect().width,parent:e.parentElement.clientWidth,style:e.style.width,inner:innerWidth,computed:getComputedStyle(e).width})'),flush=True);ok('Preview width control',page.locator('#component-preview').evaluate('e=>{const w=e.getBoundingClientRect().width;const available=e.parentElement.clientWidth-16;return w>0 && Math.abs(w-Math.min(320,available))<=2}'))
  go('modal-dialog');frame().get_by_role('button',name='Open dialog').click();ok('Modal opens',frame().locator('dialog').is_visible());frame().get_by_role('button',name='Close').click();ok('Modal closes',not frame().locator('dialog').is_visible())
  go('form-validation');frame().get_by_role('button',name='Submit').click();ok('Invalid native form',frame().locator('#user').evaluate('e=>!e.validity.valid'));frame().locator('#user').fill('atlas');frame().get_by_role('button',name='Submit').click();ok('Valid native form', 'accepted locally' in frame().locator('[data-status]').inner_text())
  go('quantity-stepper');frame().get_by_role('button',name='Increase quantity').click();ok('Quantity increment',frame().locator('#count').input_value()=='2');frame().get_by_role('button',name='Decrease quantity').click();frame().get_by_role('button',name='Decrease quantity').click();ok('Quantity lower bound',frame().locator('#count').input_value()=='1')
  go('search-field');frame().locator('#query').fill('forms');ok('Preview search behavior',frame().locator('[data-filter-count]').inner_text()=='1 matches')
  go('bulk-selection');frame().get_by_text('Atlas',exact=True).click();ok('Bulk selection count',frame().locator('[data-selection-count]').inner_text()=='1 selected')
  go('theme-switch');frame().get_by_role('button',name='Dark appearance').click();ok('Theme toggle',frame().locator('body').get_attribute('class')=='dark')
  go('character-counter');frame().locator('#bio').fill('abc');ok('Character counter',frame().locator('#remaining').inner_text()=='77 characters remaining')
  go('drag-and-drop-alternative');frame().get_by_role('button',name='Move Design up').click();ok('Keyboard reorder alternative',frame().locator('[data-reorder] li').first.inner_text().startswith('Design'))
  go('tabs');frame().get_by_role('tab',name='Summary').focus();frame().get_by_role('tab',name='Summary').press('ArrowRight');ok('Tab keyboard navigation',frame().get_by_role('tab',name='Activity').get_attribute('aria-selected')=='true' and frame().get_by_role('tabpanel',name='Activity').is_visible())
  go('kanban-board');frame().locator('#stage').select_option('done');ok('Kanban task moves to selected column',frame().locator('[data-stage=done] [data-task]').count()==1)
  # All previews render in a real isolated browser frame; examples do not perform remote actions.
  ids=page.evaluate('ATLAS_COMPONENTS.map(x=>x.id)');rendered=0
  for id in ids:
   go(id)
   expected=page.evaluate('(id)=>ATLAS_COMPONENTS.find(x=>x.id===id).name+" — Frontend Atlas demo"',id)
   frame().locator('head title').wait_for(state='attached'); frame().locator('body').wait_for(state='attached')
   # Wait for srcdoc navigation to finish even when successive frames reuse the same selectors.
   for attempt in range(60):
    if frame().locator('body').evaluate('e=>e.ownerDocument.title')==expected:break
    page.wait_for_timeout(50)
   else:raise AssertionError(f'Preview title mismatch: {id}, {frame().locator("body").evaluate("e=>e.ownerDocument.title")}')
   assert frame().locator('body').evaluate('e=>[...e.children].some(c=>c.tagName!=="SCRIPT")'),id
   rendered+=1
  ok('All 120 isolated example documents render',rendered==120)
  load();page.locator('#component-status').select_option('saved');ok('Bookmark persists '+('(storage mocked)' if isolated else ''),page.locator('.cl-tile').count()==1 and 'Primary button' in page.locator('.cl-tile').inner_text());page.locator('#component-status').select_option('studied');ok('Study progress persists',page.locator('.cl-tile').count()==1 and page.locator('#learned-count').inner_text()=='1 / 120')
  page.locator('#reset-filters').click()
  for width in [320,390,768,1024,1440]:
   page.set_viewport_size({'width':width,'height':900});page.wait_for_timeout(70);ok(f'Catalog no overflow at {width}px',page.evaluate('document.documentElement.scrollWidth-innerWidth')<=1)
  go('text-field')
  for width in [320,390,768,1024,1440]:
   page.set_viewport_size({'width':width,'height':900});page.wait_for_timeout(70);ok(f'Detail no overflow at {width}px',page.evaluate('document.documentElement.scrollWidth-innerWidth')<=1)
  ok('No uncaught browser JavaScript errors',not errors)
  browser.close()
finally:server.shutdown()
print(f'\n{len(checks)} checks passed.')
