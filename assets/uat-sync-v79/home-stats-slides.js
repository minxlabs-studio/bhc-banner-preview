/*
 * Trang chu, khoi "Nhung con so noi bat": khung anh tu chuyen ben trai (.bhc-hs-media, o HomePage.AnhSoLieuNoiBat).
 * 2.0.0 (2026-12-26, kieu Coca-Cola): thanh tien do o tren, moi anh mot doan; doan dang chay day dan trong 5 giay roi sang anh sau.
 *  Doan da qua: day; doan chua toi: rong. Nut tron trai / phai doi anh. Bam vao mot doan de nhay toi anh do.
 *  Tam dung khi re chuot / focus, khi khung ra khoi man hinh hoac tab an (thanh dung dung cho, chay tiep khi het dung).
 *  Giam chuyen dong: khong tu chuyen, doan dang xem hien day; van doi anh bang nut.
 */
(function () {
  'use strict';
  var box = document.querySelector('[data-bhc-hs-slides]');
  if (!box || box.getAttribute('data-hs-init')) return; // demo: script can run twice
  box.setAttribute('data-hs-init', '1');
  var slides = box.querySelectorAll('.bhc-hs-slide'), bars = box.querySelectorAll('.bhc-hs-bar');
  if (slides.length < 2) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cur = 0, hold = false, seen = true;
  if (reduce) box.classList.add('is-static');
  function paused() { return reduce || hold || !seen || document.hidden; }
  function sync() { box.classList.toggle('is-paused', paused()); }
  function show(i) {
    cur = (i + slides.length) % slides.length;
    for (var k = 0; k < slides.length; k++) {
      slides[k].classList.toggle('is-on', k === cur);
      var b = bars[k]; if (!b) continue;
      b.classList.remove('is-on'); b.classList.toggle('is-done', k < cur);
      if (k === cur) { void b.offsetWidth; b.classList.add('is-on'); b.setAttribute('aria-current', 'true'); } // khoi dong lai thanh chay
      else b.removeAttribute('aria-current');
    }
    sync();
  }
  Array.prototype.forEach.call(bars, function (b, k) {
    b.addEventListener('click', function () { show(k); });
    var f = b.querySelector('.bhc-hs-bar-fill');
    if (f) f.addEventListener('animationend', function () { if (k === cur && !paused()) show(cur + 1); });
  });
  var prev = box.querySelector('[data-hs-prev]'), next = box.querySelector('[data-hs-next]');
  if (prev) prev.addEventListener('click', function () { show(cur - 1); });
  if (next) next.addEventListener('click', function () { show(cur + 1); });
  box.addEventListener('mouseenter', function () { hold = true; sync(); });
  box.addEventListener('mouseleave', function () { hold = false; sync(); });
  box.addEventListener('focusin', function () { hold = true; sync(); });
  box.addEventListener('focusout', function () { hold = false; sync(); });
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; sync(); }).observe(box);
  show(0);
})();
