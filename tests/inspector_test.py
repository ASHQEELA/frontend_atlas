"""Browser checks on actual nested pages with inlined local assets.
HTTP navigation is blocked in the hosted test environment; storage and downloads are fixtures.
"""
from pathlib import Path
from urllib.parse import urlsplit
import re, json, shutil
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1]; n=0

def ok(name,value):
 global n
 assert value,name
 n+=1; print('PASS:',name,flush=True)

def inline(path):
 p=R/path;s=p.read_text(encoding='utf-8')
 def css(m):
  a=re.search(r'href="([^"]+\.css)"',m[0]);return '<style>'+ (p.parent/a[1]).read_text(encoding='utf-8')+'</style>' if a else ''
 s=re.sub(r'<link[^>]*>',css,s)
 return re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (p.parent/m[1]).read_text(encoding='utf-8')+'</script>',s)

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--no-sandbox']);page=b.new_page(viewport={'width':1280,'height':900});page.set_default_timeout(8000);errors=[];requests=[];finished=[];failed=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda req:requests.append(req.url));page.on('requestfinished',lambda req:finished.append(req.url));page.on('requestfailed',lambda req:failed.append((req.url,req.failure)))
 def load(path,session=None):
  page.goto('about:blank');page.evaluate('''seed=>{window.__local={};window.__session=seed||{};for(const [n,s] of [['localStorage',__local],['sessionStorage',__session]])Object.defineProperty(window,n,{configurable:true,value:{getItem:k=>s[k]??null,setItem:(k,v)=>s[k]=v,removeItem:k=>delete s[k]}});window.__exports=[];URL.createObjectURL=b=>{__exports.push(b);return 'blob:fixture'};URL.revokeObjectURL=()=>{};HTMLAnchorElement.prototype.click=function(){window.__download=this.download};Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{}}});}''',session);page.set_content(inline(path),wait_until='domcontentloaded')
 def wait_measure():page.wait_for_function("document.querySelector('#qi-status').textContent.startsWith('Inspection complete')")
 def rules():return page.evaluate("AtlasInspector.analyze(document.querySelector('#qi-html').value,document.querySelector('#qi-css').value,document.querySelector('#qi-js').value).issues.map(x=>x.rule)")
 load('pages/quality/inspector.html');ok('Inspector loads',page.locator('h1').inner_text()=='Frontend Quality Inspector')
 page.locator('#qi-run').click();ok('Empty source rejected','Enter HTML' in page.locator('#qi-status').inner_text())
 page.locator('#qi-sample').click();page.locator('#qi-run').click();wait_measure()
 for r in ['duplicate-id','heading-order','alt','label','password-get','title','description','viewport','fixed-width','focus-style','main']:
  ok('Static rule '+r,r in rules())
 print('MEASURE:',page.locator('#qi-measured').inner_text(),page.locator('#qi-summary').inner_text(),flush=True)
 ok('Measured overflow',page.get_by_role('heading',name='Horizontal overflow measured').count()==1)
 ok('Measured low contrast',page.get_by_role('heading',name='Potential low text contrast').count()==1)
 ok('Measured small target',page.get_by_role('heading',name='Potential small interaction targets').count()==1)
 ok('Measured viewport width', 'Viewport 375px' in page.locator('#qi-measured').inner_text())
 page.locator('#qi-category').select_option('Forms');ok('Category filter',all('Forms' in x for x in page.locator('.qi-meta').all_text_contents()))
 page.locator('#qi-severity').select_option('High');ok('Priority filter',all('High' in x for x in page.locator('.qi-meta').all_text_contents()))
 page.locator('#qi-filter').fill('label');ok('Search findings',page.locator('.qi-issue').count()>0 and all('label' in x.lower() for x in page.locator('.qi-issue').all_text_contents()))
 row=page.locator('.qi-issue').first;row.locator('select').select_option('Resolved');row.locator('input').fill('Retest passed locally');page.locator('#qi-state').select_option('Resolved');ok('Status and note',page.locator('.qi-issue').count()==1 and page.locator('.qi-issue input').input_value()=='Retest passed locally')
 page.locator('#qi-json').click();report=page.evaluate('async()=>JSON.parse(await __exports.at(-1).text())');ok('JSON export includes reviewed finding',any(x['note']=='Retest passed locally' and x['status']=='Resolved' for x in report['findings']));ok('Report omits raw source and token','source' not in report and 'token' not in report['layout']);ok('Report contains measured width',report['layout']['width']==375 and report['layout']['scrollWidth']>375)
 page.locator('#qi-markdown').click();ok('Markdown export', 'Retest passed locally' in page.evaluate('async()=>await __exports.at(-1).text()'))
 for w in (320,768,1024,1440):
  page.locator('#qi-width').select_option(str(w));wait_measure();ok('Preview width '+str(w),f'Viewport {w}px' in page.locator('#qi-measured').inner_text())
 page.locator('#qi-category').select_option('all');page.locator('#qi-severity').select_option('all');page.locator('#qi-state').select_option('all');page.locator('#qi-filter').fill('');page.locator('#qi-clean').click();page.locator('#qi-run').click();wait_measure();ok('Improved example has no findings from implemented checks','0 findings' in page.locator('#qi-summary').inner_text())
 for w in (320,390,768,1440):
  page.set_viewport_size({'width':w,'height':900});ok('Host reflow '+str(w),page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
 page.locator('#qi-html').fill('<main><h1>Changed</h1></main>');ok('Edit invalidates stale audit',page.locator('#qi-results').is_hidden())
 page.locator('#qi-file').set_input_files({'name':'local.html','mimeType':'text/html','buffer':b'<main><h1>Imported file</h1></main>'});ok('Local file import','Imported file' in page.locator('#qi-html').input_value())
 payload='<main><h1>Safe projection</h1><img src="https://atlas-blocked.invalid/pixel" onerror="parent.postMessage(\'ran\',\'*\')"><script>parent.postMessage("ran","*")</script><iframe src="https://atlas-blocked.invalid/frame"></iframe><a href="javascript:alert(1)">Link</a><form action="https://atlas-blocked.invalid/form"><button>Send</button></form><div style="background:url(https://atlas-blocked.invalid/css)">Test</div></main>'
 page.evaluate('window.__ran=false;addEventListener("message",e=>{if(e.data==="ran")window.__ran=true;})');page.locator('#qi-html').fill(payload);page.locator('#qi-run').click();wait_measure();frame=page.frame_locator('#qi-preview');ok('Script never runs',not page.evaluate('window.__ran'));ok('External iframe removed',frame.locator('iframe').count()==0);ok('Image source and handler removed',frame.locator('img').get_attribute('src') is None and frame.locator('img').get_attribute('onerror') is None);ok('Form and navigation destinations removed',frame.locator('form').get_attribute('action') is None and frame.locator('a').get_attribute('href') is None);print('NETWORK:',requests,finished,failed,flush=True);ok('No external requests completed',not any('atlas-blocked.invalid' in u for u in finished));ok('External attempts blocked',all('CSP' in (reason or '').upper() or 'BLOCKED' in (reason or '').upper() for u,reason in failed if 'atlas-blocked.invalid' in u));ok('Security heuristics detected',{'inline-handler','javascript-url'}<=set(rules()));ok('Opaque sandbox',page.locator('#qi-preview').get_attribute('sandbox')=='allow-scripts')
 page.locator('#qi-html').fill('x'*400001);page.locator('#qi-run').click();ok('Oversized source rejected','400 KB' in page.locator('#qi-status').inner_text())
 seed={'atlas.v7.inspector':json.dumps({'version':1,'name':'Handoff fixture','html':'<main><h1>Transferred</h1></main>','css':'main{color:red}','js':'console.log(1)'})};load('pages/quality/inspector.html',seed);ok('Transfer restores all editors','Transferred' in page.locator('#qi-html').input_value() and page.locator('#qi-css').input_value()=='main{color:red}' and page.locator('#qi-js').input_value()=='console.log(1)');ok('Transfer consumed once',page.evaluate('!Object.hasOwn(__session,"atlas.v7.inspector")'))
 for path,button in [('pages/build/builder.html','#vb-inspect-quality'),('pages/build/playground.html','#inspect-quality')]:
  load(path);page.locator(button).click();p=page.evaluate('JSON.parse(__session["atlas.v7.inspector"])');ok('Transfer sender '+path,p['version']==1 and bool(p['html']) and 'css' in p and 'js' in p)
 load('pages/start.html');page.locator('#hub-query').fill('Quality inspector');ok('Start hub search',page.locator('#hub-results').get_by_role('link',name='Quality inspector').count()==1)
 load('reference.html');page.locator('#globalSearchTrigger').click();page.locator('#globalQuery').fill('quality inspector');ok('Global search',page.locator('.search-result').filter(has_text='Frontend Quality Inspector').count()==1)
 ok('No uncaught browser errors',not errors);b.close()
print(f'{n} checks passed.')
