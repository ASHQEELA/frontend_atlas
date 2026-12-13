"""Serve the organized static site with backward-compatible page redirects."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, unquote
import argparse, json
ROOT=Path(__file__).resolve().parents[1]
MAP=json.loads((ROOT/'tools/layout-map.json').read_text(encoding='utf-8'))
ALIASES={alias:target for old,target in MAP.items() if old.endswith('.html') and old!=target for alias in (old,old[:-5])}
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(ROOT),**kwargs)
    def send_head(self):
        u=urlsplit(self.path); target=ALIASES.get(unquote(u.path).lstrip('/'))
        if target:
            self.send_response(307); self.send_header('Location','/'+target+('?' + u.query if u.query else '')); self.send_header('Content-Length','0'); self.end_headers(); return None
        return super().send_head()
    def list_directory(self,path):
        self.send_error(404,'Directory listing disabled'); return None
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--port',type=int,default=8000);p.add_argument('--host',default='127.0.0.1');a=p.parse_args()
    with ThreadingHTTPServer((a.host,a.port),Handler) as server:
        print(f'Frontend Atlas: http://{a.host}:{server.server_port}',flush=True)
        try:server.serve_forever()
        except KeyboardInterrupt:pass
