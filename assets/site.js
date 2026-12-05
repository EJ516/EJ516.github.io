// 遠藤 潤人 ポートフォリオ: 小さな動きだけを足す（これが動かなくても全部読める）
(function () {
  var d = document;
  var mm = window.matchMedia ? function (q) { return window.matchMedia(q).matches; } : function () { return false; };
  var still = mm('(prefers-reduced-motion: reduce)');

  // 1) トップの 3 枚の紙が、ポインタに少しだけ付いてくる（マウスの有る画面だけ）
  var sheets = d.querySelector('.sheets');
  if (sheets && !still && mm('(hover: hover) and (pointer: fine)')) {
    var raf = 0, x = 0, y = 0;
    window.addEventListener('pointermove', function (e) {
      x = e.clientX / window.innerWidth - 0.5;
      y = e.clientY / window.innerHeight - 0.5;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        sheets.style.setProperty('--mx', x.toFixed(3));
        sheets.style.setProperty('--my', y.toFixed(3));
      });
    }, { passive: true });
  }

  // 2) 3 つの層の図は、見えたら組み上がる（見張れない時は、出来上がった形のまま）
  var b = d.getElementById('build');
  if (b && !still && 'IntersectionObserver' in window) {
    b.classList.add('wait');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        b.classList.remove('wait');
        b.classList.add('on');
        io.disconnect();
      });
    }, { threshold: 0.25 });
    io.observe(b);
  }
})();
