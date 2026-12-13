"""Isolated browser tests for v6.5; uses local storage and clipboard fixtures."""
from pathlib import Path
import re,json,shutil
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1]; checks=[]
def ok(name,value):
 assert value,name
 checks.append(name);print('PASS:',name,flush=True)
def inline(name):
 s=(R/name).read_text()
 def css(m):
  a=re.search(r'href="([^"]+\.css)"',m[0]);return '<style>'+ (R/a[1]).read_text()+'</style>' if a and (R/a[1]).is_file() else ''
 s=re.sub(r'<link[^>]*>',css,s)
 return re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (R/m[1]).read_text()+'</script>',s)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def load(name,seed=None):
  page.goto('about:blank');page.evaluate('''seed=>{window.__store=seed||{};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__store[k]??null,setItem:(k,v)=>window.__store[k]=v}});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>window.__clip=v}})}''',seed);page.set_content(inline(name),wait_until='domcontentloaded')
 def go(id):
  page.evaluate('(id)=>location.hash=id',id);page.wait_for_function('(id)=>document.querySelector("#detail-title").textContent===ATLAS_COMPONENTS.find(x=>x.id===id).name',arg=id)
 load('components.html',{'atlas.v3.studied':'["primary-button"]','atlas.v3.saved':'["primary-button"]'});ok('120 patterns with unique guidance',page.evaluate('ATLAS_COMPONENTS.length===120 && ATLAS_COMPONENTS.every(c=>c.guide.parts.length>=2&&c.guide.variants&&c.guide.states&&c.guide.decision)'));ok('Legacy progress restored',page.locator('#learned-count').inner_text()=='1 / 120' and page.locator('#saved-count').inner_text()=='1')
 go('primary-button');ok('Anatomy rendered',page.locator('#doc-anatomy li').count()==3);ok('Derived HTML API','button' in page.locator('#doc-api').inner_text());page.locator('#doc-framework summary').click();page.locator('#copy-react').click();page.wait_for_function("window.__clip?.includes('SaveButton')");ok('React copy',True);page.locator('#copy-tailwind').click();page.wait_for_function("window.__clip?.includes('bg-green-900')");ok('Tailwind copy',True)
 page.locator('#preview-theme').select_option('dark');page.locator('#preview-density').select_option('comfortable');page.locator('#preview-accent').select_option('ocean');frame=page.frame_locator('#component-preview');page.wait_for_timeout(250);ok('Dark preview',frame.locator('body').evaluate('e=>getComputedStyle(e).backgroundColor')=='rgb(32, 39, 32)');ok('Accent preview',frame.locator('button.primary').evaluate('e=>getComputedStyle(e).backgroundColor')=='rgb(24, 75, 139)');ok('Density preview',frame.locator('button.primary').evaluate('e=>getComputedStyle(e).paddingTop')=='14px');page.locator('#code-format').select_option('full');ok('Export matches settings',all(x in page.locator('#component-code').inner_text() for x in ['#184b8b','padding:14px','<body class="dark">']));page.locator('#reset-preview').click();ok('Reset appearance',page.locator('#preview-theme').input_value()=='light' and page.locator('#preview-density').input_value()=='default' and page.locator('#preview-accent').input_value()=='forest')
 for id in ['tabs','text-field','modal-dialog','data-table','toast','hero','sign-in-form','product-card','kanban-board','theme-switch']:
  go(id);ok('Documentation route '+id,page.locator('#doc-anatomy li').count()>=2 and bool(page.locator('#doc-api').inner_text()))
 for w in (320,390,768,1440):
  page.set_viewport_size({'width':w,'height':900});ok(f'Component detail width {w}',page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
 page.evaluate("location.hash='catalog'");page.wait_for_selector('#catalog-view:visible');page.set_viewport_size({'width':390,'height':900});page.locator('#mobile-category').select_option('Commerce');ok('Mobile category selector',page.locator('.cl-tile').count()==10);page.locator('#reset-filters').click();ok('Mobile reset',page.locator('#mobile-category').input_value()=='All');ok('Mobile catalogue width',page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
 seed={'atlas.lessons.v62':json.dumps({'lesson-client-and-server-responsibilities':{'done':True},'lesson-passkeys-and-account-recovery':{'saved':True}}),'atlas.v3.studied':'["primary-button"]'}
 load('start.html',seed);ok('Hub progress and resume','1 of 41 lessons studied' in page.locator('#hub-progress').inner_text() and 'Passkeys' in page.locator('#hub-resume').inner_text());page.locator('#hub-query').fill('passkeys');ok('Hub specialist search',page.locator('#hub-results').get_by_role('link',name='Passkeys and account recovery').count()==1);page.locator('#hub-kind').select_option('Component');ok('Hub no matches','No matching results' in page.locator('#hub-count').inner_text());page.locator('#hub-query').fill('');ok('Hub type filter',page.locator('#hub-count').inner_text()=='Showing 20 of 120 results');page.locator('#hub-more').click();ok('Hub show more',page.locator('#hub-results li').count()==40);page.locator('.atlas-nav summary').first.press('Enter');ok('Keyboard disclosure',page.locator('.atlas-nav details').first.get_attribute('open') is not None)
 for w in (320,390,768,1440):
  page.set_viewport_size({'width':w,'height':900});ok(f'Hub width {w}',page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
 for lesson in json.loads((R/'data/lessons-v65.json').read_text())[-8:]:
  load(lesson['url']);form=page.locator('.v62-quiz');form.locator('input[value="'+form.get_attribute('data-answer')+'"]').check();form.get_by_role('button',name='Check answer').click();ok('Quiz '+lesson['title'],'Correct' in form.locator('[role=status]').inner_text());page.locator('[data-key=done]').click();ok('Study '+lesson['title'],page.locator('[data-key=done]').get_attribute('aria-pressed')=='true')
 load('lessons.html');ok('41 lesson entries',page.locator('#lesson-list [data-entry]').count()==41);page.locator('[data-filter=lesson-list]').fill('Passkeys');ok('Specialist searchable',page.locator('#lesson-list [data-entry]:visible').count()>=1);ok('No uncaught errors',not errors);b.close()
print(f'{len(checks)} checks passed.')
