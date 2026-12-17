/* The Secret Santa Excuse Generator. Everything runs in the browser. Nothing is stored, sent or tracked. */
(function () {
  "use strict";
  var S = window.SANTA;
  var HANDLE = "@the.daily.demotivation", SITE = "demotivation.shaolinpanda.com/santa";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var BUDGET_LABEL = { low: "Under 500", mid: "500 to 1,000", high: "1,000 or more", over: "They spent more than the limit" };
  var state = { name: "", budget: "", rel: "", gift: -1, line: -1, tag: -1, n: 0, seenG: [], seenL: [] };

  function clean(s) { return String(s || "").replace(/[<>\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim().slice(0, 18); }
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 3200); }

  // Pick an index not used yet in this session for this band; reset once all are used. Never the current one.
  function pick(len, seen, cur) {
    var pool = [], i;
    for (i = 0; i < len; i++) if (seen.indexOf(i) < 0 && i !== cur) pool.push(i);
    if (!pool.length) { seen.length = 0; if (cur >= 0) seen.push(cur); for (i = 0; i < len; i++) if (i !== cur) pool.push(i); }
    var k = pool[Math.floor(Math.random() * pool.length)];
    seen.push(k); return k;
  }

  function roll() {
    var b = state.budget;
    state.gift = pick(S.gifts[b].length, state.seenG, state.gift);
    state.line = pick(S.lines[b].length, state.seenL, state.line);
    var tags = S.rel[state.rel]; state.tag = (state.tag + 1 + Math.floor(Math.random() * (tags.length - 1))) % tags.length;
    state.n++;
    render();
  }
  function current() {
    var b = state.budget;
    return { gift: S.gifts[b][state.gift], line: S.lines[b][state.line], tag: S.rel[state.rel][state.tag], who: state.name || "them" };
  }
  function render() {
    var c = current();
    $("#forLine").textContent = "For " + c.who + " \u00B7 " + BUDGET_LABEL[state.budget];
    $("#gift").textContent = c.gift;
    $("#line").textContent = c.line;
    $("#tag").textContent = c.tag;
    $("#counter").textContent = "Excuse " + state.n;
    var body = $("#resultBody"); body.classList.remove("anim"); void body.offsetWidth; body.classList.add("anim");
  }

  function start(budget, rel, name) {
    state.name = clean(name); state.budget = budget; state.rel = rel; state.n = 0;
    state.gift = -1; state.line = -1; state.tag = -1; state.seenG = []; state.seenL = [];
    $("#form").hidden = true; $("#result").hidden = false;
    roll(); window.scrollTo(0, 0); $("#worseBtn").focus({ preventScroll: true });
  }
  function reset() {
    $("#result").hidden = true; $("#form").hidden = false;
    window.scrollTo(0, 0); $("#name").focus({ preventScroll: true });
  }

  $("#santa").addEventListener("submit", function (e) {
    e.preventDefault();
    var b = $("input[name=budget]:checked"), r = $("input[name=rel]:checked"), err = $("#form-error");
    if (!b || !r) {
      err.textContent = !b && !r ? "Pick a budget and a person. Two choices. That's the effort." : (!b ? "Pick a budget. Any of them." : "Pick who they are to you.");
      err.hidden = false; return;
    }
    err.hidden = true;
    start(b.value, r.value, $("#name").value);
  });
  $("#worseBtn").addEventListener("click", roll);
  $("#backBtn").addEventListener("click", reset);

  // ---- share image: 1080x1920 PNG drawn client-side ----
  var C = { ink: "#141413", ink2: "#201f1d", bone: "#ECE7DE", dim: "#969188", accent: "#B23A2A", accent2: "#C9503D", line: "#3a3733" };
  var SERIF = '"DM Serif Display", serif', MONO = '"Space Mono", monospace';
  function wrapText(ctx, text, maxw) {
    var words = String(text).split(" "), lines = [], cur = "";
    words.forEach(function (w) { var t = (cur + " " + w).trim(); if (ctx.measureText(t).width <= maxw || !cur) cur = t; else { lines.push(cur); cur = w; } });
    if (cur) lines.push(cur); return lines;
  }
  function loadFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
      document.fonts.load('400 100px "DM Serif Display"'), document.fonts.load('italic 100px "DM Serif Display"'),
      document.fonts.load('400 30px "Space Mono"'), document.fonts.load('700 30px "Space Mono"')
    ]).catch(function () {});
  }
  function fit(x, text, style, italic, max, min, maxLines) {
    var fs = max, ls;
    for (;;) {
      x.font = (italic ? "italic " : "") + "400 " + fs + "px " + SERIF;
      ls = wrapText(x, text, 820);
      if (ls.length <= maxLines || fs <= min) return { fs: fs, ls: ls };
      fs -= 2;
    }
  }
  function drawShare() {
    var c = current();
    var cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1920;
    var x = cv.getContext("2d");
    x.fillStyle = C.ink; x.fillRect(0, 0, 1080, 1920);
    x.textBaseline = "top";
    x.fillStyle = C.dim; x.font = "400 28px " + MONO; x.fillText("D A I L Y   D O S E   O F   D E M O T I V A T I O N", 96, 262);
    x.fillStyle = C.accent2; x.font = "700 30px " + MONO; x.fillText("SECRET SANTA EXCUSE GENERATOR", 96, 330);
    x.fillStyle = C.bone; x.font = "400 84px " + SERIF;
    var who = "For " + c.who + ".";
    while (x.measureText(who).width > 888 && who.length > 6) who = who.slice(0, -2) + ".";
    x.fillText(who, 92, 392);

    // card
    var top = 540, bottom = 1360;
    x.fillStyle = C.ink2; roundRect(x, 72, top, 936, bottom - top, 28); x.fill();
    x.strokeStyle = C.line; x.lineWidth = 2; roundRect(x, 72, top, 936, bottom - top, 28); x.stroke();

    var g = fit(x, c.gift, 0, false, 72, 40, 4), l = fit(x, c.line, 0, true, 62, 36, 4);
    var glh = Math.round(g.fs * 1.16), llh = Math.round(l.fs * 1.18);
    var blockH = 40 + g.ls.length * glh + 44 + 2 + 40 + 40 + l.ls.length * llh;
    var y = top + Math.max(44, Math.round((bottom - top - blockH - 50) / 2));
    x.fillStyle = C.accent2; x.font = "700 28px " + MONO; x.fillText("THE GIFT", 130, y); y += 48;
    x.fillStyle = C.bone; x.font = "400 " + g.fs + "px " + SERIF;
    g.ls.forEach(function (ln) { x.fillText(ln, 130, y); y += glh; });
    y += 36;
    x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); x.moveTo(130, y); x.lineTo(950, y); x.stroke(); y += 40;
    x.fillStyle = C.accent2; x.font = "700 28px " + MONO; x.fillText("SAY THIS WHEN YOU HAND IT OVER", 130, y); y += 48;
    x.fillStyle = C.bone; x.font = "italic 400 " + l.fs + "px " + SERIF;
    l.ls.forEach(function (ln) { x.fillText(ln, 130, y); y += llh; });
    x.fillStyle = C.dim; x.font = "400 26px " + MONO; x.fillText(c.tag, 130, bottom - 60);

    x.fillStyle = C.accent; x.fillRect(96, 1400, 110, 8);
    x.fillStyle = C.dim; x.font = "400 29px " + MONO; x.fillText("Least effort. Fully explained.", 96, 1428);
    x.fillStyle = C.bone; x.font = "700 31px " + MONO; x.fillText(HANDLE, 96, 1472);
    x.fillStyle = C.dim; x.font = "400 24px " + MONO; x.fillText(SITE, 96, 1520);
    return cv;
  }
  function roundRect(x, a, b, w, h, r) {
    x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r);
    x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath();
  }
  function saveImage() {
    var btn = $("#saveBtn"); btn.disabled = true;
    loadFonts().then(function () {
      var cv = drawShare();
      cv.toBlob(function (blob) {
        btn.disabled = false;
        if (!blob) { toast("Couldn't make the image. Try a screenshot."); return; }
        var fname = "secret-santa-excuse.png", file = null;
        try { file = new File([blob], fname, { type: "image/png" }); } catch (e) {}
        if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
          navigator.share({ files: [file], title: "The Secret Santa Excuse Generator" }).catch(function (err) { if (!err || err.name !== "AbortError") download(blob, fname); });
        } else download(blob, fname);
      }, "image/png");
    });
  }
  function download(blob, fname) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a"); a.href = url; a.download = fname; document.body.appendChild(a); a.click(); a.remove();
    var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (ios) { window.open(url, "_blank"); toast("Long-press the image to save it."); }
    else toast("Image saved.");
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }
  $("#saveBtn").addEventListener("click", saveImage);

  // exposed for testing only
  window.DDD = { start: start, roll: roll, current: current, drawShare: drawShare, loadFonts: loadFonts, state: state };
})();
