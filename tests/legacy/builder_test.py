"""Phase 5 browser tests; ATLAS_ISOLATED=1 uses inline documents with storage/download fixtures."""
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
url=f'http://127.0.0.1:{server.server_port}/'
isolated=os.getenv('ATLAS_ISOLATED')=='1'; checks=[]
def ok(label,result):
 assert result,label
 checks.append(label);print('PASS:',label,flush=True)
def inline(name,css,scripts):
 html=(ROOT/name).read_text();html=re.sub(r'<link[^>]*favicon[^>]*>','',html)
 for n in css:html=html.replace(f'<link rel="stylesheet" href="{n}">','<style>'+ (ROOT/n).read_text()+'</style>')
 for n in scripts:html=html.replace(f'<script src="{n}"></script>','<script>'+ (ROOT/n).read_text()+'</script>')
 return html
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium') or None,args=['--no-sandbox'])
  context=browser.new_context(viewport={'width':1440,'height':900},permissions=['clipboard-read','clipboard-write'],accept_downloads=True)
  page=context.new_page();errors=[]
  def load(prior=None):
   global page
   if not isolated:page.goto(url+'builder.html',wait_until='domcontentloaded',timeout=8000)
   else:
    page.close();page=context.new_page();page.evaluate('''store=>{window.__store=store;window.__session={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v}});Object.defineProperty(window,'sessionStorage',{configurable:true,value:{getItem:k=>window.__session[k]??null,setItem:(k,v)=>window.__session[k]=v,removeItem:k=>delete window.__session[k]}});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>window.__clip=v}})}''',prior or {})
    page.set_content(inline('builder.html',['styles.css','component-library.css','builder.css'],['builder-data.js','builder.js']),wait_until='domcontentloaded')
   page.set_default_timeout(5000);page.on('dialog',lambda d:d.accept());page.on('pageerror',lambda e:errors.append(str(e)))
  def q(id):return page.locator('#vb-'+id)
  def frame():return page.frame_locator('#vb-frame')
  def layers():return q('layers').locator('button').count()
  def prop(k,v):
   x=q('prop-'+k);x.fill(v);x.dispatch_event('change')
  def export(id):
   if isolated:
    page.evaluate('''()=>{window.__download=null;URL.createObjectURL=blob=>{blob.text().then(t=>window.__download=t);return 'blob:example'};HTMLAnchorElement.prototype.click=function(){}}''');q(id).click();page.wait_for_function('window.__download!==null');return page.evaluate('window.__download')
   with page.expect_download() as dl:q(id).click()
   return Path(dl.value.path()).read_text()
  load();ok('Twelve section types',q('library').locator('button').count()==12);ok('Landing starter has eight sections',layers()==8);ok('Starter hero rendered',frame().locator('h1').inner_text()=='Make something meaningful.')
  prop('title','A custom hero');ok('Heading edited',frame().locator('h1').inner_text()=='A custom hero');prop('body','Custom body copy');ok('Body edited',frame().get_by_text('Custom body copy').is_visible());prop('padding','100');ok('Spacing edited', '100px' in q('source').inner_text());q('prop-align').select_option('right');ok('Alignment edited','align-right' in q('source').inner_text());q('prop-surface').select_option('soft');ok('Background edited','surface-soft align-right' in q('source').inner_text())
  q('accent').fill('#123456');q('accent').dispatch_event('change');q('font').select_option('serif');q('maxwidth').fill('900');q('maxwidth').dispatch_event('change');q('radius').fill('20');q('radius').dispatch_event('change');q('source-type').select_option('css');css=q('source').inner_text();ok('Theme color and typeface','--accent:#123456' in css and 'Georgia, serif' in css);ok('Theme width and radius','--max:900px' in css and '--radius:20px' in css);q('source-type').select_option('html')
  page.get_by_role('button',name='Add Statistics').click();ok('Add section',layers()==9 and frame().get_by_text('The numbers at a glance').is_visible());q('duplicate').click();ok('Duplicate section',layers()==10);q('up').click();ok('Move section up',q('layers').locator('button').nth(8).get_attribute('aria-pressed')=='true');q('down').click();ok('Move section down',q('layers').locator('button').nth(9).get_attribute('aria-pressed')=='true');q('delete').click();ok('Delete section',layers()==9);q('undo').click();ok('Undo deletion',layers()==10);q('redo').click();ok('Redo deletion',layers()==9)
  # Exercise the same HTML5 drag event handlers with a real DataTransfer object.
  def drag(source,target):
   dt=page.evaluate_handle('new DataTransfer()');source.dispatch_event('dragstart',{'dataTransfer':dt});target.dispatch_event('dragover',{'dataTransfer':dt});target.dispatch_event('drop',{'dataTransfer':dt});dt.dispose()
  drag(page.get_by_role('button',name='Add Quote'),q('layers').locator('button').first);ok('Drag library block before layer',layers()==10 and 'Quote' in q('layers').locator('button').first.inner_text());drag(q('layers').locator('button').first,q('layers').locator('button').nth(3));ok('Drag reorder layer','Quote' in q('layers').locator('button').nth(2).inner_text());drag(page.get_by_role('button',name='Add Portfolio grid'),q('canvas'));ok('Drag to canvas appends',layers()==11 and 'Portfolio' in q('layers').locator('button').last.inner_text())
  q('width').select_option('375');ok('Mobile viewport',frame().locator('body').evaluate('e=>innerWidth')==375);q('width').select_option('768');ok('Tablet viewport',frame().locator('body').evaluate('e=>innerWidth')==768);q('width').select_option('1280');ok('Desktop viewport',frame().locator('body').evaluate('e=>innerWidth')==1280);q('preview-mode').check();ok('Clean preview removes outline','outline:3px solid #5d9b24' not in q('frame').get_attribute('srcdoc'));q('preview-mode').uncheck();ok('Design mode selection outline','outline:3px solid #5d9b24' in q('frame').get_attribute('srcdoc'))
  q('name').fill('Test website');q('name').dispatch_event('change');q('save').click();ok('Save project',page.get_by_role('button',name='Open Test website').is_visible());prior=page.evaluate('window.__store || {}');load(prior);page.get_by_role('button',name='Open Test website').click();ok('Saved project restored',q('name').input_value()=='Test website' and layers()==11)
  exported=export('export-html');ok('Standalone HTML excludes editor outline','<!doctype html>' in exported and 'outline:3px solid #5d9b24' not in exported);standalone=context.new_page();standalone.set_content(exported);ok('Exported website renders',standalone.get_by_text('A custom hero').is_visible());standalone.locator('summary').first.click();ok('Exported FAQ interactive',standalone.locator('details').first.get_attribute('open') is not None);ok('Demo contact cannot submit',standalone.locator('form button').is_disabled());standalone.close();ok('CSS export','--accent:#123456' in export('export-css'));payload=json.loads(export('export-json'));ok('Project JSON export',payload['format']=='frontend-atlas-builder' and len(payload['project']['sections'])==11)
  q('copy').click();page.wait_for_function('document.querySelector("#vb-status").textContent.includes("copied")');ok('Copy source',True)
  payload['project']['name']='Imported website';payload['project']['sections'][0]['title']='<img src=x onerror=alert(1)>';q('import').set_input_files({'name':'website.json','mimeType':'application/json','buffer':json.dumps(payload).encode()});page.wait_for_function('document.querySelector("#vb-name").value==="Imported website"');ok('Import JSON roundtrip',layers()==11);ok('Imported markup treated as text','&lt;img' in q('source').inner_text());bad=json.loads(json.dumps(payload));bad['project']['theme']['accent']='red;}</style><script>alert(1)</script>';q('import').set_input_files({'name':'bad.json','mimeType':'application/json','buffer':json.dumps(bad).encode()});page.wait_for_function('document.querySelector("#vb-status").textContent.includes("Import failed")');ok('Invalid CSS rejected',q('name').input_value()=='Imported website')
  q('template').select_option('blank');q('new').click();ok('Blank starter',layers()==0 and q('layer-actions').is_hidden());q('template').select_option('portfolio');q('new').click();ok('Portfolio starter',layers()==6);q('template').select_option('business');q('new').click();ok('Business starter',layers()==7);page.get_by_role('button',name='Delete Test website').click();ok('Delete saved project',page.get_by_role('button',name='Open Test website').count()==0)
  for w in [320,390,768,1024,1440]:
   page.set_viewport_size({'width':w,'height':900});q('width').select_option('1280');ok('No page overflow at '+str(w),page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
  if isolated:
   q('playground').click();handoff=page.evaluate('window.__session["atlas.v5.playground"]');ok('Playground bridge payload',json.loads(handoff)['name']=='Service business');pg=context.new_page();pg.evaluate('''raw=>{location.hash='builder-project';const store={'atlas.v5.playground':raw};Object.defineProperty(window,'sessionStorage',{configurable:true,value:{getItem:k=>store[k],removeItem:k=>delete store[k]}});Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:()=>null,setItem:()=>{}}})}''',handoff);pg.set_content(inline('playground.html',['styles.css','component-library.css','playground.css'],['components-data.js','preview-assets.js','playground-data.js','playground.js']),wait_until='domcontentloaded');ok('Playground loads builder HTML and CSS',pg.locator('#project-name').input_value()=='Service business' and '--accent:' in pg.locator('#code-css').input_value());pg.close()
  else:
   q('playground').click();page.wait_for_url('**/playground.html#builder-project');ok('Playground handoff integration',page.locator('#project-name').input_value()=='Service business' and '--accent:' in page.locator('#code-css').input_value())
  ok('No uncaught JS errors',not errors);browser.close()
 print(f'{len(checks)} checks passed. Mode: '+('isolated Chromium with fixtures' if isolated else 'HTTP integration'))
finally:server.shutdown()
