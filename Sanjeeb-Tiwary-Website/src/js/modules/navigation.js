/* navigation.js — site header, desktop nav and the translucent-on-scroll behaviour. */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var document = global.document;
  var h = Site.h;

  // ---------------------------------------------------------------------------
  // Header
  // ---------------------------------------------------------------------------
  function brand() {
    var p = Site.data.profile;
    return h("a", { class: "brand", href: Site.link("index.html"), "aria-label": p.name + " — Home" },
      h("span", { class: "brand__mark" }, "st", h("span", { text: "." })),
      h("span", { class: "brand__name" }, p.name, h("span", { class: "brand__role", text: "Machine Learning Engineer" })));
  }

  function navLink(item, cls) {
    var current = document.body.getAttribute("data-nav") === item.id;
    return h("a", { class: cls, href: Site.link(item.href), "aria-current": current ? "page" : null }, item.label);
  }

  function buildHeader(onMenu) {
    var menuBtn = h("button", { type: "button", class: "icon-btn site-header__menu-btn", "aria-label": "Open menu", "aria-expanded": "false", "aria-haspopup": "dialog", onclick: onMenu }, Site.icon("menu", "md"));
    var header = h("header", { class: "site-header", "data-translucent": "false" },
      h("div", { class: "site-header__inner" },
        brand(),
        h("nav", { class: "nav", "aria-label": "Main" }, Site.nav.map(function (n) { return navLink(n, "nav__link"); })),
        h("div", { class: "site-header__actions" }, Site.themeToggle(), menuBtn)));
    return { header: header, menuBtn: menuBtn };
  }

  // The nav turns translucent once the first block of content has scrolled
  // beneath it.
  function watchHeader(header) {
    function update() {
      var cover = document.getElementById("main") && document.getElementById("main").firstElementChild;
      var past = cover ? cover.getBoundingClientRect().bottom <= header.getBoundingClientRect().height : false;
      header.setAttribute("data-translucent", past ? "true" : "false");
    }
    update();
    global.addEventListener("scroll", update, { passive: true });
    global.addEventListener("resize", update);
    return update;
  }

  Site.navigation = { buildHeader: buildHeader, watchHeader: watchHeader };
})(window);
