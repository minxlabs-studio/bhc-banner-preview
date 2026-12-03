/*
 * Trang nhóm sản phẩm "mỗi loại một khối" (ví dụ Dừa): [data-bhc-ptabs] > .bhc-ptabs-panels > .bhc-ptab-panel (id p-<mã sản phẩm>).
 * Không có thanh tab: người dùng chuyển loại bằng menu "Sản phẩm & Dịch vụ" (liên kết #p-<mã>).
 *  - Hiện đúng khối của loại trong #p-... của địa chỉ; không có (hoặc không khớp) thì hiện loại đầu tiên.
 *  - Bấm một loại khác trên menu khi đang ở trang này (đổi # nhưng không tải lại trang) thì đổi khối và cuộn tới khối đó.
 *  - Đánh số 1, 2, 3... ở tiêu đề theo thứ tự các loại.
 *  - Chưa có JS thì mọi khối hiện nối tiếp nhau (CSS chỉ ẩn khối khi container có class is-ready).
 * Kiểu dáng: css/product-gallery.css (.bhc-ptab*).
 */
(function () {
  function init(root) {
    var panels = Array.prototype.slice.call(root.querySelectorAll('.bhc-ptab-panel'));
    if (!panels.length) return;

    panels.forEach(function (p, i) {
      var h = p.querySelector('.bhc-ptab-heading');
      if (h) h.setAttribute('data-n', String(i + 1));
    });

    function byHash() {
      var id = decodeURIComponent(location.hash.replace(/^#/, ''));
      if (!id) return null;
      for (var i = 0; i < panels.length; i++) if (panels[i].id === id) return panels[i];
      return null;
    }

    function show(panel, scroll) {
      panels.forEach(function (p) { p.classList.toggle('is-active', p === panel); });
      if (scroll && panel.scrollIntoView) panel.scrollIntoView({ block: 'start' });
    }

    // Khung Xem truoc trong admin danh dau san pham dang soan bang data-active (khong can doi #, khong bi nhay ve khoi dau tien).
    function byActive() {
      var id = root.getAttribute('data-active');
      if (!id) return null;
      for (var i = 0; i < panels.length; i++) if (panels[i].id === id) return panels[i];
      return null;
    }

    root.classList.add('is-ready');
    var start = byHash();
    show(start || byActive() || panels[0], !!start);

    window.addEventListener('hashchange', function () {
      var p = byHash();
      if (p && !p.classList.contains('is-active')) show(p, true);
    });
  }

  function boot() {
    var roots = document.querySelectorAll('[data-bhc-ptabs]');
    for (var i = 0; i < roots.length; i++) init(roots[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
