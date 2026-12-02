/* main.js — application entry: builds the page shell (header, main, footer) and boots each page. */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var document = global.document;
  var h = Site.h;

  // ---------------------------------------------------------------------------
  // Footer
  // ---------------------------------------------------------------------------
  // Uiverse.io components used on this site (author + element path).
  var UIVERSE_CREDITS = [
    { what: "Sky switch", author: "Galahhad", path: "Galahhad/strong-squid-82" },
    { what: "Sunset sky", author: "mihocsaszilard", path: "mihocsaszilard/bad-snake-37" },
    { what: "Grid pattern", author: "Gautammsharma", path: "Gautammsharma/perfect-insect-42" },
    { what: "Aurora", author: "ariba_9087", path: "ariba_9087/slimy-newt-42" },
    { what: "Glow background", author: "muhammad_1180", path: "muhammad_1180/ordinary-fish-9" },
    { what: "Glow button", author: "shivam_7937", path: "shivam_7937/lucky-bobcat-47" },
    { what: "Corner card", author: "eslam-hany", path: "eslam-hany/nasty-zebra-54" },
  ];

  function buildFooter() {
    var d = Site.data;
    return h("footer", { class: "site-footer" },
      h("div", { class: "site-footer__inner" },
        h("div", { class: "site-footer__top pattern-sunset" },
          h("div", {},
            h("p", { class: "label-mono muted", text: "Have something in mind?" }),
            h("a", { class: "site-footer__cta", href: Site.link("contact.html") }, "Let’s connect.", Site.icon("arrow-up-right"))),
          Site.ui.btn("mailto:" + d.profile.email, "Say hello", { variant: "outline", size: "lg", icon: "arrow-up-right" })),
        h("div", { class: "site-footer__bottom" },
          h("p", { class: "site-footer__meta" }, d.profile.name, h("span", { class: "sep", text: "/" }), d.profile.location),
          h("ul", { class: "site-footer__links" }, d.links.map(function (l) {
            return h("li", {}, h("a", { href: l.href, target: "_blank", rel: "noopener noreferrer" }, l.label, Site.icon("arrow-up-right", "sm")));
          }))),
        // Inspiration: interface details adapted from the Uiverse.io community (MIT).
        h("div", { class: "site-footer__inspiration" },
          h("p", { class: "label-mono", text: "Inspiration & credits" }),
          h("ul", {}, UIVERSE_CREDITS.map(function (c) {
            return h("li", {}, c.what + " by ",
              h("a", { href: "https://uiverse.io/" + c.path, target: "_blank", rel: "noopener noreferrer", text: c.author }));
          }))),
        // Credit required by the Rare UI licence for the Hook Sidebar pattern.
        h("p", { class: "site-footer__credit" }, "Section navigation inspired by Hook Sidebar from ",
          h("a", { href: "https://www.rareui.com/components/hooksidebar", target: "_blank", rel: "noopener noreferrer", text: "Rare UI" }),
          ". Interface details adapted from community components on ",
          h("a", { href: "https://uiverse.io", target: "_blank", rel: "noopener noreferrer", text: "Uiverse.io" }), " (MIT licence)."),
        h("p", { class: "site-footer__copyright" },
          "© " + new Date().getFullYear() + " " + d.profile.name + ". All rights reserved.")));
  }

  // ---------------------------------------------------------------------------
  // Shell + boot
  // ---------------------------------------------------------------------------
  function errorView(err) {
    if (global.console) global.console.error(err);
    return h("div", { class: "not-found pattern-aurora pattern-aurora--soft" },
      h("div", { class: "not-found__inner" },
        h("h1", { class: "display", text: "Oops" }),
        h("h2", { text: "This page didn’t load" }),
        h("p", { text: "Something went wrong on our end. You can try refreshing or head back home." }),
        h("div", { class: "actions" },
          h("button", { type: "button", class: "btn", onclick: function () { global.location.reload(); } }, "Try again"),
          Site.ui.btn(Site.link("index.html"), "Go home", { variant: "outline" }))));
  }

  Site.notFound = function notFound(message) {
    return [h("div", { class: "not-found pattern-aurora pattern-aurora--soft" },
      h("div", { class: "not-found__inner" },
        h("h1", { text: "404" }),
        h("h2", { text: "Page not found" }),
        h("p", { text: message || "The page you’re looking for doesn’t exist or has been moved." }),
        h("div", { class: "actions" }, Site.ui.btn(Site.link("index.html"), "Go home"))))];
  };

  // build() returns the array of nodes that make up <main>.
  Site.boot = function boot(build) {
    function run() {
      var app = document.getElementById("app");
      var nodes;
      try { nodes = build(); } catch (err) { nodes = [errorView(err)]; }

      var main = h("main", { class: "page__main", id: "main", tabindex: "-1" }, nodes);
      var drawerApi = { open: function () {} };
      var parts = Site.navigation.buildHeader(function () { drawerApi.open(); });
      var page = h("div", { class: "page" },
        h("a", { class: "skip-link", href: "#main", text: "Skip to content" }),
        parts.header, main, buildFooter());
      drawerApi = Site.modal.createDrawer(page, parts.menuBtn);

      app.replaceChildren(page);
      Site.navigation.watchHeader(parts.header);
      Site.loader.create();
      document.dispatchEvent(new CustomEvent("sitemounted"));

      // Honour #section links on pages that build their content with JavaScript.
      if (global.location.hash.length > 1) {
        var target = document.getElementById(decodeURIComponent(global.location.hash.slice(1)));
        if (target) target.scrollIntoView();
      }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
  };
})(window);
