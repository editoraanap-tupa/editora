// Abas da página de Qualis (sem JS, todas as seções aparecem)
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.qtabs a')),ps=[].slice.call(document.querySelectorAll('.qpanel'));if(!tabs.length)return;
  document.documentElement.classList.add('qjs');
  function show(id,scroll){var ok=ps.some(function(p){return p.id===id});if(!ok)id=ps[0].id;
    ps.forEach(function(p){p.hidden=p.id!==id});tabs.forEach(function(t){t.setAttribute('aria-selected',t.getAttribute('href')==='#'+id?'true':'false')});
    if(scroll){var w=document.getElementById('qtabs');window.scrollTo({top:w.getBoundingClientRect().top+scrollY-8,behavior:'smooth'})}}
  tabs.forEach(function(t){t.addEventListener('click',function(ev){ev.preventDefault();var id=t.getAttribute('href').slice(1);history.replaceState(null,'','#'+id);show(id,true)})});
  [].slice.call(document.querySelectorAll('[data-qtab]')).forEach(function(a){a.addEventListener('click',function(ev){ev.preventDefault();var id=a.getAttribute('data-qtab');history.replaceState(null,'','#'+id);show(id,true)})});
  show((location.hash||'').slice(1),!!location.hash&&location.hash!=='#qtabs');
})();
