"""Generate v6.2 static lessons and reference pages. Run once with the supplied master DOCX.
Requires python-docx only to regenerate; the built site has no dependencies."""
from pathlib import Path
import html,json,re,sys
from docx import Document
R=Path(__file__).resolve().parents[1]; E=lambda x:html.escape(str(x),quote=True)
D=Document(sys.argv[1]); mods=json.loads((R/'data/curriculum.json').read_text()); out=[]
def save(p,x): (R/p).write_text(x,encoding='utf-8')
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def rows(i): return [[c.text.strip() for c in r.cells] for r in D.tables[i].rows[1:]]
def name(s):return re.sub(r'^\d+\.\s*','',s)
def shell(title,body,js=''):
 return f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{E(title)}: Frontend Atlas learning resource"><title>{E(title)} | Frontend Atlas</title><link rel="icon" href="favicon.svg"><link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="component-library.css"><link rel="stylesheet" href="learning.css"><link rel="stylesheet" href="learning-v62.css"></head><body class="component-page"><a class="skip-link" href="#main">Skip to content</a><header class="cl-header"><a class="brand" href="index.html">frontend<span class="brand-light">atlas</span></a><nav aria-label="Main navigation"><a href="index.html">Atlas</a><a href="curriculum.html">Curriculum</a><a href="lessons.html">Lessons</a><a href="motion.html">Motion</a><a href="components.html">Components</a><a href="playground.html">Code</a><a href="builder.html">Builder</a><a href="design-system.html">Tokens</a></nav></header><main id="main" class="learn-main">{body}</main><footer class="cl-footer">Frontend Atlas / 6.2 learning edition</footer><script src="learning-v62.js"></script>{js}</body></html>'
def actions(id): return f'<div class="learn-actions"><button data-study="{id}" data-key="saved" aria-pressed="false">Bookmark</button><button data-study="{id}" data-key="done" aria-pressed="false">Mark studied</button><span data-state="{id}" aria-live="polite"></span></div>'
def section(title,text): return f'<section><h2>{E(title)}</h2><p>{E(text)}</p></section>'
def quiz(id,q,good,bad):
 # rotate correct choice deterministically
 opts=[good,bad] if sum(map(ord,id))%2 else [bad,good]; ans=opts.index(good)
 return f'<form class="v62-quiz" data-answer="{ans}" data-explanation="{E(good)}"><fieldset><legend>{E(q)}</legend>'+''.join(f'<label><input type="radio" name="answer" value="{i}" required> {E(x)}</label>' for i,x in enumerate(opts))+'<button>Check answer</button><p role="status"></p></fieldset></form><noscript><details><summary>Answer</summary>'+E(good)+'</details></noscript>'
def flow(s): return '<figure class="v62-flow"><figcaption>Concept map, read in sequence</figcaption><ol>'+''.join(f'<li>{E(x.strip())}</li>' for x in s.split('→'))+'</ol></figure>'
for file in ['lessons-v62.txt','lessons-v62-extra.txt']:
 for line in (R/'data'/file).read_text().splitlines():
  n,t,level,definition,usage,anatomy,impl,code,exercise,q,good,bad,ref=line.split('|'); n=int(n); id='lesson-'+slug(t)
  out.append(dict(id=id,title=t,module=n,level=level,definition=definition,usage=usage,anatomy=anatomy,implementation=impl,code=code,exercise=exercise,question=q,answer=good,distractor=bad,source=ref,url=id+'.html'))
for l in out:
 id=l['id']; n=l['module']; t=l['title']; code=l['code']; ishtml=code.startswith('<') and n not in [4,16] # avoid misleading preview of page structure / metadata
 related=[a for a in out if a['id']!=id and a['module']==n] or [out[(out.index(l)+1)%len(out)]]
 preview=''
 if ishtml:
  src='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; form-action \'none\'"><style>body{font:16px system-ui;margin:16px;color:#243421;overflow-wrap:anywhere}input,button,select{font:inherit;max-width:100%}button{padding:6px 12px}*{max-inline-size:100%}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}</style>'+code+'</html>'
  preview=f'<details><summary>Open isolated example</summary><iframe title="{E(t)} example" sandbox="allow-scripts" loading="lazy" srcdoc="{E(src)}"></iframe><p>Local teaching example; no backend, submissions or external network access.</p></details>'
 body=f'<h1>{E(t)}</h1><p class="learn-lead">{E(l["definition"])}</p><a href="module-{n:02}.html">← Module overview</a> · <a href="lessons.html">All lessons</a>{actions(id)}<div class="v62-reading"><section><h2>Learning objectives</h2><ul><li>Explain {E(t.lower())} and its trade-offs.</li><li>Implement or describe the pattern below, then verify the stated exercise.</li></ul></section>{section("When to use / avoid",l["usage"])}<section><h2>Anatomy and visual explanation</h2>{flow(l["anatomy"])}</section>{section("Implementation and variations",l["implementation"])}<section><h2>Implementation example</h2><p>Teaching snippet; read the implementation notes for prerequisites and limitations.</p><pre tabindex="0"><code id="sample">{E(code)}</code></pre><button data-copy="sample">Copy source</button>{preview}</section>{section("Verification and common mistakes",l["exercise"])}<section><h2>Practical exercise and evaluation rubric</h2><p>{E(l["exercise"])}</p><ul><li>Record expected and actual results for the intended behavior and one failure case.</li><li>Where a UI is involved, check keyboard operation, narrow width and visible status; otherwise document why these checks do not apply.</li><li>Keep a reproducible artifact and explain one limitation.</li></ul></section><section><h2>Knowledge check</h2>{quiz(id,l["question"],l["answer"],l["distractor"])}</section><section><h2>Further reading</h2><p><a href="{E(l["source"])}">Official documentation / related reference</a>. References are learning pointers, not claims of full source review.</p><h3>Related lessons</h3>'+''.join(f'<p><a href="{a["url"]}">{E(a["title"])}</a></p>' for a in related[:3])+'</section></div>'
 save(l['url'],shell(t,body))
