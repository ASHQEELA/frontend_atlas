"""Add static section navigation and active group cues; safe to repeat."""
from pathlib import Path
import re
from bs4 import BeautifulSoup as B
R=Path(__file__).resolve().parents[1]
for p in R.glob('*.html'):
 if p.name=='index.html':continue
 s=B(p.read_text(),'html.parser');nav=s.select_one('.atlas-nav')
 if not nav:continue
 for menu in nav.select('details'):
  menu['name']='atlas-menu'
  current=menu.select_one('[aria-current=page]')
  if not current and (p.name.startswith('lesson-') or p.name.startswith('module-')) and menu.summary.text=='Learn':
   current=menu.select_one('a[href="lessons.html"]') if p.name.startswith('lesson-') else menu.select_one('a[href="curriculum.html"]')
   if current:current['aria-current']='location'
  if current:menu.summary['class']=['atlas-nav-current']
 if p.name.startswith('lesson-'):
  read=s.select_one('.v62-reading')
  if read and not s.select_one('.lesson-toc'):
   toc=s.new_tag('nav',attrs={'class':'lesson-toc','aria-label':'On this lesson'});head=s.new_tag('strong');head.string='In this lesson';toc.append(head);ul=s.new_tag('ul')
   for i,h in enumerate(read.select(':scope > section > h2'),1):
    if not h.get('id'):h['id']='lesson-section-'+str(i)
    li=s.new_tag('li');a=s.new_tag('a',href='#'+h['id']);a.string=h.text;li.append(a);ul.append(li)
   toc.append(ul);read.insert_before(toc)
 if not s.select_one('script[src="atlas-navigation.js"]'):s.body.append(s.new_tag('script',src='atlas-navigation.js'))
 p.write_text(str(s),encoding='utf-8')
