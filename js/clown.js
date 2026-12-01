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
