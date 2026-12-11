/*
 * Trang chu, khoi San pham (Content-HomePage.liquid, .bhc-pc): VONG SAN PHAM kieu PepsiCo (2026-12-09, nguoi dung yeu cau, thay bang chuyen 3 dong).
 *  - Tab nganh hang (Tat ca, Mia, Dua, Gao...) tao tu data-cat / data-catlabel cua tung san pham.
 *  - San pham dang chon nam giua, to nhat; 3 san pham moi ben nho dan, mo dan va thap dan theo vong cung.
 *  - Mui ten trai/phai, phim mui ten, vuot tay tren dien thoai; bam san pham ben canh thi dua no vao giua; bam san pham giua thi mo trang san pham.
 *  - Ten + nut "Kham pha" duoi san pham giua (trinh doc man hinh doc ten khi doi).
 *  - Khong chay tu dong. Chi animate transform/opacity. Anh chi tai khi san pham sap hien (|vi tri| <= 4).
 *  - Khong co JS: CSS hien hang ngang cuon duoc (.bhc-pc:not(.is-ready)).
 */
(function () {
  'use strict';
  var root = document.querySelector('.bhc-pc');
  if (!root || root.getAttribute('data-pc-init')) return; // demo: script can run twice
  root.setAttribute('data-pc-init', '1');
  var stage = root.querySelector('.bhc-pc-stage');
  var all = Array.prototype.slice.call(stage.querySelectorAll('.bhc-pc-item'));
  if (!all.length) return;
  var tabsBox = root.querySelector('.bhc-pc-tabs');
  var prevBtn = root.querySelector('.bhc-pc-nav.is-prev');
  var nextBtn = root.querySelector('.bhc-pc-nav.is-next');
  var nameEl = root.querySelector('.bhc-pc-name');
  var cta = root.querySelector('.bhc-pc-cta');
  var RANK = ['mia', 'sugarcane', 'dua', 'coconut', 'gao', 'rice', 'nuoc-khoang', 'mineral-water', 'chuoi', 'banana'];
  var list = all.slice(), cur = 0, lastD = new Map();

  // ---- Tab nganh hang
  var cats = [];
  all.forEach(function (a) {
    var c = a.getAttribute('data-cat') || '';
    if (c && !cats.some(function (x) { return x.key === c; })) cats.push({ key: c, label: a.getAttribute('data-catlabel') || c });
  });
  cats.sort(function (a, b) {
    var ra = RANK.indexOf(a.key), rb = RANK.indexOf(b.key);
    return (ra < 0 ? 99 : ra) - (rb < 0 ? 99 : rb);
  });
  var tabs = [];
  if (cats.length > 1) {
    [{ key: '', label: root.getAttribute('data-all') || 'Tất cả' }].concat(cats).forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'bhc-pc-tab';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', stage.id);
      b.textContent = c.label;
      b.addEventListener('click', function () { pick(i); });
      tabsBox.appendChild(b);
      tabs.push({ el: b, key: c.key });
    });
    tabsBox.hidden = false;
    tabsBox.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var i = tabs.findIndex(function (t) { return t.el.getAttribute('aria-selected') === 'true'; });
      var n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      pick(n); tabs[n].el.focus(); e.preventDefault();
    });
  }
  function pick(i) {
    tabs.forEach(function (t, k) {
      var on = k === i;
      t.el.setAttribute('aria-selected', on ? 'true' : 'false');
      t.el.tabIndex = on ? 0 : -1;
    });
    var key = tabs[i] ? tabs[i].key : '';
    list = key ? all.filter(function (a) { return a.getAttribute('data-cat') === key; }) : all.slice();
    all.forEach(function (a) { if (list.indexOf(a) < 0) { a.classList.add('is-out'); lastD.delete(a); } else a.classList.remove('is-out'); });
    cur = 0;
    // Doi tab: dat ngay vao vi tri moi, khong truot ngang ca dai.
    render(true);
  }

  // ---- Vi tri theo vong cung (ti le theo be rong khung)
  function layout() {
    var w = stage.clientWidth;
    var narrow = w < 640;
    return {
      x: narrow ? [0, 0.36, 0.58, 0.78, 0.95] : [0, 0.235, 0.375, 0.49, 0.6],
      y: narrow ? [0, 0.06, 0.2, 0.32, 0.4] : [0, 0.03, 0.17, 0.3, 0.38],
      s: narrow ? [1, 0.5, 0.4, 0.32, 0.28] : [1, 0.46, 0.4, 0.32, 0.28],
      o: [1, 0.5, 0.36, 0.22, 0],
      w: w,
      h: stage.clientHeight
    };
  }
  function render(instant) {
    var n = list.length, L = layout();
    root.classList.toggle('is-single', n < 2);
    list.forEach(function (a, i) {
      var d = i - cur;
      if (d > n / 2) d -= n;
      if (d <= -n / 2) d += n;
      var k = Math.min(Math.abs(d), 4), sgn = d < 0 ? -1 : 1;
      var prev = lastD.get(a);
      // San pham dang an doi tu ben nay sang ben kia: dat thang, khong cho truot ngang qua khung.
      var jump = instant || prev === undefined || (Math.abs(prev) >= 4 && Math.abs(d) >= 3 && (prev < 0) !== (d < 0));
      if (jump) a.style.transition = 'none';
      a.style.transform = 'translate(-50%, 0) translate(' + Math.round(sgn * L.x[k] * L.w) + 'px,' + Math.round(L.y[k] * L.h) + 'px) scale(' + L.s[k] + ')';
      a.style.opacity = String(Math.abs(d) > 3 ? 0 : L.o[k]);
      a.style.zIndex = String(10 - k);
      a.classList.toggle('is-center', d === 0);
      a.classList.toggle('is-hidden', Math.abs(d) > 3);
      a.tabIndex = d === 0 ? 0 : -1;
      if (d !== 0) a.setAttribute('aria-hidden', 'true'); else a.removeAttribute('aria-hidden');
      if (Math.abs(d) <= 4) { var img = a.querySelector('img'); if (img && img.loading === 'lazy') img.loading = 'eager'; }
      if (jump) { void a.offsetWidth; a.style.transition = ''; }
      lastD.set(a, d);
    });
    var c = list[cur];
    if (c) {
      nameEl.textContent = c.getAttribute('data-name') || '';
      cta.href = c.getAttribute('href');
      cta.setAttribute('aria-label', (cta.textContent.replace(/[\u2197\s]+$/, '').trim()) + ': ' + (c.getAttribute('data-name') || ''));
    }
  }
  function go(step) {
    var n = list.length;
    if (n < 2) return;
    cur = (cur + step + n) % n;
    render(false);
  }
  prevBtn.addEventListener('click', function () { go(-1); });
  nextBtn.addEventListener('click', function () { go(1); });
  // Bam san pham ben canh: dua vao giua (khong mo trang).
  stage.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.bhc-pc-item');
    if (!a || moved) { if (moved) e.preventDefault(); return; }
    var i = list.indexOf(a);
    if (i < 0 || i === cur) return;
    e.preventDefault();
    var n = list.length, d = i - cur;
    if (d > n / 2) d -= n;
    if (d <= -n / 2) d += n;
    go(d);
  });
  root.addEventListener('keydown', function (e) {
    if (e.target.closest('.bhc-pc-tabs')) return;
    if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
  });
  // Vuot tay / keo chuot
  var x0 = null, moved = false;
  stage.addEventListener('pointerdown', function (e) { x0 = e.clientX; moved = false; });
  stage.addEventListener('pointerup', function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { moved = true; go(dx < 0 ? 1 : -1); setTimeout(function () { moved = false; }, 0); }
  });
  stage.addEventListener('pointercancel', function () { x0 = null; });
  stage.addEventListener('dragstart', function (e) { e.preventDefault(); });

  var rz = 0;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { render(true); }, 120); });
  root.classList.add('is-ready');
  if (tabs.length) pick(0); else render(true);
})();
