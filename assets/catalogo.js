// Catálogo v4.6: tipo de obra, tipo de Qualis, áreas do conhecimento (grupos e temas), ano, PDF.
(function(){
  var OB=window.OBRAS||[],AR=window.AREAS||{},GR=window.GRUPOS||[];
  var $=function(id){return document.getElementById(id)};
  var lista=$("lista"),q=$("q"),ano=$("ano"),sopdf=$("sopdf"),ord=$("ord"),count=$("count"),empty=$("empty"),fa=$("fa"),ftipo=$("ftipo"),fq=$("fq"),chips=$("chips");
  var S={tipo:"all",qk:"",grp:"",tema:""},view="grid";
  try{view=localStorage.getItem("anap-view")||"grid"}catch(e){}
  var TN={},GN={},TG={};GR.forEach(function(g){GN[g.k]=g.n;g.temas.forEach(function(t){TN[t.k]=t.n;TG[t.k]=g.k})});
  var QN={any:"Qualquer Qualis",livro:"Qualis Livro",cap:"Qualis Capítulo",ev:"Qualis Evento"},TIPN={livro:"Livros",anais:"Anais de eventos"};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function norm(s){return s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()}
  function tipoOf(o){return o.area==="anais"?"anais":"livro"}
  function inGrp(o,g){var gg=GR.filter(function(x){return x.k===g})[0];return !!gg&&gg.temas.some(function(t){return o.temas&&o.temas.indexOf(t.k)>=0})}
  function qOk(o,k){return !k||(k==="any"?(o.q||o.qe||o.caps):k==="livro"?o.q:k==="cap"?o.caps:k==="ev"?o.qe:true)}
  function match(o,skip){var t=norm(q.value.trim()),y=ano.value;
    return (skip==="tipo"||S.tipo==="all"||tipoOf(o)===S.tipo)&&(skip==="q"||qOk(o,S.qk))
      &&(skip==="area"||(!S.tema&&!S.grp)||(S.tema?(o.temas||[]).indexOf(S.tema)>=0:inGrp(o,S.grp)))
      &&(!y||String(o.y)===y)&&(!sopdf.checked||o.pdf)&&(!t||norm(o.t+" "+(o.a||"")+" "+(o.isbn||"")).indexOf(t)>=0)}
  function pills(o,g){return (o.pdf?'<span class="pill pdf">PDF gratuito</span>':"")+(g?'':(o.q?'<span class="pill q">★ Qualis '+window.qBest(o.q)+'</span>':"")+(o.qe?'<span class="pill qe">Evento Qualis '+o.qe.split(" ")[0]+'</span>':""))+(o.caps?'<span class="pill qcap">Capítulos com Qualis</span>':"")+(o.area==="anais"?'<span class="pill">Anais</span>':"")}
  function gcard(o){return '<a class="bk" href="obra.html#'+o.id+'"><div class="cover">'+window.capaHTML(o)+'</div>'+window.medalRow(o)+'<h3>'+esc(o.t)+'</h3>'+(o.a?'<span class="by">'+esc(o.a)+'</span>':"")+'<span class="yr">'+(o.y||"")+(o.ed>1?" · "+o.ed+"ª ed.":"")+'</span><span class="pills">'+pills(o,1)+'</span></a>'}
  function lrow(o){return '<a class="row" href="obra.html#'+o.id+'"><div class="cover">'+window.capaHTML(o)+'</div><div><h3>'+esc(o.t)+'</h3>'+(o.a?'<p class="by">'+esc(o.a)+'</p>':"")+'<p class="meta2">'+esc((o.temas||[]).map(function(k){return TN[k]}).join(" · "))+(o.y?" · "+o.y:"")+(o.isbn?" · ISBN "+esc(o.isbn):"")+'</p></div><span class="av">'+pills(o)+'</span></a>'}
  function cnt(skip,f){return OB.filter(function(o){return match(o,skip)&&f(o)}).length}
  function counts(){
    ftipo.querySelectorAll("button").forEach(function(b){var k=b.getAttribute("data-t");b.querySelector(".n").textContent=cnt("tipo",function(o){return k==="all"||tipoOf(o)===k});b.setAttribute("aria-pressed",S.tipo===k)});
    fq.querySelectorAll("button").forEach(function(b){var k=b.getAttribute("data-q");var n=cnt("q",function(o){return qOk(o,k)});b.querySelector(".n").textContent=n;b.setAttribute("aria-pressed",S.qk===k);b.disabled=!n&&S.qk!==k});
    fa.querySelectorAll("button[data-g]").forEach(function(b){var g=b.getAttribute("data-g");b.querySelector(".n").textContent=g?cnt("area",function(o){return inGrp(o,g)}):cnt("area",function(){return true});b.setAttribute("aria-pressed",(S.grp===g&&!S.tema)||(!g&&!S.grp&&!S.tema))});
    fa.querySelectorAll("button[data-k]").forEach(function(b){var k=b.getAttribute("data-k");var n=cnt("area",function(o){return (o.temas||[]).indexOf(k)>=0});b.querySelector(".n").textContent=n;b.setAttribute("aria-pressed",S.tema===k);b.classList.toggle("zero",!n)});
    fa.querySelectorAll("details").forEach(function(d){if(S.grp&&d.getAttribute("data-g")===S.grp)d.open=true});
  }
  function chipsHTML(){var c=[];
    if(S.tipo!=="all")c.push(["tipo",TIPN[S.tipo]]);if(S.qk)c.push(["q",QN[S.qk]]);
    if(S.tema)c.push(["area",TN[S.tema]]);else if(S.grp)c.push(["area",GN[S.grp]]);
    if(ano.value)c.push(["ano",ano.value]);if(sopdf.checked)c.push(["pdf","Com PDF gratuito"]);if(q.value.trim())c.push(["busca","“"+q.value.trim()+"”"]);
    chips.innerHTML=c.length?c.map(function(x){return '<button type="button" class="chip" data-x="'+x[0]+'">'+esc(x[1])+' <span aria-hidden="true">×</span><span class="sr">remover filtro</span></button>'}).join("")+'<button type="button" class="chip clear" data-x="all">Limpar tudo</button>':"";
    chips.hidden=!c.length}
  function render(){
    var res=OB.filter(function(o){return match(o)}),html="";
    if(ord.value==="tit"){res=res.slice().sort(function(a,b){return a.t.localeCompare(b.t,"pt")});html=view==="grid"?'<div class="rgrid">'+res.map(gcard).join("")+'</div>':'<div class="rlist">'+res.map(lrow).join("")+'</div>'}
    else{var g={};res.forEach(function(o){(g[o.y]=g[o.y]||[]).push(o)});
      var ys=Object.keys(g).sort(function(a,b){return (b==="0"?-1:+b)-(a==="0"?-1:+a)});
      html=ys.map(function(k){var it=g[k];return '<section class="ygroup"><h2>'+(k==="0"?"Ano não informado":k)+'<span>'+it.length+(it.length>1?" obras":" obra")+'</span></h2>'+(view==="grid"?'<div class="rgrid">'+it.map(gcard).join("")+'</div>':'<div class="rlist">'+it.map(lrow).join("")+'</div>')+'</section>'}).join("")}
    lista.innerHTML=html;
    count.innerHTML=res.length===OB.length?"<b>"+OB.length+"</b> obras no catálogo":"<b>"+res.length+"</b> de "+OB.length+" obras";
    empty.hidden=res.length>0;counts();chipsHTML();
  }
  function setView(v){view=v;document.querySelectorAll(".view button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-v")===v)});try{localStorage.setItem("anap-view",v)}catch(e){}}
  ftipo.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;S.tipo=b.getAttribute("data-t");render()});
  fq.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;S.qk=b.getAttribute("data-q");render()});
  fa.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    if(b.hasAttribute("data-g")){S.grp=b.getAttribute("data-g");S.tema=""}else{var k=b.getAttribute("data-k");if(S.tema===k){S.tema=""}else{S.tema=k;S.grp=TG[k]}}render()});
  chips.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var x=b.getAttribute("data-x");
    if(x==="tipo"||x==="all")S.tipo="all";if(x==="q"||x==="all")S.qk="";if(x==="area"||x==="all"){S.grp="";S.tema=""}
    if(x==="ano"||x==="all")ano.value="";if(x==="pdf"||x==="all")sopdf.checked=false;if(x==="busca"||x==="all")q.value="";render()});
  document.querySelector(".view").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;setView(b.getAttribute("data-v"));render()});
  [q,ano,ord].forEach(function(el){el.addEventListener("input",render)});sopdf.addEventListener("change",render);
  $("fclear").addEventListener("click",function(){q.value="";ano.value="";sopdf.checked=false;S={tipo:"all",qk:"",grp:"",tema:""};render()});
  var ft=$("ftoggle"),fl=$("filters");ft.addEventListener("click",function(){var o=fl.classList.toggle("open");ft.setAttribute("aria-expanded",o)});
  try{var sp=new URLSearchParams(location.search).get("q");if(sp)q.value=sp}catch(e){}
  function fromHash(){var h=decodeURIComponent(location.hash.slice(1));
    if(h==="area-anais"||h==="anais"){S.tipo="anais";S.grp="";S.tema=""}
    else if(h.indexOf("area-")===0&&GN[h.slice(5)]){S.grp=h.slice(5);S.tema=""}
    else if(h.indexOf("tema-")===0&&TN[h.slice(5)]){S.tema=h.slice(5);S.grp=TG[S.tema]}
    else if(h.indexOf("qualis-")===0&&QN[h.slice(7)]){S.qk=h.slice(7)}
    if(h.indexOf("ano-")===0){var y=h.slice(4);if([].some.call(ano.options,function(o){return o.value===y}))ano.value=y}}
  fromHash();window.addEventListener("hashchange",function(){fromHash();render()});
  setView(view);render();
})();
