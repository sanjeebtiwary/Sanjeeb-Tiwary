/* home.js */
(function (global) {
  "use strict";
  var Site = global.Site, h = Site.h, d = Site.data, ui = Site.ui;

  var areas = [
    { group: "Machine Learning", icon: "brain-circuit", tone: "lilac" },
    { group: "Computer Vision", icon: "scan-eye", tone: "mint" },
    { group: "Generative AI & NLP", icon: "sparkles", tone: "blush" },
    { group: "Backend & MLOps", icon: "code-xml", tone: "sky" },
  ];

  function arrowIcon() {
    var icon = Site.icon("arrow-up-right");
    icon.classList.add("work-card__arrow");
    return icon;
  }

  Site.boot(function () {
    var p = d.profile;
    Site.setMeta({
      title: "Machine Learning Engineer | Computer Vision | Generative AI",
      description: "Portfolio of Sanjeeb Tiwary, Machine Learning Engineer building computer vision, RAG and Generative AI systems with Python, PyTorch and FastAPI.",
      image: Site.resolve(p.photoUrl),
    });
    Site.addJsonLd({
      "@context": "https://schema.org",
      "@type": "Person",
      name: p.name,
      jobTitle: p.headline,
      email: "mailto:" + p.email,
      sameAs: d.links.map(function (l) { return l.href; }),
    });

    var featured = d.projects.slice(0, 4);
    var pub = d.publications[0];

    var hero = h("section", { class: "home-cover" },
      h("img", { class: "home-cover__img home-cover__img--light", src: Site.art.hero, alt: "", width: 1600, height: 900, fetchpriority: "high", decoding: "async" }),
      h("img", { class: "home-cover__img home-cover__img--dark", src: Site.art.darkHero, alt: "", width: 1600, height: 912, decoding: "async" }),
      h("div", { class: "home-cover__inner" },
        h("div", { class: "home-cover__copy fade-up" },
          h("div", { class: "home-cover__who" },
            h("p", {}, "Machine Learning Engineer", h("small", { text: p.location }))),
          h("h1", { class: "home-cover__title" }, "Sanjeeb", h("br"), "Tiwary", h("span", { text: "." })),
          h("p", { class: "home-cover__lead", text: "Computer Vision & Generative AI" }),
          h("p", { class: "home-cover__focus", text: p.focus }),
          h("div", { class: "home-cover__actions" },
            ui.glowBtn(Site.link("projects.html"), "Explore my work"),
            ui.btn(Site.link("cv.html"), "View CV", { variant: "outline", size: "lg", icon: "arrow-right" })))));

    var work = h("section", { class: "block", id: "selected-work", style: "scroll-margin-top:6rem" },
      h("div", { class: "block__head" },
        h("div", {}, h("p", { class: "block__eyebrow label-mono", text: "01 / Selected work" }), h("h2", { class: "block__title", text: "Ideas into applications." })),
        ui.btn(Site.link("projects.html"), "All projects", { variant: "outline", icon: "arrow-up-right" })),
      h("ul", { class: "work-grid" }, featured.map(function (proj, i) {
        return h("li", {},
          h("a", { class: "work-card", href: Site.url.project(proj.slug) },
            ui.coverImg(Site.art.project[proj.slug], "Illustrative artwork for " + proj.title, 1536, 1024),
            h("div", { class: "work-card__row" },
              h("span", { class: "work-card__num label-mono", text: "0" + (i + 1) }),
              h("div", { class: "work-card__text" },
                h("h3", { class: "work-card__title", text: proj.title }),
                h("p", { class: "work-card__summary", text: proj.summary }),
                ui.tags(proj.tech.slice(0, 3))),
              arrowIcon()),
            h("span", { class: "work-card__more" }, "Read more", Site.icon("arrow-right"))));
      })));

    var toolkit = h("section", { class: "toolkit pattern-glow" },
      h("div", { class: "block" },
        h("div", { style: "margin-bottom:2rem" },
          h("p", { class: "block__eyebrow label-mono", text: "02 / My toolkit" }),
          h("h2", { class: "block__title", text: "A few things I work with." })),
        h("ul", { class: "toolkit__grid" }, areas.map(function (a) {
          var skill = d.skills.filter(function (s) { return s.group === a.group; })[0];
          if (!skill) return null;
          return h("li", { class: "toolkit__tile tone-" + a.tone },
            Site.icon(a.icon, "lg"),
            h("h3", { text: skill.group }),
            h("p", { text: skill.items.slice(0, 5).join(" · ") }));
        }))));

    var teaserBlock = pub ? h("section", { class: "research-teaser" },
      h("img", { src: Site.art.project["brain-stroke-prediction"], alt: "Brain-stroke prediction research illustration", width: 1200, height: 800, loading: "lazy", decoding: "async" }),
      h("div", {},
        h("p", { class: "label-mono muted", text: "03 / Beyond the code" }),
        h("h2", { class: "block__title", style: "margin-top:1rem", text: "Research with real-world questions." }),
        h("p", { class: "research-teaser__type label-mono", text: pub.type + " · " + pub.year }),
        h("a", { class: "research-teaser__link", href: Site.url.research(pub.slug) }, pub.title + " ↗"),
        ui.btn(Site.url.research(pub.slug), "Read more", { variant: "outline", icon: "arrow-up-right" }))) : null;

    var teaser = teaserBlock ? h("div", { class: "pattern-aurora pattern-aurora--soft" }, teaserBlock) : null;
    var workWrap = h("div", { class: "pattern-grid" }, work);

    return [hero, ui.banner(["Machine Learning", "Computer Vision", "Generative AI", "RAG Systems", "MLOps", "Python", "PyTorch", "FastAPI"]), workWrap, toolkit, teaser];
  });
})(window);
