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
 for l in lessons:
  pg=load(l['url']);form=pg.locator('.v62-quiz');correct=form.get_attribute('data-answer');form.locator(f'input[value="{correct}"]').check();form.locator('button').click();ok('Lesson and assessment: '+l['title'],pg.locator('h1').inner_text()==l['title'] and 'Correct:' in form.locator('[role=status]').inner_text());pg.close()
 pg=load(lessons[0]['url']);pg.locator('[data-key=saved]').click();pg.locator('[data-key=done]').click();pg.locator('[data-copy]').click();ok('Source copy',pg.evaluate('window.copied')==lessons[0]['code']);store=pg.evaluate('window.store');pg.close();pg=load('lessons.html',store);pg.locator('[data-saved-filter]').check();ok('Lesson bookmark restoration and filtering',pg.locator('[data-entry]:visible').count()==1 and 'Studied' in pg.locator('[data-entry]:visible').inner_text());pg.locator('[data-saved-filter]').uncheck();pg.locator('[data-module-filter]').select_option('8');ok('Module filtering',pg.locator('[data-entry]:visible').count()==3);pg.locator('[data-module-filter]').select_option('all');pg.locator('[data-filter]').fill('event loop');ok('Lesson keyword search',pg.locator('[data-entry]:visible').count()==1);pg.close()
 for page,count in [('principles.html',39),('design-review.html',20),('security.html',20)]:
  pg=load(page);ok(page+' content',pg.locator('[data-entry]').count()==count);pg.locator('[data-filter]').fill('no such topic xyz');ok(page+' search',pg.locator('[data-entry]:visible').count()==0);pg.close()
 pg=load('security-labs.html');ok('Eight defensive policy scenarios',pg.locator('.v62-quiz').count()==8)
 for f in pg.locator('.v62-quiz').all():
  a=f.get_attribute('data-answer');f.locator(f'input[value="{a}"]').check();f.locator('button').click();ok('Security scenario: '+f.locator('legend').inner_text(),'Correct:' in f.locator('[role=status]').inner_text())
 pg.close();pg=load('motion.html');q=lambda n:pg.locator('#motion-'+n);frame=lambda:pg.frame_locator('#motion-frame');q('category').select_option('Advanced effects');ok('Advanced category filter',pg.locator('.motion-item:visible').count()==20);q('category').select_option('all')
 for reduced in [True,False]:
  q('reduce').set_checked(reduced)
  for i in range(41,61):
   pg.evaluate('(i)=>location.hash="motion-"+i',i);pg.locator(f'.motion-item[data-id="{i}"][aria-current=true]').wait_for();q('play').click();frame().locator('#stage > *').first.wait_for(state='attached');ok(f'Advanced effect {i}, reduced={reduced}',frame().locator('#stage').inner_html()!='')
 pg.evaluate('location.hash="motion-42"');pg.locator('.motion-item[data-id="42"][aria-current=true]').wait_for();q('play').click();frame().locator('input').fill('80');ok('Before/after slider changes split', '80%' in frame().locator('#status').inner_text());q('compare').check();q('compare-choice').select_option('58');q('play').click();pg.frame_locator('#motion-compare-frame').locator('.clip-art').wait_for();ok('Two technique comparison', 'Clip-path reveal' in q('status').inner_text());q('copy').click();ok('Advanced source copy equals iframe source',pg.evaluate('window.copied')==q('frame').get_attribute('srcdoc'));q('stop').click();pg.wait_for_timeout(80);ok('Stop advanced effect', 'Stopped' in frame().locator('#status').inner_text());pg.close()
 for page in ['lessons.html','principles.html','design-review.html','security.html','security-labs.html',lessons[7]['url'],'motion.html']:
  pg=load(page)
  for w in [320,768,1440]:
   pg.set_viewport_size({'width':w,'height':900});ok(f'{page} no outer overflow {w}',pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
  pg.close()
 ok('No uncaught JavaScript errors',not errors);b.close()
print(f'{len(checks)} checks passed (isolated Chromium, storage/clipboard fixtures).')
