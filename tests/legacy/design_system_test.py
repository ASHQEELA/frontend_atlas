"""Phase 6 browser checks: ATLAS_ISOLATED=1 uses inline documents with storage/download fixtures."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import os,shutil,json,re
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT)));Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/';isolated=os.getenv('ATLAS_ISOLATED')=='1';checks=[]
def ok(label,value):
 assert value,label
 checks.append(label);print('PASS:',label,flush=True)
def inline(name,css,js):
 h=(ROOT/name).read_text();h=re.sub(r'<link[^>]*favicon[^>]*>','',h)
 for f in css:h=h.replace(f'<link rel="stylesheet" href="{f}">','<style>'+ (ROOT/f).read_text()+'</style>')
 for f in js:h=h.replace(f'<script src="{f}"></script>','<script>'+ (ROOT/f).read_text()+'</script>')
 return h
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium') or None,args=['--no-sandbox']);ctx=b.new_context(viewport={'width':1440,'height':900},permissions=['clipboard-read','clipboard-write'],accept_downloads=True);errors=[]
  def load(name='design-system.html',store=None,session=None,hash=''):
   page=ctx.new_page();page.set_default_timeout(6000);page.on('dialog',lambda d:d.accept());page.on('pageerror',lambda e:errors.append(str(e)))
   if not isolated:page.goto(url+name+hash,wait_until='domcontentloaded',timeout=8000)
   else:
    page.evaluate('''([store,session,hash])=>{if(hash)location.hash=hash;window.__store=store;window.__session=session;const fixture=o=>({getItem:k=>o[k]??null,setItem:(k,v)=>o[k]=v,removeItem:k=>delete o[k]});Object.defineProperty(window,'localStorage',{configurable:true,value:fixture(store)});Object.defineProperty(window,'sessionStorage',{configurable:true,value:fixture(session)});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>window.__clip=v}});window.__download=null;URL.createObjectURL=blob=>{blob.text().then(t=>window.__download=t);return 'blob:fixture'};HTMLAnchorElement.prototype.click=function(){}}''',[store or {},session or {},hash]);css=['styles.css','component-library.css'];js=[]
    if name=='design-system.html':css+=['design-system.css'];js=['design-system-data.js','design-system.js']
    elif name=='builder.html':css+=['builder.css'];js=['builder-data.js','builder.js']
    elif name=='playground.html':css+=['playground.css'];js=['components-data.js','preview-assets.js','playground-data.js','playground.js']
    page.set_content(inline(name,css,js),wait_until='domcontentloaded')
   return page
  page=load();q=lambda k:page.locator('#ds-'+k);frame=lambda:page.frame_locator('#ds-frame')
  def setv(k,v,event='change'):q(k).fill(v);q(k).dispatch_event(event)
  def export(k):
   if isolated:
    page.evaluate('window.__download=null');q(k).click();page.wait_for_function('window.__download!==null');return page.evaluate('window.__download')
   with page.expect_download() as d:q(k).click()
   return Path(d.value.path()).read_text()
  ok('Eleven brand shades',q('swatches').locator('button').count()==11);ok('Eight semantic roles',q('semantic').locator('button').count()==8);ok('Nine typography tokens',q('type').locator('div').count()==9);ok('Thirteen spacing tokens',q('spacing').locator('div').count()==13);ok('Seven role checks',q('audit').locator('tr').count()==7);ok('Preview renders',frame().locator('h1').inner_text()=='Design with a system.')
  frame().locator('#demo-action').click();ok('Primary preview button works',frame().locator('#demo-status').inner_text()=='Primary action selected.');frame().locator('#demo-secondary').click();ok('Secondary preview button works',frame().locator('#demo-status').inner_text()=='Secondary action selected.');frame().locator('#theme-toggle').click();ok('Preview theme toggle',frame().locator('html').get_attribute('data-theme')=='dark')
  q('dark').click();ok('Dark editing mode',q('dark').get_attribute('aria-pressed')=='true' and frame().locator('html').get_attribute('data-theme')=='dark');setv('role-bg','#112233','input');ok('Dark role edited',frame().locator('body').evaluate('e=>getComputedStyle(e).backgroundColor')=='rgb(17, 34, 51)');q('light').click();ok('Light role remains independent',q('role-bg').input_value()!='#112233');q('dark').click();ok('Dark role retained',q('role-bg').input_value()=='#112233')
  setv('seed','#ff0000','input');q('generate').click();ok('Seed generation updates accent',q('role-accent').input_value()=='#ff7a7a');q('preset').select_option('ocean');q('load-preset').click();ok('Preset applied',q('seed').input_value()=='#235cb0');setv('base','20');q('ratio').select_option('1.5');ok('Scale recalculated','lg · 30px' in q('type').inner_text());setv('space','8');ok('Spacing recalculated','24 · 192px' in q('spacing').inner_text());setv('radius','20');setv('border','2');q('elevation').select_option('4');ok('Shape controls updated','20px radius · 2px border · elevation 4' in q('shape').inner_text());setv('base','99');ok('Invalid range rejected',q('base').input_value()=='20')
  setv('fg','#000000','input');setv('bg','#ffffff','input');ok('Contrast max 21:1','21.00:1' in q('custom-result').inner_text());q('swap').click();ok('Swap contrast colors',q('fg').input_value()=='#ffffff');setv('fg','#777777','input');setv('bg','#ffffff','input');ok('4.48 fails AA normal','AA normal fail' in q('custom-result').inner_text());setv('role-ink',q('role-bg').input_value(),'input');ok('Role failures displayed',q('audit').get_by_text('Fail',exact=True).count()>0)
  q('width').select_option('320');ok('Mobile canvas 320',frame().locator('body').evaluate('e=>innerWidth')==320);q('width').select_option('768');frame().locator('body').evaluate('e=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');ok('Tablet canvas 768',frame().locator('body').evaluate('e=>innerWidth')==768);q('width').select_option('fit');setv('name','Studio test');q('save').click();ok('Save design project',page.get_by_role('button',name='Open Studio test').is_visible());store=page.evaluate('window.__store||{}');page.close();page=load(store=store);page.get_by_role('button',name='Open Studio test').click();ok('Saved design restored',q('base').input_value()=='20' and q('name').input_value()=='Studio test')
  css=export('download');ok('CSS download contains both themes','--atlas-font-base: 20px' in css and 'data-theme="dark"' in css);q('format').select_option('json');tokens=json.loads(export('download'));ok('JSON tokens exported',tokens['semantic']['dark']['color-text']==tokens['semantic']['dark']['color-background']);q('format').select_option('tailwind');ok('Tailwind config export','module.exports' in export('download'));q('copy').click();page.wait_for_function('document.querySelector("#ds-status").textContent.includes("Copied")');ok('Copy code',True)
  data=json.loads(export('export-project'));data['project']['name']='Imported';q('import').set_input_files({'name':'design.json','mimeType':'application/json','buffer':json.dumps(data).encode()});page.wait_for_function('document.querySelector("#ds-name").value==="Imported"');ok('Editable project import',q('space').input_value()=='8');data['project']['seed']='red;};';q('import').set_input_files({'name':'bad.json','mimeType':'application/json','buffer':json.dumps(data).encode()});page.wait_for_function('document.querySelector("#ds-status").textContent.includes("Import failed")');ok('Unsafe token input rejected',q('name').input_value()=='Imported')
  for w in [320,390,768,1024,1440]:
   page.set_viewport_size({'width':w,'height':900});q('width').select_option('1200');ok('No outer overflow at '+str(w),page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
  q('dark').click();q('builder').click()
  if isolated:
   hand=page.evaluate('window.__session["atlas.v6.builder"]');ok('Builder bridge created',json.loads(hand)['theme']['bg']=='#111d30');bp=load('builder.html',session={'atlas.v6.builder':hand})
  else:page.wait_for_url('**/builder.html#design-system');bp=page
  bp.locator('#vb-apply-design').click();ok('Builder theme applied',bp.locator('#vb-bg').input_value()=='#111d30');ok('Builder sections preserved',bp.locator('#vb-layers button').count()==8);bp.locator('#vb-undo').click();ok('Builder theme undo',bp.locator('#vb-bg').input_value()=='#ffffff');ok('Handoff consumed',bp.locator('#vb-apply-design').is_hidden());bp.close()
  if not isolated:page=load()
  q('playground').click()
  if isolated:
   hand=page.evaluate('window.__session["atlas.v6.playground"]');ok('Playground bridge full CSS', '--atlas-brand-500' in json.loads(hand)['css']);pg=load('playground.html',session={'atlas.v6.playground':hand},hash='#design-system')
  else:page.wait_for_url('**/playground.html#design-system');pg=page
  ok('Playground receives sample HTML and CSS','Design with a system.' in pg.locator('#code-html').input_value() and '--atlas-brand-500' in pg.locator('#code-css').input_value());ok('Playground demo executes',pg.frame_locator('#live-preview').locator('h1').inner_text()=='Design with a system.');ok('No uncaught browser errors',not errors);b.close()
 print(f'{len(checks)} checks passed. Mode: '+('isolated Chromium with fixtures' if isolated else 'HTTP integration'))
finally:server.shutdown()
