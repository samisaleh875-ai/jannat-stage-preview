/* Jannat Al-Quran — applies the i18n dictionary to the page. Runs once. */
(function () {
  if (window.__jqI18nOn) { return; }
  window.__jqI18nOn = true;

  function T(key, fallback) { return (window.JQ_T ? window.JQ_T(key, fallback) : (fallback || '')); }

  function setText(el) {
    var key = el.getAttribute('data-i18n');
    if (!key) { return; }
    if (el.getAttribute('data-i18n-done') === key) { return; }
    var out = T(key, el.textContent);
    if (out) { el.textContent = out; }
    el.setAttribute('data-i18n-done', key);
  }

  function setAttrs(el) {
    var spec = el.getAttribute('data-i18n-attr');
    if (!spec) { return; }
    var parts = spec.split(';');
    for (var i = 0; i < parts.length; i++) {
      var pair = parts[i].split(':');
      if (pair.length < 2) { continue; }
      var attr = pair[0].replace(/^\s+|\s+$/g, '');
      var key = pair[1].replace(/^\s+|\s+$/g, '');
      if (!attr || !key) { continue; }
      var out = T(key, el.getAttribute(attr) || '');
      if (out) { el.setAttribute(attr, out); }
    }
  }

  function walk(root) {
    if (!root || !root.querySelectorAll) { return; }
    var i, list;
    list = root.querySelectorAll('[data-i18n]');
    for (i = 0; i < list.length; i++) { setText(list[i]); }
    list = root.querySelectorAll('[data-i18n-attr]');
    for (i = 0; i < list.length; i++) { setAttrs(list[i]); }
    if (root.nodeType === 1 && root.hasAttribute && root.hasAttribute('data-i18n')) { setText(root); }
    if (root.nodeType === 1 && root.hasAttribute && root.hasAttribute('data-i18n-attr')) { setAttrs(root); }
  }

  function direction() {
    var L = window.JQ_LANG ? window.JQ_LANG() : 'ar';
    var h = document.documentElement;
    h.setAttribute('lang', L);
    h.setAttribute('dir', L === 'en' ? 'ltr' : 'rtl');
  }

  function run() {
    direction();
    walk(document.body);
  }

  function start() {
    run();
    if (!window.MutationObserver) { return; }
    var busy = false;
    var mo = new MutationObserver(function (muts) {
      if (busy) { return; }
      busy = true;
      try {
        for (var i = 0; i < muts.length; i++) {
          var nodes = muts[i].addedNodes;
          for (var j = 0; j < nodes.length; j++) {
            if (nodes[j].nodeType === 1) { walk(nodes[j]); }
          }
        }
      } finally {
        busy = false;
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
