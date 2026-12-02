/* constants.js — site-wide constants: folder depth, navigation items, artwork paths. */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var document = global.document;


  // Folder depth of the current page, set on <html data-root="">:
  // "" for index.html at the project root, "../" for the files inside /pages.
  Site.root = document.documentElement.getAttribute("data-root") || "";

  Site.nav = [
    { id: "home", href: "index.html", label: "Home" },
    { id: "about", href: "about.html", label: "About" },
    { id: "experience", href: "experience.html", label: "Experience" },
    { id: "projects", href: "projects.html", label: "Projects" },
    { id: "research", href: "research.html", label: "Research" },
    { id: "writing", href: "writing.html", label: "Writing" },
    { id: "contact", href: "contact.html", label: "Contact" },
    { id: "cv", href: "cv.html", label: "CV" },
  ];

  // ---------------------------------------------------------------------------
  // Artwork (decorative, kept apart from the profile facts).
  // ---------------------------------------------------------------------------
  var A = Site.root + "assets/images/art/";
  Site.art = {
    hero: A + "pastel-hero.jpg",
    darkHero: A + "night-studio.jpg",
    project: {
      "law-llm": A + "pastel-law.jpg",
      "geospatial-segmentation": A + "pastel-geospatial.jpg",
      "nhai-asset-detection": A + "highway-survey.jpg",
      "varanasi-smart-city": A + "pastel-varanasi.jpg",
      "brain-stroke-prediction": A + "pastel-brain.jpg",
      "algae-growth": A + "pastel-algae.jpg",
      "crowd-datasets": A + "pastel-crowd.jpg",
      "agentops-intelligence": A + "agent-governance.jpg",
      "law-enforcement-documents": A + "legal-documents.jpg",
      "camera-crowd-management": A + "camera-concourse.jpg",
      "household-asset-management": A + "household-inventory.jpg",
    },
    research: {
      "stroke-comparative-analysis": A + "stroke-laboratory.jpg",
      "heart-disease-stroke": A + "pastel-brain.jpg",
      "algae-growth-paper": A + "pastel-algae.jpg",
      "abnormal-high-density-crowds": A + "pastel-crowd.jpg",
      "queue-waiting-time": A + "queue-lanes.jpg",
      "crowd-analysis": A + "camera-concourse.jpg",
      "queue-analysis": A + "queue-lanes.jpg",
    },
    // Banner artwork per page, keyed by the index shown in the page header.
    page: {
      "02": A + "about-banner.jpg",
      "03": A + "Experience-banner.jpg",
      "04": A + "agent-governance.jpg",
      "05": A + "stroke-laboratory.jpg",
      "06": A + "legal-documents.jpg",
      "07": A + "pastel-varanasi.jpg",
      "08": A + "pastel-algae.jpg",
    },
  };
})(window);
