/* ui.js — small reusable UI pieces (buttons, tags, cards headers, filters). */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var document = global.document;
  var h = Site.h;

  // ---------------------------------------------------------------------------
  // Reusable UI pieces.
  // ---------------------------------------------------------------------------
  var ui = (Site.ui = {});

  ui.btn = function btn(href, label, o) {
    o = o || {};
    var cls = ["btn"];
    if (o.variant) cls.push("btn--" + o.variant);
    if (o.size) cls.push("btn--" + o.size);
    if (o.className) cls.push(o.className);
    var a = h("a", {
      class: cls.join(" "),
      href: href,
      target: o.external ? "_blank" : null,
      rel: o.external ? "noopener noreferrer" : null,
      download: o.download || null,
      "aria-label": o.ariaLabel || null,
    });
    if (o.iconBefore) a.appendChild(Site.icon(o.iconBefore));
    a.appendChild(document.createTextNode(label));
    if (o.icon) a.appendChild(Site.icon(o.icon));
    return a;
  };

  // Call-to-action link with a rainbow aura (Uiverse.io, shivam_7937). The SVG is
  // hard-coded markup, so html: is safe here.
  var GLOW_ARROW = '<svg aria-hidden="true" viewBox="0 0 10 10" height="10" width="10" fill="none" class="glow-btn__arrow">' +
    '<path d="M0 5h7" class="glow-btn__shaft"></path><path d="M1 1l4 4-4 4" class="glow-btn__head"></path></svg>';

  ui.glowBtn = function glowBtn(href, label, o) {
    o = o || {};
    var a = h("a", { class: "glow-btn__btn", href: href, "aria-label": o.ariaLabel || null }, label);
    var holder = h("span", { html: GLOW_ARROW });
    a.appendChild(holder.firstChild);
    return h("div", { class: "glow-btn" }, h("div", { class: "glow-btn__aura", "aria-hidden": "true" }), a);
  };

  ui.tag = function tag(text) { return h("span", { class: "tag", text: text }); };
  ui.tags = function tags(list) { return h("div", { class: "tag-list" }, list.map(ui.tag)); };

  var WORK_ICONS = { Project: "layers", "Research paper": "flask-conical", Conferences: "book-open", "Journal paper": "file-text", "Research datasets": "database" };
  function slugify(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  ui.workTags = function workTags(tags) {
    return h("div", { class: "work-tags" }, tags.map(function (t) {
      return h("span", { class: "work-tag work-tag--" + slugify(t) }, Site.icon(WORK_ICONS[t] || "layers", "sm"), t);
    }));
  };

  ui.coverImg = function coverImg(src, alt, w, h2, lazy) {
    return h("div", { class: "cover-img" }, src ? h("img", { src: src, alt: alt, width: w, height: h2, loading: lazy === false ? null : "lazy", decoding: "async" }) : null);
  };

  ui.pageHeader = function pageHeader(o) {
    var art = Site.art.page[o.index];
    return h("section", { class: "page-header pattern-" + (o.pattern || "grid") },
      h("div", { class: "page-header__inner" },
        h("p", { class: "page-header__eyebrow label-mono" }, h("span", { class: "page-header__index", text: o.index }), o.eyebrow),
        h("div", { class: "page-header__row" },
          h("h1", { class: "page-header__title", text: o.title }),
          o.intro ? h("p", { class: "page-header__intro", text: o.intro }) : null)),
      art ? h("img", { class: "page-cover", src: art, alt: "", width: 1600, height: 900, decoding: "async" }) : null);
  };

  ui.section = function section(label, children) {
    return h("section", { class: "section" },
      h("div", { class: "section__grid" },
        h("h2", { class: "section__label" }, Site.icon("arrow-down-right"), label),
        h("div", { class: "section__body" }, children)));
  };

  ui.banner = function banner(items) {
    var words = items || Site.data.skills.map(function (s) { return s.group; });
    function row(hidden) {
      return h("ul", { class: "banner__row", "aria-hidden": hidden ? "true" : null },
        words.map(function (w) { return h("li", { class: "banner__item", text: w }); }));
    }
    return h("div", { class: "banner tone-mint", role: "presentation" }, h("div", { class: "banner__track" }, row(false), row(true)));
  };

  // Profile photo with a graceful initials fallback if the file is missing.
  ui.photo = function photo(o) {
    var p = Site.data.profile;
    var img = h("img", { class: o.className, src: Site.resolve(p.photoUrl), alt: o.alt, width: o.width, height: o.height, loading: o.lazy ? "lazy" : null, decoding: "async" });
    img.addEventListener("error", function () {
      var fb = h("span", { class: o.className + " avatar--fallback", role: "img", "aria-label": o.alt, text: "ST" });
      if (img.parentNode) img.parentNode.replaceChild(fb, img);
    }, { once: true });
    return img;
  };

  // Filter chip rendered as a real link so it works without JavaScript, can be
  // shared, and is announced as the current choice via aria-current.
  ui.chip = function chip(href, label, count, active, key) {
    return h("a", {
      class: "btn btn--ghost btn--chip" + (active ? " is-active" : ""),
      href: href,
      "aria-current": active ? "true" : null,
      "data-filter": key,
    }, label, count === undefined ? null : h("span", { class: "count", text: String(count) }));
  };

  // Upgrades filter links inside `root` to update the URL and re-render without a
  // full page load, while keeping them normal links for middle-click / new tab.
  Site.enhanceFilters = function enhanceFilters(root, redraw) {
    root.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a[data-filter]") : null;
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var key = a.getAttribute("data-filter");
      try {
        global.history.pushState(null, "", a.getAttribute("href"));
      } catch (err) {
        // Some browsers refuse pushState on file:// pages. Let the link navigate normally.
        return;
      }
      e.preventDefault();
      redraw();
      var next = root.querySelector('a[data-filter="' + key + '"]');
      if (next) next.focus({ preventScroll: true });
    });
    global.addEventListener("popstate", redraw);
  };
})(window);
