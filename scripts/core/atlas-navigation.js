/* Enhance the native disclosure menus; ordinary links remain usable without JS. */
(() => {'use strict';
 for(const nav of document.querySelectorAll('.atlas-nav')){
  const menus=[...nav.querySelectorAll('details')];
  for(const menu of menus){menu.addEventListener('toggle',()=>{if(menu.open)for(const other of menus)if(other!==menu)other.open=false;});}
  nav.addEventListener('keydown',event=>{if(event.key!=='Escape')return;const open=menus.find(menu=>menu.open);if(open){open.open=false;open.querySelector('summary').focus();event.preventDefault();}});
  document.addEventListener('pointerdown',event=>{if(!nav.contains(event.target))for(const menu of menus)menu.open=false;});
 }
})();
