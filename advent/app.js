/* The Demotivational Advent Calendar. Everything runs in the browser. Nothing is stored, sent or tracked. */
(function () {
  "use strict";
  var LINES = window.ADVENT_LINES, LOCKED = window.ADVENT_LOCKED;
  var HANDLE = "@the.daily.demotivation", SITE = "demotivation.shaolinpanda.com/advent";
  var YEAR = 2026, TOTAL = 25;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  var now = new Date();
  var preview = /(^|[?&])preview=all(&|$)/.test(location.search);
  var cur = 0;

  // A door opens when the visitor's own local date is on or after that December day.
  function isOpen(n) {
    if (preview) return true;
    var y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
    if (y > YEAR) return true;
    return y === YEAR && m === 11 && d >= n;
  }
  function todayDoor() { return (now.getFullYear() === YEAR && now.getMonth() === 11 && now.getDate() <= TOTAL) ? now.getDate() : 0; }

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function buildGrid() {
    var grid = $("#grid"), td = todayDoor(), openCount = 0, n;
    for (n = 1; n <= TOTAL; n++) if (isOpen(n)) openCount++;
    for (n = 1; n <= 24; n++) {
      var li = el("li"), b = el("button", "door-btn " + (isOpen(n) ? "open" : "locked") + (n === td ? " today" : ""), String(n));
      b.type = "button"; b.setAttribute("data-door", String(n));
      b.setAttribute("aria-label", "Door " + n + (isOpen(n) ? (n === td ? ", open, today" : ", open") : ", locked"));
      if (n === td) b.appendChild(el("span", "tag", "Today"));
      li.appendChild(b); grid.appendChild(li);
    }
    var fw = $("#finalWrap");
    var f = el("button", "final-btn " + (isOpen(25) ? "open" : "locked") + (td === 25 ? " today" : ""));
    f.type = "button"; f.setAttribute("data-door", "25");
    f.setAttribute("aria-label", "Door 25, the final door, " + (isOpen(25) ? "open" : "locked"));
    f.appendChild(el("span", "n", "25"));
    f.appendChild(el("span", "t", isOpen(25) ? "The final door. Open." : "The final door"));
    fw.appendChild(f);
    var st = $("#status"), y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
    if (preview) st.textContent = "Preview: all 25 doors open.";
    else if (y > YEAR) st.textContent = "The calendar is over. Every door is open. January is waiting.";
    else if (y < YEAR || m < 11) st.textContent = "It isn't December yet. Every door is locked. Nobody is rushing you.";
    else if (d >= 25) st.textContent = "All 25 doors are open. That's the lot.";
    else st.textContent = "Today is " + d + " December. " + openCount + " door" + (openCount === 1 ? " is" : "s are") + " open, " + (TOTAL - openCount) + " not yet.";
  }

  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 3200); }

  function openDoor(n) {
    if (n < 1 || n > TOTAL) return;
    cur = n;
    var open = isOpen(n), isFinal = n === TOTAL, door = $("#door");
    $("#calendar").hidden = true; door.hidden = false;
    door.classList.toggle("is-final", isFinal);
    $("#doorLabel").textContent = isFinal ? "Door 25 \u00B7 The final door" : "Door " + n + " \u00B7 " + n + " December";
    var line = $("#doorLine"), note = $("#doorNote");
    line.className = "door-line serif" + (isFinal ? " final-line" : "") + (open ? "" : " is-locked");
    if (open) { line.textContent = LINES[n - 1]; note.hidden = true; }
    else { line.textContent = LOCKED[(n - 1) % LOCKED.length]; note.hidden = false; note.textContent = "Door " + n + " opens on " + n + " December, by your calendar."; }
    $("#doorActions").querySelector("#saveBtn").hidden = !open;
    $(".share-hint").hidden = !open;
    $("#prevBtn").hidden = n <= 1; $("#nextBtn").hidden = n >= TOTAL;
    $("#doorCount").textContent = n + " / " + TOTAL;
    // restart the entrance animation
    var body = $("#doorBody"); body.classList.remove("anim"); void body.offsetWidth; body.classList.add("anim");
    window.scrollTo(0, 0);
    $("#backBtn").focus({ preventScroll: true });
  }
  function closeDoor() {
    $("#door").hidden = true; $("#calendar").hidden = false;
    var b = $('[data-door="' + cur + '"]'); if (b) b.focus({ preventScroll: true });
  }

  // ---- share image: 1080x1920 PNG drawn client-side ----
  var C = { ink: "#141413", ink2: "#201f1d", bone: "#ECE7DE", dim: "#969188", accent: "#B23A2A", accent2: "#C9503D", line: "#3a3733" };
  var SERIF = '"DM Serif Display", serif', MONO = '"Space Mono", monospace';
  function wrapText(ctx, text, maxw) {
    var words = String(text).split(" "), lines = [], cur2 = "";
    words.forEach(function (w) { var t = (cur2 + " " + w).trim(); if (ctx.measureText(t).width <= maxw || !cur2) cur2 = t; else { lines.push(cur2); cur2 = w; } });
    if (cur2) lines.push(cur2); return lines;
  }
  function loadFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
      document.fonts.load('400 100px "DM Serif Display"'), document.fonts.load('italic 100px "DM Serif Display"'),
      document.fonts.load('400 30px "Space Mono"'), document.fonts.load('700 30px "Space Mono"')
    ]).catch(function () {});
  }
  function drawShare(n) {
    var cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1920;
    var x = cv.getContext("2d"), isFinal = n === TOTAL;
    x.fillStyle = C.ink; x.fillRect(0, 0, 1080, 1920);
    x.textBaseline = "top";
    x.fillStyle = C.dim; x.font = "400 28px " + MONO; x.fillText("D A I L Y   D O S E   O F   D E M O T I V A T I O N", 96, 262);
    x.fillStyle = C.accent2; x.font = "700 30px " + MONO;
    x.fillText(isFinal ? "ADVENT CALENDAR  \u00B7  THE FINAL DOOR" : "ADVENT CALENDAR  \u00B7  DOOR " + n, 96, 330);
    x.fillStyle = C.bone; x.font = "400 230px " + SERIF; x.fillText(String(n), 90, 392);
    x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); x.moveTo(96, 690); x.lineTo(984, 690); x.stroke();
    var text = LINES[n - 1], top = 740, bottom = 1360, fs = isFinal ? 92 : 84, ls, lh;
    while (fs > 40) {
      x.font = "400 " + fs + "px " + SERIF; ls = wrapText(x, text, 888); lh = Math.round(fs * 1.16);
      if (ls.length * lh <= bottom - top) break; fs -= 2;
    }
    x.fillStyle = C.bone; x.font = "400 " + fs + "px " + SERIF;
    var y = top; ls.forEach(function (ln) { x.fillText(ln, 96, y); y += lh; });
    x.fillStyle = C.accent; x.fillRect(96, 1392, 110, 8);
    x.fillStyle = C.dim; x.font = "400 29px " + MONO; x.fillText("A new door every day. None of them help.", 96, 1420);
    x.fillStyle = C.bone; x.font = "700 31px " + MONO; x.fillText(HANDLE, 96, 1464);
    x.fillStyle = C.dim; x.font = "400 24px " + MONO; x.fillText(SITE, 96, 1512);
    return cv;
  }
  function saveImage() {
    if (!isOpen(cur)) return;
    var n = cur, btn = $("#saveBtn"); btn.disabled = true;
    loadFonts().then(function () {
      var cv = drawShare(n);
      cv.toBlob(function (blob) {
        btn.disabled = false;
        if (!blob) { toast("Couldn't make the image. Try a screenshot."); return; }
        var fname = "demotivational-advent-door-" + n + ".png", file = null;
        try { file = new File([blob], fname, { type: "image/png" }); } catch (e) {}
        if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
          navigator.share({ files: [file], title: "The Demotivational Advent Calendar" }).catch(function (err) { if (!err || err.name !== "AbortError") download(blob, fname); });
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

  buildGrid();
  $("#calendar").addEventListener("click", function (e) {
    var b = e.target.closest("[data-door]"); if (b) openDoor(parseInt(b.getAttribute("data-door"), 10));
  });
  $("#backBtn").addEventListener("click", closeDoor);
  $("#prevBtn").addEventListener("click", function () { openDoor(cur - 1); });
  $("#nextBtn").addEventListener("click", function () { openDoor(cur + 1); });
  $("#saveBtn").addEventListener("click", saveImage);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("#door").hidden) closeDoor(); });

  // exposed for testing only
  window.DDD = { open: openDoor, drawShare: drawShare, loadFonts: loadFonts, isOpen: isOpen };
})();
