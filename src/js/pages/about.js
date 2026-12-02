/* about.js */
(function (global) {
  "use strict";
  var Site = global.Site, h = Site.h, d = Site.data, ui = Site.ui;

  var principles = [
    [
      "Grounded outputs",
      "LLM answers should be traceable to retrieved context, not guesses.",
      "lavender"
    ],
    [
      "Evaluate first",
      "Models are judged on measured results before they reach users.",
      "sage"
    ],
    [
      "Ship as services",
      "Models become useful when wrapped in reliable, documented APIs.",
      "peach"
    ],
    [
      "Honest data",
      "Careful preprocessing and evaluation over headline metrics.",
      "ice-blue"
    ],
    [
      "Intelligent systems",
      "Building machine learning and deep learning systems that solve real-world problems.",
      "rose"
    ],
    [
      "Computer vision",
      "Transforming visual data into actionable intelligence through detection and recognition.",
      "butter"
    ],
    [
      "Generative AI",
      "Developing LLM-powered applications, RAG pipelines, and intelligent AI agents.",
      "aqua"
    ],
    [
      "Production-ready AI",
      "Deploying scalable AI solutions through APIs, Docker, and cloud infrastructure.",
      "periwinkle"
    ]
  ];
  Site.boot(function () {
    var p = d.profile;
    Site.setMeta({
      title: "About",
      description: "Background, technical interests and engineering approach of Sanjeeb Tiwary, ML engineer in computer vision and Generative AI.",
      image: Site.resolve(p.photoUrl),
    });

    return [
      ui.pageHeader({ index: "02", eyebrow: "About", title: "A little about me.", pattern: "glow", intro: p.headline }),
      ui.section("Biography", h("div", { class: "bio" },
        ui.photo({ className: "avatar avatar--portrait", alt: p.name, width: 500, height: 625, lazy: true }),
        h("div", { class: "bio__text" },
          h("p", { text: "I studied Computer Science and Engineering at KIIT University after a diploma in Electronics and Telecommunication, and joined Technowell Enterprise Services in 2024 — first as a Scientific Researcher intern, then as a Geospatial Data Engineer, and later as a Data Science Specialist." }),
          // Only the first letter is lower-cased so "AI" is not turned into "ai".
          h("p", { text: "My work focuses on " + Site.lowerFirst(p.focus) }),
          h("p", { text: "Alongside industry work, I have published peer-reviewed research on stroke prediction and algae growth, and released public datasets on crowd and queue analysis." })))),
      ui.section("Engineering principles", h("dl", { class: "principles" }, principles.map(function (x) {
        return h("div", { class: "principles__item tone-" + x[2] }, h("dt", { text: x[0] }), h("dd", { text: x[1] }));
      }))),
      ui.section("Selected publications", h("ul", { class: "plain-list" }, d.publications.slice(0, 3).map(function (pub) {
        return h("li", {}, h("a", { href: Site.resolve(pub.href), target: "_blank", rel: "noopener noreferrer", text: pub.title }), " ", h("span", { class: "label-mono muted", text: "(" + pub.year + ")" }));
      }))),
      ui.section("Certifications", h("ul", { class: "plain-list plain-list--dash" }, d.certifications.map(function (c) { return h("li", { text: "— " + c }); }))),
      ui.section("Full record", ui.btn(Site.link("cv.html"), "View full CV", { size: "lg", icon: "arrow-up-right" })),
    ];
  });
})(window);
