// Página da obra: lê o identificador depois do # e monta a ficha.
(function(){
  var OB=window.OBRAS||[],AR=window.AREAS||{};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  // Referência no padrão ABNT (aproximada a partir do campo de autores)
  function abnt(o){
    var a=(o.a||"").replace(/\s*\((orgs?|coords?|org|coord|rev|colab)\.?\)/gi,"");
    var org=/\((orgs?|coords?)\.?\)/i.test(o.a||"");
    var parts=a.split(/;\s*|,\s*(?![^()]*\))|\s+e\s+/).map(function(s){return s.trim()}).filter(function(s){return s&&!/et al\.?$/.test(s)});
    var nm=parts.map(function(p){var w=p.split(/\s+/);if(w.length<2)return p.toUpperCase();var last=w.pop();
      if(/^(Junior|Júnior|Filho|Neto|Jr\.?)$/i.test(last)&&w.length){last=w.pop()+" "+last}return last.toUpperCase()+", "+w.join(" ")});
    var au=nm.length>3?nm[0]+" et al.":nm.join("; ");
    if(au&&org) au+=" ("+(nm.length>1?"org.":"org.")+")";
    var tt=o.t.split(":");var tit="<b>"+esc(tt[0])+"</b>"+(tt.length>1?":"+esc(tt.slice(1).join(":")):"");
    return (au?esc(au)+". ":"")+tit+". "+(o.ed>1?o.ed+". ed. ":"")+"Tupã: ANAP"+(o.y?", "+o.y:"")+"."+(o.isbn?" ISBN "+esc(o.isbn.split(" / ")[0])+".":"");
  }
  function render(){
    var id=location.hash.slice(1),o=null;
    for(var i=0;i<OB.length;i++)if(OB[i].id===id){o=OB[i];break}
    var box=document.getElementById("obra");
    if(!o){box.innerHTML='<div style="padding:48px 0"><h1>Obra não encontrada</h1><p class="notice">Volte ao <a href="obras-publicadas.html">catálogo</a> para procurar o título.</p></div>';return}
    document.title=o.t+" · Editora ANAP";
    document.getElementById("crumb-t").textContent=o.t.length>60?o.t.slice(0,60)+"…":o.t;
    var dl=[["Autoria",o.a],["Ano",o.y],["Edição",o.vn?o.vn:o.num?"Edição nº "+o.num:(o.ed>1?o.ed+"ª edição":"1ª edição")],["ISBN",o.isbn],["ISSN",o.issn||""],["Área",AR[o.area]],["Tipo",o.tipo||(o.area==="anais"?"Anais de evento":"Livro")],["Formato",o.pdf?"E-book (PDF), acesso aberto":o.pasta?(o.issn?"Edição especial on-line, acesso aberto":"Trabalhos em PDF, acesso aberto"):o.loja?"E-book gratuito na Estante da ANAP":"Consultar a Livraria"],["Qualis Livro (CAPES)",o.q?o.q.split(" · ").join("; "):""],["Qualis do evento",o.qe||""],["Editora","ANAP, Tupã (SP)"]]
      .filter(function(r){return r[1]}).map(function(r){return "<dt>"+r[0]+"</dt><dd>"+esc(r[1])+"</dd>"}).join("");
    var pdfHref=o.pdf?(/^https?:/.test(o.pdf)?o.pdf:encodeURI(window.PASTA_PDF+o.pdf)):null;
    var loja=o.loja||window.LIVRARIA,lojaTxt=o.loja?"Ver na Estante da ANAP":"Ver na Livraria";
    var acts=(pdfHref?'<a class="btn" href="'+pdfHref+'" target="_blank" rel="noopener">'+(o.area==="anais"?"Abrir os anais (PDF)":"Baixar PDF gratuito")+'</a>':"")
      +(o.pasta?'<a class="btn'+(pdfHref?' ghost':'')+'" href="'+o.pasta+'" target="_blank" rel="noopener">'+(o.issn?"Abrir a edição na revista":"Ver todos os trabalhos")+'</a>':"")
      +(o.issn?'':'<a class="btn'+(pdfHref||o.pasta?' ghost':'')+'" href="'+loja+'" target="_blank" rel="noopener">'+lojaTxt+'</a>')
      +(!pdfHref&&!o.pasta?'<a class="btn ghost" href="contato.html">Solicitar informações</a>':"");
    box.innerHTML='<article class="obra'+(o.land?' land':'')+'"><div class="ocol"><div class="cover">'+(o.land?'<img src="'+o.capa.replace(/\.jpg$/,'-h.jpg')+'" alt="Capa de '+esc(o.t)+'">':window.capaHTML(o))+'</div>'+window.medalRow(o,'big')+'</div><div>'
      +'<span class="kicker">'+esc(AR[o.area]||"")+'</span><h1 style="margin-top:8px">'+esc(o.t)+'</h1>'+(o.a?'<p class="by">'+esc(o.a)+'</p>':"")
      +(o.q||o.qe||o.caps?'<div class="qbanner">'+(o.q?'<span class="qb gold">★ Qualis Livro '+window.qBest(o.q)+'</span>':'')+(o.qe?'<span class="qb ev">Evento Qualis '+o.qe.split(" ")[0]+'</span>':'')+(o.caps?'<span class="qb cap">'+o.caps.length+(o.caps.length>1?' capítulos':' capítulo')+' com Qualis</span>':'')+'</div>':'')
      +'<div class="acts">'+acts+'</div>'+(o.imp?'<figure class="impr'+(o.imp.fc?' fc':'')+'"><img src="'+o.imp.foto+'" alt="'+(o.imp.fc?'Capa da edição impressa de ':'Exemplares impressos de ')+esc(o.t)+'" loading="lazy"><figcaption><b>Também em livro impresso</b>'+(o.imp.ed?o.imp.ed+'ª edição impressa':'Edição impressa')+(o.imp.y?', '+o.imp.y:'')+'. Peça o seu exemplar na <a href="'+loja+'" target="_blank" rel="noopener">Livraria da ANAP</a>.</figcaption></figure>':'')+'<dl class="ficha">'+dl+'</dl>'
      +(o.caps?'<div class="caps"><h2>Capítulos com Qualis</h2><ul>'+o.caps.map(function(c){return '<li><span class="qb gold sm">'+c.q+'</span><span>'+esc(c.t)+(c.a?'<em class="cap-aut">'+esc(c.a)+'</em>':'')+'<small>Arquitetura, Urbanismo e Design · quadriênio '+c.p+'</small></span></li>'}).join("")+'</ul></div>':'')
      +'<div class="cite"><h2>Como citar (ABNT) <button class="copy" type="button" data-copy-from="ref">Copiar</button></h2><p id="ref">'+abnt(o)+'</p></div>'
      +'</div></article>';
    var rel=OB.filter(function(x){return x.area===o.area&&x.id!==o.id&&x.capa}).slice(0,6);
    var rb=document.getElementById("rel-box");
    if(rel.length){rb.hidden=false;document.getElementById("rel-more").href="obras-publicadas.html#area-"+o.area;
      document.getElementById("rel").innerHTML=rel.map(function(x){return '<a class="bk" href="obra.html#'+x.id+'"><div class="cover">'+window.capaHTML(x)+'</div>'+window.medalRow(x)+'<h3>'+esc(x.t)+'</h3>'+(x.a?'<span class="by">'+esc(x.a)+'</span>':"")+'<span class="yr">'+(x.y||"")+'</span></a>'}).join("")}
    else rb.hidden=true;
    window.scrollTo(0,0);
  }
  window.addEventListener("hashchange",render);render();
})();
