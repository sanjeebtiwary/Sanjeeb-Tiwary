/* modal.js — the mobile navigation drawer (a modal dialog). */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var document = global.document;
  var h = Site.h;
  var media = Site.media;
  var listen = Site.listen;
  var reducedMotion = Site.reducedMotion;

  // ---------------------------------------------------------------------------
  // Mobile drawer: focus trap, Escape to close, scroll lock, focus restore, and
  // the rest of the page made inert while it is open.
  // ---------------------------------------------------------------------------
  function createDrawer(pageEl, menuBtn) {
    var drawer = null;
    var closeTimer = null;
    var lastFocus = null;

    function focusable() {
      return Array.prototype.slice.call(drawer.querySelectorAll("a[href], button:not([disabled])"));
    }

    function onKey(e) {
      if (!drawer) return;
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      var items = focusable();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    function teardown() {
      if (closeTimer) { global.clearTimeout(closeTimer); closeTimer = null; }
      if (!drawer) return;
      drawer.remove();
      drawer = null;
      pageEl.inert = false;
      pageEl.removeAttribute("aria-hidden");
      document.body.classList.remove("is-locked");
      document.removeEventListener("keydown", onKey);
      menuBtn.setAttribute("aria-expanded", "false");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function close() {
      if (!drawer || closeTimer) return;
      if (reducedMotion()) { teardown(); return; }
      drawer.classList.add("is-closing");
      closeTimer = global.setTimeout(teardown, 330);
    }

    function open() {
      if (drawer) {
        // Re-opening during the closing animation cancels it.
        if (closeTimer) { global.clearTimeout(closeTimer); closeTimer = null; drawer.classList.remove("is-closing"); }
        return;
      }
      lastFocus = document.activeElement;
      var closeBtn = h("button", { type: "button", class: "icon-btn", "aria-label": "Close menu", onclick: close }, Site.icon("x", "md"));
      drawer = h("div", { class: "drawer", role: "dialog", "aria-modal": "true", "aria-label": "Site menu" },
        h("button", { type: "button", class: "drawer__backdrop", "aria-label": "Close menu", tabindex: "-1", onclick: close }),
        h("div", { class: "drawer__panel" },
          h("div", { class: "drawer__head" }, h("span", { class: "label-mono", text: "Menu" }), closeBtn),
          h("nav", { class: "drawer__nav", "aria-label": "Mobile" },
            h("ul", { class: "drawer__list" }, Site.nav.map(function (n, i) {
              var current = document.body.getAttribute("data-nav") === n.id;
              return h("li", { class: "drawer__item", style: "animation-delay:" + i * 40 + "ms" },
                h("a", { class: "drawer__link", href: Site.link(n.href), "aria-current": current ? "page" : null },
                  h("span", { class: "num label-mono", text: "0" + (i + 1) }),
                  h("span", { class: "title", text: n.label }),
                  Site.icon("arrow-up-right")));
            }))),
          h("div", { class: "drawer__foot" },
            h("a", { href: "mailto:" + Site.data.profile.email }, Site.data.profile.email, Site.icon("arrow-up-right", "sm")))));
      document.body.appendChild(drawer);
      pageEl.inert = true;
      pageEl.setAttribute("aria-hidden", "true");
      document.body.classList.add("is-locked");
      document.addEventListener("keydown", onKey);
      menuBtn.setAttribute("aria-expanded", "true");
      closeBtn.focus();
    }

    // The drawer is a mobile-only control: close it if the window grows to the
    // desktop layout, and when a link inside it is followed.
    listen(media("(min-width: 80rem)"), function (e) { if (e.matches) teardown(); });

    return { open: open, close: close };
  }

  Site.modal = { createDrawer: createDrawer };
})(window);
