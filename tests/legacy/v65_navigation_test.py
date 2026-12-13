"""Browser navigation integration with the actual static files served by intercepted HTTP routes."""
from pathlib import Path
from urllib.parse import urlsplit,unquote
import mimetypes,shutil
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1];count=0
def ok(name,condition):
 global count
 assert condition,name
 count+=1; print('PASS:',name,flush=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox']);ctx=b.new_context(reduced_motion='reduce');page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(route):
  url=urlsplit(route.request.url)
  if url.netloc!='atlas.test':return route.abort()
  target=(R/unquote(url.path.lstrip('/') or 'index.html')).resolve()
  if not target.is_relative_to(R) or not target.is_file():return route.fulfill(status=404,body='Not found')
  route.fulfill(status=200,body=target.read_bytes(),content_type=mimetypes.guess_type(target)[0] or 'application/octet-stream')
 ctx.route('**/*',serve)
 def load(name):page.goto('http://atlas.test/'+name,wait_until='domcontentloaded',timeout=10000)
 load('index.html');page.get_by_role('link',name='Start learning').click();page.wait_for_url('**/start.html');ok('Home to start hub',page.locator('h1').inner_text()=='What would you like to do?')
 page.locator('.atlas-nav summary').filter(has_text='Design').click();page.locator('.atlas-nav').get_by_role('link',name='Component library').click();page.wait_for_url('**/components.html');page.locator('#component-search').fill('Primary button');page.get_by_role('link',name='Primary button',exact=True).click();page.locator('#study-component').click();ok('Hub to component and study',page.locator('#study-component').get_attribute('aria-pressed')=='true');page.locator('.atlas-nav').get_by_role('link',name='Start here').click();page.wait_for_url('**/start.html');ok('Cross-page progress uses same origin','1 of 120 components studied' in page.locator('#hub-progress').inner_text())
 page.locator('#hub-query').fill('passkeys');page.locator('#hub-results').get_by_role('link',name='Passkeys and account recovery').click();page.wait_for_url('**/lesson-passkeys-and-account-recovery.html');ok('Hub to lesson',page.locator('h1').inner_text()=='Passkeys and account recovery');page.locator('.lesson-toc').get_by_role('link',name='Knowledge check').click();ok('Lesson contents anchor',page.evaluate('location.hash.startsWith("#lesson-section-")'))
 pages=['start.html','curriculum.html','lessons.html','lesson-passkeys-and-account-recovery.html','components.html','architecture.html','motion.html','motion-studio.html','playground.html','builder.html','design-system.html','principles.html','design-review.html','security.html','security-labs.html']
 for name in pages:
  load(name)
  for width in (320,768,1440):
   page.set_viewport_size({'width':width,'height':900});page.wait_for_timeout(40);ok(f'{name} {width}px nav and page fit',page.evaluate('document.documentElement.scrollWidth<=innerWidth+1 && !!document.querySelector(".atlas-nav")'))
 ok('No uncaught JS errors',not errors);b.close()
print(f'{count} checks passed.')
