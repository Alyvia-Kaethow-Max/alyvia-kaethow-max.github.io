(function(){
  var root=document.querySelector('.carousel'); if(!root) return;
  var track=root.querySelector('.track'), slides=[].slice.call(track.children);
  var dots=[].slice.call(root.querySelectorAll('.dot')), counter=root.querySelector('.counter');
  var prev=root.querySelector('.prev'), next=root.querySelector('.next'), fs=root.querySelector('.fs');
  var idx=0, n=slides.length;
  function show(i){
    idx=(i+n)%n;
    track.style.transform='translateX('+(-idx*100)+'%)';
    slides.forEach(function(s,k){s.setAttribute('aria-hidden',k===idx?'false':'true')});
    dots.forEach(function(d,k){d.classList.toggle('active',k===idx);d.setAttribute('aria-current',k===idx?'true':'false')});
    counter.textContent=(idx+1)+' / '+n;
  }
  prev.addEventListener('click',function(){show(idx-1)});
  next.addEventListener('click',function(){show(idx+1)});
  dots.forEach(function(d){d.addEventListener('click',function(){show(+d.dataset.i)})});
  root.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'){e.preventDefault();show(idx-1)}
    else if(e.key==='ArrowRight'){e.preventDefault();show(idx+1)}
    else if(e.key==='Home'){e.preventDefault();show(0)}
    else if(e.key==='End'){e.preventDefault();show(n-1)}
  });
  var x0=null,y0=null;
  root.addEventListener('touchstart',function(e){if(e.touches.length===1){x0=e.touches[0].clientX;y0=e.touches[0].clientY}},{passive:true});
  root.addEventListener('touchend',function(e){
    if(x0===null)return; var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0; x0=null;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2){show(idx+(dx<0?1:-1))}
  },{passive:true});
  function isFs(){return (document.fullscreenElement||document.webkitFullscreenElement)===root}
  function syncFs(){var on=isFs();root.classList.toggle('is-fs',on);fs.setAttribute('aria-pressed',on?'true':'false');fs.setAttribute('aria-label',on?'Exit fullscreen':'Fullscreen')}
  fs.addEventListener('click',function(){
    if(isFs()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
    else{var r=root.requestFullscreen||root.webkitRequestFullscreen; if(r){var p=r.call(root); if(p&&p.catch)p.catch(function(){})} else {root.classList.toggle('is-fs');}}
  });
  document.addEventListener('fullscreenchange',syncFs);
  document.addEventListener('webkitfullscreenchange',syncFs);
  show(0);
})();
