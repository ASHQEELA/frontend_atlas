"""End-to-end checks on the nested layout, with real HTTP or intercepted HTTP fallback.
Use --intercept only if local browser HTTP is prohibited by the environment.
"""
import argparse,json,mimetypes,shutil,sys,threading
from pathlib import Path
from urllib.parse import urlsplit,unquote
from http.server import ThreadingHTTPServer
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT/'tools'))
from serve import Handler,ALIASES
MAP=json.loads((ROOT/'tools/layout-map.json').read_text());COUNT=0
p=argparse.ArgumentParser();p.add_argument('--intercept',action='store_true');a=p.parse_args()
def ok(name,value):
    global COUNT
    assert value,name
    COUNT+=1;print('PASS:',name,flush=True)
server=None
if not a.intercept:
    server=ThreadingHTTPServer(('127.0.0.1',0),Handler);threading.Thread(target=server.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_port}/'
else:origin='http://atlas.test/'
try:
 with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox']);ctx=browser.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce');page=ctx.new_page();page.set_default_timeout(5000);errors=[];missing=[]
    page.on('pageerror',lambda e:errors.append(str(e)+' @ '+page.url))
    page.on('response',lambda r:missing.append(r.url) if r.url.startswith(origin) and r.status>=400 else None)
    def route(r):
        u=urlsplit(r.request.url)
        if not r.request.url.startswith(origin):return r.abort()
        if not a.intercept:return r.continue_()
        path=unquote(u.path.lstrip('/') or 'index.html')
        if path in ALIASES:return r.fulfill(status=307,headers={'Location':'/'+ALIASES[path]+('?' +u.query if u.query else '')},body='')
        f=(ROOT/path).resolve()
        if not f.is_relative_to(ROOT) or not f.is_file():return r.fulfill(status=404,body='Not found')
        return r.fulfill(status=200,body=f.read_bytes(),content_type=mimetypes.guess_type(f)[0] or 'application/octet-stream')
    ctx.route('**/*',route)
    def load(name):page.goto(origin+MAP.get(name,name),wait_until='domcontentloaded',timeout=12000)
    load('index.html');page.locator('nav.shell-nav a',has_text='Start').first.click();page.wait_for_url('**/pages/start.html');ok('Home to start hub',page.locator('h1').inner_text()=='What would you like to do?')
    nav=page.locator('nav.shell-nav');nav.get_by_text('Design',exact=True).click();nav.get_by_role('link',name='Component library').click();page.wait_for_url('**/pages/design/components.html');page.locator('#component-search').fill('Primary button');page.get_by_role('link',name='Primary button',exact=True).click();page.locator('#study-component').click();ok('Component study recorded',page.locator('#study-component').get_attribute('aria-pressed')=='true')
    page.locator('#edit-playground').click();page.wait_for_url('**/pages/build/playground.html#primary-button');ok('Component-to-playground route',page.locator('#template').input_value()=='component:primary-button')
    page.locator('nav.shell-nav').get_by_role('link',name='Start',exact=True).click();page.wait_for_url('**/pages/start.html');ok('Component progress restored','1 of 120 components studied' in page.locator('#hub-progress').inner_text())
    page.locator('#hub-query').fill('passkeys');page.locator('#hub-results').get_by_role('link',name='Passkeys and account recovery').click();page.wait_for_url('**/pages/learn/lessons/lesson-passkeys-and-account-recovery.html');ok('Hub search navigates to deep lesson',page.locator('h1').inner_text()=='Passkeys and account recovery');page.locator('[data-key=done]').click();page.locator('.lesson-toc').get_by_role('link',name='Knowledge check').click();ok('Lesson anchor stays on nested page',page.evaluate('location.hash.startsWith("#lesson-section-")'))
    load('start.html');ok('Lesson progress preserved','1 of 45 lessons studied' in page.locator('#hub-progress').inner_text())
    load('index.html');page.locator('.search-pill').first.click();page.locator('dialog.palette input').fill('performance waterfall');link=page.locator('.palette-item').filter(has_text='waterfall').first;link.click();page.wait_for_url('**/pages/learn/architecture.html#waterfall');ok('Home global search deep link',page.evaluate('location.hash')=='#waterfall')
    load('design-system.html');page.locator('#ds-builder').click();page.wait_for_url('**/pages/build/builder.html#design-system');ok('Design-to-builder handoff',page.evaluate('location.hash')=='#design-system');page.locator('#vb-playground').click();page.wait_for_url('**/pages/build/playground.html#builder-project');ok('Builder-to-playground handoff',page.locator('#code-html').input_value()!='')
    page.goto(origin+'components.html?from=legacy#primary-button',wait_until='domcontentloaded');ok('Legacy .html alias preserves query and hash',page.url.endswith('/pages/design/components.html?from=legacy#primary-button'))
    page.goto(origin+'motion#motion-2',wait_until='domcontentloaded');ok('Legacy extensionless alias preserves hash',page.url.endswith('/pages/build/motion/motion.html#motion-2'))
    for name in sorted(k for k in MAP if k.endswith('.html')):
        load(name);ok('Page loads '+name,page.locator('h1').count()>=1 and page.evaluate('!!window.AtlasRoutes'))
    for name in ['start.html','curriculum.html','lessons.html','lesson-passkeys-and-account-recovery.html','components.html','architecture.html','motion.html','motion-studio.html','playground.html','builder.html','design-system.html','principles.html','design-review.html','security.html','security-labs.html']:
        load(name)
        for width in (320,768,1440):
            page.set_viewport_size({'width':width,'height':900});page.wait_for_timeout(70);ok(f'{name} at {width}px',page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
    ok('No uncaught page errors',not errors);ok('No failed local resources',not missing);browser.close()
 print(f'{COUNT} checks passed ({"intercepted HTTP" if a.intercept else "real local HTTP"}).')
finally:
 if server:server.shutdown();server.server_close()
