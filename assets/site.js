/* Nightwave Studio – animazioni comuni */
(function () {
  var ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Comparsa degli elementi allo scorrimento
  var els = document.querySelectorAll('.appare');
  if ('IntersectionObserver' in window && !ridotto) {
    var io = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) {
        if (v.isIntersecting) { v.target.classList.add('visibile'); io.unobserve(v.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  } else {
    els.forEach(function (e) { e.classList.add('visibile'); });
  }

  // Onde animate nella testata (canvas)
  var c = document.getElementById('onde');
  if (c && !ridotto) {
    var ctx = c.getContext('2d'), w, h, t = 0;
    var colori = ['rgba(34,228,255,', 'rgba(59,91,255,', 'rgba(162,75,255,', 'rgba(224,75,255,'];
    function misura() { w = c.width = c.offsetWidth * devicePixelRatio; h = c.height = c.offsetHeight * devicePixelRatio; }
    misura(); window.addEventListener('resize', misura);
    function disegna() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < 4; i++) {
        ctx.beginPath();
        var base = h * (0.62 + i * 0.07), amp = h * (0.05 + i * 0.012), freq = 0.0016 + i * 0.0004;
        for (var x = 0; x <= w; x += 8) {
          var y = base + Math.sin(x * freq / devicePixelRatio + t * (0.6 + i * 0.15)) * amp
                       + Math.sin(x * freq * 2.3 / devicePixelRatio - t * 0.4) * amp * 0.35;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = colori[i] + (0.55 - i * 0.08) + ')';
        ctx.lineWidth = (2.2 - i * 0.3) * devicePixelRatio;
        ctx.shadowBlur = 18 * devicePixelRatio; ctx.shadowColor = colori[i] + '0.9)';
        ctx.stroke();
      }
      t += 0.012;
      requestAnimationFrame(disegna);
    }
    disegna();
  }

  // Inclinazione 3D delle schede al passaggio del mouse
  if (!ridotto && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.scheda').forEach(function (s) {
      s.addEventListener('mousemove', function (e) {
        var r = s.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        s.style.transform = 'perspective(900px) rotateX(' + (-y * 7) + 'deg) rotateY(' + (x * 7) + 'deg) translateY(-4px)';
      });
      s.addEventListener('mouseleave', function () { s.style.transform = ''; });
    });
  }

  // Filtri della sezione software
  var bottoni = document.querySelectorAll('.filtri button');
  bottoni.forEach(function (b) {
    b.addEventListener('click', function () {
      bottoni.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      var f = b.dataset.filtro;
      document.querySelectorAll('.griglia .scheda').forEach(function (s) {
        s.classList.toggle('nascosta', f !== 'tutte' && s.dataset.tipo !== f);
      });
    });
  });

  // Anno nel footer
  var anno = document.getElementById('anno');
  if (anno) anno.textContent = new Date().getFullYear();
})();
