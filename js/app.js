"use strict";

(function () {
  var MODULES = [
    { id: "lectura", key: "siele_read_history", name: "Lectura", page: "pages/lectura.html", icon: "book" },
    { id: "auditiva", key: "siele_ca_history", name: "Auditiva", page: "pages/auditiva.html", icon: "headphones" },
    { id: "escrita", key: "siele_eie_history", name: "Escrita", page: "pages/escrita.html", icon: "pen" },
    { id: "oral", key: "siele_history", name: "Oral", page: "pages/oral.html", icon: "mic" }
  ];

  var ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    headphones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>',
    gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || "";
  }

  function readJSON(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch (e) {
      return null;
    }
  }

  function entryPct(moduleId, e) {
    if (!e) return null;
    if (moduleId === "escrita") {
      var s = e.score250;
      return typeof s === "number" && s > 0 ? Math.min(100, (s / 250) * 100) : null;
    }
    if (moduleId === "oral") {
      var o = e.score10;
      return typeof o === "number" ? Math.min(100, (o / 10) * 100) : null;
    }
    var p = e.pct;
    return typeof p === "number" ? Math.min(100, Math.max(0, p)) : null;
  }

  function collectEntries() {
    var all = [];
    MODULES.forEach(function (m) {
      var list = readJSON(m.key) || [];
      list.forEach(function (e) {
        all.push({ module: m, entry: e, pct: entryPct(m.id, e) });
      });
    });
    all.sort(function (a, b) {
      return new Date(b.entry.date) - new Date(a.entry.date);
    });
    return all;
  }

  function formatScore(item) {
    if (item.entry.cefr) return item.entry.cefr;
    return typeof item.pct === "number" ? Math.round(item.pct) + "%" : "—";
  }

  function fmtDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    var now = new Date();
    var days = Math.floor((now - d) / 86400000);
    if (days === 0) return "hoy";
    if (days === 1) return "ayer";
    if (days < 7) return "hace " + days + " d\u00edas";
    return d.toLocaleDateString("es-ES", { day: "numeric", month: "short" });
  }

  function statCard(iconName, value, label) {
    return (
      '<div class="stat-card">' +
      '<span class="stat-card__icon">' + icon(iconName) + "</span>" +
      '<div><div class="stat-card__value">' + value + '</div><div class="stat-card__label">' + label + "</div></div>" +
      "</div>"
    );
  }

  function renderStats(entries) {
    var el = document.getElementById("statsSection");
    if (!el) return;

    var total = entries.length;

    var scored = entries.filter(function (e) { return typeof e.pct === "number"; });
    var avg = scored.length
      ? Math.round(scored.reduce(function (s, e) { return s + e.pct; }, 0) / scored.length)
      : null;

    var practiced = MODULES.filter(function (m) {
      return (readJSON(m.key) || []).length > 0;
    }).length;

    var days = {};
    entries.forEach(function (e) {
      var d = new Date(e.entry.date);
      if (!isNaN(d.getTime())) days[d.toISOString().slice(0, 10)] = true;
    });
    var dayKeys = Object.keys(days).sort();
    var streak = 0;
    var cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    if (!dayKeys.length) {
      streak = 0;
    } else {
      while (dayKeys.indexOf(cursor.toISOString().slice(0, 10)) >= 0) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      }
    }

    var html =
      statCard("zap", String(total), total === 1 ? "pr\u00e1ctica" : "pr\u00e1cticas") +
      statCard("gauge", avg === null ? "—" : avg + "%", "puntuaci\u00f3n media") +
      statCard("layers", practiced + "/" + MODULES.length, "pruebas activas") +
      statCard("flame", String(streak), "d\u00edas seguidos");

    el.innerHTML = html;
  }

  function renderContinue(entries) {
    var el = document.getElementById("continueSection");
    if (!el) return;

    var latest = entries[0];
    if (!latest) {
      el.innerHTML =
        '<div class="continue-card">' +
        '<span class="continue-card__icon">' + icon("play") + "</span>" +
        '<div class="continue-card__info">' +
        '<div class="continue-card__kicker">Empieza ahora</div>' +
        '<div class="continue-card__title">Todav\u00eda no tienes pr\u00e1cticas</div>' +
        '<div class="continue-card__meta">Elige una prueba y completa tu primer ejercicio.</div>' +
        "</div>" +
        '<a href="#pruebas" class="btn btn--solid">' + icon("play") + " Elegir prueba</a>" +
        "</div>";
      return;
    }

    var m = latest.module;
    el.innerHTML =
      '<div class="continue-card">' +
      '<span class="continue-card__icon">' + icon(m.icon) + "</span>" +
      '<div class="continue-card__info">' +
      '<div class="continue-card__kicker">Continuar \u00faltima pr\u00e1ctica</div>' +
      '<div class="continue-card__title">' + (latest.entry.taskName || m.name) + "</div>" +
      '<div class="continue-card__meta">' + m.name + " \u00b7 " + fmtDate(latest.entry.date) + " \u00b7 " + formatScore(latest) + "</div>" +
      "</div>" +
      '<a href="' + m.page + '" class="btn btn--solid">' + icon("play") + " Continuar</a>" +
      "</div>";
  }

  function renderActivity(entries) {
    var el = document.getElementById("activityBody");
    if (!el) return;

    if (!entries.length) {
      el.innerHTML = '<div class="empty-state">A\u00fan no hay actividad. \u00a1Haz tu primera pr\u00e1ctica!</div>';
      return;
    }

    var html = "";
    entries.slice(0, 6).forEach(function (item) {
      var m = item.module;
      html +=
        '<div class="activity-item">' +
        '<span class="activity-item__icon">' + icon(m.icon) + "</span>" +
        '<div class="activity-item__info">' +
        '<div class="activity-item__title">' + (item.entry.taskName || m.name) + "</div>" +
        '<div class="activity-item__meta">' + m.name + " \u00b7 " + fmtDate(item.entry.date) + "</div>" +
        "</div>" +
        '<span class="activity-item__score">' + formatScore(item) + "</span>" +
        "</div>";
    });
    el.innerHTML = html;
  }

  function renderModuleCounts() {
    MODULES.forEach(function (m) {
      var el = document.querySelector('[data-count="' + m.id + '"]');
      if (!el) return;
      var n = (readJSON(m.key) || []).length;
      el.textContent = n + (n === 1 ? " pr\u00e1ctica" : " pr\u00e1cticas");
    });
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("siele_home_theme"); } catch (e) {}
    if (saved !== "dark" && saved !== "light") {
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) saved = "dark";
      else saved = "light";
    }
    applyTheme(saved);
    var btn = document.getElementById("themeBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("siele_home_theme", theme); } catch (e) {}
  }

  function initRipple() {
    document.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(".btn") : null;
      if (!btn) return;
      var rect = btn.getBoundingClientRect();
      var d = Math.max(rect.width, rect.height);
      var span = document.createElement("span");
      span.className = "ripple-ink";
      span.style.width = span.style.height = d + "px";
      span.style.left = e.clientX - rect.left - d / 2 + "px";
      span.style.top = e.clientY - rect.top - d / 2 + "px";
      btn.appendChild(span);
      setTimeout(function () { if (span.parentNode) span.parentNode.removeChild(span); }, 520);
    });
  }

  function initReveal() {
    var cards = document.querySelectorAll(".module-card, .stat-card, .continue-card");
    cards.forEach(function (card, i) {
      card.classList.add("reveal");
      setTimeout(function () { card.classList.add("is-visible"); }, i * 70);
    });
  }

  function init() {
    initTheme();
    initRipple();
    var entries = collectEntries();
    renderStats(entries);
    renderContinue(entries);
    renderActivity(entries);
    renderModuleCounts();
    initReveal();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
