from pathlib import Path
import json,re,os,shutil,subprocess,sys, time
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1]; checks=[]
def ok(name,condition):
 assert condition,name
 checks.append(name);print('PASS:',name,flush=True)
def inline():
 s=(R/'architecture.html').read_text();s=re.sub(r'<link rel="icon"[^>]*>','',s)
 s=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+(R/m[1]).read_text()+'</style>',s)
 return re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+(R/m[1]).read_text()+'</script>',s)
D=json.loads((R/'data/architecture.json').read_text());ok('15 distinct lab records',len(D)==len({d['id'] for d in D})==15)
for d in D:
 assert (R/f'lesson-{d["lesson"]}.html').exists()
 assert f'architecture.html#{d["id"]}' in (R/f'lesson-{d["lesson"]}.html').read_text()
ok('All 15 related lesson links are reciprocal',True)
server=subprocess.Popen([sys.executable,'-m','http.server','8763','--bind','127.0.0.1'],cwd=R,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(.3)
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium'),args=['--no-sandbox']);ctx=b.new_context(viewport={'width':1440,'height':900});pg=ctx.new_page();pg.set_default_timeout(2500);errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));mode='HTTP'
  try:
   pg.goto('http://127.0.0.1:8763/architecture.html',timeout=3000);pg.locator('#atomic [data-next]:enabled').wait_for()
  except Exception:
   mode='isolated Chromium (storage fixture)';pg.close();pg=ctx.new_page();pg.set_default_timeout(2500);pg.on('pageerror',lambda e:errors.append(str(e)));pg.evaluate('''()=>{window.store={};Object.defineProperty(window,'localStorage',{value:{getItem:k=>window.store[k]??null,setItem:(k,v)=>window.store[k]=v}})}''');pg.set_content(inline());pg.locator('#atomic [data-next]:enabled').wait_for()
  print('Mode:',mode,flush=True)
  def q(s):return pg.locator(s)
  def lab(id):
   pg.evaluate('(id)=>location.hash=id',id);q('#'+id).wait_for(state='visible');pg.wait_for_timeout(30);return q('#'+id)
  for d in D:
   l=lab(d['id']);ok(d['id']+' selected and step active',l.locator('[aria-current=step]').count()==1)
   l.locator('[data-next]').click();ok(d['id']+' next step', 'Step 2 of' in l.locator('.step-result').inner_text());l.locator('[data-reset]').click();ok(d['id']+' reset', 'Step 1 of' in l.locator('.step-result').inner_text())
   f=l.locator('.arch-quiz');f.locator('input[value="'+f.get_attribute('data-correct')+'"]').check();f.locator('button').click();ok(d['id']+' quiz','Correct.' in f.locator('[role=status]').inner_text())
  lab('box');q('#box-sizing').select_option('border-box');ok('Border box dimensions', 'content 132px · border box 180px · outer 196px' in q('#box-result').inner_text());ok('Real border-box width',abs(q('#box-inner').evaluate('(e)=>e.getBoundingClientRect().width')-180)<1);q('#box-sizing').select_option('content-box');ok('Content box width',abs(q('#box-inner').evaluate('(e)=>e.getBoundingClientRect().width')-228)<1)
  lab('grid');q('#grid-mode').select_option('grid');ok('Grid uses real CSS grid',q('#grid-demo').evaluate('(e)=>getComputedStyle(e).display')=='grid');q('#grid-count').select_option('7');ok('Grid item count',q('#grid-demo .layout-tile').count()==7);q('#grid-mode').select_option('flex');ok('Flex uses real CSS flexbox',q('#grid-demo').evaluate('(e)=>getComputedStyle(e).display')=='flex')
  lab('responsive');q('#responsive-width').fill('240');ok('Narrow layout one track','1 shared column' in q('#responsive-result').inner_text());q('#responsive-width').fill('720');ok('Wide layout three tracks','3 shared column' in q('#responsive-result').inner_text())
  lab('data-flow');q('#cart-add').click();q('#cart-add').click();ok('Cart derived state',q('#cart-badge').inner_text()=='2' and q('#cart-total').inner_text()=='$24');q('#cart-remove').click();q('#cart-remove').click();ok('Cart cannot go below zero',q('#cart-remove').is_disabled())
  lab('state');q('#state-scenario').select_option('3');q('#state-owner').select_option('3');q('#state-check').click();ok('Correct state owner','Correct.' in q('#state-result').inner_text());q('#state-owner').select_option('0');q('#state-check').click();ok('Incorrect state owner feedback','Try another' in q('#state-result').inner_text())
  lab('tokens');q('#token-theme').select_option('dark');q('#token-color').select_option('ocean');ok('Token role mapping',q('#token-value').inner_text()=='#a6c8ff' and q('#token-button').evaluate('(e)=>getComputedStyle(e).backgroundColor')=='rgb(166, 200, 255)')
  lab('focus');q('#focus-open').click();ok('Modal focus initial',q('#focus-option').evaluate('(e)=>document.activeElement===e'));pg.keyboard.press('Escape');q('#focus-dialog').wait_for(state='hidden');pg.wait_for_timeout(50);ok('Escape restores focus',q('#focus-open').evaluate('(e)=>document.activeElement===e'))
  lab('waterfall');ok('Default synthetic duration','620 ms' in q('#water-result').inner_text());q('#water-early').check();ok('Early discovery changes timeline','440 ms' in q('#water-result').inner_text());q('#water-network').select_option('3');ok('Slow network multiplier','1320 ms' in q('#water-result').inner_text())
  lab('testing');q('#test-unit').fill('20');ok('Test allocation changes total','28 example checks' in q('#test-result').inner_text())
  lab('ia');q('#ia-task').select_option('returns');ok('IA path follows task','Help → Returns policy' in q('#ia-result').inner_text())
  def finish(id,control,value):
   l=lab(id);q('#'+control).select_option(value);n=l.locator('[data-next]');i=0
   while n.is_enabled() and i<20:n.click();i+=1
   return l.locator('.step-result').inner_text()
  ok('Failed required checks stop release','no build promotion' in finish('cicd','ci-scenario','checks'));ok('Health regression leads to rollback','known-good version' in finish('cicd','ci-scenario','health'));ok('API cancelled ignores stale completion','Ignore stale completion' in finish('api','api-scenario','cancel'));ok('API retry reaches new success','Render fresh results' in finish('api','api-scenario','retry'));ok('API HTTP error stays error','do not render success' in finish('api','api-scenario','error'));ok('Rejected sign-in does not issue session','verified recovery' in finish('auth','auth-scenario','invalid'));ok('Expired session requires recovery','verified sign-in' in finish('auth','auth-scenario','expired'));ok('Rendering optimized path qualified','real work depends' in finish('rendering','render-scenario','transform'))
  lab('atomic').locator('[data-complete]').click();ok('Progress persisted', '1 / 15' in q('#arch-progress').inner_text() and 'atomic' in pg.evaluate('localStorage.getItem("atlas.architecture.v63")'))
  if mode=='HTTP':pg.reload()
  else:pg.set_content(inline())
  ok('Progress restored','1 / 15' in q('#arch-progress').inner_text())
  q('#arch-search').fill('waterfall');ok('Search filters labs',q('[data-lab-link]:visible').count()==1);q('#arch-search').fill('');q('#arch-group').select_option('Quality & delivery');ok('Discipline filter',q('[data-lab-link]:visible').count()==4);q('#arch-group').select_option('all')
  for w in [320,390,768,1440]:
   pg.set_viewport_size({'width':w,'height':900})
   for d in D:
    lab(d['id']);ok(f'{d["id"]} {w}px no page overflow',pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
  ok('No uncaught browser errors',not errors)
  if mode=='HTTP':
   nojs=b.new_context(java_script_enabled=False).new_page();nojs.goto('http://127.0.0.1:8763/architecture.html');ok('No-JS core lessons readable',nojs.locator('.arch-lab:visible').count()==15)
  else:
   nojs=b.new_context(java_script_enabled=False).new_page();nojs.set_content(inline());ok('No-JS core lessons readable',nojs.locator('.arch-lab:visible').count()==15)
  b.close()
finally:server.terminate()
print(f'{len(checks)} checks passed.',flush=True)
