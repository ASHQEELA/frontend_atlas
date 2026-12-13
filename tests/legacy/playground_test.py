"""Phase 4 Chromium tests. Set ATLAS_ISOLATED=1 for restricted environments."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import os, shutil, re, json
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/playground.html'
isolated=os.getenv('ATLAS_ISOLATED')=='1'; checks=[]
def ok(label,result):
 assert result,label
 checks.append(label);print('PASS:',label,flush=True)
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium') or None,args=['--no-sandbox'])
  context=browser.new_context(viewport={'width':1440,'height':900},permissions=['clipboard-read','clipboard-write'],accept_downloads=True)
  page=context.new_page()
  def load(hash='',prior=None):
   global page
   if not isolated:page.goto(url+hash,wait_until='domcontentloaded',timeout=8000)
   else:
    page.close();page=context.new_page()
    page.evaluate('''({store,hash})=>{location.hash=hash;window.__store=store;Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v}});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>window.__clip=v}})}''',{'store':prior or {},'hash':hash})
    html=(ROOT/'playground.html').read_text();html=re.sub(r'<link[^>]*favicon[^>]*>','',html)
    for n in ['styles.css','component-library.css','playground.css']:html=html.replace(f'<link rel="stylesheet" href="{n}">','<style>'+ (ROOT/n).read_text()+'</style>')
    for n in ['components-data.js','preview-assets.js','playground-data.js','playground.js']:html=html.replace(f'<script src="{n}"></script>','<script>'+ (ROOT/n).read_text()+'</script>')
    page.set_content(html,wait_until='domcontentloaded')
   page.set_default_timeout(5000);page.on('dialog',lambda d:d.accept());page.wait_for_function('document.querySelector("#preview-state").textContent==="Ready"')
  def frame():return page.frame_locator('#live-preview')
  def run():
   page.locator('#run').click();page.wait_for_function('document.querySelector("#preview-state").textContent==="Ready"')
  def edit(lang,text):
   page.locator('#tab-'+lang).click();page.locator('#code-'+lang).fill(text)
  def console(text):page.wait_for_function('(t)=>document.querySelector("#console-output").textContent.includes(t)',arg=text)
  load();ok('123 selectable templates',page.locator('#template option').count()==123)
  ok('Default counter rendered',frame().locator('#count').inner_text()=='0')
  frame().get_by_role('button',name='Increase').click();ok('Counter interaction',frame().locator('#count').inner_text()=='1');console('Count: 1');ok('Console bridge captures logs',True)
  ok('Sandbox excludes same-origin privileges',page.locator('#live-preview').get_attribute('sandbox')=='allow-scripts')
  page.locator('#tab-html').focus();page.keyboard.press('ArrowRight');ok('Keyboard tab navigation',page.locator('#tab-css').get_attribute('aria-selected')=='true')
  edit('html','<h1 id="hello">Phase four</h1>');edit('css','h1 { color: rgb(10, 20, 30); }');edit('js','console.warn("test warning"); document.querySelector("#hello").dataset.ready="yes";');run()
  ok('HTML edited',frame().locator('#hello').inner_text()=='Phase four');ok('CSS edited',frame().locator('#hello').evaluate('e=>getComputedStyle(e).color')=='rgb(10, 20, 30)');ok('JS edited',frame().locator('#hello').get_attribute('data-ready')=='yes');console('test warning');ok('Warning reported',True)
  page.locator('#console-filter').select_option('error');ok('Console severity filter',page.locator('#console-output').inner_text()=='');page.locator('#console-filter').select_option('all')
  edit('js','throw new Error("intentional failure");');run();console('intentional failure');ok('Runtime error captured',True)
  edit('js','const broken = ;');run();console('Unexpected token');ok('Syntax error captured',True)
  edit('js','Promise.reject(new Error("async failure"));');run();console('async failure');ok('Unhandled promise captured',True)
  edit('js','try { parent.document.body; } catch(e) { console.log(e.name); } fetch("https://example.com/").catch(()=>console.log("network blocked"));');run();console('network blocked');ok('Parent DOM access blocked','SecurityError' in page.locator('#console-output').inner_text());ok('External fetch blocked',True)
  page.evaluate('window.postMessage({kind:"atlas-playground",token:"fake",level:"error",text:"forged"},"*")');page.wait_for_timeout(100);ok('Unrelated messages ignored','forged' not in page.locator('#console-output').inner_text())
  for w in ['375','768','1280']:
   page.locator('#viewport').select_option(w);ok('Exact viewport '+w,frame().locator('body').evaluate('e=>innerWidth')==int(w))
  page.locator('#viewport').select_option('custom');page.locator('#custom-width').fill('500');ok('Custom viewport',frame().locator('body').evaluate('e=>innerWidth')==500)
  page.locator('#viewport').select_option('fit');page.locator('#auto-run').check();edit('html','<h2 id="auto">Automatic</h2>');frame().locator('#auto').wait_for();ok('Debounced auto-run',True);page.locator('#auto-run').uncheck()
  page.locator('#stop').click();ok('Stop preview',page.locator('#preview-state').inner_text()=='Stopped');run();page.locator('#clear-console').click();ok('Console clear',page.locator('#console-count').inner_text()=='0')
  page.locator('#project-name').fill('Test experiment');edit('js','console.log("saved code");');page.locator('#save').click();ok('Save experiment',page.get_by_role('button',name='Open Test experiment').is_visible())
  page.locator('#copy-editor').click();page.wait_for_function('document.querySelector("#pg-status").textContent.includes("Copied")');ok('Copy active source',True)
  prior=page.evaluate('window.__store || {}');load(prior=prior);page.get_by_role('button',name='Open Test experiment').click();ok('Saved experiment restored',page.locator('#code-js').input_value()=='console.log("saved code");')
  if isolated:
   page.evaluate('''()=>{URL.createObjectURL=blob=>{blob.text().then(t=>window.__download=t);return 'blob:example'};HTMLAnchorElement.prototype.click=function(){}}''')
   page.locator('#export-project').click();page.wait_for_function('window.__download?.includes("frontend-atlas-playground")');project=json.loads(page.evaluate('window.__download'));ok('JSON export payload (mocked)',project['js']=='console.log("saved code");')
   page.locator('#download').click();page.wait_for_function('window.__download?.startsWith("<!doctype html>")');exported=page.evaluate('window.__download');ok('HTML export payload (mocked)','saved code' in exported)
  else:
   with page.expect_download() as dl:page.locator('#export-project').click()
   project=json.loads(Path(dl.value.path()).read_text());ok('JSON export',project['js']=='console.log("saved code");')
   with page.expect_download() as dl:page.locator('#download').click()
   exported=Path(dl.value.path()).read_text();ok('HTML export','saved code' in exported)
  standalone=context.new_page();standalone.set_content(exported);ok('Exported HTML renders',standalone.locator('#auto').inner_text()=='Automatic');standalone.close()
  project['name']='Imported example';project['html']='<h1 id="imported">Imported</h1>'
  page.locator('#import-project').set_input_files({'name':'project.json','mimeType':'application/json','buffer':json.dumps(project).encode()});frame().locator('#imported').wait_for();ok('Import project roundtrip',page.locator('#project-name').input_value()=='Imported example')
  page.locator('#import-project').set_input_files({'name':'bad.json','mimeType':'application/json','buffer':b'{bad'});page.wait_for_function('document.querySelector("#pg-status").textContent.includes("Import failed")');ok('Malformed import rejected',True)
  edit('html','<h1>Changed</h1>');page.locator('#reset').click();frame().locator('#imported').wait_for();ok('Reset restores baseline',True)
  page.get_by_role('button',name='Delete Test experiment').click();ok('Delete saved project',page.get_by_role('button',name='Open Test experiment').count()==0)
  page.locator('#focus-mode').click();ok('Focus mode',page.locator('body').evaluate('e=>e.classList.contains("pg-focus")'));page.locator('#focus-mode').click()
  page.locator('#framework-choice').select_option('tailwind');ok('Tailwind reference','sm:grid-cols-2' in page.locator('#framework-code').inner_text());page.locator('#load-equivalent').click();frame().locator('.grid').wait_for();ok('Runnable equivalent',True)
  page.locator('#viewport').select_option('375');frame().locator('.grid').evaluate('e=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');ok('Responsive grid mobile',frame().locator('.grid').evaluate('e=>getComputedStyle(e).gridTemplateColumns.split(" ").length')==1);page.locator('#viewport').select_option('1280');frame().locator('.grid').evaluate('e=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');ok('Responsive grid desktop',frame().locator('.grid').evaluate('e=>getComputedStyle(e).gridTemplateColumns.split(" ").length')==3)
  prior=page.evaluate('window.__store || {}');load('#modal-dialog',prior);ok('Component deep link imports actual source',page.locator('#template').input_value()=='component:modal-dialog');frame().get_by_role('button',name='Open dialog').click();ok('Imported component behavior works',frame().locator('dialog').is_visible())
  for w in [320,390,768,1024,1440]:
   page.set_viewport_size({'width':w,'height':900});page.locator('#viewport').select_option('1280');ok('No page overflow at '+str(w),page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
  browser.close()
 print(f'{len(checks)} checks passed. Mode: '+('isolated Chromium with fixtures' if isolated else 'HTTP integration'))
finally:server.shutdown()
