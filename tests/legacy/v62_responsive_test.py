from pathlib import Path
import re,json,os,shutil
from playwright.sync_api import sync_playwright
from html.parser import HTMLParser
R=Path(__file__).resolve().parents[1];checks=[]
def ok(name,v):
 assert v,name
 checks.append(name);print('PASS:',name,flush=True)
def inline(name):
 s=(R/name).read_text();s=re.sub(r'<link[^>]*href="https?://[^>]*>','',s);s=re.sub(r'<link[^>]*favicon[^>]*>','',s)
 s=re.sub(r'<link rel="stylesheet" href="([^"]+)"\s*/?>',lambda m:'<style>'+ (R/m[1]).read_text()+'</style>',s)
 return re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (R/m[1]).read_text()+'</script>',s)
lessons=json.loads((R/'data/lessons-v62.json').read_text());refs=json.loads((R/'data/master-references-v62.json').read_text());ok('All 22 modules represented by 33 distinct lessons',len(lessons)==33 and len({l['id'] for l in lessons})==33 and {l['module'] for l in lessons}==set(range(1,23)))
for k,n in [('principles',39),('effects',20),('tips',20),('threats',20),('labs',8)]:ok(f'{k}: {n} reference entries',len(refs[k])==n)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium'),args=['--no-sandbox']);ctx=b.new_context(viewport={'width':1440,'height':900});errors=[]
 def load(name,store=None):
  pg=ctx.new_page();pg.set_default_timeout(5000);pg.on('pageerror',lambda e:errors.append(str(e)));pg.evaluate('''s=>{window.store=s;Object.defineProperty(window,'localStorage',{value:{getItem:k=>s[k]??null,setItem:(k,v)=>s[k]=v,removeItem:k=>delete s[k]}});Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})}''',store or {});pg.set_content(inline(name));return pg
 for page in ['lessons.html','principles.html','design-review.html','security.html','security-labs.html',lessons[7]['url'],'motion.html']:
  pg=load(page)
  for w in [320,768,1440]:
   pg.set_viewport_size({'width':w,'height':900});ok(f'{page} no outer overflow {w}',pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
  pg.close()
 ok('No uncaught JavaScript errors',not errors);b.close()
print(f'{len(checks)} checks passed (isolated Chromium, storage/clipboard fixtures).')
