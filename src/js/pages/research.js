/* research.js — publications and datasets, filterable by work type (?tag=). */
(function (global) {
  "use strict";
  var Site = global.Site, h = Site.h, d = Site.data, ui = Site.ui;

  // "Project" is a project-only tag, so it is not offered as a research filter.
  var tags = d.workTags.filter(function (t) { return t !== "Project"; });

  function readTag() {
    var t = Site.params().get("tag");
    return t && tags.indexOf(t) !== -1 ? t : undefined;
  }

  function linkLabel(p) {
    if (p.type === "Dataset") return "IEEE DataPort";
    if (p.type === "Research report") return "Open report (PDF)";
    return "Read publication";
  }

  function item(p) {
    var reading = d.readingMeta[p.slug];
    return h("li", { class: "research-item" },
      h("a", { href: Site.url.research(p.slug), "aria-label": "Read more about " + p.title },
        h("img", { src: Site.art.research[p.slug], alt: "Illustrative artwork for " + p.title, width: 1536, height: 1024, loading: "lazy", decoding: "async" })),
      h("div", { class: "research-item__body" },
        ui.workTags(p.tags),
        h("p", { class: "research-item__meta", text: p.type + " · " + (reading ? reading.dateLabel : p.year) }),
        h("h2", { class: "research-item__title" }, h("a", { href: Site.url.research(p.slug), text: p.title })),
        h("p", { class: "research-item__topic", text: p.topic }),
        h("div", { class: "research-item__actions" },
          ui.btn(Site.url.research(p.slug), "Read more", { variant: "outline", icon: "arrow-up-right", ariaLabel: "Read more: " + p.title }),
          h("a", { class: "project-card__external", href: Site.resolve(p.href), target: "_blank", rel: "noopener noreferrer" }, linkLabel(p), Site.icon("arrow-up-right", "sm")))));
  }

  Site.boot(function () {
    Site.setMeta({
      title: "Research & Publications",
      description: "Peer-reviewed publications and public datasets by Sanjeeb Tiwary on stroke prediction, algae growth and crowd analysis.",
    });

    var chips = h("div", { class: "filters__group", role: "group", "aria-label": "Filter research by work type" });
    var status = h("p", { class: "filters__status label-mono", "aria-live": "polite" });
    var filterBar = h("section", { class: "filters" }, chips, status);
    var groupsHost = h("div");
    var wrapper = h("div", {}, filterBar, groupsHost);

    function draw() {
      var tag = readTag();
      var list = Site.filter.publications(d.publications, tag);
      var groups = [
        { label: "Published papers & chapter", items: list.filter(function (p) { return p.type !== "Dataset" && p.type !== "Research report"; }) },
        { label: "Research datasets", items: list.filter(function (p) { return p.type === "Dataset"; }) },
        { label: "Supplied research reports", items: list.filter(function (p) { return p.type === "Research report"; }) },
      ].filter(function (g) { return g.items.length > 0; });

      chips.replaceChildren.apply(chips, ["all"].concat(tags).map(function (t) {
        return ui.chip(Site.url.researchList({ tag: t }), t === "all" ? "All research" : t, Site.filter.publications(d.publications, t).length, (tag || "all") === t, "tag-" + t);
      }));
      status.textContent = Site.plural(list.length, "research entry", "research entries");

      var nodes = groups.map(function (g) {
        return ui.section(g.label, h("ol", { class: "research-list" }, g.items.map(item)));
      });
      var wanted = ["Google Scholar", "SciProfiles", "Kaggle"];
      nodes.push(ui.section("Research profiles", h("ul", { class: "link-row" }, d.links.filter(function (l) { return wanted.indexOf(l.label) !== -1; }).map(function (l) {
        return h("li", {}, h("a", { class: "label-mono link-primary", href: l.href, target: "_blank", rel: "noopener noreferrer", text: l.label + " ↗" }));
      }))));
      groupsHost.replaceChildren.apply(groupsHost, nodes);
    }

    draw();
    Site.enhanceFilters(wrapper, draw);
    return [ui.pageHeader({ index: "05", eyebrow: "Research", title: "Research & curiosity.", pattern: "glow", intro: "Peer-reviewed work and public datasets on stroke prediction, environmental modelling, and crowd analysis." }), wrapper];
  });
})(window);
