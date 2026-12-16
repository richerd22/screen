(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : !window.matchMedia("(prefers-color-scheme: light)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "House lights" : "Lights down"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("screen-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["sh", "#shows"], ["te", "#tech"], ["to", "#tools"], ["st", "#studios"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the LED wall: content, pixel pitch, type and a dead tile */
  var wl = $("wall");
  if (wl) {
    var cv = $("led"), cx = cv.getContext("2d"), tag = $("w-tag"), wd = $("w-word"), tl = $("w-tile");
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var src = "bars", pitch = 3.9, dead = false, t0 = 0, raf = 0, txt = "SCREEN";
    var BARS = [[192,192,192],[192,192,0],[0,192,192],[0,192,0],[192,0,192],[192,0,0],[0,0,192]];
    var FONT = document.createElement("canvas"), fx = FONT.getContext("2d");
    function cell() { return { "10": 16, "6": 11, "3.9": 7, "2.6": 5 }[String(pitch)] || 7; }
    function glyphs(cols, rows) {
      FONT.width = cols; FONT.height = rows; fx.clearRect(0, 0, cols, rows);
      fx.fillStyle = "#fff"; fx.textAlign = "center"; fx.textBaseline = "middle";
      var size = rows * 0.78; fx.font = "800 " + size + "px 'Big Shoulders Display', 'Arial Narrow', sans-serif";
      while (fx.measureText(txt).width > cols * 0.92 && size > 4) { size -= 1; fx.font = "800 " + size + "px 'Big Shoulders Display', 'Arial Narrow', sans-serif"; }
      fx.fillText(txt || " ", cols / 2, rows / 2 + 1);
      return fx.getImageData(0, 0, cols, rows).data;
    }
    function color(x, y, cols, rows, t, g) {
      if (src === "bars") { var b = BARS[Math.min(6, Math.floor(x / cols * 7))]; return y > rows * 0.78 ? (x < cols / 7 ? [0, 33, 76] : x < cols * 2 / 7 ? [240, 240, 240] : x < cols * 3 / 7 ? [50, 0, 106] : [12, 12, 12]) : b; }
      if (src === "plasma") { var v = Math.sin(x / 6 + t) + Math.sin(y / 5 - t * 1.3) + Math.sin((x + y) / 9 + t * 0.7); return [128 + 127 * Math.sin(v * 1.6), 128 + 127 * Math.sin(v * 1.6 + 2.1), 128 + 127 * Math.sin(v * 1.6 + 4.2)]; }
      if (src === "type") { var k = (y * cols + x) * 4, on = g[k + 3] > 90; var h = (x / cols + t * 0.08) % 1; return on ? [255 * Math.abs(Math.sin(h * 6.28)), 224, 232 * Math.abs(Math.cos(h * 3.14))] : [6, 8, 10]; }
      var on2 = Math.floor(t * 4) % 2 === 0; return on2 ? [150, 154, 158] : [24, 26, 28];
    }
    function draw(t) {
      var W = cv.width, H = cv.height, c = cell(), cols = Math.floor(W / c), rows = Math.floor(H / c);
      var g = src === "type" ? glyphs(cols, rows) : null;
      cx.fillStyle = "#000"; cx.fillRect(0, 0, W, H);
      var ox = (W - cols * c) / 2, oy = (H - rows * c) / 2, r = c * 0.36;
      var tileC = Math.max(4, Math.round(cols / 6)), tileR = Math.max(3, Math.round(rows / 4)), tx = Math.floor(cols * 0.58), ty = Math.floor(rows * 0.22);
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
        if (dead && x >= tx && x < tx + tileC && y >= ty && y < ty + tileR) continue;
        var p = color(x, y, cols, rows, t, g);
        cx.fillStyle = "rgb(" + (p[0] | 0) + "," + (p[1] | 0) + "," + (p[2] | 0) + ")";
        cx.beginPath(); cx.arc(ox + x * c + c / 2, oy + y * c + c / 2, r, 0, 6.2832); cx.fill();
      }
      tag.textContent = "P" + pitch + " · " + cols + " x " + rows + " PIXELS" + (dead ? " · TILE DOWN" : "");
    }
    function loop(ts) { draw(ts / 1000); raf = requestAnimationFrame(loop); }
    function go() {
      cancelAnimationFrame(raf);
      if (still || src === "bars") { draw(src === "strobe" ? 0.2 : 1.3); return; }
      raf = requestAnimationFrame(loop);
    }
    function seg(id, fn) {
      var g = $(id);
      g.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        [].forEach.call(g.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        fn(b.getAttribute("data-v")); go();
      });
    }
    seg("w-src", function (v) { src = v; });
    seg("w-pitch", function (v) { pitch = v; });
    wd.addEventListener("input", function () { txt = wd.value.toUpperCase().slice(0, 14); src = "type";
      [].forEach.call($("w-src").querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-v") === "type")); }); go(); });
    tl.addEventListener("click", function () { dead = !dead; tl.setAttribute("aria-pressed", String(dead)); tl.textContent = dead ? "Swap the tile" : "Drop a tile"; go(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
    document.addEventListener("visibilitychange", function () { if (document.hidden) cancelAnimationFrame(raf); else go(); });
  }
  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
