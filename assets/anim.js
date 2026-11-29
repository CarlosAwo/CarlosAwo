(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  // 1. Entrée du hero (ou du bloc principal d'une page plein écran)
  var heroBox=document.querySelector('section.grid-bg > div[class*="max-w-"]:not([class*="absolute"])')||document.querySelector('body.grid-bg main');
  if(heroBox){
    var kids=$(':scope > *',heroBox);
    // un hero à texte direct (projets, blog) : on anime chaque élément ; sinon (accueil) les 2 colonnes
    kids.forEach(function(el,i){el.classList.add('anim-up');el.style.animationDelay=(.08+i*.11)+'s'});
  }

  // 2. Apparition au scroll
  var targets=[];
  $('main > .grid > article').forEach(function(e){targets.push(e)});          // liste du blog
  $('article.container > *').forEach(function(e){targets.push(e)});           // article de blog
  if(document.querySelector('main.max-w-6xl > .grid')===null)
    $('main.max-w-6xl > *').forEach(function(e){if(!e.querySelector('#app'))targets.push(e)}); // projets
  targets.forEach(function(el){el.classList.add('reveal')});
  // décalage progressif entre frères
  var groups=new Map();
  $('.reveal').forEach(function(el){
    var p=el.parentNode;var n=groups.get(p)||0;groups.set(p,n+1);
    if(!el.style.transitionDelay)el.style.transitionDelay=Math.min(n%6,5)*.08+'s';
  });
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -30px 0px'});
    $('.reveal').forEach(function(el){io.observe(el)});
  }else{$('.reveal').forEach(function(el){el.classList.add('on')})}

  // 3. Compteurs animés : <p data-count="10000" data-suffix="+" data-sep=" ">
  var counters=$('[data-count]');
  function runCounter(el){
    var end=+el.dataset.count,suf=el.dataset.suffix||'',tail=el.dataset.tail||'',dur=1400,t0=null;
    function fmt(v){return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
    function step(t){t0=t0||t;var k=Math.min((t-t0)/dur,1),v=Math.round(end*(1-Math.pow(1-k,3)));el.textContent=fmt(v)+suf+tail;if(k<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  }
  if(counters.length&&!reduce&&'IntersectionObserver' in window){
    var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){runCounter(e.target);co.unobserve(e.target)}})},{threshold:.6});
    counters.forEach(function(el){co.observe(el)});
  }

  // 4. Barre de progression de lecture
  if(!reduce){
    var bar=document.createElement('div');bar.id='scroll-bar';document.body.appendChild(bar);
    var tick=false;
    function upd(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(scrollY/h,1):0)+')';tick=false}
    addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
  }
})();

// 5. Inclinaison 3D de la photo qui suit la souris
(function(){
  var t=document.querySelector('.photo-tilt');
  if(!t||matchMedia('(prefers-reduced-motion:reduce)').matches||matchMedia('(hover:none)').matches)return;
  var hero=t.closest('section');
  hero.addEventListener('mousemove',function(e){
    var r=t.getBoundingClientRect(),x=(e.clientX-(r.left+r.width/2))/innerWidth,y=(e.clientY-(r.top+r.height/2))/innerHeight;
    t.style.setProperty('--rx',(x*22).toFixed(2)+'deg');t.style.setProperty('--ry',(-y*22).toFixed(2)+'deg');
  });
  hero.addEventListener('mouseleave',function(){t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')});
})();

/* Reveal aléatoire de la photo du hero : se déclenche quand la photo devient visible (important sur mobile, où elle est sous le texte) */
(function(){
  var i=document.querySelector('.photo-ring img');if(!i)return;
  var ids=[1, 2, 3, 4, 43, 44, 45, 46, 77, 82, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100];
  var cls='rv-'+ids[Math.floor(Math.random()*ids.length)];
  if(window.matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
  i.classList.add('rv-wait');
  var io=new IntersectionObserver(function(es){
    if(!es[0].isIntersecting)return;
    io.disconnect();i.classList.remove('rv-wait');i.classList.add(cls);
  },{threshold:.45});
  io.observe(i);
})();

// 6. Ambiance vivante : halos + particules dans toutes les zones sombres (hero, contact, en-têtes, pages d'erreur)
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var zones=[].slice.call(document.querySelectorAll('section.grid-bg'));
  if(document.body.classList.contains('grid-bg')){
    var layer=document.createElement('div');layer.className='amb-layer';layer.setAttribute('aria-hidden','true');
    document.body.insertBefore(layer,document.body.firstChild);zones.push(layer);
  }
  zones.forEach(function(z,k){
    var big=k===0&&z.tagName==='SECTION';
    ['amb-blob','amb-blob b2'].forEach(function(c){var b=document.createElement('div');b.className=c;b.setAttribute('aria-hidden','true');z.insertBefore(b,z.firstChild)});
    var n=(innerWidth<640?6:10)+(big?4:0);
    for(var i=0;i<n;i++){
      var p=document.createElement('span');p.className='amb-p';p.setAttribute('aria-hidden','true');
      var s=2+Math.random()*3;
      p.style.cssText='left:'+(Math.random()*100).toFixed(1)+'%;width:'+s+'px;height:'+s+'px;animation-duration:'+(9+Math.random()*10).toFixed(1)+'s;animation-delay:-'+(Math.random()*14).toFixed(1)+'s';
      z.appendChild(p);
    }
  });
})();
