"""Synthetic, offline policy models. Educational only; not production authentication,
proxy, database, parser, or WebSocket implementations. No network requests."""
import secrets
import unicodedata
import hmac

def valid_identifier(s, max_length=52):
    if not isinstance(s,str): return False
    s=unicodedata.normalize('NFC',s)
    return 1<=len(s)<=max_length and all(c.isalnum() or c in '_-' for c in s)

class Challenge:
    def __init__(self, now, ttl=60): self.expires=now+ttl; self.used=False
    def consume(self,now,verified):
        if self.used or now>=self.expires or not verified: return False
        self.used=True; return True

def query_allowed(complexity,page_size,budget=50,limit=100):
    return type(complexity) is int and type(page_size) is int and 0<=complexity<=budget and 1<=page_size<=limit

def proxy_policy_consistent(edge,app):
    # Configuration comparison only; not an HTTP message parser.
    return all(edge.get(k) is True and app.get(k) is True for k in ('strict_framing','reject_ambiguous'))

def can_read(user_tenant,row_tenant,authenticated):
    return authenticated is True and bool(user_tenant) and user_tenant==row_tenant

def make_token(): return secrets.token_urlsafe(32)

def token_matches(expected, presented):
    return isinstance(expected,str) and isinstance(presented,str) and hmac.compare_digest(expected.encode(),presented.encode())

def parser_policy_safe(config):
    # Review expected configuration, not a real parser or sandbox.
    return all(config.get(k) is False for k in ('external_entities','external_dtd','user_template_evaluation'))

def socket_action_allowed(origin,session_valid,action,allowed_actions):
    return origin=='https://example.invalid' and session_valid is True and action in allowed_actions
