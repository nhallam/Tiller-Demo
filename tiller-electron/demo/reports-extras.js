/*
 * Additions to the Reports screen that the 2019 bundles did not have.
 *
 * The original renderer is compiled code, so these work from the outside:
 * they read what the page has drawn and add to it, without changing it.
 *
 *   1. A day's timeline opens on working hours (7am to 7pm) rather than
 *      midnight to midnight, widened to take in any time tracked outside
 *      them. It uses the chart's own zoom, so shift-scroll still works.
 *   2. A Bars / Pie switch under the date. Pie shows how the period's time
 *      divides between timers, read from the totals table below it.
 */
(function () {
  const screenName = (location.hash || "").replace("#", "") || new URLSearchParams(location.search).get("screen");
  if (screenName !== "admin") return;

  const WORK_START_HOUR = 7;
  const WORK_END_HOUR = 19;
  const SVG_NS = "http://www.w3.org/2000/svg";

  const css = `
    .tiller-chart-switch { height: 16px; margin: 12px 0 -28px; font-size: 11px; letter-spacing: 1.38px; text-transform: uppercase; user-select: none; }
    .tiller-chart-switch span { display: inline-block; margin-right: 20px; color: rgba(0, 0, 0, 0.4); cursor: default; }
    .tiller-chart-switch span:hover { color: rgba(0, 0, 0, 0.6); }
    .tiller-chart-switch span.is-active { color: rgba(0, 0, 0, 0.8); }

    body.tiller-reports-pie .lr-c-app__chart__container { visibility: hidden; }
    body.tiller-reports-pie .lr-c-app__chart__container--daterange ~ .lr-c-app__chart__container--daychart { height: 0; overflow: hidden; }

    .tiller-pie { display: none; position: sticky; top: 38px; z-index: 6; height: 240px; margin-bottom: -240px; padding: 0 100px; box-sizing: border-box; align-items: center; }
    body.tiller-reports-pie .tiller-pie { display: flex; }
    .tiller-pie svg { flex: none; width: 220px; height: 220px; }
    .tiller-pie path, .tiller-pie circle.tiller-pie__slice { transition: opacity 0.12s ease; }
    .tiller-pie.is-hovering .tiller-pie__slice { opacity: 0.25; }
    .tiller-pie.is-hovering .tiller-pie__slice.is-active { opacity: 1; }
    .tiller-pie__centre-big { font-size: 26px; fill: rgb(24, 32, 38); }
    .tiller-pie__centre-small { font-size: 13px; fill: rgba(0, 0, 0, 0.5); }
    .tiller-pie__legend { list-style: none; margin: 0 0 0 64px; padding: 0; flex: 1; max-width: 520px; }
    .tiller-pie__legend li { display: flex; align-items: center; height: 32px; font-size: 16px; color: rgb(24, 32, 38); cursor: default; transition: opacity 0.12s ease; }
    .tiller-pie.is-hovering .tiller-pie__legend li { opacity: 0.35; }
    .tiller-pie.is-hovering .tiller-pie__legend li.is-active { opacity: 1; }
    .tiller-pie__dot { flex: none; width: 8px; height: 8px; border-radius: 50%; margin-right: 14px; }
    .tiller-pie__name { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tiller-pie__time { flex: none; margin-left: 16px; color: rgba(0, 0, 0, 0.5); }
    .tiller-pie__share { flex: none; width: 52px; text-align: right; }
    .tiller-pie__empty { font-size: 16px; color: rgba(0, 0, 0, 0.4); margin-left: 64px; }
  `;
  const style = document.createElement("style");
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  // Kept for the session only: the app always opens on the original chart.
  let mode = "bars";

  function setMode(next) {
    mode = next;
    update();
    // The charts measure themselves on resize; let them catch up after being hidden.
    if (next === "bars") window.dispatchEvent(new Event("resize"));
  }

  /* ------------------------------ the switch ------------------------------ */

  function ensureSwitch(heading) {
    const column = heading.parentNode;
    let element = column.querySelector(".tiller-chart-switch");
    if (!element) {
      element = document.createElement("div");
      element.className = "tiller-chart-switch";
      [
        ["bars", "Bars"],
        ["pie", "Pie"],
      ].forEach(function (option) {
        const item = document.createElement("span");
        item.dataset.mode = option[0];
        item.textContent = option[1];
        item.addEventListener("click", function () {
          setMode(option[0]);
        });
        element.appendChild(item);
      });
      column.appendChild(element);
    }
    Array.prototype.forEach.call(element.children, function (item) {
      const active = item.dataset.mode === mode;
      if (item.classList.contains("is-active") !== active) item.classList.toggle("is-active", active);
    });
  }

  /* -------------------------------- the pie ------------------------------- */

  // "600h 31m ", "40m ", "35s" → seconds.
  function parseDuration(text) {
    let seconds = 0;
    const pattern = /(\d+)\s*([hms])/g;
    let match;
    while ((match = pattern.exec(text))) {
      seconds += Number(match[1]) * { h: 3600, m: 60, s: 1 }[match[2]];
    }
    return seconds;
  }

  function formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours) return hours + "h " + minutes + "m";
    if (minutes) return minutes + "m";
    return seconds + "s";
  }

  // The top-level rows of the totals table: one per timer, sub-timers included in it.
  function readTotals() {
    const rows = document.querySelectorAll(".lr-c-app__section--reports-data li.lr-c-list__item");
    const totals = [];
    Array.prototype.forEach.call(rows, function (row) {
      if (row.closest(".lr-c-list__item--list-container")) return;
      const label = row.querySelector(".lr-c-cell__label");
      const value = row.querySelector(".lr-c-cell__value");
      const indicator = row.querySelector(".lr-c-list__item__indicator");
      if (!label || !value) return;
      const seconds = parseDuration(value.textContent);
      if (!seconds) return;
      totals.push({
        name: label.textContent.trim(),
        time: value.textContent.trim(),
        seconds: seconds,
        colour: (indicator && indicator.style.borderColor) || "rgb(154, 154, 154)",
      });
    });
    return totals;
  }

  function svg(name, attributes) {
    const element = document.createElementNS(SVG_NS, name);
    Object.keys(attributes || {}).forEach(function (key) {
      element.setAttribute(key, attributes[key]);
    });
    return element;
  }

  function point(radius, turn) {
    const angle = turn * 2 * Math.PI - Math.PI / 2;
    return (110 + radius * Math.cos(angle)).toFixed(2) + " " + (110 + radius * Math.sin(angle)).toFixed(2);
  }

  function slicePath(from, to) {
    const outer = 104;
    const inner = 64;
    const large = to - from > 0.5 ? 1 : 0;
    return (
      "M " + point(outer, from) +
      " A " + outer + " " + outer + " 0 " + large + " 1 " + point(outer, to) +
      " L " + point(inner, to) +
      " A " + inner + " " + inner + " 0 " + large + " 0 " + point(inner, from) +
      " Z"
    );
  }

  function share(part, whole) {
    const percent = (part / whole) * 100;
    return (percent > 0 && percent < 1 ? "<1" : Math.round(percent)) + "%";
  }

  let drawnSignature = null;

  function drawPie(container, totals) {
    const signature = JSON.stringify(totals);
    if (signature === drawnSignature && container.firstChild) return;
    drawnSignature = signature;
    container.textContent = "";
    container.classList.remove("is-hovering");

    const whole = totals.reduce(function (sum, t) {
      return sum + t.seconds;
    }, 0);
    const chart = svg("svg", { viewBox: "0 0 220 220" });
    container.appendChild(chart);

    if (!whole) {
      chart.appendChild(svg("circle", { cx: 110, cy: 110, r: 84, fill: "none", stroke: "rgba(0,0,0,0.06)", "stroke-width": 40 }));
      const empty = document.createElement("div");
      empty.className = "tiller-pie__empty";
      empty.textContent = "No time tracked in this period";
      container.appendChild(empty);
      return;
    }

    const big = svg("text", { x: 110, y: 112, "text-anchor": "middle", class: "tiller-pie__centre-big" });
    const small = svg("text", { x: 110, y: 134, "text-anchor": "middle", class: "tiller-pie__centre-small" });
    const legend = document.createElement("ul");
    legend.className = "tiller-pie__legend";
    const parts = [];

    function showCentre(index) {
      // A long total ("1620h 19m") does not fit the hole; hours are enough there.
      const total = whole >= 360000 ? Math.round(whole / 3600) + "h" : formatDuration(whole);
      big.textContent = index === null ? total : share(totals[index].seconds, whole);
      small.textContent = index === null ? "Total" : totals[index].time;
    }

    function highlight(index) {
      container.classList.toggle("is-hovering", index !== null);
      parts.forEach(function (part, i) {
        part.slice.classList.toggle("is-active", i === index);
        part.row.classList.toggle("is-active", i === index);
      });
      showCentre(index);
    }

    let turn = 0;
    totals.forEach(function (total, index) {
      const size = total.seconds / whole;
      const slice =
        totals.length === 1
          ? svg("circle", { cx: 110, cy: 110, r: 84, fill: "none", stroke: total.colour, "stroke-width": 40 })
          : svg("path", { d: slicePath(turn, turn + size), fill: total.colour, stroke: "#fff", "stroke-width": 1.5 });
      slice.setAttribute("class", "tiller-pie__slice");
      turn += size;
      chart.appendChild(slice);

      const row = document.createElement("li");
      const dot = document.createElement("span");
      dot.className = "tiller-pie__dot";
      dot.style.background = total.colour;
      const name = document.createElement("span");
      name.className = "tiller-pie__name";
      name.textContent = total.name;
      const time = document.createElement("span");
      time.className = "tiller-pie__time";
      time.textContent = total.time;
      const portion = document.createElement("span");
      portion.className = "tiller-pie__share";
      portion.textContent = share(total.seconds, whole);
      [dot, name, time, portion].forEach(function (child) {
        row.appendChild(child);
      });
      if (index < 7) legend.appendChild(row);

      parts.push({ slice: slice, row: row });
      [slice, row].forEach(function (target) {
        target.addEventListener("mouseenter", function () {
          highlight(index);
        });
        target.addEventListener("mouseleave", function () {
          highlight(null);
        });
      });
    });

    chart.appendChild(big);
    chart.appendChild(small);
    showCentre(null);
    container.appendChild(legend);
  }

  function ensurePie() {
    const page = document.querySelector(".lr-c-app__container--reports");
    const chart = page && page.querySelector(".lr-c-app__chart__container");
    if (!chart) return;
    let container = page.querySelector(".tiller-pie");
    if (!container) {
      container = document.createElement("div");
      container.className = "tiller-pie";
      drawnSignature = null;
    }
    if (container.nextSibling !== chart) chart.parentNode.insertBefore(container, chart);
    drawPie(container, readTotals());
  }

  /* --------------------------- working-hours view -------------------------- */

  // Each day chart is framed once per day shown, so zooming by hand sticks.
  const framed = new WeakMap();

  function wheel(target, deltaY, clientX) {
    target.dispatchEvent(
      new WheelEvent("wheel", { deltaY: deltaY, deltaMode: 0, shiftKey: true, clientX: clientX, bubbles: true, cancelable: true })
    );
  }

  function frameDayChart(container, key) {
    const clip = container.querySelector(".lr-c-app__chart__clip");
    const zoom = container.querySelector(".lr-c-app__chart__zoom");
    const chart = container.querySelector(".lr-c-app__chart");
    if (!clip || !zoom || !chart || zoom.getBoundingClientRect().width < 10) return;
    if (framed.get(zoom) === key) return;
    framed.set(zoom, key);

    // Blocks are placed as a percentage of the day.
    let first = WORK_START_HOUR;
    let last = WORK_END_HOUR;
    Array.prototype.forEach.call(chart.querySelectorAll(".lr-c-app__chart__item"), function (block) {
      const left = parseFloat(block.style.left);
      const width = parseFloat(block.style.width);
      if (isNaN(left) || isNaN(width)) return;
      first = Math.min(first, Math.floor((left / 100) * 24 + 0.001));
      last = Math.max(last, Math.ceil(((left + width) / 100) * 24 - 0.001));
    });
    first = Math.max(0, first);
    last = Math.min(24, last);

    // Back to the whole day, then in to the window, through the chart's own zoom.
    wheel(clip, 1e7, zoom.getBoundingClientRect().left + 1);
    if (last - first >= 24) return;

    const full = zoom.getBoundingClientRect();
    const outer = container.getBoundingClientRect().width;
    if (!full.width || !outer) return;
    const from = first / 24;
    const to = last / 24;
    const growth = full.width / (to - from) - full.width;
    const anchor = (from * (full.width + growth) * full.width) / growth;
    wheel(clip, -growth / (full.width / outer), full.left + anchor);
  }

  function frameDayCharts(heading) {
    const key = heading.textContent;
    const charts = document.querySelectorAll(".lr-c-app__chart__container--daychart");
    Array.prototype.forEach.call(charts, function (container) {
      frameDayChart(container, key);
    });
  }

  /* -------------------------------- updates ------------------------------- */

  function update() {
    const heading = document.querySelector(".lr-c-app__header--reports h1");
    const onReports = !!heading;
    const pie = onReports && mode === "pie";
    if (document.body.classList.contains("tiller-reports-pie") !== pie) document.body.classList.toggle("tiller-reports-pie", pie);
    if (!onReports) return;
    ensureSwitch(heading);
    if (pie) ensurePie();
    else frameDayCharts(heading);
  }

  let scheduled = false;
  new MutationObserver(function () {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      try {
        update();
      } catch (e) {
        console.log("[reports-extras]", e && e.message);
      }
    });
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true });
})();
