/* Controlled, opaque-origin layout measurement. Only our nonce-authorized script runs. */
(function(root){'use strict';
function measure(token,css){
 const style=document.createElement('style');style.textContent=css;document.head.append(style);
 const guard=document.createElement('style');guard.textContent='*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}';document.head.append(guard);
 const rgb=v=>{const m=v.match(/^rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(?:\s*,\s*(\d+(?:\.\d+)?))?\s*\)$/);return m?[+m[1],+m[2],+m[3],m[4]===undefined?1:+m[4]]:null;};
 const luminance=c=>c.slice(0,3).map(n=>n/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[0.2126,0.7152,0.0722][i],0);
 const contrast=(e,s)=>{const fg=rgb(s.color);if(!fg||fg[3]!==1)return null;let bg=null;for(let x=e;x;x=x.parentElement){const t=getComputedStyle(x);if(t.opacity!=='1'||t.backgroundImage!=='none'||t.mixBlendMode!=='normal'||t.filter!=='none')return null;const c=rgb(t.backgroundColor);if(!c)return null;if(!bg){if(c[3]===1)bg=c;else if(c[3]!==0)return null;}}bg=bg||[255,255,255,1];const a=luminance(fg),b=luminance(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05),size=parseFloat(s.fontSize),large=size>=24||(size>=18.6667&&Number(s.fontWeight)>=700);return {ratio:Math.round(ratio*100)/100,threshold:large?3:4.5,below:ratio<(large?3:4.5)};};
 const run=()=>{const width=window.innerWidth;if(width<1){setTimeout(run,50);return;}const start=performance.now(), all=[...document.body.querySelectorAll('*')], overflow=[], small=[], lowContrast=[], fontSizes=new Set(), gaps=new Set(), colors=new Set();let totalOverflow=0,totalSmall=0,totalLowContrast=0;
 for(const e of all){const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(!r.width||!r.height||s.visibility==='hidden')continue;const label=e.localName+(e.id?'#'+e.id.slice(0,80):'');if(r.left< -1||r.right>width+1){totalOverflow++;if(overflow.length<12)overflow.push({label,left:Math.round(r.left),right:Math.round(r.right)});}
 if(e.matches('button,input:not([type=hidden]),select,textarea,[role=button]')&&(r.width<24||r.height<24)){totalSmall++;if(small.length<12)small.push({label,width:Math.round(r.width),height:Math.round(r.height)});}
 if([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())){fontSizes.add(s.fontSize);colors.add(s.color);const c=contrast(e,s);if(c?.below){totalLowContrast++;if(lowContrast.length<12)lowContrast.push({label,ratio:c.ratio,threshold:c.threshold});}}if(s.gap!=='normal'&&s.gap!=='0px')gaps.add(s.gap);
 }
 parent.postMessage({type:'atlas-inspector-measure',token,width,scrollWidth:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),height:document.documentElement.scrollHeight,elements:all.length,overflow,small,totalOverflow,totalSmall,lowContrast,totalLowContrast,fontSizes:[...fontSizes].slice(0,30),gaps:[...gaps].slice(0,30),colors:[...colors].slice(0,30),sampleMs:Math.round((performance.now()-start)*100)/100},'*');};
 setTimeout(run,50);
}
const json=x=>JSON.stringify(x).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
function build(source,css,token){const p=root.AtlasInspector.project(source,css),nonce=token.replace(/[^a-zA-Z0-9]/g,'');const policy=`default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; img-src 'none'; font-src 'none'; connect-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'`;
 return '<!doctype html><html'+p.htmlAttrs+'><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+policy+'"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body'+p.bodyAttrs+'>'+p.markup+'<script nonce="'+nonce+'">('+measure.toString()+')('+json(token)+','+json(p.css)+');</'+'script></body></html>';}
root.AtlasInspectorPreview=Object.freeze({build});
})(globalThis);
