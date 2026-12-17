/* GeoAttend Pro prototype - floating screen menu and static-demo behaviour. */
(function () {
  "use strict";
  var here = (location.pathname.split("/").pop() || "index.html");
  var groups = [
    ["Start", [["index.html", "Landing page"], ["login.html", "Sign in"], ["setup.html", "First-run setup (admin password)"], ["how-it-works.html", "How to configure & how it works"], ["screens.html", "All screens overview"]]],
    ["Employee app", [["employee-home-inside.html", "Home - inside the office zone"], ["employee-home-outside.html", "Home - outside the zone"], ["checkin-success.html", "Check-in success"], ["employee-attendance.html", "My Attendance"], ["employee-punch-requests.html", "Forgot to punch? (request)"], ["employee-profile.html", "Profile"]]],
    ["Admin panel", [["admin-dashboard.html", "Dashboard"], ["admin-locations.html", "Locations"], ["admin-location-new.html", "Add location"], ["admin-location-edit.html", "Edit location"], ["admin-employees.html", "Employees"], ["admin-employee-new.html", "Add employee"], ["admin-employee-view.html", "Employee details"], ["admin-employee-edit.html", "Edit employee"], ["admin-import.html", "Bulk import (Excel / CSV)"], ["admin-reports.html", "Reports"], ["admin-leaves.html", "Leave & holidays"], ["admin-rejections.html", "Rejected taps"], ["admin-punch-requests.html", "Punch requests - pending"], ["admin-punch-requests-approved.html", "Punch requests - approved"], ["admin-punch-requests-rejected.html", "Punch requests - rejected"], ["admin-audit.html", "Audit log"], ["admin-settings.html", "Settings"], ["admin-more.html", "More (mobile menu)"], ["change-password.html", "Change password"]]],
    ["Manager (read-only)", [["manager-dashboard.html", "Manager dashboard"], ["manager-employees.html", "Manager employees"], ["manager-punch-requests.html", "Manager punch requests"], ["manager-reports.html", "Manager reports"]]]
  ];
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function build() {
    var css = el("style");
    css.textContent = "#pmBtn{position:fixed;right:14px;bottom:86px;z-index:99998;border:0;border-radius:999px;padding:10px 16px;background:#0B3B8F;color:#fff;font:700 13px Inter,Arial,sans-serif;box-shadow:0 8px 24px rgba(0,20,80,.28);cursor:pointer}" +
      "#pmPanel{position:fixed;right:14px;bottom:134px;z-index:99999;width:min(320px,calc(100vw - 28px));max-height:min(70vh,620px);overflow:auto;background:#fff;border-radius:16px;box-shadow:0 18px 50px rgba(0,20,80,.3);padding:12px 14px;font:500 13.5px Inter,Arial,sans-serif;display:none}" +
      "#pmPanel.open{display:block}#pmPanel h4{margin:10px 0 4px;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#6B7A90}#pmPanel a{display:block;padding:6px 8px;border-radius:8px;color:#14213D;text-decoration:none}#pmPanel a:hover{background:#EEF3FB}#pmPanel a.on{background:#E3ECFB;font-weight:700;color:#0B3B8F}" +
      "#pmNote{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99999;background:#14213D;color:#fff;padding:10px 16px;border-radius:10px;font:600 13px Inter,Arial,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);display:none}";
    document.head.appendChild(css);
    var btn = el("button", "", "Prototype menu"); btn.id = "pmBtn"; btn.type = "button"; btn.setAttribute("aria-expanded", "false");
    var panel = el("nav"); panel.id = "pmPanel"; panel.setAttribute("aria-label", "Prototype screens");
    groups.forEach(function (g) {
      panel.appendChild(el("h4", "", g[0]));
      g[1].forEach(function (it) { var a = el("a", it[0] === here ? "on" : "", it[1]); a.href = it[0]; panel.appendChild(a); });
    });
    var note = el("div", "", ""); note.id = "pmNote";
    document.body.appendChild(btn); document.body.appendChild(panel); document.body.appendChild(note);
    btn.addEventListener("click", function () { var o = panel.classList.toggle("open"); btn.setAttribute("aria-expanded", o ? "true" : "false"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") panel.classList.remove("open"); });
    window.pmNote = function (t) { note.textContent = t; note.style.display = "block"; clearTimeout(note._t); note._t = setTimeout(function () { note.style.display = "none"; }, 2600); };
  }
  function demoBehaviour() {
    // forms that would post to the server: stay on the page (language picker) or go to the next screen
    document.addEventListener("submit", function (e) {
      var f = e.target;
      if (f && f.hasAttribute && f.hasAttribute("data-proto-stay")) { e.preventDefault(); if (window.pmNote) window.pmNote("Prototype: the language switches in the real app."); }
    }, true);
    // employee check-in: go to the success screen
    var cb = document.getElementById("checkBtn");
    if (cb && /employee-home-inside|checkin-success/.test(here)) {
      cb.addEventListener("click", function (e) { e.preventDefault(); e.stopImmediatePropagation(); location.href = "checkin-success.html"; }, true);
    }
    if (here === "checkin-success.html") {
      [].forEach.call(document.querySelectorAll("#success [data-close]"), function (b) {
        b.addEventListener("click", function () { setTimeout(function () { location.href = "employee-home-inside.html"; }, 50); });
      });
    }
    // template download link on the import page
    [].forEach.call(document.querySelectorAll('a[href="/admin/import/template.csv"]'), function (a) { a.href = "sample/employee-import-template.csv"; });
  }
  function start() { build(); demoBehaviour(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
