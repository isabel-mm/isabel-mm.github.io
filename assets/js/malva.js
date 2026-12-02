// Diseño «Malva» · interacciones pequeñas: carrusel, figuras ampliables y copiar correo.
(function () {
  // ---------- Carrusel de recursos ----------
  document.querySelectorAll('.carousel').forEach(function (car) {
    var track = car.querySelector('.track');
    var slides = Array.prototype.slice.call(track.querySelectorAll('.slide'));
    var dots = car.querySelector('.dots');
    var prev = car.querySelector('[data-dir="-1"]');
    var next = car.querySelector('[data-dir="1"]');
    if (slides.length < 2) { car.querySelector('.c-ctrl').hidden = true; return; }

    slides.forEach(function (sl, i) {
      var d = document.createElement('button');
      d.type = 'button';
      d.setAttribute('aria-label', (dots.dataset.label || '') + ' ' + sl.querySelector('h3').textContent);
      d.addEventListener('click', function () { go(i); });
      dots.appendChild(d);
    });

    function step() { return slides[1].offsetLeft - slides[0].offsetLeft; }
    function current() { return Math.round(track.scrollLeft / step()); }
    function go(i) {
      i = Math.max(0, Math.min(i, slides.length - 1));
      track.scrollTo({ left: i * step(), behavior: 'smooth' });
    }
    prev.addEventListener('click', function () { go(current() - 1); });
    next.addEventListener('click', function () { go(current() + 1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
    });

    function sync() {
      var c = current(), max = track.scrollWidth - track.clientWidth;
      Array.prototype.forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', i === c); });
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft > max - 4;
      slides.forEach(function (sl, i) { sl.classList.toggle('on', i === c); });
    }
    track.addEventListener('scroll', function () { requestAnimationFrame(sync); });
    window.addEventListener('resize', sync);
    sync();
  });

  // ---------- Figuras de publicaciones ----------
  var lb = document.querySelector('.lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption');
    document.querySelectorAll('.fig.real').forEach(function (f) {
      f.addEventListener('click', function () {
        var img = f.querySelector('img');
        lbImg.src = img.src; lbImg.alt = img.alt;
        lbCap.textContent = img.dataset.caption || img.alt;
        lb.hidden = false;
      });
      f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } });
    });
    lb.addEventListener('click', function () { lb.hidden = true; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.hidden = true; });
  }

  // ---------- Copiar correo ----------
  document.querySelectorAll('.copy').forEach(function (b) {
    var label = b.querySelector('span'), idle = label.textContent;
    b.addEventListener('click', function () {
      var done = function () {
        b.classList.add('ok'); label.textContent = b.dataset.done;
        setTimeout(function () { b.classList.remove('ok'); label.textContent = idle; }, 1800);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, done); else done();
    });
  });
})();
