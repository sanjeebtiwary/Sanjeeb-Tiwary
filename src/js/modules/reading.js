/* reading.js — shared renderer for project and research detail pages. */
(function (global) {
  "use strict";
  var Site = global.Site, h = Site.h, ui = Site.ui;

  // Collapsible extracted-PDF text. The (large) transcript file is fetched only
  // the first time a reader opens one.
  function sourceText(key, source) {
    var holder = h("div");
    var details = h("details", { class: "source-text" },
      h("summary", { text: "Full extracted source text — " + source.label }), holder);
    var started = false;

    details.addEventListener("toggle", function () {
      if (!details.open || started) return;
      started = true;
      holder.replaceChildren(h("p", { class: "source-text__note", role: "status", text: "Loading source text…" }));
      Site.loadScript("src/js/data/transcripts.js").then(function () {
        var text = Site.data.transcripts && Site.data.transcripts[key];
        if (!text) throw new Error("Missing transcript " + key);
        holder.replaceChildren(
          h("p", { class: "source-text__note", text: "Original extracted text; mathematical symbols and layout may differ from the source PDF." }),
          h("pre", { class: "source-transcript", tabindex: "0", text: text }));
      }).catch(function () {
        started = false; // allow another attempt
        holder.replaceChildren(h("p", { class: "source-text__note", role: "alert", text: "The source text could not be loaded. Please try again." }));
      });
    });
    return details;
  }

  Site.readingPage = function readingPage(kind, item, reading, image) {
    var d = Site.data;
    var backHref = kind === "project" ? Site.link("projects.html") : Site.link("research.html");
    var backLabel = kind === "project" ? "projects" : "research";
    var related = reading.relatedResearch.map(Site.find.publication).filter(Boolean);

    var header = h("header", { class: "reading-header" },
      h("div", { class: "reading-header__inner" },
        ui.btn(backHref, "All " + backLabel, { variant: "ghost", size: "sm", className: "btn--bleed-left", iconBefore: "arrow-left" }),
        ui.workTags(item.tags),
        h("h1", { class: "reading-header__title", text: item.title }),
        h("p", { class: "reading-header__summary", text: item.summary }),
        h("div", { class: "reading-header__status" },
          h("span", { class: "state" }, Site.icon("book-open"), reading.status),
          h("span", { class: "date", text: reading.dateLabel })),
        reading.venue ? h("p", { class: "reading-header__venue", text: reading.venue }) : null,
        reading.authors ? h("p", { class: "reading-header__authors", text: reading.authors.join(" · ") }) : null,
        item.tech ? ui.tags(item.tech) : null),
      image ? h("figure", {},
        h("img", { src: image, alt: "Illustrative artwork for " + item.title, width: 1536, height: 1024, decoding: "async" }),
        h("figcaption", { text: "Illustrative artwork · not a project screenshot or experimental result" })) : null);

    // "On this page" navigation: the Hook Sidebar rail follows the section being read.
    var sidebar = Site.hookSidebar.create({
      label: "On this page",
      items: reading.sections.map(function (s) {
        return { label: s.title, href: "#section-" + s.id, id: "section-" + s.id };
      }).concat([{ label: "Sources & references", href: "#sources", id: "sources", icon: "file-text" }]),
    });
    document.addEventListener("sitemounted", sidebar.init, { once: true });
    var toc = h("aside", { class: "reading-toc" }, sidebar.el);

    var sections = reading.sections.map(function (s) {
      var prose = h("div", { class: "reading-prose" });
      prose.innerHTML = Site.renderMarkdown(s.body); // author-controlled content from data/reading.js
      return h("section", { class: "reading-section", id: "section-" + s.id }, h("h2", { text: s.title }), prose);
    });

    var relatedBlock = related.length ? h("section", { class: "reading-related" },
      h("h2", { text: "Related reading" }),
      h("ul", {}, related.map(function (p) {
        return h("li", {}, h("a", { href: Site.url.research(p.slug) }, h("span", { text: p.title }), Site.icon("arrow-right")));
      }))) : null;

    var docLinks = reading.sourceKeys.map(function (key) {
      var src = d.documentSources[key];
      return h("li", {}, h("a", { href: Site.resolve(src.href), target: "_blank", rel: "noopener noreferrer" }, Site.icon("file-text"), src.label, Site.icon("arrow-up-right")));
    });
    var sourcesBlock = h("section", { class: "reading-sources", id: "sources" },
      h("h2", { text: "Sources & references" }),
      h("ul", { class: "reading-sources__list" },
        item.source ? h("li", {}, ui.btn(Site.resolve(item.source.href), item.source.label, { variant: "outline", className: "btn--wrap", external: true, icon: "arrow-up-right" })) : null,
        docLinks),
      reading.sourceKeys.map(function (key) { return sourceText(key, d.documentSources[key]); }),
      h("div", { class: "reading-sources__back" }, ui.btn(backHref, "Back to " + backLabel, { variant: "outline", iconBefore: "arrow-left" })));

    var layout = h("div", { class: "reading-layout" }, toc, h("article", { class: "reading-article" }, sections, relatedBlock, sourcesBlock));
    return [header, layout];
  };

  Site.unavailable = function unavailable(title, text) {
    Site.setMeta({ title: title, description: text, noindex: true });
    return Site.notFound(text);
  };
})(window);
