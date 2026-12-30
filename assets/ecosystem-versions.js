// Review switcher for the product ecosystem hero: ?sp=N opens a version directly.
(function () {
  var slide = document.querySelector('.swiper-slide[data-hero="ecosystem"]:not(.swiper-slide-duplicate)');
  if (!slide) return;
  var versions = [
    { src: 'assets/homepage-v85/ecosystem-products-1920x1080.jpg', name: 'Tràn khung' },
    { src: 'assets/ecosystem-versions/ver-3.jpg', name: 'Lưới thẻ', grid: true },
    { src: 'assets/ecosystem-versions/ver-4.jpg', name: 'Rải nghiêng', copy: 'light' },
    { src: 'assets/ecosystem-versions/ver-5.jpg', name: 'Bục kính', copy: 'dark' }
  ];
  // Ver 2 is a live grid: every card scales with the frame, so no pack is cut at any screen ratio.
  // Eight columns of two cards; tall cards hold bottles, short cards hold bags: [file, alt, top colour, bottom colour].
  var columns = [
    [['syrup-chai', 'Syrup mía Biên Hòa', '#f7efcf', '#f1dc98'], ['mia-khoang-chat', 'Đường mía khoáng chất Biên Hòa', '#f9c79a', '#f0a263']],
    [['co-ba', 'Đường sạch Cô Ba', '#86bd55', '#5a9e33'], ['organic-hu', 'Đường Organic Biên Hòa', '#f1e2cb', '#dcc19a']],
    [['cocoxim', 'Nước dừa Cocoxim xiêm xanh', '#e4f2d0', '#c3e29a'], ['syrup-tui', 'Syrup mía Biên Hòa dạng que', '#6bb380', '#3f9560']],
    [['mom-cooks', 'Nước cốt dừa Mom Cooks', '#fbd488', '#f4b63e'], ['gao-daily', 'Gạo Biên Hòa Daily dẻo thơm', '#e6f3e2', '#c6e3c0']],
    [['xim', 'Nước dừa Xim thạch dừa', '#cfe6f7', '#92c4e8'], ['lam-banh', 'Đường làm bánh Biên Hòa Pro', '#f9dbe9', '#f0b2d0']],
    [['pure', 'Đường tinh luyện Biên Hòa Pure', '#d9effa', '#a9d8f0'], ['cane-fresh', 'Nước hương mía Cane Fresh', '#c2e08a', '#99ca45']],
    [['nu-hoang', 'Đường đen Nữ Hoàng Biên Hòa', '#e3c3a0', '#c99a6c'], ['tsu', 'Đường tinh luyện cao cấp TSU', '#e58088', '#d2434e']],
    [['mia-thien-nhien', 'Đường mía thiên nhiên Biên Hòa', '#fdf0a8', '#f8dc58'], ['dakai', 'Nước khoáng kiềm Dakai', '#7db8e6', '#3f86cb']]
  ];
  var grid = '<a class="sp-grid" href="san-pham.html" aria-label="Khám phá sản phẩm BHC" draggable="false">' + columns.map(function (cards, i) {
    return '<span class="sp-col sp-col-' + (i % 4 + 1) + '">' + cards.map(function (c) {
      return '<span class="sp-card" style="--a:' + c[2] + ';--b:' + c[3] + '"><img src="assets/ecosystem-v113/' + c[0] + '.webp" alt="' + c[1] + '" draggable="false" decoding="async"></span>';
    }).join('') + '</span>';
  }).join('') + '</a>';
  var copy = '<div class="hero-v30-copy sp-copy"><p class="hero-kicker">BHC · MỘT THÀNH VIÊN CỦA AGRIS</p><h2>Chung niềm vui.<br>Trọn khoảnh khắc.</h2><p>Hệ sinh thái sản phẩm BHC<br>đồng hành cùng cuộc sống mỗi ngày.</p><a href="san-pham.html">Khám phá sản phẩm <span>↗</span></a></div>';

  function show(index, byUser) {
    var v = versions[index];
    // The looping slider keeps cloned slides, so every copy of this slide is updated.
    document.querySelectorAll('.swiper-slide[data-hero="ecosystem"]').forEach(function (s) {
      var frame = s.querySelector('.hero-v30-frame');
      frame.querySelector('img').src = v.src;
      var old = frame.querySelector('.sp-copy');
      if (old) old.remove();
      var oldGrid = frame.querySelector('.sp-grid');
      if (oldGrid) oldGrid.remove();
      if (v.grid) frame.insertAdjacentHTML('beforeend', grid);
      if (v.copy) frame.insertAdjacentHTML('beforeend', copy);
      if (v.copy) frame.querySelector('.sp-copy').classList.add('sp-' + v.copy);
      s.querySelectorAll('.sp-ver button').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === index)); });
    });
    if (byUser) {
      var el = slide.closest('.swiper');
      if (el && el.swiper && el.swiper.autoplay) el.swiper.autoplay.stop();
    }
  }

  var bar = '<div class="sp-ver" role="group" aria-label="Phiên bản banner Hệ sinh thái"><b>Hệ sinh thái</b>' +
    versions.map(function (v, i) { return '<button type="button" data-ver="' + i + '" title="' + v.name + '">Ver ' + (i + 1) + '</button>'; }).join('') + '</div>';

  function mount() {
    document.querySelectorAll('.swiper-slide[data-hero="ecosystem"]').forEach(function (s) {
      if (!s.querySelector('.sp-ver')) s.insertAdjacentHTML('beforeend', bar);
    });
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('.sp-ver button');
    if (button) show(Number(button.dataset.ver), true);
  });

  // Mount right away so the slider clones carry the buttons; mount again for clones made later.
  mount();
  window.addEventListener('load', mount);

  (function () {
    var wanted = Number(new URLSearchParams(location.search).get('sp'));
    var valid = wanted >= 1 && wanted <= versions.length;
    show(valid ? wanted - 1 : 1, valid); // Ver 2 is the default
    // The slider initialises after this script, so autoplay is stopped once the page has loaded.
    if (valid) window.addEventListener('load', function () { show(wanted - 1, true); });
  })();
})();
