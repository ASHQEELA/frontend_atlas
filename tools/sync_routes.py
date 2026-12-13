"""Regenerate shared route mapping and legacy redirects from layout-map.json."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[1]
def sync():
    mapping=json.loads((ROOT/'tools/layout-map.json').read_text(encoding='utf-8'))
    pages={k:v for k,v in mapping.items() if k.endswith('.html')}
    if not all((ROOT/v).is_file() for v in pages.values()):raise ValueError('Missing mapped page')
    path=ROOT/'scripts/core/routes.js'
    js=path.read_text(encoding='utf-8');before,sep,rest=js.partition('const pages=Object.freeze(')
    if not sep or ');\nfunction url' not in rest:raise ValueError('Route module format changed')
    _,_,tail=rest.partition(');\nfunction url')
    path.write_text(before+sep+json.dumps(pages,indent=2)+');\nfunction url'+tail,encoding='utf-8')
    redirects=[{'source':'/'+alias,'destination':'/'+new,'permanent':False} for old,new in pages.items() if old!=new for alias in (old,old[:-5])]
    cfg_path=ROOT/'vercel.json';cfg=json.loads(cfg_path.read_text(encoding='utf-8'));cfg['redirects']=redirects;cfg_path.write_text(json.dumps(cfg,indent=2)+'\n',encoding='utf-8')
    print(f'Synchronized {len(pages)} page routes and {len(redirects)} redirects')
if __name__=='__main__':sync()
