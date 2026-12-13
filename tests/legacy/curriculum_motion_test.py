from pathlib import Path
import re,json,os,shutil
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
checks=[]
def ok(name,value):
 assert value,name
 checks.append(name);print('PASS:',name,flush=True)
def inline(name):
 text=(ROOT/name).read_text();text=re.sub(r'<link[^>]*href="https?://[^>]*>','',text);text=re.sub(r'<link[^>]*favicon[^>]*>','',text)
 text=re.sub(r'<link rel="stylesheet" href="([^"]+)"\s*/?>',lambda m:'<style>'+ (ROOT/m[1]).read_text()+'</style>',text)
 return re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (ROOT/m[1]).read_text()+'</script>',text)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium'),args=['--no-sandbox']);ctx=b.new_context(viewport={'width':1440,'height':900}); errors=[]
 def load(name,store=None):
  pg=ctx.new_page();pg.on('pageerror',lambda e:errors.append(str(e)));pg.evaluate('''s=>{window.store=s;Object.defineProperty(window,'localStorage',{value:{getItem:k=>s[k]??null,setItem:(k,v)=>s[k]=v,removeItem:k=>delete s[k]}});Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})}''',store or {});pg.set_content(inline(name));return pg
 pg=load('curriculum.html');ok('22 module overview links',pg.locator('.learn-row').count()==22);ok('15 visual concept maps',pg.locator('.learn-diagram').count()==15);ok('49 specialist topics',pg.locator('.learn-topic').count()==49);pg.locator('#learn-path').select_option('Beginner');ok('Beginner path filters 7 modules',pg.locator('.learn-row:visible').count()==7);pg.locator('#learn-path').select_option('all');pg.locator('#learn-search').fill('browser rendering');ok('Curriculum search filters',pg.locator('.learn-row:visible').count()<22);pg.close()
 pg=load('module-22.html');pg.locator('.learn-quiz input[value="1"]').check();pg.locator('.learn-quiz button').click();ok('Quiz evaluates correct response','Correct' in pg.locator('.quiz-result').inner_text());pg.locator('#learn-complete').click();pg.locator('#learn-bookmark').click();store=pg.evaluate('window.store');ok('Local progress and bookmark saved',json.loads(store['atlas.curriculum.v1'])['module-22']=={'done':True,'saved':True});pg.close();pg=load('curriculum.html',store);pg.locator('#glossary-search').fill('easing');ok('Glossary search filters definitions',pg.locator('#glossary-list > div:visible').count()==1);pg.locator('#learn-saved').check();ok('Saved-only restores across pages',pg.locator('.learn-row:visible').count()==1 and 'Studied' in pg.locator('.learn-row:visible').inner_text());pg.close()
 pg=load('motion.html');q=lambda id:pg.locator('#motion-'+id);f=lambda:pg.frame_locator('#motion-frame');ok('40 patterns listed',pg.locator('.motion-item').count()==40);q('search').fill('confetti');ok('Motion search',pg.locator('.motion-item:visible').count()==1);q('search').fill('');q('category').select_option('Feedback and status');ok('Motion category filter',pg.locator('.motion-item:visible').count()==7);q('category').select_option('all');q('level').select_option('Intermediate');ok('Complexity filter',pg.locator('.motion-item:visible').count()==20);q('level').select_option('all');q('tech').select_option('SVG + WAAPI');ok('Technology filter',pg.locator('.motion-item:visible').count()==3);q('tech').select_option('all')
 q('reduce').check()
 for i in range(1,41):
  pg.evaluate('(i)=>{location.hash="motion-"+i}',i);pg.locator(f'.motion-item[data-id="{i}"][aria-current="true"]').wait_for();f().locator('#stage > *').first.wait_for();ok(f'Pattern {i:02} renders in reduced-motion mode',f().locator('#status').inner_text()!='Ready.');
 q('reduce').uncheck()
 for i in range(1,41):
  pg.evaluate('(i)=>{location.hash="motion-"+i}',i);pg.locator(f'.motion-item[data-id="{i}"][aria-current="true"]').wait_for();f().locator('#stage > *').first.wait_for(state='attached');ok(f'Pattern {i:02} renders in normal-motion mode',f().locator('#stage').inner_html()!='');
 pg.evaluate('location.hash="motion-10"');pg.wait_for_function('document.querySelector("#motion-title").textContent.includes("Error")');q('duration').fill('1200');q('duration').dispatch_event('change');f().locator('input').wait_for();ok('Timing controls affect exact preview source','"duration":1200' in q('code').text_content());q('compare').check();ok('Comparison frame shown',q('compare-frame').is_visible());q('copy').click();ok('Copy code matches preview',pg.evaluate('window.copied')==q('frame').get_attribute('srcdoc'));q('stop').click();f().locator('#status').get_by_text('Stopped.',exact=False).wait_for() if False else None;pg.wait_for_timeout(100);ok('Stop clears animations and status','Stopped' in f().locator('#status').inner_text());q('reset').click();ok('Reset restores default timing',q('duration').input_value()=='400');q('play').click();f().locator('input').wait_for();ok('Replay after reset',f().locator('input').count()==1)
 for width in [320,390,768,1440]:
  pg.set_viewport_size({'width':width,'height':900});ok(f'Motion no outer overflow {width}',pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
 pg.close();pg=load('curriculum.html');
 for width in [320,390,768,1440]:
  pg.set_viewport_size({'width':width,'height':900});ok(f'Curriculum no outer overflow {width}',pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
 ok('No uncaught browser errors',not errors);b.close()
print(f'{len(checks)} checks passed (isolated Chromium, storage and clipboard fixtures).')
