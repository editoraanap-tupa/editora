// Menu no celular
(function(){
  var b=document.getElementById("burger"),m=document.getElementById("mainnav");
  if(b&&m){b.addEventListener("click",function(){var o=m.classList.toggle("open");b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Fechar menu":"Abrir menu");document.documentElement.classList.toggle("navopen",o)});}
  var st=document.getElementById("stoggle"),mh=document.querySelector(".mast");
  if(st&&mh){st.addEventListener("click",function(){var o=mh.classList.toggle("sopen");st.setAttribute("aria-expanded",o);if(o){var i=mh.querySelector(".hsearch input");i&&i.focus()}});}
  var hdr=document.querySelector(".mast");if(hdr){var on=function(){hdr.classList.toggle("scrolled",scrollY>8)};addEventListener("scroll",on,{passive:true});on()}
})();
// Botões "Copiar"
document.addEventListener("click",function(e){
  var btn=e.target.closest(".copy"); if(!btn) return;
  var txt=btn.getAttribute("data-copy")||(btn.getAttribute("data-copy-from")&&document.getElementById(btn.getAttribute("data-copy-from")).textContent);
  var done=function(){btn.textContent="Copiado";setTimeout(function(){btn.textContent="Copiar"},2000)};
  try{navigator.clipboard.writeText(txt).then(done,function(){btn.textContent="Selecione e copie"})}catch(err){btn.textContent="Selecione e copie"}
});
// Busca no Conselho Editorial
(function(){
  var q=document.getElementById("qc"),box=document.getElementById("atual"); if(!q||!box) return;
  var norm=function(s){return s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()};
  q.addEventListener("input",function(){
    var t=norm(q.value.trim());
    box.querySelectorAll("li").forEach(function(li){li.hidden=t&&norm(li.textContent).indexOf(t)<0});
  });
})();
// Capa: imagem real ou capa tipográfica

// Selo de Qualis Livro (medalha) sobre a capa
window.MEDAL_SVG='<svg viewBox="0 0 64 84" aria-hidden="true"><path d="M18 50 10 82l12-7 8 9 4-30z" fill="#9c2a1f"/><path d="M46 50l8 32-12-7-8 9-4-30z" fill="#b8352a"/><polygon points="32.0,2.0 35.5,5.2 39.8,3.0 42.3,7.1 47.0,6.0 48.4,10.6 53.2,10.8 53.4,15.6 58.0,17.0 56.9,21.7 61.0,24.2 58.8,28.5 62.0,32.0 58.8,35.5 61.0,39.8 56.9,42.3 58.0,47.0 53.4,48.4 53.2,53.2 48.4,53.4 47.0,58.0 42.3,56.9 39.8,61.0 35.5,58.8 32.0,62.0 28.5,58.8 24.2,61.0 21.7,56.9 17.0,58.0 15.6,53.4 10.8,53.2 10.6,48.4 6.0,47.0 7.1,42.3 3.0,39.8 5.2,35.5 2.0,32.0 5.2,28.5 3.0,24.2 7.1,21.7 6.0,17.0 10.6,15.6 10.8,10.8 15.6,10.6 17.0,6.0 21.7,7.1 24.2,3.0 28.5,5.2" fill="url(#mg)"/><circle cx="32" cy="32" r="22" fill="none" stroke="#fff6d6" stroke-opacity=".7" stroke-width="1.2" stroke-dasharray="2 2"/><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7DC7A"/><stop offset=".5" stop-color="#D4A62A"/><stop offset="1" stop-color="#A8781A"/></linearGradient></defs></svg>';
window.qBest=function(q){var m=(q||'').match(/L(\d)/g);if(!m)return '';return 'L'+Math.max.apply(null,m.map(function(x){return +x.slice(1)}))};
window.medalHTML=function(o){if(!o.q&&o.qe)return '<span class="medal ev" title="Qualis Eventos (CAPES): '+String(o.qe).replace(/"/g,'')+'">'+window.MEDAL_SVG.replace(/mg\b|#mg/g,function(x){return x.replace('mg','mgev')}).replace('#F7DC7A','#E8EEF3').replace('#D4A62A','#A9B8C6').replace('#A8781A','#6F8296').replace('#9c2a1f','#1F4E79').replace('#b8352a','#2C6AA0')+'<span class="mt"><i>Evento</i><b>'+o.qe.split(' ')[0]+'</b></span></span>';if(!o.q)return '';return '<span class="medal" title="Qualis Livro (CAPES): '+String(o.q).replace(/"/g,'')+'">'+window.MEDAL_SVG+'<span class="mt"><i>Qualis</i><b>'+window.qBest(o.q)+'</b></span></span>'};
window.capaHTML=function(o){
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var nc='<div class="nocover" data-a="'+o.area+'"><span>Editora ANAP</span><b>'+esc(o.t)+'</b><i>'+(o.y||"")+'</i></div>';
  if(!o.capa) return nc;
  if(o.land) return '<span class="landc"><img src="'+o.capa.replace(/\.jpg$/,'-h.jpg')+'" alt="Capa de '+esc(o.t)+'" loading="lazy"></span>';
  var ext=/^https?:/.test(o.capa);
  return '<img src="'+o.capa+'" alt="Capa de '+esc(o.t)+'" loading="lazy" width="360" height="510"'+(ext?' referrerpolicy="no-referrer" onerror="this.outerHTML=this.getAttribute(\'data-nc\')" data-nc="'+nc.replace(/"/g,"&quot;")+'"':'')+'>';
};
// Banner rotativo de obras: miniaturas com barra de tempo, pausa ao passar o mouse
(function(){
  var car=document.querySelector(".car"); if(!car) return;
  var sl=[].slice.call(car.querySelectorAll(".slide")),nav=[].slice.call(car.querySelectorAll("[data-i]"));
  var pb=car.querySelector(".car-pause"),i=0,paused=false,hover=false,el=0,last=0,D=7000;
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  function go(n){
    i=(n+sl.length)%sl.length;el=0;
    sl.forEach(function(s,k){var on=k===i;s.classList.toggle("on",on);s.setAttribute("aria-hidden",!on);
      s.querySelectorAll("a").forEach(function(a){if(!a.classList.contains("scover")){if(on)a.removeAttribute("tabindex");else a.setAttribute("tabindex","-1")}})});
    nav.forEach(function(d){var on=+d.getAttribute("data-i")===i;d.setAttribute("aria-selected",on);d.style.setProperty("--p",0)});
  }
  function frame(t){
    var dt=last?t-last:0;last=t;
    if(!paused&&!hover&&!reduce&&!document.hidden){el+=dt;if(el>=D)go(i+1)}
    nav.forEach(function(d){if(+d.getAttribute("data-i")===i)d.style.setProperty("--p",Math.min(el/D,1))});
    requestAnimationFrame(frame);
  }
  car.querySelector(".car-next").addEventListener("click",function(){go(i+1)});
  car.querySelector(".car-prev").addEventListener("click",function(){go(i-1)});
  nav.forEach(function(d){d.addEventListener("click",function(){go(+d.getAttribute("data-i"))})});
  pb.addEventListener("click",function(){paused=!paused;pb.textContent=paused?"▶":"❚❚";pb.setAttribute("aria-label",paused?"Continuar":"Pausar")});
  car.addEventListener("mouseenter",function(){hover=true});car.addEventListener("mouseleave",function(){hover=false});
  car.addEventListener("focusin",function(){hover=true});car.addEventListener("focusout",function(){hover=false});
  car.addEventListener("keydown",function(e){if(e.key==="ArrowRight")go(i+1);else if(e.key==="ArrowLeft")go(i-1)});
  var x0=null;car.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});
  car.addEventListener("touchend",function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(i+(dx<0?1:-1));x0=null});
  if(reduce){paused=true;pb.textContent="▶";pb.setAttribute("aria-label","Continuar")}
  requestAnimationFrame(frame);
})();
// Busca instantânea com sugestões
(function(){
  var f=document.querySelector(".hsearch"),OB=window.OBRAS; if(!f||!OB) return;
  var inp=f.querySelector("input"),box=document.getElementById("sugg"),AR=window.AREAS||{},sel=-1,items=[];
  var norm=function(s){return String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var idx=OB.map(function(o){return norm(o.t+" "+(o.a||"")+" "+(o.isbn||""))});
  function mark(txt,t){var n=norm(txt),i=n.indexOf(t);if(!t||i<0)return esc(txt);return esc(txt.slice(0,i))+"<mark>"+esc(txt.slice(i,i+t.length))+"</mark>"+esc(txt.slice(i+t.length))}
  function close(){box.hidden=true;inp.setAttribute("aria-expanded","false");sel=-1}
  function show(){
    var t=norm(inp.value.trim()); if(t.length<2){close();return}
    var ws=t.split(/\s+/);
    var all=OB.filter(function(o,k){return ws.every(function(w){return idx[k].indexOf(w)>=0})});
    var score=function(o){var n=norm(o.t);return (n.indexOf(t)===0?0:n.indexOf(t)>=0?1:2)*2+(o.capa?0:1)};
    var res=all.slice().sort(function(a,b){return score(a)-score(b)}).slice(0,6),total=all.length;
    items=res;sel=-1;
    box.innerHTML=(res.length?res.map(function(o,k){return '<a role="option" id="sg'+k+'" href="obra.html#'+o.id+'"><span class="sc">'+window.capaHTML(o)+'</span><span class="st"><b>'+mark(o.t,ws[0])+'</b><small>'+esc((o.a||"").split(",")[0])+(o.y?" · "+o.y:"")+'</small></span>'+(o.pdf?'<em>PDF</em>':'')+'</a>'}).join(""):'<p class="none">Nenhuma obra encontrada.</p>')
      +'<a class="all" href="obras-publicadas.html?q='+encodeURIComponent(inp.value.trim())+'">Ver todos os resultados ('+total+') →</a>';
    box.hidden=false;inp.setAttribute("aria-expanded","true");
  }
  function hl(){box.querySelectorAll("[role=option]").forEach(function(a,k){a.classList.toggle("act",k===sel);if(k===sel)inp.setAttribute("aria-activedescendant",a.id)})}
  inp.addEventListener("input",show);inp.addEventListener("focus",show);
  inp.addEventListener("keydown",function(e){
    if(box.hidden)return;
    if(e.key==="ArrowDown"){sel=Math.min(sel+1,items.length-1);hl();e.preventDefault()}
    else if(e.key==="ArrowUp"){sel=Math.max(sel-1,-1);hl();e.preventDefault()}
    else if(e.key==="Enter"&&sel>=0){location.href="obra.html#"+items[sel].id;e.preventDefault()}
    else if(e.key==="Escape"){close()}
  });
  document.addEventListener("click",function(e){if(!f.contains(e.target))close()});
})();
// Animações ao rolar e números animados
(function(){
  if(!("IntersectionObserver" in window)) return;
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);var c=en.target.querySelectorAll("[data-count]");c.forEach(count)}})},{rootMargin:"0px 0px -8% 0px"});
  function count(el){
    var to=+el.getAttribute("data-count"),suf=el.getAttribute("data-suf")||"",t0=null;
    if(reduce){el.textContent=to+suf;return}
    function step(ts){t0=t0||ts;var p=Math.min((ts-t0)/1400,1),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v+suf;if(p<1)requestAnimationFrame(step)}
    el.textContent="0"+suf;requestAnimationFrame(step);
  }
  var vh=window.innerHeight;
  document.querySelectorAll("main section").forEach(function(s){
    if(s.classList.contains("car"))return;
    var r=s.getBoundingClientRect();
    if(r.top<vh*0.92){s.classList.add("in");s.querySelectorAll("[data-count]").forEach(count);return}
    if(!reduce)s.classList.add("rv");
    io.observe(s);
  });
})();

// Selo fora da capa (não cobre informação da capa)
window.medalRow=function(o,cls){var m=window.medalHTML(o);if(!m)return '';var lab=o.q?'<b>Qualis Livro '+window.qBest(o.q)+'</b><small>CAPES</small>':'<b>Qualis Evento '+String(o.qe).split(' ')[0]+'</b><small>CAPES</small>';if(cls==='big')lab+='<a href="entenda-qualis.html#'+(o.q?'livro':'eventos')+'">O que isso significa?</a>';return '<div class="mrow'+(cls?' '+cls:'')+'">'+m+'<span class="ml">'+lab+'</span></div>'};
