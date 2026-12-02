/* hook-sidebar.js — vertical list with a dashed "hook" rail that marks the active item.
 * Behaviour modelled on Rare UI's Hook Sidebar (https://www.rareui.com/components/hooksidebar):
 *  - the accent rail springs down to the active row (click, or scroll position);
 *  - hovering or tabbing to another row draws a second, dimmer rail to that row.
 * Written from scratch for plain HTML/CSS/JS. */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var document = global.document;
  var h = Site.h;

  // options: { label, items: [{ label, href, id, icon? }], color?, dashed? (default true) }
  function create(o) {
    var items = o.items;
    var active = 0;
    var lockUntil = 0;
    var spyTimer = null;
    var rafPending = false;

    var hoverRail = h("span", { class: "hook-sidebar__rail hook-sidebar__rail--hover", "aria-hidden": "true" });
    var activeRail = h("span", { class: "hook-sidebar__rail hook-sidebar__rail--active", "aria-hidden": "true" });
    var links = items.map(function (it, i) {
      var a = h("a", { class: "hook-sidebar__link", href: it.href, "data-index": i },
        it.icon ? Site.icon(it.icon, "sm") : h("span", { class: "hook-sidebar__num", text: String(i + 1).padStart(2, "0") }),
        h("span", { text: it.label }));
      return a;
    });
    var list = h("ol", { class: "hook-sidebar__list" }, hoverRail, activeRail, links.map(function (a) { return h("li", {}, a); }));
    var nav = h("nav", { class: "hook-sidebar" + (o.dashed === false ? " hook-sidebar--solid" : ""), "aria-label": o.label || "Sections" },
      o.label ? h("p", { class: "hook-sidebar__label label-mono", text: o.label }) : null, list);
    if (o.color) nav.style.setProperty("--hook-color", o.color);

    // The rail runs from the top of the list down to the middle of the target row.
    function place(rail, index) {
      var link = links[index];
      rail.style.height = link.offsetTop + link.offsetHeight / 2 + "px";
    }

    function setActive(index, fromUser) {
      if (index === active && activeRail.classList.contains("is-visible")) return;
      active = index;
      links.forEach(function (a, i) {
        if (i === index) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      place(activeRail, index);
      activeRail.classList.add("is-visible");
      if (!fromUser) return;
    }

    function showHover(index) {
      place(hoverRail, index);
      hoverRail.classList.add("is-visible");
    }
    function hideHover() { hoverRail.classList.remove("is-visible"); }

    links.forEach(function (a, i) {
      a.addEventListener("mouseenter", function () { showHover(i); });
      a.addEventListener("focus", function () { showHover(i); });
      a.addEventListener("click", function () {
        // Let the browser scroll to the section; pause the scroll-spy so the rail
        // lands on the clicked row instead of flickering through the ones in between.
        lockUntil = Date.now() + 900;
        setActive(i, true);
        global.clearTimeout(spyTimer);
        spyTimer = global.setTimeout(spy, 950);
      });
    });
    list.addEventListener("mouseleave", hideHover);
    list.addEventListener("focusout", function (e) { if (!list.contains(e.relatedTarget)) hideHover(); });

    // Active item follows the reader's scroll position.
    function spy() {
      rafPending = false;
      if (Date.now() < lockUntil) return;
      var line = 140; // px below the top of the viewport (clears the sticky header)
      var index = 0;
      items.forEach(function (it, i) {
        var el = it.id ? document.getElementById(it.id) : null;
        if (el && el.getBoundingClientRect().top <= line) index = i;
      });
      if (global.innerHeight + global.scrollY >= document.documentElement.scrollHeight - 2) index = items.length - 1;
      setActive(index, false);
    }
    function onScroll() {
      if (rafPending) return;
      rafPending = true;
      global.requestAnimationFrame(spy);
    }

    // Rails need real layout measurements, so start once the page is in the DOM.
    function init() {
      var hash = global.location.hash.slice(1);
      var fromHash = items.map(function (it) { return it.id; }).indexOf(decodeURIComponent(hash));
      active = fromHash === -1 ? 0 : fromHash;
      activeRail.classList.remove("is-visible");
      setActive(active, false);
      spy();
      global.addEventListener("scroll", onScroll, { passive: true });
      global.addEventListener("resize", function () { place(activeRail, active); });
      // Web fonts changing row heights after load would leave the rail misaligned.
      global.addEventListener("load", function () { place(activeRail, active); });
      global.addEventListener("hashchange", function () {
        var i = items.map(function (it) { return it.id; }).indexOf(decodeURIComponent(global.location.hash.slice(1)));
        if (i !== -1) setActive(i, false);
      });
    }

    return { el: nav, init: init, setActive: setActive };
  }

  Site.hookSidebar = { create: create };
})(window);
