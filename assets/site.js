// Menu no celular
(function(){
  var b=document.getElementById("burger"),m=document.getElementById("mainnav");
  if(b&&m){b.addEventListener("click",function(){var hh=document.querySelector(".mast");if(hh)m.style.top=Math.round(hh.getBoundingClientRect().bottom)+"px";var o=m.classList.toggle("open");b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Fechar menu":"Abrir menu");document.documentElement.classList.toggle("navopen",o)});}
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
    else if(e.key==="Enter"&&sel>=0){location.href=(window.I18N_PREFIX||"")+"obra.html#"+items[sel].id;e.preventDefault()}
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

// Dica interativa nos selos Qualis: mostra onde o estrato fica na escala da CAPES (livro, capítulo, periódico) ou explica o Qualis Evento.
(function(){
  var SEL='.medal,.qchip,.qb,.rv-q,.ps-q span,.evq,.evqtag,.qmed';
  var LIV={L4:['Estrato mais alto','Obra de referência na área: grande originalidade e excelência editorial.'],L3:['Estrato alto','Contribuição significativa para a área, com qualidade científica e editorial reconhecidas.'],L2:['Estrato intermediário','Obra qualificada, com contribuição para a área e padrões editoriais adequados.'],L1:['Estrato de entrada','Atende aos requisitos de produção científica, com contribuição mais pontual.'],LNC:['Não classificado','Não atende aos critérios mínimos da área.']};
  var PER=['A1','A2','A3','A4','B1','B2','B3','B4','C'];
  var tip=document.createElement('div');tip.className='qtip';tip.setAttribute('role','tooltip');tip.hidden=true;document.body.appendChild(tip);
  function code(el){var t=(el.textContent||'').replace(/\s+/g,' ');if(/E\s*·\s*F/.test(t))return 'E·F';var m=t.match(/(?:^|[^A-Za-z0-9])(LNC|L[1-4]|[EF][1-4]|A[1-4]|B[1-4])(?![0-9])/)||t.match(/(LNC|L[1-4]|[EF][1-4]|A[1-4]|B[1-4])(?![0-9])/);if(m)return m[1];if(/\bC\b/.test(t)&&el.classList.contains('rv-q'))return 'C';return null}
  function kind(el,c){
    if(c==='E·F')return 'ev';
    if(/^[EF]/.test(c)&&(el.closest('.ev,.evq,.evqtag,.qchip.ev,.qevc,.evs')||/Evento/i.test(el.textContent)))return 'ev';
    if(/^[ABC]/.test(c))return 'per';
    if(/^L/.test(c))return (el.closest('.caps,.qcapc,.qcaps')||/Cap[ií]tulo/.test(el.textContent))?'cap':'liv';
    return null}
  function scaleLiv(c){var s=['L1','L2','L3','L4'],h='<div class="qt-scale">';s.forEach(function(x){h+='<span class="'+(x===c?'on':'')+'"><b>'+x+'</b></span>'});return h+'</div><div class="qt-axis"><span>entrada</span><span>topo</span></div>'}
  function scalePer(c){var h='<div class="qt-scale per">';PER.slice().reverse().forEach(function(x){h+='<span class="'+(x===c?'on':'')+'"><b>'+x+'</b></span>'});return h+'</div><div class="qt-axis"><span>mais baixo</span><span>mais alto</span></div>'}
  function html(k,c){
    if(k==='liv'||k==='cap'){var i=LIV[c]||['',''],pos=c==='LNC'?'':'<p class="qtt-pos">'+({L4:'1º',L3:'2º',L2:'3º',L1:'4º'})[c]+' de 4 estratos</p>';
      return '<p class="qtt-k">Qualis Livro'+(k==='cap'?' · capítulo':'')+'</p><p class="qtt-h"><b>'+c+'</b> '+i[0]+'</p>'+pos+(c!=='LNC'?scaleLiv(c):'')+'<p class="qtt-d">'+i[1]+(k==='cap'?' A nota vale para o capítulo e é atribuída a seus autores.':'')+'</p><p class="qtt-f">CAPES · No Qualis Livro, o número maior é o melhor.</p>'}
    if(k==='per'){var p=PER.indexOf(c)+1;return '<p class="qtt-k">Qualis Periódicos</p><p class="qtt-h"><b>'+c+'</b> '+(c==='A1'?'Topo da escala':c.charAt(0)==='A'?'Estrato A':'Estrato '+c.charAt(0))+'</p><p class="qtt-pos">'+p+'º de 9 estratos</p>'+scalePer(c)+'<p class="qtt-f">CAPES · Aqui A1 é o mais alto e C o mais baixo.</p>'}
    if(k==='ev')return '<p class="qtt-k">Qualis Evento</p><p class="qtt-h"><b>'+c+'</b> '+(c==='E·F'?'Estratos E e F':'Evento classificado pela CAPES')+'</p><p class="qtt-d">Classificação de Eventos 2021–2024, área de Arquitetura, Urbanismo e Design. Trabalhos completos publicados nos anais contam como produção qualificada.</p><p class="qtt-f"><a href="entenda-qualis.html#eventos">Entenda o Qualis Evento →</a></p>';
    return ''}
  var cur=null,hideT=null;
  function show(el){var c=code(el);if(!c)return false;var k=kind(el,c);if(!k)return false;
    clearTimeout(hideT);cur=el;tip.innerHTML=html(k,c);tip.className='qtip k-'+k;tip.hidden=false;
    var r=el.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight,x=r.left+r.width/2-tw/2,y=r.top-th-10,below=false;
    x=Math.max(10,Math.min(x,innerWidth-tw-10));if(y<10){y=r.bottom+10;below=true}
    tip.style.left=x+'px';tip.style.top=y+'px';tip.style.setProperty('--ax',(r.left+r.width/2-x)+'px');tip.classList.toggle('below',below);
    requestAnimationFrame(function(){tip.classList.add('in')});el.classList.add('qt-on');return true}
  function hide(){hideT=setTimeout(function(){tip.classList.remove('in');tip.hidden=true;if(cur)cur.classList.remove('qt-on');cur=null},120)}
  var lastTouch=0;document.addEventListener('touchstart',function(){lastTouch=Date.now()},{passive:true,capture:true});
  document.addEventListener('mouseover',function(e){if(Date.now()-lastTouch<1200)return;var el=e.target.closest&&e.target.closest(SEL);if(el&&el!==cur)show(el);else if(!el&&cur&&!tip.contains(e.target))hide()});
  tip.addEventListener('mouseenter',function(){clearTimeout(hideT)});tip.addEventListener('mouseleave',hide);
  document.addEventListener('focusin',function(e){var el=e.target.closest&&e.target.closest(SEL);if(el)show(el)});
  document.addEventListener('focusout',function(e){if(Date.now()-lastTouch<1200)return;if(cur&&e.target.closest&&e.target.closest(SEL))hide()});
  // toque: primeiro toque mostra a dica; segundo toque segue o link
  var touched=null;
  document.addEventListener('click',function(e){var el=e.target.closest&&e.target.closest(SEL);
    if(el&&matchMedia('(hover: none)').matches){if(touched!==el){e.preventDefault();e.stopPropagation();touched=el;show(el);return}touched=null;return}
    if(!el&&!tip.contains(e.target)&&cur){touched=null;hide()}},true);
  addEventListener('scroll',function(){if(cur){tip.classList.remove('in');tip.hidden=true;cur.classList.remove('qt-on');cur=null;touched=null}},{passive:true});
  [].forEach.call(document.querySelectorAll(SEL),function(el){if(code(el)){el.setAttribute('tabindex',el.getAttribute('tabindex')||'0');el.removeAttribute('title')}});
})();

// Idiomas (PT/EN/ES) e Libras (VLibras, gov.br)
(function(){
  // o seletor de idioma leva junto a obra aberta (#id) e a busca (?q=)
  document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest(".lsw a");if(!a)return;
    var h=a.getAttribute("href").split("#")[0].split("?")[0];a.setAttribute("href",h+location.search+location.hash);
    try{localStorage.setItem("anap-lang",a.getAttribute("data-l"))}catch(x){}});
  [].forEach.call(document.querySelectorAll("[data-libras]"),function(b){b.addEventListener("click",function(){
    var v=document.querySelector("[vw-access-button]");
    if(v){v.click();var m=document.getElementById("mainnav");if(m&&m.classList.contains("open")){var bg=document.getElementById("burger");bg&&bg.click()}}
    else window.open("https://www.gov.br/governodigital/pt-br/vlibras","_blank","noopener")});});
})();
