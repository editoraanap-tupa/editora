// Tradução do conteúdo montado pelo JavaScript nas versões em inglês e espanhol.
// Usa o dicionário de assets/i18n-<idioma>.js (mesmo dicionário usado para gerar as páginas).
(function(){
  var I=window.I18N,L=window.I18N_LANG,PFX=window.I18N_PREFIX||"";if(!I||!L)return;
  var D=I.d,P=I.p.map(function(r){return [new RegExp(r[0]),r[1]]});
  function ordn(n){n=+n;if(L==="es")return n+".ª";var s=(n%100>=10&&n%100<=20)?"th":({1:"st",2:"nd",3:"rd"})[n%10]||"th";return n+s}
  function post(s){return s.replace(/\{ORD:(\d+)\}/g,function(_,n){return ordn(n)})
    .replace(/\{AREA:([^}]+)\}/g,function(_,a){return I.a[a]||a})
    .replace(/\{QL:([^}]+)\}/g,function(_,q){return q.split(" · ").map(function(x){return tr(x)||x}).join(" · ")})}
  function tr(s){if(Object.prototype.hasOwnProperty.call(D,s))return D[s];
    for(var i=0;i<P.length;i++){var m=s.match(P[i][0]);if(m)return post(P[i][1].replace(/\$(\d)/g,function(_,k){return m[+k]||""}))}
    return null}
  var DONE=new WeakMap();
  function text(n){var v=n.nodeValue;if(DONE.get(n)===v)return;var pe=n.parentElement;if(pe&&pe.closest&&pe.closest("[translate=no]")){DONE.set(n,v);return}var c=v.replace(/\s+/g," ").trim();
    if(!c||!/[A-Za-zÀ-ú]{2}/.test(c)){return}
    var t=tr(c);if(t!==null&&t!==c){var lead=v.match(/^\s*/)[0],trail=v.match(/\s*$/)[0];v=lead+t+trail;n.nodeValue=v}
    DONE.set(n,v)}
  var AT=["alt","title","placeholder","aria-label"];
  function el(e){if(e.closest&&e.closest(".lsw"))return;
    AT.forEach(function(a){var v=e.getAttribute&&e.getAttribute(a);if(v){var t=tr(v.replace(/\s+/g," ").trim());if(t!==null&&t!==v)e.setAttribute(a,t)}});
    if(e.tagName==="A"||e.tagName==="FORM"){var k=e.tagName==="A"?"href":"action",h=e.getAttribute(k);
      if(h&&/^[a-z0-9\-]+\.html([?#].*)?$/.test(h))e.setAttribute(k,PFX+h)}}
  function walk(root){if(root.nodeType===3){text(root);return}
    if(root.nodeType!==1||/^(SCRIPT|STYLE|svg|CODE)$/.test(root.nodeName))return;
    el(root);var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      if(n.nodeType===1&&/^(SCRIPT|STYLE|svg|CODE)$/.test(n.nodeName))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
    var n;while(n=w.nextNode()){if(n.nodeType===3)text(n);else el(n)}}
  function all(){walk(document.body);var t=document.title,tt=tr(t);if(tt)document.title=tt}
  all();
  new MutationObserver(function(ms){ms.forEach(function(m){
    if(m.type==="characterData")text(m.target);
    else if(m.type==="attributes")el(m.target);
    else m.addedNodes.forEach(walk)})}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:AT.concat(["href"])});
  // título da ficha da obra é definido pelo obra.js depois do carregamento
  new MutationObserver(function(){var t=tr(document.title);if(t&&t!==document.title)document.title=t}).observe(document.querySelector("title"),{childList:true});
})();
