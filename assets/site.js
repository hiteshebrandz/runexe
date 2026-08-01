(function(){
  function initTheme(){
    var html=document.documentElement;
    var btn=document.getElementById('themeToggle');
    if(!btn)return;
    function setTheme(theme){
      html.setAttribute('data-theme',theme);
      localStorage.setItem('runexe-theme',theme);
      btn.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');
    }
    btn.addEventListener('click',function(){
      setTheme(html.getAttribute('data-theme')==='dark'?'light':'dark');
    });
  }

  function initNav(){
    var nav=document.getElementById('nb');
    if(nav){
      window.addEventListener('scroll',function(){
        nav.classList.toggle('sc',window.scrollY>40);
      },{passive:true});
    }
    var page=location.pathname.split('/').pop()||'index.html';
    if(page==='')page='index.html';
    document.querySelectorAll('.nm a, .mob-menu a').forEach(function(a){
      var href=a.getAttribute('href');
      if(href===page||(page===''&&href==='index.html'))a.classList.add('active');
    });
  }

  window.toggleMob=function(){
    var menu=document.getElementById('mobMenu');
    if(menu)menu.classList.toggle('open');
  };

  window.handleSubmit=function(btn){
    var orig=btn.textContent;
    btn.textContent='Thank you — we\'ll be in touch soon!';
    btn.style.background='linear-gradient(135deg,#166534,#22c55e)';
    btn.disabled=true;
    setTimeout(function(){
      btn.textContent=orig;
      btn.style.background='';
      btn.disabled=false;
    },4000);
  };

  window.initPortfolioFilter=function(){
    var tabs=document.querySelectorAll('.filter-tab');
    var cards=document.querySelectorAll('.pc-card');
    if(!tabs.length)return;
    tabs.forEach(function(tab){
      tab.addEventListener('click',function(){
        tabs.forEach(function(t){t.classList.remove('active');});
        tab.classList.add('active');
        var filter=tab.getAttribute('data-filter');
        cards.forEach(function(card){
          if(filter==='all'||card.getAttribute('data-cat')===filter){
            card.classList.remove('hidden');
          }else{
            card.classList.add('hidden');
          }
        });
      });
    });
  };

  window.handleNewsletter=function(btn){
    var input=btn.previousElementSibling;
    if(input&&input.value.trim()){
      btn.textContent='Subscribed!';
      btn.disabled=true;
      setTimeout(function(){
        btn.textContent='Subscribe';
        btn.disabled=false;
        input.value='';
      },3000);
    }
  };

  initTheme();
  initNav();
  if(typeof initPortfolioFilter==='function')initPortfolioFilter();
})();
