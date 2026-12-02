/* loader.js — non-blocking page loader, shown only when loading is actually slow. */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var document = global.document;
  var h = Site.h;

  // ---------------------------------------------------------------------------
  // Loader — non-blocking and only shown if loading is actually slow.
  // ---------------------------------------------------------------------------
  function createLoader() {
    var el = h("div", { class: "loader", role: "status", "aria-live": "polite", "aria-label": "Loading page", hidden: true },
      h("div", { class: "loader__veil", "aria-hidden": "true" }),
      h("div", { class: "loader__bar", "aria-hidden": "true" }, h("div", { class: "loader__track" })),
      h("div", { class: "loader__center" },
        h("div", { class: "loader__card" }, Site.icon("loader-circle", "md"), h("span", { text: "Loading…" }))));
    el.querySelector(".icon").classList.add("loader__spinner");
    document.body.appendChild(el);

    var timer = null;
    var failsafe = null;
    function show() { el.hidden = false; failsafe = global.setTimeout(hide, 10000); }
    function hide() {
      if (timer) { global.clearTimeout(timer); timer = null; }
      if (failsafe) { global.clearTimeout(failsafe); failsafe = null; }
      el.hidden = true;
    }
    function later() {
      if (timer) global.clearTimeout(timer);
      timer = global.setTimeout(function () { timer = null; show(); }, 250);
    }

    if (document.readyState !== "complete") {
      later();
      global.addEventListener("load", hide, { once: true });
    }
    // Same-site page changes: show the loader only if the next page is slow.
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a[href]") : null;
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download") || a.hasAttribute("data-filter")) return;
      var url;
      try { url = new URL(a.href, global.location.href); } catch (err) { return; }
      if (url.origin !== global.location.origin || !/\.html?$|\/$/.test(url.pathname)) return;
      if (url.pathname === global.location.pathname && url.search === global.location.search) return;
      later();
    });
    // Returning via the back button restores the page from cache: clear the loader.
    global.addEventListener("pageshow", hide);
    return { hide: hide };
  }

  Site.loader = { create: createLoader };
})(window);
