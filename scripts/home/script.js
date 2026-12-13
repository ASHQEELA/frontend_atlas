(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const el = (tag, text, cls) => { const n = document.createElement(tag); if (text != null) n.textContent = text; if (cls) n.className = cls; return n; };
  const button = (text, fn, cls = 'atlas-control') => { const b = el('button', text, cls); b.type = 'button'; b.addEventListener('click', fn); return b; };
  const announce = text => { $('#siteAnnouncement').textContent = text; };
  const store = {get:(key,fallback)=>AtlasCore.read('atlas.v2.'+key,fallback,v=>v!=null),set:(key,value)=>AtlasCore.write('atlas.v2.'+key,value)};
  const matches = AtlasCore.matches;
  const search = $('#catalogSearch'), cards = $$('.library-card'), filters = $$('.filter-chip');
  const savedData = store.get('saved', []);
  const saved = new Set(Array.isArray(savedData) ? savedData.filter(id => typeof id === 'string') : []);
  let activeFilter = 'all', savedOnly = false;
  const dialog = $('#atlasDialog'), dialogTitle = $('#dialogTitle'), dialogBody = $('#dialogBody');
  let dialogReturn = null;
  function showDialog(title, content) {
    if (!dialog.open) dialogReturn = document.activeElement;
    dialogTitle.textContent = title; dialogBody.replaceChildren(content); dialogBody.scrollTop = 0;
    if (!dialog.open) dialog.showModal();
    (dialogBody.querySelector('[data-autofocus]') || $('#dialogClose')).focus();
  }
  $('#dialogClose').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { if (dialogReturn?.isConnected && !dialogReturn.closest('[hidden]')) dialogReturn.focus(); });
  dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
  const guides = cards.map((card, i) => ({ card, data: window.ATLAS_GUIDES[i], title: $('h3', card).textContent.trim(), description: $('p', card).textContent.trim() }));
  function updateCatalog() {
    let visible = 0;
    guides.forEach(({card,data,title,description}) => {
      const show = (activeFilter === 'all' || card.dataset.category === activeFilter) && (!savedOnly || saved.has(data[0])) && matches(search.value, [title,description,card.dataset.search,card.textContent,...data.slice(1,5)].join(' '));
      card.hidden = !show; if (show) visible++;
    });
    $('#noResults').hidden = visible !== 0;
    $('#catalogCount').textContent = `${visible} of ${cards.length} guides`;
    const sf = $('#savedFilter'); sf.textContent = `${savedOnly ? '★' : '☆'} Saved (${guides.filter(g => saved.has(g.data[0])).length})`; sf.setAttribute('aria-pressed', String(savedOnly));
    filters.forEach(b => { const active = b.dataset.filter === activeFilter; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
  }
  function toggleSave(guide) {
    const id = guide.data[0]; if (saved.has(id)) saved.delete(id); else saved.add(id);
    store.set('saved', [...saved]);
    const b = $('.save-guide', guide.card), state = saved.has(id); b.textContent = state ? '★' : '☆'; b.setAttribute('aria-pressed', String(state)); b.setAttribute('aria-label', `${state ? 'Remove saved' : 'Save'} guide: ${guide.title}`);
    updateCatalog(); announce(state ? 'Guide saved.' : 'Guide removed from saved guides.');
  }
  async function copyCode(code, trigger) {
    try { await navigator.clipboard.writeText(code); trigger.textContent = 'Copied ✓'; }
    catch { const area = el('textarea'); area.value = code; area.setAttribute('aria-label','Code to copy'); trigger.after(area); area.focus(); area.select(); trigger.textContent = 'Select and copy code manually'; }
  }
  function openGuide(guide) {
    const content = el('div', null, 'guide-detail'); const [,use,structure,practice,qa,code] = guide.data;
    content.append(el('p', guide.description, 'guide-lead'));
    for (const [heading, text] of [['When to use',use],['Typical structure',structure],['Design considerations',practice],['QA checklist',qa]]) { const block = el('section'); block.append(el('h3',heading),el('p',text)); content.append(block); }
    const codeHead = el('div',null,'code-heading'); const copy = button('Copy HTML', () => copyCode(code,copy)); codeHead.append(el('h3','HTML starting point'),copy); const pre = el('pre'); pre.append(el('code',code)); content.append(codeHead,pre,el('small','Illustrative markup only. Example routes require your own backend; style and validate for your use case.'));
    const save = button(saved.has(guide.data[0]) ? '★ Remove from saved' : '☆ Save guide', () => { toggleSave(guide); save.textContent = saved.has(guide.data[0]) ? '★ Remove from saved' : '☆ Save guide'; }); content.append(save);
    showDialog(guide.title,content);
  }
  guides.forEach(g => {
    g.card.id = 'guide-' + g.data[0]; const actions = el('div', null, 'guide-actions');
    const view = button('Open guide ↗', () => openGuide(g)); view.setAttribute('aria-label','Open guide: '+g.title);
    const save = button(saved.has(g.data[0]) ? '★' : '☆', () => toggleSave(g), 'atlas-control save-guide'); save.setAttribute('aria-pressed',String(saved.has(g.data[0]))); save.setAttribute('aria-label',`${saved.has(g.data[0]) ? 'Remove saved' : 'Save'} guide: ${g.title}`);
    actions.append(view,save); g.card.append(actions);
  });
  function clearCatalog() { search.value = ''; activeFilter = 'all'; savedOnly = false; updateCatalog(); }
  search.addEventListener('input',updateCatalog);
  filters.forEach(b => b.addEventListener('click', () => { activeFilter = b.dataset.filter; updateCatalog(); }));
  $('#savedFilter').addEventListener('click', () => { savedOnly = !savedOnly; updateCatalog(); });
  $('#clearCatalog').addEventListener('click',clearCatalog); updateCatalog();
  const chapters = $$('main section[id]');
  function globalSearch() {
    const wrap = el('div'); const label = el('label','Search chapters, guides, components and labs'); label.htmlFor = 'globalQuery'; const input = el('input'); input.id = 'globalQuery'; input.type = 'search'; input.placeholder = 'e.g. accessibility, checkout, modal'; input.className = 'atlas-input'; input.dataset.autofocus = '';
    const results = el('div',null,'search-results'); const count = el('p',null,'search-count'); count.setAttribute('role','status');
    function render() {
      const q = input.value; results.replaceChildren(); let found = 0;
      chapters.forEach(s => { const title = $('h1,h2',s)?.textContent.trim(); if (!title) return; const nav = $$('.nav-link').find(a => a.hash === '#'+s.id); const name = nav ? nav.textContent.replace(/^[^\p{L}]+/u,'').trim() : title;
        if (!matches(q,`${s.id} ${title} ${name}`)) return; found++;
        const link = el('a',`${name} — ${title}`,'search-result'); link.href = '#'+s.id; link.addEventListener('click',() => { dialog.close(); setTimeout(() => { const heading = $('h1,h2',s); heading.tabIndex = -1; heading.focus({preventScroll:true}); },0); }); results.append(link);
      });
      guides.forEach(g => { if (!matches(q,[g.title,g.description,g.card.dataset.search,...g.data.slice(1,5)].join(' '))) return; found++; results.append(button('Guide · '+g.title,() => openGuide(g),'search-result')); });
      if (q.trim() && matches(q,'frontend quality inspector audit html css accessibility seo responsive overflow security QA report')) { found++; const link=el('a','Tool · Frontend Quality Inspector','search-result'); link.href=(window.AtlasRoutes?.url||((x)=>x))('inspector.html'); results.append(link); }
    if (q.trim() && matches(q,'learning dashboard academy course exam assessment assignments study notes offline progress')) { found++; const link=el('a','Tool · Learning dashboard','search-result'); link.href=AtlasRoutes.url('academy.html'); results.append(link); }
      if (q.trim() && matches(q,'design system generator tokens color palette contrast typography spacing shadow theme tailwind')) { found++; const link=el('a','Tool · Design system studio','search-result'); link.href=(window.AtlasRoutes?.url||((x)=>x))('design-system.html'); results.append(link); }
      if (q.trim() && matches(q,'visual website builder drag drop layout sections page canvas design export')) { found++; const link=el('a','Tool · Visual website builder','search-result'); link.href=(window.AtlasRoutes?.url||((x)=>x))('builder.html'); results.append(link); }
      if (q.trim() && matches(q,'live code playground editor html css javascript react tailwind experiment')) { found++; const link=el('a','Tool · Live code playground','search-result'); link.href=(window.AtlasRoutes?.url||((x)=>x))('playground.html'); results.append(link); }
      if (q.trim()) (window.ATLAS_COMPONENTS || []).forEach(c => { if (!matches(q,[c.name,c.category,c.purpose,c.accessibility].join(' '))) return; found++; const link=el('a','Component · '+c.name,'search-result'); link.href=(window.AtlasRoutes?.url||((x)=>x))('components.html#'+c.id); results.append(link); });
      if (q.trim()) (window.ATLAS_CURRICULUM || []).forEach(m => { if (!matches(q, m.title+' '+m.topics)) return; found++; const link=el('a','Module · '+m.title,'search-result'); link.href=(window.AtlasRoutes?.url||((x)=>x))(m.url); results.append(link); });
      if (q.trim()) (window.ATLAS_LESSONS || []).forEach(m => { if (!matches(q, m.title+' '+m.topics)) return; found++; const link=el('a','Lesson · '+m.title,'search-result'); link.href=(window.AtlasRoutes?.url||((x)=>x))(m.url); results.append(link); });
      if (q.trim()) (window.ATLAS_MOTION || []).forEach(m => { if (!matches(q, m.name+' '+m.description+' '+m.category)) return; found++; const link=el('a','Motion · '+m.name,'search-result'); link.href=(window.AtlasRoutes?.url||((x)=>x))('motion.html#motion-'+m.id); results.append(link); });
      if (q.trim()) (window.ATLAS_ARCHITECTURE || []).forEach(m => { if (!matches(q, m.title+' '+m.keywords)) return; found++; const link=el('a','Architecture lab · '+m.title,'search-result'); link.href=(window.AtlasRoutes?.url||((x)=>x))('architecture.html#'+m.id); results.append(link); });
      if (q.trim()) (window.ATLAS_MOTION_STUDIO || []).forEach(m => { if (!matches(q,m.title+' '+m.keywords)) return; found++; const link=el('a','Motion studio · '+m.title,'search-result'); link.href=(window.AtlasRoutes?.url||((x)=>x))('motion-studio.html#'+m.id); results.append(link); });
      count.textContent = `${found} result${found===1?'':'s'}`; if (!found) results.append(el('p','No matches. Try a shorter search.'));
    }
    input.addEventListener('input',render); wrap.append(label,input,count,results); render(); showDialog('Search the atlas',wrap);
  }
  $('#globalSearchTrigger').addEventListener('click',globalSearch);
  document.addEventListener('keydown',e => {
    const editing = ['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!dialog.open) globalSearch(); }
    if (e.key === '/' && !editing && !dialog.open && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); search.focus(); }
  });
  // Original component playground: all visible actions now have meaningful feedback.
  let toastTimer;
  function toast(message) { const t = $('#demoToast'); clearTimeout(toastTimer); t.textContent = message; t.classList.add('show'); toastTimer = setTimeout(() => t.classList.remove('show'),3500); }
  $('.demo-primary').addEventListener('click', () => { const input = $('#demoInput'); if (!input.value.trim()) { toast('Enter a project name first.'); input.focus(); return; } toast(`✓ Example saved: ${input.value.trim()}`); });
  $('.demo-secondary').addEventListener('click', () => toast(`Notifications ${$('#demoCheck').checked ? 'enabled' : 'disabled'} in this example.`));
  $('.demo-quiet').addEventListener('click', () => { $('#demoInput').value = ''; $('#demoCheck').checked = true; toast('Example reset.'); });
  $('#toastTrigger').addEventListener('click', () => toast('✓ Example feedback: your changes have been saved.'));
  $$('.state-button:not(:disabled)').forEach(b => b.addEventListener('click',() => { const msg = 'Example action activated. This is a visual state demonstration.'; announce(msg); $('#stateDemoFeedback').textContent = msg; }));
  const stateFeedback = el('p','Activate a sample button to see feedback.','lab-note'); stateFeedback.id='stateDemoFeedback'; stateFeedback.setAttribute('role','status'); $('.state-grid').after(stateFeedback);
  // Expandable component groups, with practical guidance.
  const componentNotes = [
    ['Use links to navigate; use buttons to perform actions.','Test keyboard navigation, active location and back/forward history.'],
    ['Prefer one primary action per task. Use a descriptive accessible name for icon-only buttons.','Test disabled, focus, loading and repeated activation.'],
    ['Use labels and native input types; keep validation next to the related field.','Test keyboard, autofill, required fields and invalid formats.'],
    ['Use disclosure for optional content; reserve dialogs for focused interruptions.','Test focus entry, Escape, return focus and content overflow.'],
    ['Use semantic tables for tabular data and provide text alternatives for charts.','Test empty data, large values, sorting and narrow screens.'],
    ['Announce status changes without stealing focus. Explain how to recover from failures.','Test delayed responses, errors, success and repeated operations.']
  ];
  $$('.component-row').forEach((row,i) => { const details = el('details',null,'component-disclosure'); const summary = el('summary'); summary.append(...row.childNodes); const note = el('div',null,'component-note'); note.append(el('p',componentNotes[i][0]),el('p','QA: '+componentNotes[i][1])); details.append(summary,note); row.append(details); });
  // Local review persistence and export.
  const checklist = $$('#checklistItems input[type="checkbox"]'); const oldChecks = store.get('checklist',[]);
  checklist.forEach((item,i) => { item.checked = Array.isArray(oldChecks) && oldChecks[i] === true; item.addEventListener('change', updateProgress); });
  function updateProgress() { const checked = checklist.filter(c=>c.checked).length; $('#progressText').textContent = `${checked} / ${checklist.length}`; $('#progressBar').style.width = `${checked/checklist.length*100}%`; $('.progress-track').setAttribute('aria-valuenow',String(checked)); store.set('checklist',checklist.map(c=>c.checked)); }
  const track = $('.progress-track'); track.setAttribute('role','progressbar'); track.setAttribute('aria-label','Review checklist progress'); track.setAttribute('aria-valuemin','0'); track.setAttribute('aria-valuemax',String(checklist.length));
  $('#resetChecklist').addEventListener('click', () => { checklist.forEach(c => c.checked=false); updateProgress(); announce('Checklist reset.'); });
  $('#exportChecklist').addEventListener('click', () => { const done=checklist.filter(c=>c.checked).length; const report = ['# Frontend Atlas — Review report', '', `Progress: ${done}/${checklist.length}`, '', ...checklist.map(c=>`- [${c.checked?'x':' '}] ${$('b',c.parentElement).textContent} — ${$('small',c.parentElement).textContent}`)].join('\n'); const url=URL.createObjectURL(new Blob([report],{type:'text/markdown;charset=utf-8'})); const a=el('a'); a.href=url; a.download='frontend-review.md'; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000); }); updateProgress();
  // Mobile navigation, with non-interactive offscreen contents and Escape support.
  const menu = $('#sidebar'), toggle = $('#menuToggle'), backdrop = $('#navBackdrop'), mobile = matchMedia('(max-width:760px)');
  function menuState(open, restore=false) { const isOpen=mobile.matches && open; menu.classList.toggle('open',isOpen); menu.inert=mobile.matches && !isOpen; backdrop.hidden=!isOpen; toggle.setAttribute('aria-expanded',String(isOpen)); toggle.setAttribute('aria-label',isOpen?'Close navigation':'Open navigation'); toggle.textContent=isOpen?'×':'☰'; if(restore) toggle.focus(); }
  menuState(false); mobile.addEventListener('change',()=>menuState(false));
  toggle.addEventListener('click',()=>{ const open=!menu.classList.contains('open'); menuState(open,!open); if(open) $('.nav-link',menu).focus(); }); backdrop.addEventListener('click',()=>menuState(false,true));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && menu.classList.contains('open')) menuState(false,true); });
  const navLinks = $$('.nav-link');
  function activeNav(id) { navLinks.forEach(a=>{ const active=a.hash==='#'+id; a.classList.toggle('active',active); if(active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); }); }
  navLinks.forEach(a=>a.addEventListener('click',()=>{ activeNav(a.hash.slice(1)); const wasOpen=menu.classList.contains('open'); menuState(false); if(wasOpen && a.hash) { const h=$(a.hash+' h1,'+a.hash+' h2'); if(h) { h.tabIndex=-1; h.focus({preventScroll:true}); } } }));
  let pending=false; function scrollSpy(){ if(pending) return; pending=true; requestAnimationFrame(()=>{ let id='overview'; for(const s of chapters) { if(s.getBoundingClientRect().top <= 130) id=s.id; } activeNav(id); pending=false; }); } window.addEventListener('scroll',scrollSpy,{passive:true}); scrollSpy();
  // Responsive sandbox; container width is measured, not assumed from the slider.
  const range=$('#viewportRange'), preview=$('#viewportPreview');
  function viewport(){ const n=Number(range.value); preview.style.width=n+'px'; $('#viewportValue').textContent=n+'px'; $$('#viewportControls button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.width)===n))); measureViewport(); }
  function measureViewport(){ const width=Math.round(preview.getBoundingClientRect().width); $('#viewportActual').textContent=`Actual preview width: ${width}px (limited by available space).`; }
  range.addEventListener('input',viewport); $$('#viewportControls button').forEach(b=>b.addEventListener('click',()=>{range.value=b.dataset.width;viewport();})); if('ResizeObserver' in window) new ResizeObserver(measureViewport).observe(preview); viewport();
  // Async form simulator (never sends data).
  const form=$('#labForm'), email=$('#labEmail'), submit=$('#labSubmit'), feedback=$('#labFeedback'); let submitTimer;
  function formFeedback(text,state=''){ feedback.textContent=text; feedback.dataset.state=state; }
  form.addEventListener('submit',e=>{ e.preventDefault(); if(submit.disabled)return; if(!email.validity.valid){ email.setAttribute('aria-invalid','true'); formFeedback('Enter a valid email address.','error'); email.focus(); return; } email.removeAttribute('aria-invalid'); const fail=$('#simulateError').checked; submit.disabled=true; form.setAttribute('aria-busy','true'); formFeedback('Submitting example…','loading'); submitTimer=setTimeout(()=>{submit.disabled=false;form.removeAttribute('aria-busy');formFeedback(fail?'Simulated network error. Turn off the error option and retry.':'Example submitted successfully. No data was sent.',fail?'error':'success');},650); });
  email.addEventListener('input',()=>email.removeAttribute('aria-invalid'));
  form.addEventListener('reset',()=>{clearTimeout(submitTimer);submit.disabled=false;form.removeAttribute('aria-busy');email.removeAttribute('aria-invalid');formFeedback('Ready for input.');});
  $('#modalDemoTrigger').addEventListener('click',()=>{const content=el('div'); content.append(el('p','This native dialog traps focus while open and restores focus to the trigger when dismissed.'),button('Done',()=>dialog.close(),'atlas-primary'));showDialog('Modal example',content);});
  function luminance(hex){ const rgb=hex.slice(1).match(/.{2}/g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4); return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722; }
  function contrast(){ const fg=$('#fgColor').value,bg=$('#bgColor').value;const p=$('#contrastPreview');p.style.color=fg;p.style.backgroundColor=bg;const a=luminance(fg),b=luminance(bg),r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);$('#contrastResult').textContent=`${r.toFixed(2)}:1 · Normal text AA: ${r>=4.5?'Pass':'Fail'} · Large text AA: ${r>=3?'Pass':'Fail'}`; }
  $('#fgColor').addEventListener('input',contrast);$('#bgColor').addEventListener('input',contrast);contrast();
  // Knowledge check with answer explanations and best score kept locally.
  const quiz=window.ATLAS_QUIZ;
  function renderQuiz(){ const root=$('#quizBody');root.replaceChildren();const best=store.get('quizBest',null); if(Number.isInteger(best))root.append(el('p',`Personal best: ${best}/${quiz.length}`,'lab-note')); const quizForm=el('form'); const fields=quiz.map(([q,options],i)=>{const fs=el('fieldset');fs.append(el('legend',`${i+1}. ${q}`));options.forEach((option,j)=>{const label=el('label',null,'quiz-option');const input=el('input');input.type='radio';input.name='question-'+i;input.value=String(j);input.required=true;label.append(input,el('span',option));fs.append(label);});quizForm.append(fs);return fs;});const submit=el('button','Check answers','atlas-primary');submit.type='submit';quizForm.append(submit);const result=el('div');result.setAttribute('role','status');quizForm.append(result);quizForm.addEventListener('submit',e=>{e.preventDefault();let score=0;fields.forEach((fs,i)=>{const correct=Number($('input:checked',fs).value)===quiz[i][2];if(correct)score++;fs.append(el('p',`${correct?'Correct':'Incorrect'} — ${quiz[i][3]}`,'quiz-explanation'));fs.disabled=true;});store.set('quizBest',Math.max(Number.isInteger(best)?best:0,score));submit.remove();result.textContent=`Score: ${score}/${quiz.length}`;result.className='quiz-score';result.tabIndex=-1;quizForm.append(button('Try again',renderQuiz));result.focus();});root.append(quizForm); }
  renderQuiz();
})();
