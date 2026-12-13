"""Validate HTTP serving and legacy redirects without browser automation."""
import http.client,threading,sys,unittest
from pathlib import Path
from http.server import ThreadingHTTPServer
R=Path(__file__).resolve().parents[1];sys.path.insert(0,str(R/'tools'))
from serve import Handler,ALIASES
class QuietHandler(Handler):
 def log_message(self,*args):pass
class ServerTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  cls.server=ThreadingHTTPServer(('127.0.0.1',0),QuietHandler);threading.Thread(target=cls.server.serve_forever,daemon=True).start()
 @classmethod
 def tearDownClass(cls):cls.server.shutdown();cls.server.server_close()
 def request(self,path):
  c=http.client.HTTPConnection('127.0.0.1',self.server.server_port,timeout=3);c.request('GET',path);r=c.getresponse();out=(r.status,r.getheader('Location'),r.read());c.close();return out
 def test_root(self):self.assertEqual(self.request('/')[0],200)
 def test_nested_page(self):self.assertEqual(self.request('/pages/learn/modules/module-01.html')[0],200)
 def test_nested_asset(self):self.assertEqual(self.request('/scripts/core/routes.js')[0],200)
 def test_all_legacy_aliases(self):
  for alias,target in ALIASES.items():
   status,location,_=self.request('/'+alias+'?from=old');self.assertEqual((status,location),(307,'/'+target+'?from=old'))
  print(f'Validated {len(ALIASES)} HTTP redirect aliases')
 def test_directory_listing_disabled(self):self.assertEqual(self.request('/scripts/')[0],404)
if __name__=='__main__':unittest.main(verbosity=2)
