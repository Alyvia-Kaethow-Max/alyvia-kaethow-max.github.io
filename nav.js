(function(){
  var b=document.querySelector('.burger'),n=document.querySelector('nav');
  function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
  b.addEventListener('click',function(){set(!n.classList.contains('open'))});
  n.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  var links=[].slice.call(n.querySelectorAll('a'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){
      if(en.isIntersecting&&innerHeight+scrollY<document.documentElement.scrollHeight-4){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id)})}
    })},{rootMargin:'-40% 0px -55% 0px'});
    links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s)io.observe(s)});
  }
  // Highlight the last section when the page is scrolled to the bottom
  function bottomCheck(){
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4){
      var last=links[links.length-1];
      links.forEach(function(a){a.classList.toggle('active',a===last)});
    }
  }
  addEventListener('scroll',bottomCheck,{passive:true});
  addEventListener('resize',bottomCheck);
})();
