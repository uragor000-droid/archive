// Theme toggle and OS detection. No network calls, no cookies, no tracking.
(function () {
  var root = document.documentElement;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  // Dark by default; a saved choice wins. Runs in <head>, before the page paints, to avoid a flash.
  var saved = store("theme");
  root.setAttribute("data-theme", saved === "light" ? "light" : "dark");

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    function label() { btn.textContent = root.getAttribute("data-theme") === "dark" ? "Light mode" : "Dark mode"; }
    if (btn) {
      label();
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        store("theme", next);
        label();
      });
    }

    // OS detection for the big Download button (index.html). Without JS it simply links to download.html.
    var dl = document.getElementById("download-btn");
    if (dl) {
      var ua = navigator.userAgent || "";
      var base = "https://github.com/uragor000-droid/archive/releases/latest/download/";
      var os = /Windows/i.test(ua) ? "Windows" : /Linux/i.test(ua) && !/Android/i.test(ua) ? "Linux" : null;
      var files = { Windows: "Archive-0.1.0-Setup.exe", Linux: "archive_0.1.0-1_amd64.deb" };
      var note = document.getElementById("download-note");
      if (os) {
        dl.href = base + files[os];
        dl.textContent = "Download for " + os;
        if (note) note.textContent = "Detected " + os + ". Other systems and checksums: see the Download page.";
      } else if (note) {
        note.textContent = "Archive is available for Windows and Linux. Pick yours on the Download page.";
      }
    }
  });
})();
