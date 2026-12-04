(function(){
  var slides=document.querySelectorAll('#slideshow-home > .rsContent');
  if(slides.length>1){
    var active=0; slides[0].classList.add('legacy-active');
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      window.setInterval(function(){slides[active].classList.remove('legacy-active');active=(active+1)%slides.length;slides[active].classList.add('legacy-active');},6500);
    }
  }
  document.querySelectorAll('[data-toggle="collapse"]').forEach(function(button){
    button.addEventListener('click',function(event){event.preventDefault();var target=document.querySelector(button.getAttribute('data-target'));if(!target)return;var open=target.classList.toggle('in');button.classList.toggle('collapsed',!open);button.setAttribute('aria-expanded',String(open));});
  });
  document.querySelectorAll('[data-toggle="dropdown"]').forEach(function(trigger){
    trigger.addEventListener('click',function(event){event.preventDefault();var item=trigger.closest('.dropdown'),open=item.classList.toggle('open');trigger.setAttribute('aria-expanded',String(open));});
  });
  document.addEventListener('click',function(event){if(!event.target.closest('.dropdown'))document.querySelectorAll('.dropdown.open').forEach(function(item){item.classList.remove('open');var t=item.querySelector('[data-toggle="dropdown"]');if(t)t.setAttribute('aria-expanded','false');});});
  document.querySelectorAll('[id^="click"]').forEach(function(control){
    var n=control.id.slice(-1),copy=document.getElementById('testo'+n),arrow=document.getElementById('arrow'+n);
    if(!copy)return;
    if(window.matchMedia('(max-width: 767px)').matches){copy.classList.remove('testo');if(arrow)arrow.style.display='none';return;}
    control.addEventListener('click',function(){
      var open=copy.classList.contains('testo');
      copy.classList.toggle('testo',!open);copy.classList.toggle('testo-visibile',open);
      if(arrow)arrow.classList.toggle('arrow-active',open);
    });
  });
})();
