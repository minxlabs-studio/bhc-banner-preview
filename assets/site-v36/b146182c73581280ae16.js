/*
 * Lưới thẻ tự cân bằng (.bhc-balance): số cột tự chọn theo bề rộng khung và SỐ THẺ ĐANG HIỆN, để bớt hoặc thêm một thẻ
 * (gỡ một mục, tắt một khối trong Hiển thị website...) thì các thẻ còn lại tự dàn đều, không để ô trống bên phải hay hàng lẻ loi.
 *  - Ít thẻ hơn số cột tối đa: dàn đủ một hàng, mỗi thẻ rộng bằng nhau (không quá MAX).
 *  - Nhiều thẻ hơn: chọn số cột làm hàng cuối đầy nhất (5 thẻ -> 3 + 2, 6 thẻ -> 3 + 3, 7 thẻ -> 4 + 3...).
 *  - Hàng cuối thiếu thẻ được căn giữa (CSS: justify-content: center).
 * Dùng: <div class="row g-4 bhc-balance" data-min="240" data-max="420" data-maxcols="4"> con trực tiếp: <div class="bhc-balance-item">.
 * Chỉ đặt biến --cols; kiểu dáng ở css/brand-bhc.css (có sẵn số cột mặc định khi chưa chạy JS).
 */
(function () {
  'use strict';
  function pickCols(count, width, minW, maxW, capCols) {
    var maxCols = Math.max(1, Math.min(capCols, Math.floor(width / minW)));
    var lo = Math.max(1, Math.ceil(width / maxW));
    if (lo > maxCols) lo = maxCols;
    if (count <= maxCols) return Math.min(maxCols, Math.max(lo, count));
    // Khong bao gio lui ve 1 cot khi khung du rong cho 2 cot (13 the tung bi xep 1 cot vi "hang cuoi day" -> the rong het ca hang, sai ti le).
    var start = Math.max(maxCols >= 2 ? 2 : 1, Math.ceil(maxCols / 2)); // uu tien hang cuoi day hon la khong vuot be rong toi da cua the
    var best = maxCols, bestFill = -1;
    for (var c = maxCols; c >= start; c--) {
      var rem = count % c;
      var fill = rem === 0 ? 1 : rem / c;
      if (fill > bestFill + 1e-9) { bestFill = fill; best = c; }
    }
    return best;
  }
  function layout(el) {
    var items = 0;
    for (var i = 0; i < el.children.length; i++) {
      var ch = el.children[i];
      if (ch.hidden || getComputedStyle(ch).display === 'none') continue;
      items++;
    }
    if (!items) return;
    var width = el.parentElement ? el.parentElement.clientWidth : el.clientWidth;
    if (!width) return;
    var minW = parseFloat(el.getAttribute('data-min')) || 240;
    var maxW = parseFloat(el.getAttribute('data-max')) || 420;
    var cap = parseInt(el.getAttribute('data-maxcols'), 10) || 4;
    var cols = pickCols(items, width, minW, maxW, cap);
    if (el.getAttribute('data-cols') !== String(cols)) {
      el.setAttribute('data-cols', cols);
      el.style.setProperty('--cols', cols);
    }
  }
  function all() { return Array.prototype.slice.call(document.querySelectorAll('.bhc-balance')); }
  function run() { all().forEach(layout); }
  var raf = 0;
  function schedule() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; run(); }); }
  function start() {
    run();
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(schedule);
      all().forEach(function (el) { if (el.parentElement) ro.observe(el.parentElement); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
