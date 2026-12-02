/* experience.js */
(function (global) {
  "use strict";
  var Site = global.Site, h = Site.h, d = Site.data, ui = Site.ui;

  Site.boot(function () {
    Site.setMeta({
      title: "Experience",
      description: "Professional experience of Sanjeeb Tiwary in RAG, computer vision, OCR and geospatial ML at Technowell Enterprise Services.",
    });

    var jobs = d.experience.map(function (e) {
      return ui.section(e.dates, [
        h("h2", { class: "job__org", text: e.org }),
        h("p", { class: "job__title label-mono", text: e.title + " · " + e.location }),
        h("ol", { class: "timeline" }, e.roles.map(function (r) {
          return h("li", { class: "timeline__item" }, h("p", { class: "timeline__role", text: r.title }), h("p", { class: "timeline__dates label-mono", text: r.dates }));
        })),
        h("ul", { class: "job__points" }, e.points.map(function (pt) { return h("li", { text: "— " + pt }); })),
        ui.tags(e.tech),
        h("p", { class: "job__related-label label-mono", text: "Related projects" }),
        h("ul", { class: "job__related" }, e.projects.map(function (slug) {
          var proj = Site.find.project(slug);
          return proj ? h("li", {}, h("a", { href: Site.url.project(slug), text: proj.title + " →" })) : null;
        })),
      ]);
    });

    return [
      ui.pageHeader({ index: "03", eyebrow: "Experience", title: "Experience & perspective.", intro: "From research and geospatial data to applied machine learning and AI services." }),
    ].concat(jobs, [ui.section("Full record", ui.btn(Site.link("cv.html"), "View full CV", { size: "lg", icon: "arrow-up-right" }))]);
  });
})(window);
