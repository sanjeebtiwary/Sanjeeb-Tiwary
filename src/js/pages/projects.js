/* projects.js — filterable project list. Filters live in the URL (?category=&tag=). */
(function (global) {
  "use strict";
  var Site = global.Site, h = Site.h, d = Site.data, ui = Site.ui;

  var categoryIds = ["all"].concat(d.categories.map(function (c) { return c.id; }));

  function readState() {
    var q = Site.params();
    var category = q.get("category");
    var tag = q.get("tag");
    return {
      category: category && category !== "all" ? category : undefined,
      tag: tag && d.workTags.indexOf(tag) !== -1 ? tag : undefined,
    };
  }

  function card(p) {
    var cats = p.categories.map(Site.categoryLabel).filter(Boolean).join(" · ");
    var reading = d.readingMeta[p.slug];
    return h("li", { class: "project-card", id: p.slug },
      h("a", { href: Site.url.project(p.slug), "aria-label": "Read more about " + p.title }, ui.coverImg(Site.art.project[p.slug], "Illustrative artwork for " + p.title, 1536, 1024)),
      h("div", { class: "project-card__body" },
        ui.workTags(p.tags),
        h("p", { class: "project-card__cats label-mono", text: cats }),
        h("h2", { class: "project-card__title" }, h("a", { href: Site.url.project(p.slug), text: p.title })),
        h("p", { class: "project-card__summary", text: p.summary }),
        reading ? h("p", { class: "project-card__status", text: reading.status }) : null,
        h("div", { class: "project-card__tech" }, ui.tags(p.tech)),
        ui.btn(Site.url.project(p.slug), "Read more", { variant: "outline", className: "btn--fit", icon: "arrow-up-right", ariaLabel: "Read more: " + p.title }),
        p.link ? h("a", { class: "project-card__external", href: p.link.href, target: "_blank", rel: "noopener noreferrer" }, p.link.label, Site.icon("arrow-up-right", "sm")) : null));
  }

  Site.boot(function () {
    Site.setMeta({
      title: "Projects",
      description: "Computer vision, RAG, geospatial ML and predictive analytics projects by Sanjeeb Tiwary, with problem, approach and tech stack.",
    });

    var catGroup = h("div", { class: "filters__group", role: "group", "aria-label": "Filter projects by category" });
    var tagGroup = h("div", { class: "filters__group", role: "group", "aria-label": "Filter projects by work type" });
    var status = h("p", { class: "filters__status label-mono", "aria-live": "polite" });
    var results = h("div");
    var host = h("section", { class: "filters" }, catGroup, tagGroup, status, results);

    function draw() {
      var s = readState();
      var active = s.category || "all";
      var list = Site.filter.projects(d.projects, s.category, s.tag);
      var known = categoryIds.indexOf(active) !== -1;

      catGroup.replaceChildren.apply(catGroup, [{ id: "all", label: "All projects" }].concat(d.categories).map(function (c) {
        return ui.chip(Site.url.projects({ category: c.id, tag: s.tag }), c.label, Site.filter.projects(d.projects, c.id, s.tag).length, active === c.id, "cat-" + c.id);
      }));
      tagGroup.replaceChildren.apply(tagGroup, ["all"].concat(d.workTags).map(function (t) {
        var on = (s.tag || "all") === t;
        return ui.chip(Site.url.projects({ category: s.category, tag: t }), t === "all" ? "All types" : t, Site.filter.projects(d.projects, s.category, t).length, on, "tag-" + t);
      }));
      status.textContent = Site.plural(list.length, "project");

      if (!list.length) {
        results.replaceChildren(h("div", { class: "empty-state" },
          h("p", { text: known ? "No projects in this category yet." : "That category doesn’t exist." }),
          h("a", { class: "label-mono", href: Site.link("projects.html"), "data-filter": "reset", text: "Show all projects" })));
      } else {
        results.replaceChildren(h("ul", { class: "project-grid" }, list.map(card)));
      }
    }

    draw();
    Site.enhanceFilters(host, draw);
    return [ui.pageHeader({ index: "04", eyebrow: "Projects", title: "Selected projects.", intro: "Applied AI across legal documents, geospatial imagery, infrastructure, and research." }), host];
  });
})(window);
