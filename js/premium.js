"use strict";

/* ============================================================
   SIELE Practice — Premium enhancements (exam pages)
   1. Moves the exam clock + progress steps into the sticky topbar
   2. Replaces emojis with professional Lucide-style SVG icons
   3. Adds a ripple effect to .btn elements
   Non-destructive: never touches exam logic.
   ============================================================ */

(function () {
  var SVG = {
    "book-open": '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    "moon": '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    "clock": '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    "target": '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    "clipboard-list": '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    "refresh-ccw": '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/>',
    "trending-up": '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    "bar-chart-3": '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    "triangle-alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    "check": '<path d="M20 6 9 17l-5-5"/>',
    "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    "flame": '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    "star": '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    "volume-2": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    "volume-x": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
    "mic": '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    "headphones": '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    "pen-line": '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
    "message-square": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    "sparkles": '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
    "hourglass": '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    "settings": '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'
  };

  var EMOJI_MAP = {
    "📖": "book-open", "🌙": "moon", "☀️": "sun", "🌞": "sun",
    "⏱": "clock", "🕐": "clock", "⏳": "hourglass",
    "🎯": "target", "📋": "clipboard-list", "🎲": "refresh-ccw",
    "📈": "trending-up", "📊": "bar-chart-3",
    "⚠️": "triangle-alert", "✔️": "check", "✅": "check", "❌": "x",
    "←": "arrow-left", "🔥": "flame", "⭐": "star",
    "🔊": "volume-2", "🔇": "volume-x", "🎙️": "mic", "🎤": "mic",
    "🎧": "headphones", "📝": "pen-line", "✍️": "pen-line",
    "💬": "message-square", "👀": "eye", "✨": "sparkles",
    "⚙️": "settings", "🗣️": "message-circle"
  };

  var EMOJI_RE = /(?:\p{Extended_Pictographic}[\uFE0F]?\u200D?\p{Extended_Pictographic}?[\uFE0F]?|[\u2190\u2191\u2192\u2193])/gu;

  function icon(name, cls) {
    cls = cls || "ci";
    return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (SVG[name] || "") + "</svg>";
  }

  function nodeIcon(name) {
    var span = document.createElement("span");
    span.className = "ci-wrap";
    span.innerHTML = icon(name);
    return span;
  }

  function swapTextNode(node) {
    var text = node.nodeValue;
    if (!text) return;
    EMOJI_RE.lastIndex = 0;
    var frag = document.createDocumentFragment();
    var buf = "";
    var last = 0, m, changed = false;
    function flush() { if (buf) { frag.appendChild(document.createTextNode(buf)); buf = ""; } }
    while ((m = EMOJI_RE.exec(text)) !== null) {
      var name = EMOJI_MAP[m[0]];
      if (name && SVG[name]) {
        buf += text.slice(last, m.index);
        flush();
        frag.appendChild(nodeIcon(name));
        last = m.index + m[0].length;
        changed = true;
      }
      if (m.index === EMOJI_RE.lastIndex) EMOJI_RE.lastIndex++;
    }
    if (!changed) return;
    buf += text.slice(last);
    flush();
    node.parentNode.replaceChild(frag, node);
  }

  function walk(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (var i = 0; i < nodes.length; i++) swapTextNode(nodes[i]);
  }

  function startObserver() {
    if (!window.MutationObserver) return;
    var observer = new MutationObserver(function (muts) {
      var roots = [];
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === "characterData") {
          roots.push(m.target.parentNode);
        } else if (m.type === "childList") {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var n = m.addedNodes[j];
            roots.push(n.nodeType === 1 ? n : n.parentNode);
          }
        }
      }
      for (var k = 0; k < roots.length; k++) {
        if (!roots[k]) continue;
        try { walk(roots[k]); } catch (e) {}
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function moveToTopbar() {
    var actions = document.querySelector(".topbar-actions");
    var clock = document.getElementById("clockDisplay");
    var steps = document.getElementById("progressSteps");
    if (!actions) return;
    if (clock) actions.appendChild(clock);
    if (steps) actions.appendChild(steps);
    var inExam = document.querySelector(".screen.active") && document.querySelector(".screen.active").id === "screen-exam";
    if (clock && !inExam) clock.classList.add("hidden");
  }

  function addBackHome() {
    var topbar = document.querySelector(".topbar");
    if (!topbar || topbar.querySelector(".back-home")) return;
    var a = document.createElement("a");
    a.className = "back-home";
    a.href = "../index.html";
    a.title = "Volver al inicio";
    a.setAttribute("aria-label", "Volver al inicio");
    a.innerHTML = icon("arrow-left", "ci") + '<span class="back-home-label">Volver al inicio</span>';
    topbar.insertBefore(a, topbar.firstChild);
  }

  function hookScreens() {
    if (typeof window.goScreen !== "function") return;
    var original = window.goScreen;
    window.goScreen = function (screen) {
      var clock = document.getElementById("clockDisplay");
      if (clock) {
        if (screen === "exam") clock.classList.remove("hidden");
        else clock.classList.add("hidden");
      }
      return original.apply(this, arguments);
    };
  }

  function initRipple() {
    document.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(".btn") : null;
      if (!btn || btn.disabled) return;
      var rect = btn.getBoundingClientRect();
      var d = Math.max(rect.width, rect.height);
      var span = document.createElement("span");
      span.className = "ripple-ink";
      span.style.width = span.style.height = d + "px";
      span.style.left = (e.clientX - rect.left - d / 2) + "px";
      span.style.top = (e.clientY - rect.top - d / 2) + "px";
      btn.appendChild(span);
      setTimeout(function () { if (span.parentNode) span.parentNode.removeChild(span); }, 520);
    });
  }

  function init() {
    moveToTopbar();
    addBackHome();
    hookScreens();
    walk(document.body);
    startObserver();
    initRipple();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