save('data/lessons-v62.json',json.dumps(out,indent=2,ensure_ascii=False))
# Preserve reference wording and two original lists. Cross-link overlapping topics to the same motion entry.
principles=[]
links={'rolling numbers':35,'staggering':28,'shared element transitions':22,'origin awareness':33,'morph':16,'squash and stretch':2,'squash stretch':2,'rubber banding':29,'skeleton screens':12,'interruptible motion':30,'fling':30,'anticipation':29,'anticipation wind-up':29,'follow through':29,'slow in slow out':29,'moving in arcs':30,'snappy timing':3,'exaggeration':2,'exaggerated feedback':4,'solid drawing in 3d':37,'doherty threshold':12,'frequency of use':40}
for i,table in enumerate([16,17],1):
 for j,(t,note) in enumerate(rows(table),1):
  t=name(t); key=slug(t).replace('-',' '); motion=links.get(key); principles.append(dict(id=f'principle-{i}-{j:02}',title=t,note=note,group=f'Reference list {i}',motion=motion))
effects=[dict(id=41+i,title=t,note=note,context=ctx) for i,(t,note,ctx) in enumerate(rows(18))]
tips=[dict(id=f'tip-{i:02}',title=name(t),note=note) for i,(t,note) in enumerate(rows(19),1)]
threats=[dict(id=f'threat-{i:02}',title=name(t),risk=r,note=m) for i,(t,r,m) in enumerate(rows(20),1)]
labs=[dict(id=f'lab-{i:02}',title=t,objective=o,evidence=e) for i,(t,o,e) in enumerate(rows(21),1)]
save('data/master-references-v62.json',json.dumps(dict(principles=principles,effects=effects,tips=tips,threats=threats,labs=labs),ensure_ascii=False,indent=2))
# Concrete contrasting examples for the visual rules. Text examples are explicit rather than fake screenshots.
pairs=[('Centered multi-line article paragraph','Start-aligned paragraph in LTR; adapt for RTL'),('Long button label wraps inside tiny control','Concise Save changes label with flexible width'),('All body copy is bold','Regular body copy; emphasize only key words'),('Unrelated gray tints across panels','Coherent neutral palette checked for contrast'),('Delete beside Save with equal prominence','Separate Delete from Save; confirm irreversible actions'),('Heading lines too widely separated','Tighter heading line-height with room for wraps'),('Heavy shadow on every card','One elevation scale for overlays and raised surfaces'),('SAVE YOUR CHANGES everywhere','Save changes'),('Low-contrast tinted text on brand fill','Foreground tested against actual fill'),('Text and icon baseline visually misaligned','Align optical baselines and inspect different font sizes'),('Email appears only as placeholder','Visible Email label plus optional example'),('Success uses unrelated hues in each view','Consistent success role with contrast-checked variants'),('Button text touches edges','Flexible inline padding; test narrow widths'),('Click here','Download report'),('Heading touches previous paragraph','Larger gap above heading than below'),('Invert every light theme color','Tune dark surfaces, saturation and contrast independently'),('Numbers centered in uneven columns','Right-align comparable numbers with tabular digits'),('Random gaps between text blocks','Use a spacing scale; adjust for text height'),('No results.','No saved projects. Create a project.'),('Landing action visually lost among links','Distinct primary action with comfortable hit area')]
def reference_page(title,subtitle,items,kind):
 body=f'<h1>{E(title)}</h1><p class="learn-lead">{E(subtitle)}</p><p><a href="lessons.html">← Learning library</a></p><div class="learn-controls"><label>Search entries <input type="search" data-filter="reference-list" placeholder="Name or explanation"></label><span data-count="reference-list" role="status"></span></div><div id="reference-list" class="v62-reference-list">'
 for i,r in enumerate(items):
  id=r['id']; t=r['title']; note=r['note']; body+=f'<article id="{id}" data-entry><h2>{i+1:02} · {E(t)}</h2>'
  if kind=='principle':
   body+=f'<p>{E(note)}</p><h3>Apply and evaluate</h3><p>Identify a task where {E(t.lower())} may help. Compare the baseline and changed version using task completion, errors and user feedback. Do not treat a heuristic as proof.</p>'
   related=[p for p in principles if p['id']!=id and (slug(p['title'])==slug(t) or r.get('motion') and p.get('motion')==r['motion'])]
   if r.get('motion'):body+=f'<p><a href="motion.html#motion-{r["motion"]}">Explore related motion example →</a></p>'
   if related:body+='<p>Related: '+', '.join(f'<a href="#{p["id"]}">{E(p["title"])}</a>' for p in related[:5])+'</p>'
  elif kind=='tip':
   before,after=pairs[i]; body+=f'<p>{E(note)}</p><div class="v62-compare"><div><strong>Before</strong><p>{E(before)}</p></div><div><strong>After</strong><p>{E(after)}</p></div></div><p>Review this change on a real interface, check keyboard and contrast where applicable, and record the user impact.</p>'
  else:
   body+=f'<h3>Risk area</h3><p>{E(r["risk"])}</p><h3>Defensive controls</h3><p>{E(note)}</p><h3>Verification</h3><p>In an authorized local or staging system, review the relevant configuration and write a negative regression test proving the intended boundary is enforced. Record evidence, remediation owner and retest status. No exploit payloads or live-target instructions are included.</p><p><a href="https://cheatsheetseries.owasp.org/">OWASP defensive reference</a></p>'
  body+=actions(id)+'</article>'
 body+='</div>';return shell(title,body)
