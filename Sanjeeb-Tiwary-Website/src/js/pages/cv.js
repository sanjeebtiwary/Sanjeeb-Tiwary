/* cv.js */
(function (global) {
  "use strict";
  var Site = global.Site, h = Site.h, d = Site.data, ui = Site.ui;

  Site.boot(function () {
    var p = d.profile;
    Site.setMeta({
      title: "CV",
      description: "Curriculum vitae of Sanjeeb Tiwary: ML engineering experience, skills, projects, publications and education. Download the PDF résumé.",
    });
    var resumeName = "Sanjeeb_Tiwary_Resume_2026.pdf";

    return [
      ui.pageHeader({ index: "08", eyebrow: "Curriculum vitae", title: p.name, intro: p.headline }),
      ui.section("Download", h("div", { class: "cv__actions" },
        ui.btn(Site.resolve(p.resumeUrl), "Download résumé (PDF)", { size: "lg", download: resumeName, iconBefore: "download" }),
        ui.btn(Site.resolve(p.resumeUrl), "Open in new tab", { variant: "outline", size: "lg", external: true, icon: "arrow-up-right" }))),
      ui.section("Summary", h("p", { class: "cv__lead", text: p.summary })),
      ui.section("Skills", h("dl", { class: "cv__skills" }, d.skills.map(function (s) {
        return h("div", {}, h("dt", { text: s.group }), h("dd", { text: s.items.join(", ") }));
      }))),
      ui.section("Experience", d.experience.map(function (e) {
        return h("article", {},
          h("div", { class: "cv__job-head" }, h("h3", { text: e.org }), h("span", { class: "label-mono", text: e.dates })),
          h("p", { class: "cv__job-title label-mono", text: e.title }),
          h("ul", { class: "cv__list" }, e.points.map(function (pt) { return h("li", { text: "— " + pt }); })));
      })),
      ui.section("Projects", h("ul", { class: "cv__items" }, d.projects.slice(0, 4).map(function (proj) {
        return h("li", {}, h("p", { class: "strong", text: proj.title }), h("p", { class: "muted", text: proj.summary + (proj.results ? " " + proj.results : "") }));
      }))),
      ui.section("Publications", h("ul", { class: "cv__pubs" }, d.publications.filter(function (x) { return x.type !== "Research report"; }).map(function (pub) {
        return h("li", {}, h("a", { href: Site.resolve(pub.href), target: "_blank", rel: "noopener noreferrer", text: pub.title }), " ", h("span", { class: "label-mono", text: pub.type + ", " + pub.year }));
      }))),
      ui.section("Education", h("ul", { class: "cv__items" }, d.education.map(function (e) {
        return h("li", { class: "cv__edu" },
          h("div", {}, h("p", { class: "strong", text: e.degree }), h("p", { class: "muted", text: e.school + " · " + e.score })),
          h("span", { class: "label-mono", text: e.dates }));
      }))),
      ui.section("Certifications", h("ul", { class: "plain-list plain-list--dash" }, d.certifications.map(function (c) { return h("li", { text: "— " + c }); }))),
      ui.section("Links", h("ul", { class: "cv__links" },
        h("li", {}, h("a", { class: "label-mono", href: "mailto:" + p.email, text: p.email })),
        d.links.map(function (l) { return h("li", {}, h("a", { class: "label-mono", href: l.href, target: "_blank", rel: "noopener noreferrer", text: l.label + " ↗" })); }))),
    ];
  });
})(window);
