"""Shared template for generated Frontend Atlas pages. Keeps head, assets and shell wiring in one place."""
import html as _html
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LEGACY_CSS = ['styles/core/styles.css', 'styles/design/component-library.css', 'styles/learn/learning.css', 'styles/core/atlas-usability.css']
THEME = '<script>try{var t=localStorage.getItem("atlas.theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}</script>'


def esc(s):
    return _html.escape(str(s), quote=True)


def root_for(rel):
    depth = rel.count('/')
    return '../' * depth if depth else './'


def page(rel, title, body, *, css=(), scripts=(), data_scripts=(), eyebrow=None, extra_head=''):
    """Return a full HTML document for the file at `rel` (path from project root)."""
    r = root_for(rel)
    links = ''.join(f'<link rel="stylesheet" href="{r}{c}">' for c in LEGACY_CSS)
    links += f'<link rel="stylesheet" href="{r}styles/core/atlas-redesign.css">'
    links += f'<link rel="stylesheet" href="{r}styles/core/atlas-features.css">'
    links += ''.join(f'<link rel="stylesheet" href="{r}{c}">' for c in css)
    ds = ''.join(f'<script src="{r}{s}"></script>' for s in data_scripts)
    sc = ''.join(f'<script src="{r}{s}" defer></script>' for s in scripts)
    return (
        '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        f'<meta name="theme-color" content="#FBF7EE"><title>{esc(title)} | Frontend Atlas</title>'
        f'<link rel="icon" href="{r}assets/icons/favicon.svg" type="image/svg+xml">'
        f'{THEME}<link rel="stylesheet" href="{r}design-system/tokens.css">{links}'
        f'<meta name="atlas-root" content="{r}"><script src="{r}scripts/core/routes.js"></script>{extra_head}'
        f'<script src="{r}scripts/core/atlas-shell.js" defer></script></head>\n'
        '<body class="component-page learning-page"><a class="skip-link" href="#main">Skip to content</a>'
        f'<header class="cl-header"><a class="brand" href="{r}index.html">frontend<span class="brand-light">atlas</span></a></header>'
        f'<main class="learn-main" id="main" tabindex="-1">{body}</main>'
        f'{ds}<script src="{r}scripts/core/atlas-core.js"></script>{sc}</body></html>\n'
    )


def write(rel, content):
    p = ROOT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content, encoding='utf-8')
    return p


def srcdoc(demo_html):
    """Wrap demo markup for a sandboxed iframe with a strict CSP."""
    doc = ('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
           "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'none'\">"
           + demo_html + '</html>')
    return esc(doc)