save('principles.html',reference_page('Principles & heuristics','The two supplied lists: 39 entries including overlaps. Treat them as contextual hypotheses; cross-links reuse the original motion examples.',principles,'principle'))
save('design-review.html',reference_page('Visual design checklist','20 contextual design rules with contrasting examples and locally saved review progress.',tips,'tip'))
sec=reference_page('Secure frontend & API engineering','20 defensive threat classes from the supplied reference. Authorized local practice only.',threats,'security');sec=sec.replace('<div id="reference-list"','<p><a class="cl-button" href="security-labs.html">Open eight safe practice exercises</a></p><div class="learn-controls"><label>Search individual lessons <input type="search" data-filter="lesson-list"></label><label>Module <select data-module-filter="lesson-list"><option value="all">All modules</option>'+''.join(f'<option value="{i+1}">{E(m["title"])}</option>' for i,m in enumerate(mods))+'</select></label><label><input type="checkbox" data-saved-filter="lesson-list"> Bookmarked only</label><span data-count="lesson-list" role="status"></span></div><div id="lesson-list" class="v62-reference-list">'
for l in out:body+=f'<article data-entry data-module="{l["module"]}" data-id="{l["id"]}"><h2><a href="{l["url"]}">{E(l["title"])}</a></h2><p>{E(l["definition"])}</p><span data-state="{l["id"]}"></span></article>'
save('lessons.html',shell('Individual lessons',body+'</div>'))
# integrate links without rewriting original pages. One-time generation on v6.1 baseline.
for n in range(1,23):
 p=R/f'module-{n:02}.html'; s=p.read_text(); block='<section class="v62-module"><h2>Individual lessons · v6.2</h2><ul>'+''.join(f'<li><a href="{l["url"]}">{E(l["title"])}</a></li>' for l in out if l['module']==n)+'</ul>'
 if n in [2,3,6,22]:block+='<p><a href="principles.html">Principles & heuristics</a> · <a href="design-review.html">Visual design checklist</a></p>'
 if n==15:block+='<p><a href="security.html">Defensive threat curriculum</a> · <a href="security-labs.html">Safe practice exercises</a></p>'
 if n in [20,22]:block+='<p><a href="motion.html#motion-41">Advanced visual effects</a></p>'
 s=s.replace('<h2>Full topic catalogue</h2>',block+'</section><h2>Full topic catalogue</h2>',1);p.write_text(s)
p=R/'curriculum.html';s=p.read_text().replace('<section id="paths">','<section><h2>Detailed curriculum expansion</h2><p><a class="cl-button" href="lessons.html">Browse individual lessons →</a></p><p><a href="principles.html">Principles & heuristics</a> · <a href="design-review.html">Visual design checklist</a> · <a href="security.html">Security engineering</a> · <a href="motion.html#motion-41">Advanced effects</a></p></section><section id="paths">',1);p.write_text(s)
print(len(out),'authored lessons',len(principles),'principles',len(effects),'effects',len(tips),'rules',len(threats),'threats',len(labs),'labs')
