/* theme.js — light/dark theme state and the toggle button. */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var document = global.document;
  var h = Site.h;
  var root = document.documentElement;
  var media = Site.media;
  var listen = Site.listen;

  // ---------------------------------------------------------------------------
  // Theme. The class is applied before first paint by the inline script in each
  // page's <head>; this module keeps the toggle in sync afterwards.
  // ---------------------------------------------------------------------------
  var theme = (Site.theme = {
    isDark: function () { return root.classList.contains("dark"); },
    set: function (dark, persist) {
      root.classList.toggle("dark", dark);
      if (persist) {
        try { global.localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) { /* works without storage */ }
      }
      document.dispatchEvent(new CustomEvent("themechange", { detail: { dark: dark } }));
    },
    toggle: function () { theme.set(!theme.isDark(), true); },
  });

  function storedTheme() {
    try { return global.localStorage.getItem("theme"); } catch (e) { return null; }
  }

  // Follow the OS setting only while the visitor has not chosen a theme, and
  // keep other open tabs in step with an explicit choice.
  listen(media("(prefers-color-scheme: dark)"), function (e) {
    if (!storedTheme()) theme.set(e.matches, false);
  });
  global.addEventListener("storage", function (e) {
    if (e.key === "theme") theme.set(e.newValue === "dark" || (!e.newValue && media("(prefers-color-scheme: dark)").matches), false);
  });

  function themeToggle() {
    var btn = h("button", { type: "button", class: "icon-btn" });
    function paint() {
      var dark = theme.isDark();
      var label = dark ? "Switch to light mode" : "Switch to dark mode";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      btn.replaceChildren(Site.icon(dark ? "sun" : "moon", "md"));
    }
    btn.addEventListener("click", theme.toggle);
    document.addEventListener("themechange", paint);
    paint();
    return btn;
  }

  Site.themeToggle = themeToggle;
})(window);
