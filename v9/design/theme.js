/* design/theme.js — مبدّل مظهر الموقع (٤ ثيمات + وضع ليلي/نهاري). مفيش مكتبات، بيشتغل على كروم قديم. */
(function () {
  'use strict';
  var KEY = 'jn_ds_theme';        /* الثيم الحالي */
  var LIGHT_KEY = 'jn_ds_light';  /* آخر ثيم فاتح اتستخدم، عشان زرار الليل/النهار يرجعله */
  var OK = { royal: 1, emerald: 1, sand: 1, midnight: 1 };
  var FULL = { royal: 'الأزرق الملكي', emerald: 'الأخضر الوقور', sand: 'الرملي الدافئ', midnight: 'الليلي الداكن' };
  var DOT = { royal: '#1d4f8f', emerald: '#17604a', sand: '#b08643', midnight: '#0b1b2e' };
  var root = document.documentElement;

  function read(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function current() { return root.getAttribute('data-theme') || 'royal'; }
  function isDark() { return current() === 'midnight'; }
  function lastLight() {
    var t = read(LIGHT_KEY, 'royal');
    return (t === 'royal' || t === 'emerald' || t === 'sand') ? t : 'royal';
  }

  function apply(name, silent) {
    if (!OK[name]) name = 'royal';
    root.setAttribute('data-theme', name);
    if (document.body) document.body.classList.remove('light');
    if (name !== 'midnight') write(LIGHT_KEY, name);
    write(KEY, name);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var bg = getComputedStyle(root).getPropertyValue('--navy').trim();
      if (bg) meta.setAttribute('content', bg);
    }
    if (!silent) { paintMode(); paintGrid(); }
  }

  /* ===== زرار الليل/النهار ===== */
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="22" height="22"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="22" height="22"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.9 1.9M17.2 17.2l1.9 1.9M19.1 4.9l-1.9 1.9M6.8 17.2l-1.9 1.9"/></svg>';

  function paintMode() {
    var b = document.getElementById('btnModeHome');
    if (!b) return;
    var dark = isDark();
    b.innerHTML = dark ? SUN : MOON;
    b.setAttribute('aria-label', dark ? 'الوضع الفاتح' : 'الوضع الليلي');
    b.setAttribute('title', dark ? 'الوضع الفاتح' : 'الوضع الليلي');
  }

  function setMode(dark) {
    apply(dark ? 'midnight' : lastLight());
    /* الشريط القديم (body.light) بنسيبه متزامن، وفي كل الأحوال إحنا آخر من يكتب */
    document.body.classList.remove('light');   /* وضع نهاري متوقف — الموقع غامق بس */
  }

  /* ===== لوحة الألوان: ٤ ثيمات بس ===== */
  function paintGrid() {
    var grid = document.getElementById('palGrid');
    if (!grid) return;
    var items = grid.querySelectorAll('.palOpt'), i, k;
    for (i = 0; i < items.length; i++) {
      k = items[i].getAttribute('data-k');
      items[i].setAttribute('aria-pressed', k === current() ? 'true' : 'false');
    }
  }

  function buildGrid() {
    var grid = document.getElementById('palGrid');
    if (!grid || grid.getAttribute('data-built') === '1') return;
    var order = ['royal', 'emerald', 'sand', 'midnight'], html = '', i, k;
    for (i = 0; i < order.length; i++) {
      k = order[i];
      html += '<button type="button" class="palOpt" data-k="' + k + '" aria-pressed="false">' +
        '<span class="dot" style="background:' + DOT[k] + '"></span>' +
        '<span class="nm">' + FULL[k] + '</span></button>';
    }
    grid.innerHTML = html;
    grid.setAttribute('data-built', '1');
    grid.addEventListener('click', function (e) {
      var b = e.target;
      while (b && b !== grid && !(b.className && String(b.className).indexOf('palOpt') > -1)) b = b.parentNode;
      if (!b || b === grid) return;
      var k = b.getAttribute('data-k');
      if (!k) return;
      apply(k);
      var sheet = document.getElementById('palSheet');
      if (sheet) { sheet.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true'); }
    });
    paintGrid();
  }

  var saved = read(KEY, 'royal');
  apply(OK[saved] ? saved : 'royal', true);

  function boot() {
    document.body.classList.remove('light');
    setTimeout(function () { document.body.classList.remove('light'); }, 0);
    buildGrid();
    paintMode();
    paintGrid();
    var mode = document.getElementById('btnModeHome');
    if (mode) {
      mode.addEventListener('click', function () {
        var target = !isDark();
        /* بعد سكربت الشريط القديم بالظبط، عشان حالتنا هي اللي تثبت */
        setTimeout(function () { setMode(target); }, 0);
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
