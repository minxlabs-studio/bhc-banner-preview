/*
 * Ke san pham (trang Nhom san pham bat "Hien thi dang ke"): .bhc-shelf > ul.bhc-shelf-row > li.bhc-shelf-item (Content-Product.Shelf.liquid).
 *  2026-12-25: khong dung re chuot nua. BAM (hoac Enter / Space) vao san pham thi khung duoi ke hien MO TA CHI TIET cua san pham do;
 *  bam lai san pham dang chon thi dong. Phim mui ten trai/phai chuyen giua cac san pham. Vao bang #p-<ma> thi mo san san pham do.
 *  Khung chi tiet canh theo san pham (kep trong be ngang ke). Tren dien thoai ke cuon ngang, san pham duoc chon cuon vao giua.
 * JS thuan, khong them thu vien.
 */
(function () {
  'use strict';
  function init(shelf) {
    if (shelf.getAttribute('data-ready')) return;
    shelf.setAttribute('data-ready', '1');
    var row = shelf.querySelector('.bhc-shelf-row'), cap = shelf.querySelector('.bhc-shelf-caption');
    var items = Array.prototype.slice.call(shelf.querySelectorAll('.bhc-shelf-item'));
    if (!row || !cap || !items.length) return;
    var bigItems = items.filter(function (li) { return li.classList.contains('is-big'); });
    var otherItems = items.filter(function (li) { return !li.classList.contains('is-big'); });
    if (bigItems.length >= 2 && otherItems.length > 0) {
      var halfBig = Math.ceil(bigItems.length / 2);
      items = bigItems.slice(0, halfBig).concat(otherItems, bigItems.slice(halfBig));
      items.forEach(function (li) { row.appendChild(li); });
    }
    shelf.classList.add('is-js');
    var hint = document.createElement('p');
    hint.className = 'bhc-shelf-hint';
    hint.textContent = shelf.getAttribute('data-hint') || 'Bấm vào sản phẩm để xem mô tả chi tiết';
    cap.appendChild(hint);
    var slot = document.createElement('li');
    slot.className = 'bhc-shelf-slot';
    slot.setAttribute('aria-live', 'polite');
    slot.hidden = true;
    var infos = items.map(function (li, k) {
      var info = li.querySelector('.bhc-shelf-info');
      if (info) { info.hidden = true; info.id = info.id || ('bhc-shelf-d-' + k); slot.appendChild(info); }
      var b = li.querySelector('.bhc-shelf-pick');
      if (b && info) { b.setAttribute('aria-controls', info.id); b.setAttribute('aria-expanded', 'false'); b.removeAttribute('aria-pressed'); }
      return info;
    });
    var cur = -1;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var planks = [];
    var lastPerRow = -1;
    function balanceRows() {
      var cs = window.getComputedStyle(row);
      var padH = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      var gap = parseFloat(cs.columnGap) || 24;
      var avail = row.clientWidth - padH;
      if (avail <= 0 || !items.length) return;
      var sum = 0, fit = 0;
      for (var i = 0; i < items.length; i++) {
        var w = items[i].offsetWidth || 100;
        var next = fit === 0 ? w : sum + gap + w;
        if (next <= avail + 2) { sum = next; fit++; }
        else break;
      }
      if (fit < 1) fit = 1;
      var perRow = items.length <= fit ? items.length : Math.ceil(items.length / Math.ceil(items.length / fit));
      if (perRow === lastPerRow) return;
      lastPerRow = perRow;
      Array.prototype.forEach.call(row.querySelectorAll('.bhc-shelf-break'), function (br) { br.parentNode.removeChild(br); });
      if (perRow < items.length) {
        for (var k = perRow; k < items.length; k += perRow) {
          var br = document.createElement('li');
          br.className = 'bhc-shelf-break';
          br.setAttribute('aria-hidden', 'true');
          row.insertBefore(br, items[k]);
        }
      }
    }
    function syncBreaks() {
      Array.prototype.forEach.call(row.querySelectorAll('.bhc-shelf-break.is-hidden-by-slot'), function (br) {
        br.classList.remove('is-hidden-by-slot');
      });
      if (!slot.hidden && slot.nextElementSibling && slot.nextElementSibling.classList.contains('bhc-shelf-break')) {
        slot.nextElementSibling.classList.add('is-hidden-by-slot');
      }
    }
    function placeSlot() {
      if (cur < 0 || !infos[cur]) {
        if (!slot.hidden) {
          slot.hidden = true;
          if (slot.parentNode === row) row.removeChild(slot);
          syncBreaks();
        }
        return;
      }
      var curItem = items[cur];
      var curBottom = curItem.offsetTop + curItem.offsetHeight;
      var lastInRow = curItem;
      for (var k = cur + 1; k < items.length; k++) {
        var btm = items[k].offsetTop + items[k].offsetHeight;
        if (Math.abs(btm - curBottom) <= 10) lastInRow = items[k];
        else break;
      }
      slot.hidden = false;
      if (slot.parentNode !== row || slot.previousElementSibling !== lastInRow) {
        row.insertBefore(slot, lastInRow.nextSibling);
      }
      syncBreaks();
    }
    function layoutPlanks() {
      balanceRows();
      placeSlot();
      planks.forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
      planks = [];
      var tiers = [];
      items.forEach(function (li) {
        var btm = li.offsetTop + li.offsetHeight;
        var tier = null;
        for (var t = 0; t < tiers.length; t++) {
          if (Math.abs(tiers[t].bottom - btm) <= 10) { tier = tiers[t]; break; }
        }
        if (!tier) {
          tier = { bottom: btm, minLeft: li.offsetLeft, maxRight: li.offsetLeft + li.offsetWidth };
          tiers.push(tier);
        } else {
          if (btm > tier.bottom) tier.bottom = btm;
          if (li.offsetLeft < tier.minLeft) tier.minLeft = li.offsetLeft;
          if (li.offsetLeft + li.offsetWidth > tier.maxRight) tier.maxRight = li.offsetLeft + li.offsetWidth;
        }
      });
      var pad = 22;
      var gap = parseFloat(window.getComputedStyle(row).columnGap) || 24;
      var totalItemW = items.reduce(function (acc, li) { return acc + (li.offsetWidth || 110); }, 0);
      var avgItemW = items.length ? Math.max(100, totalItemW / items.length) : 120;
      var minPlankW = Math.min(row.clientWidth, avgItemW * 3 + gap * 2 + pad * 2);
      tiers.forEach(function (tier) {
        var left = Math.max(0, tier.minLeft - pad);
        var right = Math.min(row.clientWidth, tier.maxRight + pad);
        if (right - left < minPlankW) {
          var center = (left + right) / 2;
          left = Math.max(0, center - minPlankW / 2);
          right = Math.min(row.clientWidth, left + minPlankW);
          if (right - left < minPlankW) left = Math.max(0, right - minPlankW);
        }
        var el = document.createElement('div');
        el.className = 'bhc-shelf-plank';
        el.setAttribute('aria-hidden', 'true');
        el.style.left = Math.round(left) + 'px';
        el.style.width = Math.max(0, Math.round(right - left)) + 'px';
        el.style.top = (tier.bottom - 14) + 'px';
        row.insertBefore(el, row.firstChild);
        planks.push(el);
      });
    }
    function place() {
      layoutPlanks();
      if (cur < 0 || !infos[cur]) return;
      var info = infos[cur], pick = items[cur].querySelector('.bhc-shelf-pick');
      var s = slot.getBoundingClientRect(), r = (pick || items[cur]).getBoundingClientRect();
      var w = info.offsetWidth, x = r.left + r.width / 2 - s.left - w / 2;
      info.style.marginLeft = Math.round(Math.max(0, Math.min(x, s.width - w))) + 'px';
    }
    function select(i, opts) {
      opts = opts || {};
      if (i === cur && !opts.keep) i = -1; // bam lai: dong
      items.forEach(function (li, k) {
        var on = k === i;
        li.classList.toggle('is-active', on);
        var b = li.querySelector('.bhc-shelf-pick'); if (b) b.setAttribute('aria-expanded', on ? 'true' : 'false');
        if (infos[k]) infos[k].hidden = !on;
      });
      cur = i;
      hint.hidden = i >= 0;
      if (i < 0) { layoutPlanks(); return; }
      if (opts.scroll && row.scrollWidth > row.clientWidth) {
        var li = items[i], left = li.offsetLeft - (row.clientWidth - li.offsetWidth) / 2;
        row.scrollTo({ left: left, behavior: reduce ? 'auto' : 'smooth' });
      }
      place();
    }
    items.forEach(function (li, i) {
      var b = li.querySelector('.bhc-shelf-pick');
      if (!b) return;
      b.addEventListener('click', function () { select(i, { scroll: true }); });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var nb = items[Math.max(0, Math.min(items.length - 1, i + d))].querySelector('.bhc-shelf-pick'); if (nb) nb.focus();
      });
    });
    function fromHash() {
      var m = /^#(p-[A-Za-z0-9]+)$/.exec(location.hash || '');
      return m ? items.findIndex(function (li) { return li.id === m[1]; }) : -1;
    }
    layoutPlanks();
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function () { place(); });
      ro.observe(row);
      items.forEach(function (li) { ro.observe(li); });
    }
    var start = fromHash();
    if (start >= 0) select(start, { scroll: true, keep: true });
    window.addEventListener('hashchange', function () { var k = fromHash(); if (k >= 0) select(k, { scroll: true, keep: true }); });
    window.addEventListener('resize', place);
    row.addEventListener('scroll', place, { passive: true });
    items.forEach(function (li) { var im = li.querySelector('img'); if (im && !im.complete) im.addEventListener('load', place); });
  }
  function run() { Array.prototype.forEach.call(document.querySelectorAll('[data-bhc-shelf]'), init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
