"""Check the real organized project, not an old flat test fixture."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json, subprocess, shutil, unittest
ROOT=Path(__file__).resolve().parents[1]
MAP=json.loads((ROOT/'tools/layout-map.json').read_text(encoding='utf-8'))
class Markup(HTMLParser):
    def __init__(self,text):super().__init__();self.urls=[];self.ids=set();self.feed(text)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.add(a['id'])
        for k in ('href','src'):
            if a.get(k):self.urls.append((tag,k,a[k]))
class Layout(unittest.TestCase):
    def test_all_original_files_retained(self):
        for old,new in MAP.items():self.assertTrue((ROOT/new).is_file(),old)
        self.assertEqual(len(set(MAP.values())),len(MAP))
    def test_page_count_and_root(self):
        self.assertEqual(len(list(ROOT.glob('*.html'))),1)
        self.assertEqual(len(list(ROOT.rglob('*.html'))),124)
        self.assertEqual(len(list((ROOT/'pages/learn/lessons').glob('*.html'))),45)
        self.assertEqual(len(list((ROOT/'pages/learn/modules').glob('*.html'))),22)
    def test_internal_paths(self):
        count=0
        for file in ROOT.rglob('*.html'):
            for tag,attr,url in Markup(file.read_text(encoding='utf-8')).urls:
                u=urlsplit(url)
                if u.scheme or u.netloc or not u.path or u.path.startswith('/'):continue
                dest=(file.parent/unquote(u.path)).resolve()
                self.assertTrue(dest.is_relative_to(ROOT) and dest.is_file(),f'{file.relative_to(ROOT)}: {url}');count+=1
        print(f'Resolved {count} relative file references',flush=True)
    def test_alias_config(self):
        cfg=json.loads((ROOT/'vercel.json').read_text());actual={r['source']:r['destination'] for r in cfg['redirects']}
        expected={'/'+alias:'/'+new for old,new in MAP.items() if old.endswith('.html') and old!=new for alias in (old,old[:-5])};self.assertEqual(actual,expected)
    @unittest.skipUnless(shutil.which('node'),'Node.js unavailable')
    def test_script_syntax(self):
        for p in (ROOT/'scripts').rglob('*.js'):
            result=subprocess.run(['node','--check',str(p)],capture_output=True,text=True);self.assertEqual(result.returncode,0,result.stderr)
if __name__=='__main__':unittest.main(verbosity=2)
