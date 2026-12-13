"""Run historical flat-layout tests in a disposable compatibility workspace.
Canonical nested files are never modified. Historical generators are reference-only.
"""
import argparse, json, posixpath, re, shutil, subprocess, sys, tempfile
from pathlib import Path
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[1]
MAP=json.loads((ROOT/'tools/layout-map.json').read_text(encoding='utf-8'))
REVERSE={v:k for k,v in MAP.items()}
def populate(dest):
    for old,new in MAP.items():
        if old.startswith('tests/') and old.endswith('.txt'):continue
        target=dest/old;target.parent.mkdir(parents=True,exist_ok=True)
        source=ROOT/new
        if old.endswith('.html'):
            text=source.read_text(encoding='utf-8')
            text=re.sub(r'<meta name="atlas-root" content="[^"]*"><script src="[^"]*scripts/core/routes\.js"></script>','',text)
            def replace(m):
                raw=m[3];u=urlsplit(raw)
                if u.scheme or u.netloc or not u.path or u.path.startswith('/'):return m[0]
                canonical=posixpath.normpath(posixpath.join(posixpath.dirname(new),u.path));legacy=REVERSE.get(canonical)
                return m[1]+m[2]+legacy+raw[len(u.path):]+m[2] if legacy else m[0]
            text=re.sub(r'(\b(?:href|src)\s*=\s*)(["\'])(.*?)\2',replace,text)
            target.write_text(text,encoding='utf-8')
        elif old.endswith('.cjs'):
            text=source.read_text(encoding='utf-8')
            for src,dst in MAP.items():
                if src.endswith('.js'):text=text.replace('../'+dst,'../'+src)
            target.write_text(text,encoding='utf-8')
        else:shutil.copy2(source,target)
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('test',choices=sorted(Path(k).name for k in MAP if k.startswith('tests/') and k.endswith(('.py','.cjs'))));p.add_argument('args',nargs=argparse.REMAINDER);a=p.parse_args()
    with tempfile.TemporaryDirectory(prefix='atlas-legacy-') as tmp:
        dest=Path(tmp);populate(dest);cmd=['node' if a.test.endswith('.cjs') else sys.executable,str(dest/'tests'/a.test),*a.args];raise SystemExit(subprocess.call(cmd,cwd=dest))
