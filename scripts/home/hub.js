(() => {'use strict';
 const $=id=>document.getElementById(id), entries=[];
 const add=(kind,title,description,url)=>entries.push({kind,title,description,url});
 document.querySelectorAll('.hub-directory a').forEach(a=>add('Tool',a.textContent,a.closest('div').querySelector('h3').textContent,a.getAttribute('href')));
 for(const m of window.ATLAS_CURRICULUM||[])add('Module',m.title,m.topics,m.url);
 for(const m of window.ATLAS_LESSONS||[])add('Lesson / reference',m.title,m.topics,m.url);
 for(const m of window.ATLAS_COMPONENTS||[])add('Component',m.name,m.purpose+' '+m.category,'components.html#'+m.id);
 for(const m of window.ATLAS_MOTION||[])add('Motion',m.name,m.description+' '+m.category,'motion.html#motion-'+m.id);
 for(const m of window.ATLAS_ARCHITECTURE||[])add('Architecture',m.title,m.keywords,'architecture.html#'+m.id);
 for(const m of window.ATLAS_MOTION_STUDIO||[])add('Motion studio',m.title,m.keywords,'motion-studio.html#'+m.id);
 const query=$('hub-query'),kind=$('hub-kind'),list=$('hub-results'),more=$('hub-more');let limit=20;
 function render(){const q=query.value.trim();const found=entries.filter(m=>(kind.value==='all'||kind.value===m.kind)&&AtlasCore.matches(q,m.title+' '+m.description+' '+m.kind));if(q){found.sort((a,b)=>Number(AtlasCore.matches(q,b.title))-Number(AtlasCore.matches(q,a.title))||a.title.localeCompare(b.title));}list.replaceChildren();for(const m of found.slice(0,limit)){const li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('small');a.href=(window.AtlasRoutes?.url||((x)=>x))(m.url);a.textContent=m.title;s.textContent=m.kind+' · '+String(m.description||'').slice(0,140);li.append(a,s);list.append(li);} $('hub-count').textContent=found.length?`Showing ${Math.min(limit,found.length)} of ${found.length} results`:'No matching results. Try another keyword or type.';more.hidden=limit>=found.length;}
 query.addEventListener('input',()=>{limit=20;render()});kind.addEventListener('change',()=>{limit=20;render()});more.addEventListener('click',()=>{limit+=20;render()});document.querySelector('.hub-search').hidden=false;render();
 const lessons=entries.filter(m=>m.kind==='Lesson / reference'&&/^lesson-.*\.html$/.test(m.url));const state=AtlasCore.read('atlas.lessons.v62',{},AtlasCore.object);const studied=lessons.filter(m=>state[m.url.slice(0,-5)]?.done===true);const saved=lessons.filter(m=>state[m.url.slice(0,-5)]?.saved===true);const ids=new Set((window.ATLAS_COMPONENTS||[]).map(x=>x.id));const components=new Set(AtlasCore.read('atlas.v3.studied',[],Array.isArray).filter(x=>ids.has(x)));$('hub-progress').textContent=`${studied.length} of ${lessons.length} lessons studied · ${saved.length} lessons bookmarked · ${components.size} of ${ids.size} components studied`;
 const next=lessons.find(m=>state[m.url.slice(0,-5)]?.saved&&!state[m.url.slice(0,-5)]?.done)||lessons.find(m=>!state[m.url.slice(0,-5)]?.done);if(next){$('hub-resume').href=(window.AtlasRoutes?.url||((x)=>x))(next.url);$('hub-resume').textContent='Continue: '+next.title+' →';}else{$('hub-resume').textContent='Review completed lessons →';}
 if(location.hash==='#find')query.focus({preventScroll:true});
})();
