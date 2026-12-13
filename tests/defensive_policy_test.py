import sys,unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'labs'))
from defensive_policy import *
class DefensivePolicyTests(unittest.TestCase):
    def test_identifier(self):
        self.assertTrue(valid_identifier('a'*52)); self.assertFalse(valid_identifier('a'*53));self.assertFalse(valid_identifier(''));self.assertFalse(valid_identifier(None));self.assertTrue(valid_identifier('e\u0301'))
    def test_challenge(self):
        c=Challenge(100);self.assertFalse(c.consume(105,False));self.assertTrue(c.consume(110,True));self.assertFalse(c.consume(111,True));self.assertFalse(Challenge(100).consume(160,True))
    def test_query(self):
        self.assertTrue(query_allowed(50,100));self.assertFalse(query_allowed(51,100));self.assertFalse(query_allowed(50,101));self.assertFalse(query_allowed(-1,1))
    def test_proxy(self):
        good={'strict_framing':True,'reject_ambiguous':True};self.assertTrue(proxy_policy_consistent(good,good));self.assertFalse(proxy_policy_consistent(good,{}))
    def test_tenant(self):
        self.assertTrue(can_read('A','A',True));self.assertFalse(can_read('A','B',True));self.assertFalse(can_read('A','A',False))
    def test_token(self):
        a=make_token();b=make_token();self.assertGreaterEqual(len(a),40);self.assertTrue(token_matches(a,a));self.assertFalse(token_matches(a,b))
    def test_parser(self):
        good=dict(external_entities=False,external_dtd=False,user_template_evaluation=False);self.assertTrue(parser_policy_safe(good));self.assertFalse(parser_policy_safe(dict(good,external_entities=True)));self.assertFalse(parser_policy_safe({}))
    def test_socket(self):
        self.assertTrue(socket_action_allowed('https://example.invalid',True,'read',{'read'}));self.assertFalse(socket_action_allowed('https://example.invalid',True,'write',{'read'}));self.assertFalse(socket_action_allowed('https://other.invalid',True,'read',{'read'}));self.assertFalse(socket_action_allowed('https://example.invalid',False,'read',{'read'}))
if __name__=='__main__':unittest.main(verbosity=2)
