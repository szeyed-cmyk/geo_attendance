/* GeoAttend Pro - admin dashboard charts, map and live feed. */
(function () {
  "use strict";
  var GA = window.GA, markers = {};
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }

  function charts(D) {
    if (!window.Chart) return;
    Chart.defaults.font.family = "Inter, system-ui, sans-serif"; Chart.defaults.color = "#8392AB"; Chart.defaults.font.size = 12;
    new Chart(document.getElementById("donut"), { type: "doughnut", data: { labels: D.donut.labels, datasets: [{ data: D.donut.data,
      backgroundColor: ["#12A150", "#F5A623", "#E5484D", "#7C5CE0", "#0E9F9A"], borderWidth: 3, borderColor: "#fff", borderRadius: 8, spacing: 1 }] },
      options: { cutout: "72%", maintainAspectRatio: false, plugins: { legend: { display: false } } } });
    var cols = ["#12A150", "#F5A623", "#E5484D"];
    new Chart(document.getElementById("bars"), { type: "bar", data: { labels: D.bars.labels, datasets: D.bars.series.map(function (s, i) {
      return { label: s.label, data: s.data, backgroundColor: cols[i], borderRadius: 6, stack: "a" }; }) },
      options: { maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 8, padding: 16 } } },
        scales: { x: { stacked: true, grid: { display: false }, border: { display: false } }, y: { stacked: true, beginAtZero: true, grid: { color: "#EDF2FA" }, border: { display: false }, ticks: { precision: 0 } } } } });
  }

  function map(D) {
    var box = document.getElementById("dm");
    if (!window.L || !box || box.offsetWidth === 0 || !D.locations.length) return;
    var m = L.map(box, { zoomControl: false, attributionControl: true, scrollWheelZoom: false });
    L.tileLayer(D.tiles.url, { maxZoom: 19, attribution: D.tiles.attribution }).addTo(m);
    var b = [];
    D.locations.forEach(function (l) {
      L.circle([l.lat, l.lng], { radius: l.r, color: "#1565C0", weight: 2, fillColor: "#1E7BE0", fillOpacity: 0.14 }).addTo(m);
      markers[l.id] = L.marker([l.lat, l.lng], { icon: L.divIcon({ className: "", html: '<div class="ga-cnt">' + l.n + '</div>', iconSize: [40, 22], iconAnchor: [20, 11] }) })
        .addTo(m).bindTooltip(l.name, { direction: "top" });
      b.push([l.lat, l.lng]);
    });
    m.fitBounds(b, { padding: [30, 30], maxZoom: 15 });
  }

  function refresh() {
    GA.getJSON("/api/admin/live").then(function (r) {
      if (!r || !r.ok) return;
      Object.keys(r.counts).forEach(function (k) { [].forEach.call(document.querySelectorAll('[data-count="' + k + '"]'), function (e) { e.textContent = r.counts[k]; }); });
      var nyt = document.querySelectorAll('[data-count="not_yet"]'); [].forEach.call(nyt, function (e) { e.textContent = r.counts.not_yet; });
      [].forEach.call(document.querySelectorAll("[data-live-time]"), function (e) { e.textContent = r.time; });
      r.where.forEach(function (w) { if (markers[w.id]) markers[w.id].setIcon(L.divIcon({ className: "", html: '<div class="ga-cnt">' + Number(w.n) + '</div>', iconSize: [40, 22], iconAnchor: [20, 11] })); });
      var feed = document.getElementById("feed"); if (!feed || !r.feed.length) return;
      feed.textContent = "";
      r.feed.slice(0, 7).forEach(function (f) {
        var row = el("div", "feed-i"), av = el("div", "avatar sm a" + Number(f.color), f.initials), g = el("div", "grow");
        g.appendChild(el("div", "nm", f.name)); g.appendChild(el("div", "sub", f.location));
        var tm = el("div", "tm", f.time); tm.appendChild(el("br")); tm.appendChild(el("span", "badge " + f.badge.replace(/[^a-z-]/g, ""), f.label));
        row.appendChild(av); row.appendChild(g); row.appendChild(tm); feed.appendChild(row);
      });
    }).catch(function () {});
  }

  document.addEventListener("DOMContentLoaded", function () {
    var D = GA.data("dash-data"); if (!D) return;
    charts(D); map(D);
    setInterval(function () { if (!document.hidden) refresh(); }, 15000);
  });
})();
