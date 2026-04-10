/* ================================================================
   YASHVI GRAPHICS — MOBILE MENU
   Standalone. Uses #yg-nav-menu (not .mob-menu).
   ================================================================ */
(function () {
  'use strict';

  /* ── Wait for DOM ── */
  function init() {
    var tog  = document.getElementById('mt');
    if (!tog) return;

    /* ── Remove any old menus ── */
    ['yg-nav-menu','yg-nav-overlay','yg-mob-menu'].forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.parentNode.removeChild(el);
    });
    document.querySelectorAll('.mob-menu,.mob-overlay').forEach(function(el){
      el.parentNode && el.parentNode.removeChild(el);
    });

    /* ── NAV ITEMS from existing #nL ── */
    var nL = document.getElementById('nL');
    var items = [];
    if (nL) {
      nL.querySelectorAll('a').forEach(function(a){
        items.push({ href: a.href, label: a.textContent.trim(), dp: a.dataset.p||'' });
      });
    }
    if (!items.length) {
      items = [
        {href:'index.html',   label:'Home',        dp:'home'},
        {href:'services.html',label:'Services',     dp:'services'},
        {href:'portfolio.html',label:'Portfolio',   dp:'portfolio'},
        {href:'about.html',   label:'About',        dp:'about'},
        {href:'contact.html', label:'Contact',      dp:'contact'}
      ];
    }

    var icons = {
      home:'🏠', services:'⚡', portfolio:'🎨',
      about:'👥', 'case-studies':'📊', blog:'📝', contact:'📞'
    };

    /* ── Build overlay ── */
    var overlay = document.createElement('div');
    overlay.id = 'yg-nav-overlay';
    document.body.appendChild(overlay);

    /* ── Build menu ── */
    var menu = document.createElement('nav');
    menu.id = 'yg-nav-menu';
    menu.setAttribute('role','dialog');
    menu.setAttribute('aria-label','Site Navigation');
    menu.setAttribute('aria-modal','true');

    /* Header */
    var hdr = document.createElement('div');
    hdr.className = 'ynm-header';
    hdr.innerHTML =
      '<span class="ynm-title">Menu</span>' +
      '<button class="ynm-close" id="yg-menu-close" aria-label="Close menu" type="button">&#10005;</button>';
    menu.appendChild(hdr);

    /* Links */
    var linksDiv = document.createElement('div');
    linksDiv.className = 'ynm-links';
    var currentPage = (window.location.pathname.split('/').pop()||'index.html').replace('.html','') || 'home';
    items.forEach(function(item){
      var a = document.createElement('a');
      a.href = item.href;
      a.dataset.p = item.dp;
      if (item.dp === currentPage) a.classList.add('on');
      a.innerHTML =
        '<span class="ynm-icon">' + (icons[item.dp]||'→') + '</span>' +
        '<span>' + item.label + '</span>';
      a.addEventListener('click', close);
      linksDiv.appendChild(a);
    });
    menu.appendChild(linksDiv);

    /* CTAs */
    var ctas = document.createElement('div');
    ctas.className = 'ynm-ctas';
    ctas.innerHTML =
      '<a href="#lead-form" class="ynm-quote" onclick="cM&&cM()">🎯 Get Free Quote</a>' +
      '<a href="https://wa.me/919662162800?text=Hello%2C+I+found+your+website." target="_blank" rel="noopener" class="ynm-wa">💬 WhatsApp Us</a>';
    menu.appendChild(ctas);

    /* Info */
    var info = document.createElement('div');
    info.className = 'ynm-info';
    info.innerHTML =
      '📞 <a href="tel:+919662162800">+91 96621 62800</a><br>' +
      '📍 Navsari, Gujarat · Mon–Sat 9:30AM–7PM';
    menu.appendChild(info);

    document.body.appendChild(menu);

    /* ── Spans for hamburger animation ── */
    var spans = tog.querySelectorAll('span');

    function open() {
      menu.classList.add('is-open');
      overlay.classList.add('is-show');
      document.body.classList.add('nav-open');
      tog.setAttribute('aria-expanded','true');
      /* Animate 3 lines → X */
      if (spans[0]) spans[0].style.cssText = 'transform:translateY(7px) rotate(45deg)';
      if (spans[1]) spans[1].style.cssText = 'opacity:0';
      if (spans[2]) spans[2].style.cssText = 'transform:translateY(-7px) rotate(-45deg)';
      /* Focus first item after animation */
      setTimeout(function(){ var f = menu.querySelector('a'); if(f) f.focus(); }, 320);
    }

    function close() {
      menu.classList.remove('is-open');
      overlay.classList.remove('is-show');
      document.body.classList.remove('nav-open');
      tog.setAttribute('aria-expanded','false');
      /* Reset lines */
      if (spans[0]) spans[0].style.cssText = '';
      if (spans[1]) spans[1].style.cssText = '';
      if (spans[2]) spans[2].style.cssText = '';
      tog.focus();
    }

    tog.addEventListener('click', function(){
      menu.classList.contains('is-open') ? close() : open();
    });
    overlay.addEventListener('click', close);
    document.getElementById('yg-menu-close').addEventListener('click', close);
    document.addEventListener('keydown', function(e){
      if (e.key==='Escape') close();
    });

    /* Expose globally */
    window.openNav  = open;
    window.closeNav = close;
    window.cMenu    = close; /* backward compat */
  }

  /* Run after DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
