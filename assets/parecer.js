// Cadastro de pareceristas. Sem servidor: monta o e-mail para editoraanap@gmail.com.
// Banco de dados: planilha Google "Cadastro de pareceristas 2027" (conta editoraanap). Cole abaixo a URL /exec do Apps Script
// (código em _fonte/pareceristas-apps-script.gs). Se a URL estiver vazia ou falhar, o envio cai no e-mail.
window.PARECER_ENDPOINT = window.PARECER_ENDPOINT || "https://script.google.com/macros/s/AKfycbxIhRHgxNB46YX2ajzGQgLNa0zpphhZETBv3_86OQkIAWtOkNVzjHfj7tTs8RwJxLxQ/exec";
(function(){
  var f=document.getElementById("pform"); if(!f) return;
  var tit=document.getElementById("tit"),gate=document.getElementById("gate"),send=document.getElementById("psend"),err=document.getElementById("ferr");
  var done=document.getElementById("pdone"),TO="editoraanap@gmail.com",txt="",mail="";
  function lowTit(){return tit.value==="baixa"}
  tit.addEventListener("change",function(){var low=lowTit();gate.hidden=!low;send.disabled=low;
    [].forEach.call(f.querySelectorAll("fieldset"),function(fs,k){if(k>1)fs.disabled=low})});
  function val(n){var el=f.elements[n];return el?String(el.value||"").trim():""}
  function multi(n){return [].slice.call(f.querySelectorAll('input[name="'+n+'"]:checked')).map(function(x){return x.value})}
  f.addEventListener("submit",function(ev){
    ev.preventDefault();err.hidden=true;
    var miss=[];
    [].forEach.call(f.querySelectorAll("[required]"),function(el){var ok=el.type==="checkbox"?el.checked:el.value.trim()!=="";el.classList.toggle("bad",!ok);if(!ok)miss.push(el)});
    var areas=multi("areas");
    if(lowTit()){err.textContent="O cadastro exige título de doutor(a).";err.hidden=false;return}
    if(!areas.length){miss.push(f.querySelector('input[name="areas"]'))}
    if(!val("lattes")&&!val("orcid")){miss.push(f.elements.lattes)}
    if(f.elements.email.value&&!f.elements.email.checkValidity())miss.push(f.elements.email);
    if(miss.length){err.textContent="Confira os campos destacados"+(!areas.length?", marque ao menos uma área":"")+(!val("lattes")&&!val("orcid")?" e informe o Lattes ou o ORCID":"")+".";err.hidden=false;miss[0].focus();return}
    var tipo=(f.querySelector('input[name="tipo"]:checked')||{}).value||"";
    var L=[["Tipo de cadastro",tipo],["Nome",val("nome")],["E-mail",val("email")],["Telefone",val("telefone")],["Instituição",val("instituicao")],["Cidade/UF/País",val("local")],
      ["Maior titulação",val("titulacao")],["Ano de conclusão do doutorado",val("ano_doutorado")],["Programa e instituição do doutorado",val("programa")],["Área do doutorado",val("area_doutorado")],
      ["Lattes",val("lattes")],["ORCID",val("orcid")],["Áreas para avaliar",areas.join("; ")],["Especialidades",val("especialidades")],
      ["Idiomas",multi("idiomas").join(", ")],["Pareceres por ano",val("disponibilidade")],["Declara ser doutor(a)","Sim"],["Autoriza uso dos dados (LGPD)","Sim"]];
    txt="CADASTRO DE PARECERISTA 2027 – EDITORA ANAP\n\n"+L.filter(function(x){return x[1]}).map(function(x){return x[0]+": "+x[1]}).join("\n");
    mail="mailto:"+TO+"?subject="+encodeURIComponent("Cadastro de parecerista 2027 – "+val("nome"))+"&body="+encodeURIComponent(txt);
    function finish(){f.hidden=true;done.hidden=false;document.getElementById("pmail").href=mail;done.focus();window.scrollTo({top:done.getBoundingClientRect().top+scrollY-120,behavior:"smooth"})}
    if(window.PARECER_ENDPOINT){
      var data={};L.forEach(function(x){data[x[0]]=x[1]});
      data["Enviado em"]=new Date().toLocaleString("pt-BR");
      fetch(window.PARECER_ENDPOINT,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(data)})
        .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j||!j.ok)throw 0;done.querySelector("h2").textContent="Cadastro enviado!";done.querySelectorAll("p")[0].textContent="Obrigado! O Conselho Editorial vai conferir seus dados e entrará em contato por e-mail.";finish()})
        .catch(function(){location.href=mail;finish()});
    } else { location.href=mail; finish(); }
  });
  document.getElementById("pcopy").addEventListener("click",function(){var b=this;(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){b.textContent="Copiado!"},function(){b.textContent="Selecione e copie abaixo";var p=document.createElement("pre");p.className="pcopytxt";p.textContent=txt;done.appendChild(p)})});
})();
