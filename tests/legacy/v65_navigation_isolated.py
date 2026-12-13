"""Responsive and navigation-control coverage in Chromium when HTTP navigation is blocked."""
from pathlib import Path
import re,shutil
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1];count=0;failures=[]
def ok(name,condition):
 global count
 if not condition:failures.append(name); print('FAIL:',name,flush=True)
 else:count+=1; print('PASS:',name,flush=True)
def inline(name):
 s=(R/name).read_text();s=re.sub(r'<link[^>]*>',lambda m:'<style>'+ (R/re.search(r'href="([^"]+\.css)"',m[0])[1]).read_text()+'</style>' if re.search(r'href="([^"]+\.css)"',m[0]) and (R/re.search(r'href="([^"]+\.css)"',m[0])[1]).is_file() else '',s)
 return re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (R/m[1]).read_text()+'</script>',s)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox']);page=b.new_page(reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def load(name):
  page.goto('about:blank');page.evaluate('''()=>{const store={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]}});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{}}})}''');page.set_content(inline(name),wait_until='domcontentloaded')
 load('start.html');page.set_viewport_size({'width':1440,'height':900});nav=page.locator('.atlas-nav');nav.get_by_text('Design',exact=True).click();ok('Menu opens',nav.get_by_role('link',name='Component library').is_visible());nav.get_by_text('Design',exact=True).press('Escape');ok('Escape closes menu',not nav.get_by_role('link',name='Component library').is_visible());nav.get_by_text('Design',exact=True).click();nav.get_by_text('Build',exact=True).click();ok('Only one group open',nav.locator('details[open]').count()==1);page.locator('h1').click();ok('Outside click closes menu',nav.locator('details[open]').count()==0)
 pages=['start.html','curriculum.html','lessons.html','lesson-passkeys-and-account-recovery.html','components.html','architecture.html','motion.html','motion-studio.html','playground.html','builder.html','design-system.html','principles.html','design-review.html','security.html','security-labs.html']
 for name in pages:
  load(name)
  for w in (320,768,1440):
   page.set_viewport_size({'width':w,'height':900});page.wait_for_timeout(80);ok(f'{name} width {w}',page.evaluate('document.documentElement.scrollWidth<=innerWidth+1 && !!document.querySelector(".atlas-nav")'))
  if name=='lesson-passkeys-and-account-recovery.html':
   page.locator('.lesson-toc').get_by_role('link',name='Knowledge check').click();ok('Lesson contents anchor',page.evaluate('location.hash.startsWith("#lesson-section-")'))
 ok('No uncaught JS errors',not errors);print('Errors:',errors,flush=True);b.close()
print(f'{count} checks passed; {len(failures)} failed.')
assert not failures,failures
