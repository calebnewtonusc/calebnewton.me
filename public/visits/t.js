// Records how a page gets read and sends it to the same site's /visits/e, which
// forwards it to visit-log. Added with:
//   <script defer src="/visits/t.js" data-site="tts" data-parts="section"></script>
//
// What it never reads: anything typed, form fields, anything under [data-private],
// names, or the ?query part of an address. Event shape: [ms since load, kind, ...values]
(function () {
  var tag = document.currentScript;
  var site = tag && tag.dataset.site;
  if (!site) return;
  var partsSelector = tag.dataset.parts || "section";
  var endpoint = new URL("e", tag.src).href;

  // Inside the replay on the stats page: take scroll positions, record nothing.
  if (window.top !== window.self) {
    addEventListener("message", function (e) {
      if (
        e.source === window.parent &&
        e.data &&
        typeof e.data.visitScroll === "number"
      )
        scrollTo({ top: e.data.visitScroll, behavior: "instant" });
    });
    return;
  }

  var q = new URLSearchParams(location.search);
  var store = null;
  try {
    store = localStorage;
    // ?me=1 stops counting this browser, ?me=0 starts again.
    if (q.get("me") === "1") store.setItem("visit-skip", "1");
    if (q.get("me") === "0") store.removeItem("visit-skip");
    if (store.getItem("visit-skip")) return;
  } catch (_) {
    store = null;
  }

  var FLUSH_MS = 5000;
  var TICK_MS = 500;
  var IDLE_MS = 60000;
  var MAX_BATCH = 300;

  function id() {
    return Array.from(crypto.getRandomValues(new Uint8Array(12)), function (x) {
      return x.toString(16).padStart(2, "0");
    }).join("");
  }
  var t0 = performance.now();
  function now() {
    return Math.round(performance.now() - t0);
  }

  var s = id();
  var v = store && store.getItem("v");
  var back = v ? 1 : 0;
  if (!v) {
    v = id();
    if (store) store.setItem("v", v);
  }

  var queue = [];
  var metaSent = false;
  var lastActive = performance.now();
  var dwell = new Map();
  var active = 0;
  var path = location.pathname;

  function flush() {
    dwell.forEach(function (d, name) {
      queue.push([now(), "read", name, d.ms, d.order]);
    });
    dwell.clear();
    if (active) queue.push([now(), "active", active]);
    active = 0;
    if (!queue.length && metaSent) return;
    var body = JSON.stringify({
      site: site,
      v: v,
      s: s,
      m: metaSent
        ? undefined
        : {
            ref: cleanUrl(document.referrer),
            src: (q.get("utm_source") || q.get("ref") || "").slice(0, 80),
            path: path,
            w: innerWidth,
            h: innerHeight,
            tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
            lang: navigator.language,
            touch: matchMedia("(pointer: coarse)").matches ? 1 : 0,
            back: back,
          },
      e: queue,
    });
    queue = [];
    metaSent = true;
    if (!navigator.sendBeacon(endpoint, body))
      fetch(endpoint, { method: "POST", body: body, keepalive: true }).catch(
        function () {},
      );
  }

  function push() {
    queue.push([now()].concat([].slice.call(arguments)));
    if (queue.length >= MAX_BATCH) flush();
  }

  function cleanUrl(u) {
    return String(u || "")
      .split(/[?#]/)[0]
      .slice(0, 300);
  }

  function short(text) {
    text = (text || "").trim().replace(/\s+/g, " ");
    return text.length <= 48
      ? text
      : text.slice(0, 46).replace(/\s\S*$/, "") + "...";
  }

  var PRIVATE =
    "form, input, textarea, select, [contenteditable], [data-private], [role=log], [role=textbox]";
  function isPrivate(node) {
    var el = node && (node.nodeType === 1 ? node : node.parentElement);
    return !el || Boolean(el.closest(PRIVATE));
  }

  /** A control's own name, or the line of page copy that was clicked. */
  function label(el) {
    var hit = el.closest("a, button, summary, [role=button], [role=tab]");
    if (hit && !hit.closest("[data-private]"))
      return short(
        hit.getAttribute("aria-label") || hit.innerText || hit.title || hit.id,
      );
    if (isPrivate(el)) return el.closest("form") ? "a form" : "";
    var copy = el.closest("h1, h2, h3, h4, p, li, figcaption");
    if (copy) return short(copy.innerText);
    var img = el.closest("img, video, canvas, svg");
    return img
      ? short(img.getAttribute("alt") || img.getAttribute("aria-label")) ||
          "a picture"
      : "";
  }

  function partName(el, i) {
    if (el.matches("p")) return short(el.textContent);
    var by = el.getAttribute("aria-labelledby");
    var h =
      (by && document.getElementById(by.split(" ")[0])) ||
      el.querySelector("h1, h2, h3");
    return (
      short(el.getAttribute("aria-label") || (h && h.innerText) || el.id) ||
      "Part " + (i + 1)
    );
  }

  function depth() {
    var full = document.documentElement.scrollHeight;
    return Math.min(100, Math.round(((scrollY + innerHeight) / full) * 100));
  }

  // At most one sample per gap, plus a final one so the resting spot is kept.
  function sampled(gap, fn) {
    var last = 0;
    var timer = 0;
    return function () {
      clearTimeout(timer);
      var wait = gap - (performance.now() - last);
      function run() {
        last = performance.now();
        fn();
      }
      if (wait <= 0) run();
      else timer = setTimeout(run, wait);
    };
  }

  function on(target, name, fn) {
    target.addEventListener(name, fn, { passive: true, capture: true });
  }
  function awake() {
    lastActive = performance.now();
  }
  ["pointermove", "pointerdown", "scroll", "keydown"].forEach(function (n) {
    on(window, n, awake);
  });

  var mx = 0;
  var my = 0;
  var moved = sampled(200, function () {
    push("move", mx, my);
  });
  on(window, "pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    mx = Math.round(e.pageX);
    my = Math.round(e.pageY);
    moved();
  });

  var scrolled = sampled(150, function () {
    push("scroll", Math.round(scrollY), depth());
  });
  on(window, "scroll", function (e) {
    if (e.target === document) scrolled();
  });
  on(
    window,
    "resize",
    sampled(300, function () {
      push("resize", innerWidth, innerHeight);
    }),
  );

  function clicked(kind) {
    return function (e) {
      var el = e.target;
      if (!el || !el.closest) return;
      var a = el.closest("a[href]");
      push(
        kind,
        Math.round(e.pageX),
        Math.round(e.pageY),
        label(el),
        a ? cleanUrl(a.href) : el.closest("button, summary, [role=button], [role=tab]") ? "button" : "",
      );
      if (a) flush();
    };
  }
  on(document, "click", clicked("click"));
  on(document, "auxclick", clicked("click2"));

  function selection() {
    var sel = getSelection();
    if (!sel || isPrivate(sel.anchorNode) || isPrivate(sel.focusNode))
      return "";
    if (isPrivate(document.activeElement)) return "";
    return String(sel).trim().slice(0, 200);
  }
  on(
    document,
    "selectionchange",
    sampled(600, function () {
      var text = selection();
      if (text) push("select", text);
    }),
  );
  on(document, "copy", function () {
    var text = selection();
    if (text) push("copy", text);
  });
  on(document, "submit", function (e) {
    push(
      "submit",
      short(
        (e.target && (e.target.getAttribute("aria-label") || e.target.id)) ||
          "a form",
      ),
    );
    flush();
  });
  // Named keys only (Space, arrows, Escape), and none at all while in a field.
  on(window, "keydown", function (e) {
    if (e.repeat || isPrivate(e.target)) return;
    if (e.key === " ") push("key", "Space");
    else if (e.key && e.key.length > 1) push("key", e.key);
  });

  var over = null;
  var since = 0;
  on(document, "pointerover", function (e) {
    if (e.pointerType !== "mouse" || !e.target.closest) return;
    var hit = e.target.closest("a, button");
    if (hit === over) return;
    var ms = Math.round(performance.now() - since);
    if (over && ms > 300) push("hover", label(over), ms);
    over = hit;
    since = performance.now();
  });

  setInterval(function () {
    if (location.pathname !== path) {
      path = location.pathname;
      push("page", path);
    }
    if (document.hidden || performance.now() - lastActive > IDLE_MS) return;
    active += TICK_MS;
    document.querySelectorAll(partsSelector).forEach(function (el, i) {
      var r = el.getBoundingClientRect();
      var seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      if (r.height < 8 || seen < 0.6 * Math.min(r.height, innerHeight)) return;
      var name = partName(el, i);
      var d = dwell.get(name) || { ms: 0, order: i };
      d.ms += TICK_MS;
      dwell.set(name, d);
    });
  }, TICK_MS);
  setInterval(flush, FLUSH_MS);

  on(document, "visibilitychange", function () {
    awake();
    push(document.hidden ? "away" : "return");
    if (document.hidden) flush();
  });
  on(window, "pagehide", flush);

  push("page", path);
  push("scroll", Math.round(scrollY), depth());
  flush();
})();
