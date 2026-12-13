/* Static checks on inert markup; no input code is executed or inserted into the host page. */
(function(root){'use strict';
const limit=400000, categories=['Structure','Accessibility','SEO','Forms','Responsive','Performance','Security','Design'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bytes=s=>new TextEncoder().encode(s).length;
const compact=s=>String(s||'').replace(/\s+/g,' ').trim();
function parse(source){const t=document.createElement('template');t.innerHTML=source;return t.content;}
function wrapper(source,tag){const clean=source.replace(/<!--[\s\S]*?-->|<(script|style|textarea|title)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'');const m=clean.match(new RegExp('<'+tag+'(?=\\s|>)(?:[^>"\']|"[^"]*"|\'[^\']*\')*>','i'));return m?parse(m[0].replace(new RegExp('^<'+tag,'i'),'<div')+'</div>').firstElementChild:null;}
function identify(e,i){return e.localName+(e.id?'#'+e.id.slice(0,100):'')+' (element '+(i+1)+')';}
function analyze(source,css='',js=''){
 if(typeof source!=='string'||typeof css!=='string'||typeof js!=='string'||bytes(source+css+js)>limit)throw Error('Source must be text and at most 400 KB combined.');
 if(!source.trim())throw Error('Enter HTML to inspect.');
 const f=parse(source), nodes=[...f.querySelectorAll('*')];if(nodes.length>6000)throw Error('Too many elements (maximum 6,000).');
 const issues=[];const add=(rule,category,severity,title,evidence,fix,kind='Static check')=>issues.push({id:rule+'-'+issues.length,rule,category,severity,title,evidence:String(evidence).slice(0,300),fix,kind,status:'Open',note:''});
 const at=e=>identify(e,nodes.indexOf(e)); const all=s=>[...f.querySelectorAll(s)];const html=wrapper(source,'html');const ids=new Map();for(const e of nodes)if(e.id){if(!ids.has(e.id))ids.set(e.id,[]);ids.get(e.id).push(e);}
 const name=e=>compact(e.getAttribute('aria-label'))||compact((e.getAttribute('aria-labelledby')||'').split(/\s+/).map(id=>ids.get(id)?.[0]?.textContent||'').join(' '))||compact(e.textContent)||all('img[alt]').filter(i=>e.contains(i)).map(i=>compact(i.alt)).join(' ');
 const labeled=e=>compact(e.getAttribute('aria-label'))||compact((e.getAttribute('aria-labelledby')||'').split(/\s+/).map(id=>ids.get(id)?.[0]?.textContent||'').join(' '))||compact(e.closest('label')?.textContent)|| (e.id&&all('label[for]').some(l=>l.htmlFor===e.id&&compact(l.textContent)));
 if(!/^\s*(?:<!--[\s\S]*?-->\s*)*<!doctype\s+html\s*>/i.test(source))add('doctype','Structure','Medium','HTML doctype not detected','Document start','Use <!doctype html> for a complete standards-mode document. Fragments may intentionally omit it.');
 if(!html?.getAttribute('lang')?.trim())add('lang','Accessibility','High','Document language missing','html element','Set the primary language, e.g. <html lang="en">.');
 if(!all('main,[role="main"]').length)add('main','Structure','Low','Main landmark not detected','Document','Use <main> around the primary content where appropriate.');
 const hs=all('h1,h2,h3,h4,h5,h6');if(!all('h1').length)add('h1','Structure','Medium','No H1 heading','Document','Provide a descriptive primary heading.');
 let prev=0;for(const h of hs){const level=+h.localName[1];if(prev&&level>prev+1)add('heading-order','Structure','Medium','Heading level skips a level',at(h), 'Review the hierarchy; use heading levels to express nesting rather than font size.','Review');if(!compact(h.textContent))add('empty-heading','Accessibility','Medium','Empty heading',at(h),'Give the heading meaningful text or remove it.');prev=level;}
 for(const [id,els] of ids)if(els.length>1)add('duplicate-id','Structure','High','Duplicate ID',id+' appears '+els.length+' times','Assign unique IDs and update associated labels and ARIA references.');
 for(const e of all('img')){if(!e.hasAttribute('alt'))add('alt','Accessibility','High','Image missing alt attribute',at(e),'Provide a useful text alternative or alt="" for a decorative image.');if(!e.hasAttribute('width')||!e.hasAttribute('height'))add('image-size','Performance','Low','Image dimensions not declared',at(e),'Reserve space using dimensions or CSS aspect-ratio to reduce layout shifts.','Review');}
 for(const e of all('button,a[href],[role="button"],[role="link"]'))if(!name(e))add('name','Accessibility','High','Interactive element may lack an accessible name',at(e),'Supply visible text or an appropriate aria-label / aria-labelledby. Check the actual accessibility tree.','Review');
 for(const e of all('[tabindex]'))if(Number(e.getAttribute('tabindex'))>0)add('tabindex','Accessibility','Medium','Positive tabindex',at(e),'Use natural DOM order and tabindex="0" or -1 where needed.');
 for(const e of all('[aria-labelledby],[aria-describedby]'))for(const attr of ['aria-labelledby','aria-describedby'])if(e.hasAttribute(attr))for(const id of compact(e.getAttribute(attr)).split(' ').filter(Boolean))if(!ids.has(id))add('aria-reference','Accessibility','High','ARIA reference not found',at(e)+' → '+id,'Reference an existing unique ID.');
 for(const e of all('iframe'))if(!compact(e.title)&&!compact(e.getAttribute('aria-label')))add('frame-title','Accessibility','Medium','Frame missing descriptive title',at(e),'Give the iframe a meaningful title.');
 for(const e of all('input,select,textarea')){if(e.localName==='input'&&['hidden','submit','reset','button','image'].includes(e.type))continue;if(!labeled(e))add('label','Forms','High','Form control label not detected',at(e),'Associate a visible <label> using for/id or wrapping. Placeholder text alone is insufficient.','Review');if(e.required&&!e.hasAttribute('aria-describedby'))add('required-hint','Forms','Low','Review required field guidance',at(e),'Explain required fields and link relevant instructions or errors. Native required already conveys the required state.','Review');}
 for(const e of all('label[for]'))if(!ids.has(e.htmlFor))add('label-target','Forms','High','Label target not found',at(e)+' → '+e.htmlFor,'Match the for attribute to a unique control ID.');
 for(const e of all('form button:not([type])'))add('button-type','Forms','Medium','Implicit submit button',at(e),'Use type="button" for non-submit actions or type="submit" intentionally.','Review');
 for(const e of all('input[type="password"]'))if(e.closest('form')&&(e.closest('form').getAttribute('method')||'get').toLowerCase()==='get')add('password-get','Security','High','Password form may use GET',at(e),'Use HTTPS and a server-side POST workflow; never put credentials in URLs.');
 const meta=n=>all('meta').find(e=>(e.getAttribute('name')||'').toLowerCase()===n)?.getAttribute('content')||'';
 if(!compact(all('title')[0]?.textContent))add('title','SEO','High','Page title missing','title element','Add a descriptive, unique <title> to the document head.');
 if(!compact(meta('description')))add('description','SEO','Medium','Meta description missing','meta[name=description]','Write a concise, page-specific description.');
 if(!all('link[rel~="canonical"]').length)add('canonical','SEO','Low','Canonical URL not declared','Document','Consider a canonical URL for indexable pages with duplicate variants.','Review');
 if(/\bnoindex\b/i.test(meta('robots')))add('noindex','SEO','Medium','Noindex directive present','meta[name=robots]','Confirm the page is intentionally excluded from search results.','Review');
 const vp=meta('viewport');if(!/width\s*=\s*device-width/i.test(vp))add('viewport','Responsive','High','Responsive viewport not detected','meta[name=viewport]','Use width=device-width, initial-scale=1.');
 if(/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(?:\s|,|$)/i.test(vp))add('zoom','Accessibility','High','Viewport may restrict zoom',vp,'Allow users to zoom; remove restrictive viewport settings.');
 const styles=all('style').map(e=>e.textContent).join('\n')+'\n'+css;
 if(/\b(?:min-)?width\s*:\s*(?:[5-9]\d{2}|\d{4,})px\b/i.test(styles+'\n'+all('[style]').map(e=>e.getAttribute('style')).join('\n')))add('fixed-width','Responsive','Medium','Large fixed width detected','CSS source','Check narrow viewports; use flexible widths, max-width, or responsive breakpoints.','Review');
 if(/(?:outline\s*:\s*(?:none|0\b))/i.test(styles))add('focus-style','Accessibility','Medium','Outline removal detected','CSS source','Verify an equally visible replacement focus style.','Review');
 if(/@import\b/i.test(styles))add('css-import','Performance','Low','CSS @import detected','CSS source','Review request chains and stylesheet loading order.','Review');
 for(const e of all('script[src]'))if(!e.hasAttribute('defer')&&!e.hasAttribute('async')&&e.type!=='module')add('script-loading','Performance','Low','External script without async/defer',at(e),'Review placement, dependencies and whether deferred loading is appropriate.','Review');
 for(const e of nodes){if([...e.attributes].some(a=>/^on/i.test(a.name)))add('inline-handler','Security','Medium','Inline event handler',at(e),'Prefer addEventListener and a restrictive CSP; validate untrusted data.','Review');if([...e.attributes].some(a=>['href','src','action','formaction','xlink:href'].includes(a.name)&&/^\s*javascript:/i.test(a.value)))add('javascript-url','Security','High','JavaScript URL detected',at(e),'Use safe links and event listeners; validate URL schemes.');if(e.localName==='a'&&e.target==='_blank'&&!/\b(noopener|noreferrer)\b/i.test(e.rel))add('blank-target','Security','Low','New-tab link lacks explicit noopener',at(e),'Add rel="noopener" for explicit opener isolation; modern browsers often imply it.','Review');}
 const scriptText=all('script:not([src])').map(e=>e.textContent).join('\n')+'\n'+js;
 if(/\b(?:innerHTML|outerHTML)\s*=|\binsertAdjacentHTML\s*\(/.test(scriptText))add('html-sink','Security','Medium','HTML insertion sink detected','JavaScript source','Review whether untrusted input reaches this sink. Prefer textContent or validated, sanitized HTML.','Review');
 if(/\beval\s*\(|\bnew\s+Function\s*\(/.test(scriptText))add('eval','Security','Medium','Dynamic code evaluation detected','JavaScript source','Avoid evaluating untrusted strings; replace with explicit logic.','Review');
 if(/https?:\/\//i.test(styles)&&/url\s*\(/i.test(styles))add('external-css','Performance','Low','External CSS resource may be referenced','CSS source','Review real network requests, caching and resource sizes separately.','Review');
 const stats={sourceBytes:bytes(source+css+js),elements:nodes.length,images:all('img').length,forms:all('form').length,scripts:all('script').length+(js.trim()?1:0),styles:all('style').length+all('link[rel~="stylesheet"]').length+(css.trim()?1:0)};
 return {issues,stats};
}
/* Allowlisted projection for layout only. No URL-bearing attributes, nested frames, custom elements, SVG, scripts or forms submission. */
const allowed=new Set('main header footer nav article aside section div span p h1 h2 h3 h4 h5 h6 ul ol li dl dt dd figure figcaption img a button label input select option optgroup textarea form fieldset legend details summary table caption thead tbody tfoot tr td th colgroup col blockquote pre code strong em b i small time br hr picture progress meter address mark sup sub'.split(' '));
const voids=new Set('img input br hr col'.split(' '));const attrs=new Set('id class style title lang dir role alt width height type value placeholder name for disabled checked selected multiple required readonly hidden open colspan rowspan scope min max step rows cols size autocomplete tabindex'.split(' '));
function project(source,extraCSS=''){
 const frag=parse(source);const css=[...frag.querySelectorAll('style')].map(x=>x.textContent).join('\n')+'\n'+extraCSS;
 function walk(n){if(n.nodeType===3)return esc(n.textContent);if(n.nodeType!==1)return '';const tag=n.localName;if(!allowed.has(tag)||n.namespaceURI!=='http://www.w3.org/1999/xhtml')return '';const a=[...n.attributes].filter(x=>attrs.has(x.name)||/^aria-[a-z-]+$/.test(x.name)).map(x=>' '+x.name+'="'+esc(x.value)+'"').join('');return '<'+tag+a+'>'+(!voids.has(tag)?[...n.childNodes].map(walk).join('')+'</'+tag+'>':'');}
 const body=wrapper(source,'body'), html=wrapper(source,'html');const wrapperAttrs=e=>e?['class','id','style','dir','lang'].filter(a=>e.hasAttribute(a)).map(a=>' '+a+'="'+esc(e.getAttribute(a))+'"').join(''):'';
 return {markup:[...frag.childNodes].map(walk).join(''),css,bodyAttrs:wrapperAttrs(body),htmlAttrs:wrapperAttrs(html)};
}
root.AtlasInspector=Object.freeze({analyze,project,limit,categories,esc,bytes});
})(globalThis);
