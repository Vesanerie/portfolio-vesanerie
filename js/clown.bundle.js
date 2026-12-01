/* ============================================================
   FICHIER GENERE PAR build-js.py, NE PAS EDITER A LA MAIN.
   Editer les sources puis relancer : python3 build-js.py
   Genere le 2026-12-01 19:10
   ============================================================ */

/* ----- js/main.js ----- */
// ===== Service Worker =====
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(function() {});
}

// ===== Theme Toggle =====
function updateThemeColor(theme) {
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e0e0e' : '#f0ece4');
}

function initTheme() {
  const saved = localStorage.getItem('theme');
  const theme = saved || 'light';
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeColor(theme);
}

function toggleTheme() {
  document.body.classList.add('theme-switching');
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeColor(next);
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      document.body.classList.remove('theme-switching');
    });
  });
}

// Init on load
initTheme();

// ===== Scroll to Top =====
(function() {
  var btn = document.getElementById('scroll-top');
  if (!btn) return;
  var scrollTimer = null;
  window.addEventListener('scroll', function() {
    if (scrollTimer) return;
    scrollTimer = setTimeout(function() {
      scrollTimer = null;
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, 100);
  }, { passive: true });
})();

// ===== Close cards on outside tap =====
(function() {
  document.addEventListener('click', function(e) {
    // Contact card
    var contact = document.getElementById('contact-card');
    if (contact && contact.classList.contains('open') && !contact.contains(e.target) && !e.target.classList.contains('landing-cta')) {
      contact.classList.remove('open');
    }
    // Tools card
    var tools = document.querySelector('.tools-card');
    if (tools && tools.classList.contains('open') && !tools.contains(e.target)) {
      tools.classList.remove('open');
    }
  });
})();

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    // Close CV overlay
    var cv = document.getElementById('cv-overlay');
    if (cv && cv.classList.contains('open')) { cv.classList.remove('open'); return; }
    // Close contact card
    var contact = document.getElementById('contact-card');
    if (contact && contact.classList.contains('open')) { contact.classList.remove('open'); return; }
    // Close tools card
    var tools = document.querySelector('.tools-card.open');
    if (tools) { tools.classList.remove('open'); return; }
  }
});

// ===== Panneau des liens du site =====
(function() {
  var btn = document.getElementById('liens-btn');
  var box = document.getElementById('liens-box');
  if (!btn || !box) return;

  function ferme() {
    box.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    var ouvert = box.classList.toggle('open');
    btn.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
  });

  // clic en dehors : on referme
  document.addEventListener('click', function(e) {
    if (box.classList.contains('open') && !box.contains(e.target) && e.target !== btn) ferme();
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') ferme();
  });
})();

/* ----- js/clown.js ----- */
/* Page Clown : visionneuse des photos */
(function() {
  var photos = Array.prototype.slice.call(document.querySelectorAll('.clown-photo'));
  var lb = document.getElementById('clown-lightbox');
  if (!lb || !photos.length) return;
  var img = lb.querySelector('img');
  var courant = 0;

  function montre(i) {
    courant = (i + photos.length) % photos.length;
    var src = photos[courant].querySelector('img');
    img.src = src.getAttribute('src');
    img.alt = src.getAttribute('alt');
  }
  function ouvre(i) { montre(i); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function ferme() { lb.hidden = true; document.body.style.overflow = ''; }

  photos.forEach(function(b, i) { b.addEventListener('click', function() { ouvre(i); }); });
  lb.querySelector('.clown-lb-prev').addEventListener('click', function(e) { e.stopPropagation(); montre(courant - 1); });
  lb.querySelector('.clown-lb-next').addEventListener('click', function(e) { e.stopPropagation(); montre(courant + 1); });
  lb.querySelector('.clown-lb-close').addEventListener('click', ferme);
  img.addEventListener('click', function(e) { e.stopPropagation(); montre(courant + 1); });
  lb.addEventListener('click', ferme);
  document.addEventListener('keydown', function(e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') ferme();
    if (e.key === 'ArrowRight') montre(courant + 1);
    if (e.key === 'ArrowLeft') montre(courant - 1);
  });
})();
