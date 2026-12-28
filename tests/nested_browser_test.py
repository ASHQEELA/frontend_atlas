"""Isolated Chromium coverage of actual nested HTML and its resolved local assets."""
from pathlib import Path
from urllib.parse import urlsplit
import json,re,shutil
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1];M=json.loads((R/'tools/layout-map.json').read_text());n=0
def ok(name,condition):
 global n
 assert condition,name
 n+=1;print('PASS:',name,flush=True)
def inline(name):
 p=R/M[name];s=p.read_text(encoding='utf-8')
 def css(m):
  a=re.search(r'href="([^"]+\.css)"',m[0]);return '<style>'+ (p.parent/a[1]).read_text(encoding='utf-8')+'</style>' if a and (p.parent/a[1]).is_file() else ''
 s=re.sub(r'<link[^>]*>',css,s)
 return re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (p.parent/m[1]).read_text(encoding='utf-8')+'</script>',s)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce');page.set_default_timeout(4000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def load(name,seed=None):
  page.goto('about:blank');page.evaluate('''seed=>{window.__store=seed||{};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__store[k]??null,setItem:(k,v)=>window.__store[k]=v,removeItem:k=>delete window.__store[k]}});Object.defineProperty(window,'sessionStorage',{configurable:true,value:{getItem:k=>null,setItem:()=>{},removeItem:()=>{}}});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>window.__clip=v}})}''',seed);page.set_content(inline(name),wait_until='domcontentloaded')
 def resolves(name,actual,target):return (R/M[name]).parent.joinpath(urlsplit(actual).path).resolve()==R/M[target]
 load('start.html',{'atlas.v3.studied':'["primary-button"]','atlas.lessons.v62':'{"lesson-passkeys-and-account-recovery":{"saved":true}}'});ok('Stable progress keys','1 of 120 components studied' in page.locator('#hub-progress').inner_text());ok('Resume nested lesson',resolves('start.html',page.locator('#hub-resume').get_attribute('href'),'lesson-passkeys-and-account-recovery.html'));page.locator('#hub-query').fill('passkeys');ok('Search nested lesson',resolves('start.html',page.locator('#hub-results').get_by_role('link',name='Passkeys and account recovery').get_attribute('href'),'lesson-passkeys-and-account-recovery.html'))
 load('reference.html');page.locator('#globalSearchTrigger').click();page.locator('#globalQuery').fill('performance waterfall');link=page.locator('.search-result').filter(has_text='Architecture lab').first;ok('Reference search maps architecture route',resolves('reference.html',link.get_attribute('href'),'architecture.html') and link.get_attribute('href').endswith('#waterfall'))
 load('components.html');page.evaluate("location.hash='primary-button'");page.wait_for_function('document.querySelector("#detail-title").textContent===ATLAS_COMPONENTS[0].name || document.querySelector("#detail-title").textContent==="Primary button"');ok('Nested component preview',page.locator('#detail-title').inner_text()=='Primary button');ok('Component edit link resolves',resolves('components.html',page.locator('#edit-playground').get_attribute('href'),'playground.html') and page.locator('#edit-playground').get_attribute('href').endswith('#primary-button'))
 names=['start.html','curriculum.html','lessons.html','lesson-passkeys-and-account-recovery.html','components.html','architecture.html','motion.html','motion-studio.html','playground.html','builder.html','design-system.html','principles.html','design-review.html','security.html','security-labs.html']
 for name in names:
  load(name);ok('Nested page rendered '+name,page.locator('h1').count()>=1 and page.evaluate('!!window.AtlasRoutes'))
  for width in (320,768,1440):
   page.set_viewport_size({'width':width,'height':900});page.wait_for_timeout(60);ok(f'{name} at {width}px',page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
  if name=='lesson-passkeys-and-account-recovery.html':
   page.locator('.lesson-toc').get_by_role('link',name='Knowledge check').click();ok('Nested lesson anchor',page.evaluate('location.hash.startsWith("#lesson-section-")'))
  if name=='design-system.html':ok('Design studio routes',all(resolves(name,page.evaluate('(p)=>AtlasRoutes.url(p)',x),x.split('#')[0]) for x in ['builder.html#design-system','playground.html#design-system']))
  if name=='builder.html':ok('Builder route',resolves(name,page.evaluate('AtlasRoutes.url("playground.html#builder-project")'),'playground.html'))
 ok('No uncaught JS errors',not errors);b.close()
print(f'{n} checks passed.')
