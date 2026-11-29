// Vitrine "Também em papel": troca de destaque, miniaturas, avanço automático e ampliação da foto.
(function(){
  var ps=document.getElementById("ps"); if(!ps) return;
  var sl=ps.querySelectorAll(".ps-slide"), th=ps.querySelectorAll(".ps-th"), cnt=ps.querySelector(".ps-count b"), cur=0, timer=null, n=sl.length;
  function go(i,user){i=(i+n)%n; if(i===cur) return;
    sl[cur].classList.remove("on");sl[cur].setAttribute("aria-hidden","true");th[cur].classList.remove("on");
    cur=i;sl[cur].classList.add("on");sl[cur].setAttribute("aria-hidden","false");th[cur].classList.add("on");
    cnt.textContent=(cur+1<10?"0":"")+(cur+1);
    var t=th[cur],box=t.parentNode; if(box.scrollWidth>box.clientWidth) box.scrollTo({left:t.offsetLeft-box.clientWidth/2+t.clientWidth/2,behavior:"smooth"});
    if(user) stop();}
  function stop(){if(timer){clearInterval(timer);timer=null}}
  function start(){if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches) return; stop(); timer=setInterval(function(){go(cur+1)},6500)}
  [].forEach.call(th,function(b){b.addEventListener("click",function(){go(+b.dataset.go,true)})});
  ps.querySelector(".ps-prev").addEventListener("click",function(){go(cur-1,true)});
  ps.querySelector(".ps-next").addEventListener("click",function(){go(cur+1,true)});
  ps.addEventListener("mouseenter",stop); ps.addEventListener("focusin",stop);
  var x0=null; ps.querySelector(".ps-stage").addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});
  ps.querySelector(".ps-stage").addEventListener("touchend",function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>45)go(cur+(dx<0?1:-1),true);x0=null});
  if("IntersectionObserver" in window){new IntersectionObserver(function(es){es.forEach(function(en){en.isIntersecting&&!timer?start():(!en.isIntersecting&&stop())})},{threshold:.4}).observe(ps)} else start();
  var lb=document.getElementById("pslb"), li=lb.querySelector("img");
  function close(){lb.hidden=true;document.body.style.overflow=""}
  [].forEach.call(ps.querySelectorAll(".ps-photo"),function(b){b.addEventListener("click",function(){stop();li.src=b.dataset.full;li.alt=b.querySelector("img").alt;lb.hidden=false;document.body.style.overflow="hidden";lb.querySelector("button").focus()})});
  lb.addEventListener("click",function(e){if(e.target!==li)close()});
  document.addEventListener("keydown",function(e){if(!lb.hidden&&e.key==="Escape")close();else if(lb.hidden&&document.activeElement&&ps.contains(document.activeElement)){if(e.key==="ArrowRight")go(cur+1,true);if(e.key==="ArrowLeft")go(cur-1,true)}});
})();
