/*
 * The thong tin (.bhc-pinfo-card, trang nhom san pham + khoi noi dung): may co chuot, re vao the nao thi MO the do (lop .is-open, xem product-gallery.css).
 * The chi dong khi re sang the khac hoac chuot roi han khoi khu the (khong dong khi di qua khoang trong giua cac the).
 * 1.1.0 (2026-12-26, het giat khi re qua lai):
 *  - Chi phan ung khi CHUOT THAT SU DI CHUYEN (pointermove), khong dung mouseover: the mo ra lam hang cao len, cac the khac troi
 *    xuong duoi con tro dang dung yen; mouseover se mo tiep the do roi dong lai -> day chuyen dong/mo giat lien tuc.
 *  - Chuot phai DUNG tren mot the khoang 110ms moi mo (luot nhanh qua nhieu the thi khong mo/dong tung the).
 * Cam ung / ban phim: CSS tu xu ly (luon hien du / :focus-within).
 */
(function () {
  'use strict';
  if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var DELAY = 110, timer = 0, pending = null, px = 0, py = 0;
  function closeAll(list) {
    Array.prototype.forEach.call(list.querySelectorAll('.bhc-pinfo-card.is-open'), function (c) { c.classList.remove('is-open'); });
  }
  function open(card) {
    var list = card.parentNode;
    if (!list) return;
    closeAll(list);
    card.classList.add('is-open');
    if (!list._bhcPinfo) {
      list._bhcPinfo = 1;
      list.addEventListener('mouseleave', function () { clearTimeout(timer); pending = null; closeAll(list); });
    }
  }
  function cancel() { clearTimeout(timer); pending = null; }
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY;
    var card = e.target && e.target.closest ? e.target.closest('.bhc-pinfo-card') : null;
    if (!card || card.classList.contains('is-open')) { cancel(); return; } // khoang trong giua cac the: giu the dang mo
    if (pending === card) return;
    cancel();
    pending = card;
    timer = setTimeout(function () {
      // Sau khi cho, con tro van nam tren dung the nay (bo tinh huong the troi di do hang khac doi chieu cao).
      var at = document.elementFromPoint(px, py);
      if (pending === card && at && card.contains(at)) open(card);
      pending = null;
    }, DELAY);
  }, { passive: true });
})();
