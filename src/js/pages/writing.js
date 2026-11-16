/* writing.js — articles, filterable by topic and outlet (?category=&outlet=). */
(function (global) {
  "use strict";
  var Site = global.Site, h = Site.h, d = Site.data, ui = Site.ui;
  var outlets = ["all", "Medium", "Blogspot"];

  function readState() {
    var q = Site.params();
    var category = q.get("category");
    var outlet = q.get("outlet");
    return {
      category: d.articleCategories.some(function (c) { return c.id === category; }) ? category : undefined,
      outlet: outlet === "Medium" || outlet === "Blogspot" ? outlet : undefined,
    };
  }

  function label(id) {
    var c = d.articleCategories.filter(function (x) { return x.id === id; })[0];
    return c ? c.label : "";
  }

  function meta(a) {
    return h("p", { class: "featured-article__meta" }, a.outlet + " · ", h("time", { datetime: a.date, text: Site.articleDate(a.date) }));
  }

  Site.boot(function () {
    Site.setMeta({
      title: "Writing",
      description: "Technical writing by Sanjeeb Tiwary on machine learning, computer vision and Generative AI, published on Medium and Blogspot.",
    });

    var topicGroup = h("div", { class: "filters__group", role: "group", "aria-label": "Filter articles by topic" });
    var outletGroup = h("div", { class: "filters__group", role: "group", "aria-label": "Filter articles by publication" });
    var status = h("p", { class: "filters__status label-mono", "aria-live": "polite" });
    var clearSlot = h("div");
    var filterBar = h("section", { class: "filters filters--stacked" },
      h("div", { class: "filters__stack" }, topicGroup, outletGroup),
      h("div", { class: "filters__bar" }, status, clearSlot));
    var listHost = h("div");
    var wrapper = h("div", {}, filterBar, listHost);

    function draw() {
      var s = readState();
      var list = Site.filter.articles(d.articles, s.category, s.outlet);
      var featured = list[0];

      topicGroup.replaceChildren.apply(topicGroup, [h("span", { class: "filters__label", text: "Topic" })].concat([{ id: "all", label: "All topics" }].concat(d.articleCategories).map(function (c) {
        return ui.chip(Site.url.writing({ category: c.id, outlet: s.outlet }), c.label, Site.filter.articles(d.articles, c.id, s.outlet).length, (s.category || "all") === c.id, "topic-" + c.id);
      })));
      outletGroup.replaceChildren.apply(outletGroup, [h("span", { class: "filters__label", text: "Published on" })].concat(outlets.map(function (o) {
        return ui.chip(Site.url.writing({ category: s.category, outlet: o }), o === "all" ? "All publications" : o, Site.filter.articles(d.articles, s.category, o).length, (s.outlet || "all") === o, "outlet-" + o);
      })));
      status.textContent = Site.plural(list.length, "article");
      clearSlot.replaceChildren(s.category || s.outlet ? h("a", { class: "btn btn--ghost btn--sm", href: Site.link("writing.html"), "data-filter": "clear", text: "Clear filters" }) : "");

      var nodes = [];
      if (featured) {
        nodes.push(ui.section("Featured article", h("a", { class: "featured-article", href: featured.href, target: "_blank", rel: "noopener noreferrer" },
          h("img", { src: Site.art.hero, alt: "", width: 1600, height: 900, loading: "lazy", decoding: "async" }),
          h("div", {},
            meta(featured),
            h("p", { class: "featured-article__cat label-mono", text: label(featured.category) }),
            h("h2", { class: "featured-article__title", text: featured.title }),
            h("span", { class: "featured-article__cta" }, "Read article", Site.icon("arrow-up-right"))))));
        if (list.length > 1) {
          nodes.push(ui.section("Article archive", h("ul", { class: "archive" }, list.slice(1).map(function (a, i) {
            return h("li", {}, h("a", { class: "archive__item", href: a.href, target: "_blank", rel: "noopener noreferrer" },
              h("span", { class: "archive__num label-mono", text: String(i + 2).padStart(2, "0") }),
              h("div", { class: "archive__text" },
                h("p", { class: "archive__meta" }, a.outlet + " · ", h("time", { datetime: a.date, text: Site.articleDate(a.date) })),
                h("h2", { class: "archive__title", text: a.title }),
                h("p", { class: "archive__cat", text: label(a.category) })),
              (function () { var i2 = Site.icon("arrow-up-right"); i2.classList.add("archive__arrow"); return i2; })()));
          }))));
        }
      } else {
        nodes.push(ui.section("Articles", h("div", { class: "no-results" },
          h("h2", { text: "No articles match these filters." }),
          h("a", { class: "btn btn--outline", href: Site.link("writing.html"), "data-filter": "clear" }, "Show all articles", Site.icon("arrow-up-right")))));
      }
      var wanted = ["Medium", "Blogspot"];
      nodes.push(ui.section("Find me on", h("div", { class: "link-row" }, d.links.filter(function (l) { return wanted.indexOf(l.label) !== -1; }).map(function (l) {
        return ui.btn(l.href, l.label, { variant: "outline", size: "lg", external: true, icon: "arrow-up-right" });
      }))));
      listHost.replaceChildren.apply(listHost, nodes);
    }

    draw();
    Site.enhanceFilters(wrapper, draw);
    return [ui.pageHeader({ index: "06", eyebrow: "Writing", title: "Thoughts, explored.", intro: "Writing about machine learning, emerging technology, and the ideas behind the applications." }), wrapper];
  });
})(window);
