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


  // Menu mobile
  var hb = document.querySelector('.hamburger'), menu = document.getElementById('menu');
  if (hb && menu) {
    hb.addEventListener('click', function () {
      var aperto = menu.classList.toggle('aperta');
      hb.setAttribute('aria-expanded', aperto ? 'true' : 'false');
      hb.textContent = aperto ? '✕' : '☰';
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('aperta'); hb.textContent = '☰'; hb.setAttribute('aria-expanded', 'false'); });
    });
  }

  // Benvenuto nelle lingue più parlate
  var parola = document.getElementById('benvenuto'), lingua = document.getElementById('lingua');
  if (parola && lingua) {
    var saluti = [
      ['Benvenuto', 'Italiano', 'it'], ['Welcome', 'English', 'en'], ['欢迎', '中文', 'zh'],
      ['स्वागत है', 'हिन्दी', 'hi'], ['Bienvenido', 'Español', 'es'], ['Bienvenue', 'Français', 'fr'],
      ['أهلاً وسهلاً', 'العربية', 'ar'], ['স্বাগতম', 'বাংলা', 'bn'], ['Bem-vindo', 'Português', 'pt'],
      ['Добро пожаловать', 'Русский', 'ru'], ['خوش آمدید', 'اردو', 'ur']
    ];
    var n = 0;
    setInterval(function () {
      parola.classList.add('esce');
      setTimeout(function () {
        n = (n + 1) % saluti.length;
        parola.textContent = saluti[n][0]; parola.lang = saluti[n][2];
        lingua.textContent = saluti[n][1];
        parola.classList.remove('esce');
      }, ridotto ? 0 : 450);
    }, 2200);
  }

  // Globo che gira
  var g = document.getElementById('globo');
  if (g) {
    var gc = g.getContext('2d'), S = g.width, R = S * 0.42, rot = 0, tilt = 0.38;
    var punti = [];
    for (var k = 0; k < 260; k++) {
      var u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2;
      punti.push([Math.sqrt(1 - u * u) * Math.cos(th), u, Math.sqrt(1 - u * u) * Math.sin(th)]);
    }
    function proietta(x, y, z) {
      var c = Math.cos(rot), s = Math.sin(rot);
      var X = x * c + z * s, Z = -x * s + z * c;
      var ct = Math.cos(tilt), st = Math.sin(tilt);
      var Y = y * ct - Z * st; Z = y * st + Z * ct;
      return [S / 2 + X * R, S / 2 - Y * R, Z];
    }
    function grad(z) { return z > 0 ? 1 : 0.18; }
    function globo() {
      gc.clearRect(0, 0, S, S);
      var alone = gc.createRadialGradient(S / 2, S / 2, R * 0.2, S / 2, S / 2, R * 1.15);
      alone.addColorStop(0, 'rgba(59,91,255,0.18)'); alone.addColorStop(1, 'rgba(59,91,255,0)');
      gc.fillStyle = alone; gc.fillRect(0, 0, S, S);
      var col = ['rgba(34,228,255,', 'rgba(59,91,255,', 'rgba(162,75,255,', 'rgba(224,75,255,'];
      gc.lineWidth = 1.2;
      // meridiani
      for (var m = 0; m < 12; m++) {
        var lon = m * Math.PI / 12;
        for (var i = 0; i < 64; i++) {
          var a1 = i / 64 * Math.PI * 2, a2 = (i + 1) / 64 * Math.PI * 2;
          var p1 = proietta(Math.cos(a1) * Math.cos(lon), Math.sin(a1), Math.cos(a1) * Math.sin(lon));
          var p2 = proietta(Math.cos(a2) * Math.cos(lon), Math.sin(a2), Math.cos(a2) * Math.sin(lon));
          gc.strokeStyle = col[m % 4] + (0.55 * grad(p1[2])) + ')';
          gc.beginPath(); gc.moveTo(p1[0], p1[1]); gc.lineTo(p2[0], p2[1]); gc.stroke();
        }
      }
      // paralleli
      for (var l = -2; l <= 2; l++) {
        var lat = l * Math.PI / 6, r = Math.cos(lat), y = Math.sin(lat);
        for (var j = 0; j < 64; j++) {
          var b1 = j / 64 * Math.PI * 2, b2 = (j + 1) / 64 * Math.PI * 2;
          var q1 = proietta(Math.cos(b1) * r, y, Math.sin(b1) * r), q2 = proietta(Math.cos(b2) * r, y, Math.sin(b2) * r);
          gc.strokeStyle = 'rgba(34,228,255,' + (0.45 * grad(q1[2])) + ')';
          gc.beginPath(); gc.moveTo(q1[0], q1[1]); gc.lineTo(q2[0], q2[1]); gc.stroke();
        }
      }
      // punti luminosi
      punti.forEach(function (p, idx) {
        var q = proietta(p[0], p[1], p[2]);
        if (q[2] < 0) return;
        gc.fillStyle = col[idx % 4] + '0.95)';
        gc.shadowBlur = 8; gc.shadowColor = col[idx % 4] + '1)';
        gc.beginPath(); gc.arc(q[0], q[1], 1.6, 0, Math.PI * 2); gc.fill();
      });
      gc.shadowBlur = 0;
      rot += 0.004;
      if (!ridotto) requestAnimationFrame(globo);
    }
    globo();
  }

  // Anno nel footer
  var anno = document.getElementById('anno');
  if (anno) anno.textContent = new Date().getFullYear();
})();
