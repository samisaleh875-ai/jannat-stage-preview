/* جَنَّة القرءان — تلوين الكلمة اللي بتتقرا دلوقتي، متزامن مع التلاوة.
   المصدر: توقيتات كلمات mp3quran (api.mp3quran.net) — نفس مصدر الصوت المرخّص. */
(function () {
  "use strict";

  var box = document.getElementById("atext");
  var au = document.getElementById("aud");
  if (!box || !au) return;

  var API = "https://api.mp3quran.net/v4/recitations/mishary-alafasy/r1/surahs/";
  var mem = {};            /* كاش التوقيتات في الجلسة */
  var words = null;        /* [[pos, start, end], ...] */
  var offset = 0;          /* بداية الآية داخل ملف السورة */
  var spans = [];
  var cur = -1;

  var st = document.createElement("style");
  st.textContent =
    "#atext .wc{transition:background-color .12s linear;border-radius:6px;padding:0 1px}" +
    "#atext .wc.on{background:rgba(201,162,39,.28);color:#fff}";
  document.head.appendChild(st);

  function key() {
    var q = new URLSearchParams(location.search);
    return { s: +(q.get("s") || 1), a: +(q.get("a") || 1) };
  }

  function wrap() {
    var t = box.textContent || "";
    if (!t.trim()) return;
    if (box.querySelector(".wc")) return;      /* متعمول قبل كده */
    var parts = t.split(/(\s+)/);
    box.textContent = "";
    spans = [];
    parts.forEach(function (p) {
      if (!p) return;
      if (/^\s+$/.test(p)) { box.appendChild(document.createTextNode(p)); return; }
      var sp = document.createElement("span");
      sp.className = "wc";
      sp.textContent = p;
      box.appendChild(sp);
      spans.push(sp);
    });
  }

  function clear() {
    if (cur >= 0 && spans[cur]) spans[cur].classList.remove("on");
    cur = -1;
  }

  function apply() {
    if (!words || !spans.length) return;
    var ms = au.currentTime * 1000 + offset;
    var idx = -1;
    for (var i = 0; i < words.length; i++) {
      if (ms >= words[i][1] && ms < words[i][2]) { idx = i; break; }
      if (ms >= words[i][2]) idx = i;          /* بين الكلمات: نخلّي الأخيرة */
    }
    if (idx === cur) return;
    clear();
    if (idx >= 0 && spans[idx]) { spans[idx].classList.add("on"); cur = idx; }
  }

  function load() {
    if (!spans.length) spans = [].slice.call(box.querySelectorAll(".wc"));
    var k = key();
    var ck = k.s + ":" + k.a;
    words = null; offset = 0; cur = -1;

    if (mem[ck]) { words = mem[ck].w; offset = mem[ck].o; return; }

    fetch(API + k.s + "/word-timings?ayah=" + k.a)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.data || !j.data.words || !j.data.words.length) return;
        var ws = j.data.words.map(function (w) {
          return [w[1], w[2], w[3]];
        }).sort(function (x, y) { return x[0] - y[0]; });
        var o = ws[0][1] - 40;
        if (o < 0) o = 0;
        mem[ck] = { w: ws, o: o };
        words = ws; offset = o;
        apply();
      })
      .catch(function () {});
  }

  /* الصفحة بتغيّر نص الآية بنفسها، فنتابع التغيير */
  var mo = new MutationObserver(function () {
    if (!box.querySelector(".wc")) { clear(); wrap(); load(); }
  });
  mo.observe(box, { childList: true, characterData: true, subtree: true });

  au.addEventListener("timeupdate", apply);
  au.addEventListener("seeked", function () { clear(); apply(); });
  au.addEventListener("play", function () { if (!words) load(); });
  au.addEventListener("ended", clear);
  au.addEventListener("emptied", function () { clear(); words = null; });
  au.addEventListener("loadstart", function () { if (!spans.length) spans = [].slice.call(box.querySelectorAll(".wc")); });

  wrap(); load();
})();
