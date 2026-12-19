/* Your Home's Yearly Maintenance Plan: selection logic and page behaviour.
   Selection rules: TOOL-SPEC.md section 3.1 and 5.4 (verbatim algorithm). */
(function () {
  "use strict";
  var D = window.MP_DATA;
  var SEASONS = ["spring", "summer", "autumn", "winter"];
  var GROUP_ORDER = D.group_order;
  var REGIONS = ["au", "us-cold", "us-mild", "uk-ie"];
  var TYPES = ["detached", "townhouse", "apartment"];
  var AGES = ["newer", "mid", "older"];
  var EXTRAS = ["pool", "garden", "fireplace"];
  var MAX = D.max_tasks_per_season;

  function applies(t, a) {
    var f = t.applies_to;
    return f.region.includes(a.region) && f.home_type.includes(a.type) &&
           f.home_age.includes(a.age) && f.extras.every(function (e) { return a.extras.includes(e); });
  }

  function selectSeason(tasks, season, a) {
    var el = tasks.filter(function (t) { return t.season === season && applies(t, a); });
    var out = el.filter(function (t) { return t.group === "core"; });
    GROUP_ORDER.forEach(function (g) {
      var grp = el.map(function (t, i) { return [t, i]; }).filter(function (x) { return x[0].group === g; })
        .sort(function (x, y) { return (x[0].priority - y[0].priority) || (x[1] - y[1]); })
        .map(function (x) { return x[0]; });
      grp.forEach(function (t) { if (out.length >= MAX) return; out.push(t); });
    });
    return out;
  }

  function fillTerms(text, region) {
    return text.replace(/\{(taps|tap|downpipes|downpipe|panel|gfci|autumn)\}/g, function (m, k) { return D.terms[region][k]; });
  }

  function buildPlan(a) {
    var plan = {};
    SEASONS.forEach(function (s) {
      plan[s] = selectSeason(D.tasks, s, a).map(function (t) {
        return { id: t.id, group: t.group, title: fillTerms(t.title, a.region), description: fillTerms(t.description, a.region), time: t.time_estimate, extras: t.applies_to.extras };
      });
    });
    return plan;
  }

  function currentSeason(region, month) {
    // month: 1 to 12
    var nh = { 3: "spring", 4: "spring", 5: "spring", 6: "summer", 7: "summer", 8: "summer", 9: "autumn", 10: "autumn", 11: "autumn", 12: "winter", 1: "winter", 2: "winter" };
    var sh = { 9: "spring", 10: "spring", 11: "spring", 12: "summer", 1: "summer", 2: "summer", 3: "autumn", 4: "autumn", 5: "autumn", 6: "winter", 7: "winter", 8: "winter" };
    return (region === "au" ? sh : nh)[month];
  }

  window.MP = { SEASONS: SEASONS, selectSeason: selectSeason, fillTerms: fillTerms, buildPlan: buildPlan, currentSeason: currentSeason, data: D };

  if (typeof document === "undefined") return;

  var state = { region: null, type: null, age: null, extras: [] };
  var TICK_KEY = "cs-maintenance-plan-ticks";

  function $(id) { return document.getElementById(id); }
  function ready() { return !!(state.region && state.type && state.age); }

  function readTicks() {
    try { return JSON.parse(localStorage.getItem(TICK_KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function writeTicks(t) {
    try { localStorage.setItem(TICK_KEY, JSON.stringify(t)); } catch (e) { /* storage blocked: ticks stay on screen only */ }
  }
  function tickKey(season, id) {
    return [state.region, state.type, state.age, state.extras.join("+"), season, id].join("|");
  }

  function readUrl() {
    var p = new URLSearchParams(location.search);
    var r = p.get("region"), t = p.get("type"), a = p.get("age"), ex = p.get("extras");
    state.region = REGIONS.includes(r) ? r : null;
    state.type = TYPES.includes(t) ? t : null;
    state.age = AGES.includes(a) ? a : null;
    state.extras = ex ? EXTRAS.filter(function (e) { return ex.split(",").indexOf(e) > -1; }) : [];
  }

  function writeUrl(clear) {
    var url = location.pathname;
    if (!clear) {
      var p = new URLSearchParams();
      if (state.region) p.set("region", state.region);
      if (state.type) p.set("type", state.type);
      if (state.age) p.set("age", state.age);
      if (state.extras.length) p.set("extras", state.extras.join(","));
      var q = p.toString();
      // keep commas readable
      if (q) url += "?" + q.replace(/%2C/g, ",");
    }
    try { history.replaceState(null, "", url + location.hash); } catch (e) { /* ignore */ }
  }

  function syncControls() {
    document.querySelectorAll("[data-mp-group]").forEach(function (btn) {
      var g = btn.getAttribute("data-mp-group"), v = btn.getAttribute("data-mp-value");
      if (g === "extras") btn.setAttribute("aria-pressed", state.extras.indexOf(v) > -1 ? "true" : "false");
      else {
        var on = state[g] === v;
        btn.setAttribute("aria-checked", on ? "true" : "false");
        btn.tabIndex = on ? 0 : -1;
      }
    });
    // if no option checked in a radiogroup, first option is tabbable
    ["region", "type", "age"].forEach(function (g) {
      if (!state[g]) {
        var first = document.querySelector('[data-mp-group="' + g + '"]');
        if (first) first.tabIndex = 0;
      }
    });
    $("mp-apartment-help").hidden = state.type !== "apartment";
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function summaryParts() {
    var parts = ["Your 4-Season Plan", D.labels.region[state.region], D.labels.type[state.type], D.labels.age[state.age]];
    state.extras.forEach(function (e) { parts.push(D.labels.extras[e]); });
    return parts;
  }

  function render() {
    syncControls();
    var results = $("mp-results");
    var body = $("mp-plan");
    body.textContent = "";
    if (!ready()) {
      results.classList.add("is-empty");
      $("mp-placeholder").hidden = false;
      $("mp-plan-wrap").hidden = true;
      $("mp-print-summary").textContent = "";
      return;
    }
    results.classList.remove("is-empty");
    $("mp-placeholder").hidden = true;
    $("mp-plan-wrap").hidden = false;

    var parts = summaryParts();
    var sum = $("mp-summary");
    sum.textContent = parts.join(" · ");
    $("mp-print-summary").textContent = parts.join(" · ");

    var plan = buildPlan({ region: state.region, type: state.type, age: state.age, extras: state.extras });
    var ticks = readTicks();
    var now = currentSeason(state.region, new Date().getMonth() + 1);

    SEASONS.forEach(function (s) {
      var sec = el("section", "mp-season");
      sec.setAttribute("data-season", s);
      var h = el("h3", "mp-season-title");
      h.appendChild(el("span", "mp-season-name", D.season_labels[state.region][s]));
      if (s === now) h.appendChild(el("span", "mp-now", "This season"));
      sec.appendChild(h);
      var ul = el("ul", "mp-tasks");
      plan[s].forEach(function (t) {
        var li = el("li", "mp-task");
        li.setAttribute("data-task", t.id);
        var lab = el("label", "mp-task-label");
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.className = "mp-check";
        var key = tickKey(s, t.id);
        cb.checked = !!ticks[key];
        if (cb.checked) li.classList.add("is-done");
        cb.addEventListener("change", function () {
          var all = readTicks();
          if (cb.checked) all[key] = 1; else delete all[key];
          writeTicks(all);
          li.classList.toggle("is-done", cb.checked);
        });
        var box = el("span", "mp-box");
        box.setAttribute("aria-hidden", "true");
        var txt = el("span", "mp-task-text");
        txt.appendChild(el("span", "mp-task-title", t.title));
        txt.appendChild(el("span", "mp-task-desc", t.description));
        var time = el("span", "mp-task-time", t.time);
        lab.appendChild(cb);
        lab.appendChild(box);
        lab.appendChild(txt);
        lab.appendChild(time);
        li.appendChild(lab);
        ul.appendChild(li);
      });
      sec.appendChild(ul);
      body.appendChild(sec);
    });

    $("mp-older-note").hidden = state.age !== "older";
    $("mp-apartment-note").hidden = state.type !== "apartment";
  }

  function choose(btn) {
    var g = btn.getAttribute("data-mp-group"), v = btn.getAttribute("data-mp-value");
    if (g === "extras") {
      var i = state.extras.indexOf(v);
      if (i > -1) state.extras.splice(i, 1); else state.extras.push(v);
      state.extras = EXTRAS.filter(function (e) { return state.extras.indexOf(e) > -1; });
    } else {
      state[g] = v;
    }
    writeUrl(false);
    render();
  }

  function init() {
    readUrl();
    document.querySelectorAll("[data-mp-group]").forEach(function (btn) {
      btn.addEventListener("click", function () { choose(btn); });
      btn.addEventListener("keydown", function (e) {
        var g = btn.getAttribute("data-mp-group");
        if (g === "extras") return;
        var keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
        if (keys.indexOf(e.key) === -1) return;
        e.preventDefault();
        var opts = Array.prototype.slice.call(document.querySelectorAll('[data-mp-group="' + g + '"]'));
        var idx = opts.indexOf(btn);
        var next = (e.key === "ArrowRight" || e.key === "ArrowDown") ? (idx + 1) % opts.length : (idx - 1 + opts.length) % opts.length;
        opts[next].focus();
        choose(opts[next]);
      });
    });
    $("mp-show").addEventListener("click", function () {
      var h = ready() ? $("mp-results-title") : $("mp-results");
      $("mp-results").scrollIntoView({ behavior: "smooth", block: "start" });
      h.setAttribute("tabindex", "-1");
      h.focus({ preventScroll: true });
    });
    $("mp-reset").addEventListener("click", function (e) {
      e.preventDefault();
      state = { region: null, type: null, age: null, extras: [] };
      writeUrl(true);
      render();
      var first = document.querySelector('[data-mp-group="region"]');
      if (first) first.focus();
    });
    $("mp-print").addEventListener("click", function () { window.print(); });
    var copy = $("mp-copy");
    if (copy) copy.addEventListener("click", function () {
      var link = location.href;
      var done = function () { $("mp-copy-status").textContent = "Link copied"; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, function () {});
    });
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
