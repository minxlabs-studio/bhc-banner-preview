// Review switcher for the product ecosystem hero: ?sp=N opens a version directly.
(function () {
  var slide = document.querySelector('.swiper-slide[data-hero="ecosystem"]:not(.swiper-slide-duplicate)');
  if (!slide) return;
  var versions = [
    { src: 'assets/homepage-v85/ecosystem-products-1920x1080.jpg', name: 'Tràn khung' },
    { src: 'assets/ecosystem-versions/ver-2.jpg', name: 'Tinh chỉnh' },
    { src: 'assets/ecosystem-versions/ver-3.jpg', name: 'Lưới thẻ', copy: 'light' },
    { src: 'assets/ecosystem-versions/ver-4.jpg', name: 'Rải nghiêng', copy: 'light' },
    { src: 'assets/ecosystem-versions/ver-5.jpg', name: 'Bục kính', copy: 'dark' }
  ];
  var copy = '<div class="hero-v30-copy sp-copy"><p class="hero-kicker">BHC · MỘT THÀNH VIÊN CỦA AGRIS</p><h2>Chung niềm vui.<br>Trọn khoảnh khắc.</h2><p>Hệ sinh thái sản phẩm BHC<br>đồng hành cùng cuộc sống mỗi ngày.</p><a href="san-pham.html">Khám phá sản phẩm <span>↗</span></a></div>';

  function show(index, byUser) {
    var v = versions[index];
    // The looping slider keeps cloned slides, so every copy of this slide is updated.
    document.querySelectorAll('.swiper-slide[data-hero="ecosystem"]').forEach(function (s) {
      var frame = s.querySelector('.hero-v30-frame');
      frame.querySelector('img').src = v.src;
      var old = frame.querySelector('.sp-copy');
      if (old) old.remove();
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
    show(valid ? wanted - 1 : 0, valid);
    // The slider initialises after this script, so autoplay is stopped once the page has loaded.
    if (valid) window.addEventListener('load', function () { show(wanted - 1, true); });
  })();
})();
