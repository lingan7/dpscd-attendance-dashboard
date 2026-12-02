// chart.js: draws the "Attendance rate by month" chart. It is finished and accessible.
//
// renderAttendanceChart(container, students, months)
//   container  the element to draw into (its contents are replaced)
//   students   an array of students, each with an attendance array of
//              {month, days_enrolled, days_present}
//   months     HUB_DATA.months, the list of {month, label}
//
// The chart shows total days present divided by total days enrolled for the students it is
// given, one point per month. It reads no global data. It draws only what it receives.
window.renderAttendanceChart = (function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text !== undefined) { e.textContent = text; }
    return e;
  }

  function svg(tag, attrs, text) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text !== undefined) { e.textContent = text; }
    return e;
  }

  function pct(x) { return (100 * x).toFixed(1) + "%"; }

  function monthlyRates(students, months) {
    return months.map(function (m) {
      var t = { enrolled: 0, present: 0 };
      students.forEach(function (s) {
        (s.attendance || []).forEach(function (a) {
          if (a.month === m.month) { t.enrolled += a.days_enrolled; t.present += a.days_present; }
        });
      });
      return { label: m.label, rate: t.enrolled ? t.present / t.enrolled : null,
               enrolled: t.enrolled, present: t.present };
    });
  }

  var counter = 0;

  return function renderAttendanceChart(container, students, months) {
    container.innerHTML = "";
    var pts = monthlyRates(students, months).filter(function (p) { return p.rate !== null; });
    if (!pts.length) {
      container.appendChild(el("p", {}, "No attendance to chart."));
      return;
    }
    counter += 1;
    var tid = "chart-title-" + counter, did = "chart-desc-" + counter;
    var W = 720, H = 260, L = 48, R = 16, T = 20, B = 32;
    var lo = Math.min.apply(null, pts.map(function (p) { return p.rate; }));
    var ymin = Math.max(0, Math.floor((lo - 0.05) * 10) / 10);
    var x = function (i) { return L + (pts.length === 1 ? (W - L - R) / 2 : i * (W - L - R) / (pts.length - 1)); };
    var y = function (v) { return T + (1 - (v - ymin) / (1 - ymin)) * (H - T - B); };
    var best = pts.reduce(function (a, b) { return b.rate > a.rate ? b : a; });
    var worst = pts.reduce(function (a, b) { return b.rate < a.rate ? b : a; });
    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", role: "img", "aria-labelledby": tid + " " + did });
    s.appendChild(svg("title", { id: tid }, "Attendance rate by month"));
    s.appendChild(svg("desc", { id: did },
      "Line chart of " + pts.length + " months for " + students.length + " students. Highest: " + best.label +
      ", " + pct(best.rate) + ". Lowest: " + worst.label + ", " + pct(worst.rate) +
      ". The table under the chart lists every month."));
    var font = "Aptos, 'Segoe UI', Arial, sans-serif";
    for (var g = ymin; g <= 1.0001; g += 0.1) {
      s.appendChild(svg("line", { x1: L, x2: W - R, y1: y(g), y2: y(g), stroke: "#ECECF0" }));
      s.appendChild(svg("text", { x: L - 8, y: y(g) + 4, "text-anchor": "end", fill: "#505074",
                                  "font-size": 13, "font-family": font }, Math.round(g * 100) + "%"));
    }
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(p.rate).toFixed(1); }).join(" ");
    s.appendChild(svg("path", { d: d, fill: "none", stroke: "#1851A4", "stroke-width": 2.5 }));
    pts.forEach(function (p, i) {
      s.appendChild(svg("circle", { cx: x(i), cy: y(p.rate), r: 4, fill: "#1851A4" }));
      s.appendChild(svg("text", { x: x(i), y: y(p.rate) - 9, "text-anchor": "middle", fill: "#282955",
                                  "font-size": 13, "font-family": font }, (100 * p.rate).toFixed(0)));
      s.appendChild(svg("text", { x: x(i), y: H - 10, "text-anchor": "middle", fill: "#505074",
                                  "font-size": 13, "font-family": font }, p.label));
    });
    container.appendChild(s);

    var det = el("details");
    det.appendChild(el("summary", {}, "Chart data as a table"));
    var t = el("table");
    t.appendChild(el("caption", {}, "Attendance rate by month"));
    var thead = el("thead"), hr = el("tr");
    ["Month", "Days enrolled", "Days present", "Attendance rate"].forEach(function (h) {
      hr.appendChild(el("th", { scope: "col" }, h));
    });
    thead.appendChild(hr);
    t.appendChild(thead);
    var tb = el("tbody");
    pts.forEach(function (p) {
      var tr = el("tr");
      tr.appendChild(el("th", { scope: "row" }, p.label));
      tr.appendChild(el("td", {}, String(p.enrolled)));
      tr.appendChild(el("td", {}, String(p.present)));
      tr.appendChild(el("td", {}, pct(p.rate)));
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    det.appendChild(t);
    container.appendChild(det);
  };
})();
