"""Regenerate the versioned static offline pack after modifying public assets."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[1]
def build():
    files=['index.html']
    for folder,exts in [('pages',{'.html'}),('scripts',{'.js'}),('styles',{'.css'}),('design-system',{'.css'}),('assets',{'.svg','.png','.jpg','.webp','.woff2'}),('data',{'.json'})]:
        files.extend(p.relative_to(ROOT).as_posix() for p in (ROOT/folder).rglob('*') if p.is_file() and p.suffix in exts)
    paths=json.dumps(sorted(set(files)),indent=2)
    import re as _re
    _a=ROOT/'scripts/learn/academy-offline.js'; _t=_a.read_text(encoding='utf-8'); _a.write_text(_re.sub(r"version=prefix\+'[0-9.]+'","version=prefix+'9.0.0'",_t),encoding='utf-8')
    (ROOT/'atlas-offline.js').write_text('''/* Frontend Atlas opt-in static offline pack. No API requests or user data cached. */
const PREFIX='frontend-atlas-offline-', CACHE=PREFIX+'9.0.0';
const FILES='''+paths+''';
const urls=FILES.map(p=>new URL(p,self.registration.scope).href), allowed=new Set(urls);
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);try{await c.addAll(urls.map(u=>new Request(u,{cache:'reload'})));}catch(e){await caches.delete(CACHE);throw e;}await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;let target=u.href;if(r.mode==='navigate'){u.search='';u.hash='';target=u.href===self.registration.scope?new URL('index.html',self.registration.scope).href:u.href;}if(!allowed.has(target))return;event.respondWith((async()=>{try{return await fetch(r);}catch(e){const c=await caches.match(target,{cacheName:CACHE});return c||Response.error();}})());});
''',encoding='utf-8')
    print(f'Offline pack: {len(set(files))} files, {sum((ROOT/f).stat().st_size for f in set(files)):,} bytes')
if __name__=='__main__':build()
