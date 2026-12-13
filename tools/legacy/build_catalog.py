"""Regenerate browser catalog from the editable source (Python standard library)."""
from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[1]; rows=[]
for line in (root/'data/components.txt').read_text(encoding='utf-8').splitlines():
    if line.startswith('# '): category=line[2:];continue
    if not line:continue
    name,purpose,accessibility,mistake,qa,html=line.split('|',5)
    slug=re.sub(r'[^a-z0-9]+','-',name.lower()).strip('-')
    rows.append(dict(id=slug,name=name,category=category,purpose=purpose,accessibility=accessibility,mistake=mistake,qa=qa,html=html))
assert len(rows)==len({r['id'] for r in rows}) and all(all(r.values()) for r in rows)
(root/'components-data.js').write_text('window.ATLAS_COMPONENTS = '+json.dumps(rows,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
print(f'{len(rows)} components generated.')
