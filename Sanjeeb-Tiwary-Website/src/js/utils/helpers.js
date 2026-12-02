/* helpers.js — DOM builder, icons, URLs, data lookups, SEO meta and script loader. */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var document = global.document;

  // ---------------------------------------------------------------------------
  // DOM builder. Text is always inserted with textContent, never innerHTML, so
  // content from the data files cannot inject markup.
  // ---------------------------------------------------------------------------
  function append(el, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) {
      child.forEach(function (c) { append(el, c); });
    } else if (child.nodeType) {
      el.appendChild(child);
    } else {
      el.appendChild(document.createTextNode(String(child)));
    }
  }

  Site.h = function h(tag, attrs) {
    var el = document.createElement(tag);
    var a = attrs || {};
    Object.keys(a).forEach(function (key) {
      var value = a[key];
      if (value === null || value === undefined || value === false) return;
      if (key === "class") el.className = value;
      else if (key === "text") el.textContent = value;
      else if (key === "html") el.innerHTML = value; // trusted, hard-coded markup only
      else if (key.slice(0, 2) === "on" && typeof value === "function") el.addEventListener(key.slice(2).toLowerCase(), value);
      else el.setAttribute(key, value === true ? "" : String(value));
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  };
  var h = Site.h;

  // ---------------------------------------------------------------------------
  // Icons (Lucide paths live in icons.js).
  // ---------------------------------------------------------------------------
  Site.icon = function icon(name, modifier) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("class", "icon" + (modifier ? " icon--" + modifier : ""));
    svg.innerHTML = (Site.iconPaths && Site.iconPaths[name]) || "";
    return svg;
  };

  // ---------------------------------------------------------------------------
  // URLs. Everything is relative so the site works from any folder or from file://.
  // index.html lives at the project root; every other page lives in /pages.
  // ---------------------------------------------------------------------------
  // Path to a page, correct from both the root and /pages.
  Site.link = function link(file) {
    if (/^index\.html$/.test(file)) return Site.root + file;
    return (Site.root ? "" : "pages/") + file;
  };

  // Path to a project file (image, PDF, script) given relative to the project root.
  Site.asset = function asset(path) {
    return Site.root + path;
  };

  // Like asset(), but leaves absolute URLs (https:, mailto:, #hash) untouched.
  Site.resolve = function resolve(href) {
    return /^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(href) ? href : Site.asset(href);
  };

  Site.query = function query(obj) {
    var parts = [];
    Object.keys(obj || {}).forEach(function (k) {
      var v = obj[k];
      if (v !== undefined && v !== null && v !== "" && v !== "all") parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(v));
    });
    return parts.length ? "?" + parts.join("&") : "";
  };

  Site.url = {
    project: function (slug) { return Site.link("project.html") + Site.query({ slug: slug }); },
    research: function (slug) { return Site.link("research-item.html") + Site.query({ slug: slug }); },
    projects: function (params) { return Site.link("projects.html") + Site.query(params); },
    researchList: function (params) { return Site.link("research.html") + Site.query(params); },
    writing: function (params) { return Site.link("writing.html") + Site.query(params); },
  };

  Site.params = function params() {
    return new URLSearchParams(global.location.search);
  };

  // ---------------------------------------------------------------------------
  // Data lookups and filters.
  // ---------------------------------------------------------------------------
  Site.find = {
    project: function (slug) {
      return Site.data.projects.filter(function (p) { return p.slug === slug; })[0];
    },
    publication: function (slug) {
      return Site.data.publications.filter(function (p) { return p.slug === slug; })[0];
    },
  };

  function all(v) { return !v || v === "all"; }

  Site.filter = {
    projects: function (list, category, tag) {
      return list.filter(function (p) {
        return (all(category) || p.categories.indexOf(category) !== -1) && (all(tag) || p.tags.indexOf(tag) !== -1);
      });
    },
    publications: function (list, tag) {
      return all(tag) ? list : list.filter(function (p) { return p.tags.indexOf(tag) !== -1; });
    },
    articles: function (list, category, outlet) {
      return list.filter(function (a) {
        return (all(category) || a.category === category) && (all(outlet) || a.outlet === outlet);
      });
    },
  };

  Site.categoryLabel = function categoryLabel(id) {
    var c = Site.data.categories.filter(function (x) { return x.id === id; })[0];
    return c ? c.label : "";
  };

  Site.articleDate = function articleDate(date) {
    return new Date(date + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  };

  Site.plural = function plural(n, word, pluralWord) {
    return n + " " + (n === 1 ? word : pluralWord || word + "s");
  };

  // Lower-cases only the first letter so acronyms such as "AI" stay intact.
  Site.lowerFirst = function lowerFirst(text) {
    return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
  };

  // ---------------------------------------------------------------------------
  // SEO / social meta for the current page.
  // ---------------------------------------------------------------------------
  function setMetaTag(attr, key, content) {
    var el = document.head.querySelector("meta[" + attr + '="' + key + '"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  Site.setMeta = function setMeta(opts) {
    var full = opts.full ? opts.title : opts.title + " — " + Site.data.profile.name;
    document.title = full;
    setMetaTag("name", "description", opts.description);
    setMetaTag("property", "og:title", full);
    setMetaTag("property", "og:description", opts.description);
    setMetaTag("property", "og:type", "website");
    setMetaTag("name", "twitter:card", "summary");
    if (opts.image) {
      setMetaTag("property", "og:image", opts.image);
      setMetaTag("name", "twitter:image", opts.image);
    }
    if (opts.noindex) setMetaTag("name", "robots", "noindex");
  };

  Site.addJsonLd = function addJsonLd(data) {
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  };

  // ---------------------------------------------------------------------------
  // Lazy script loader (works from file://, unlike ES-module imports).
  // ---------------------------------------------------------------------------
  var loading = {};
  Site.loadScript = function loadScript(src) {
    if (loading[src]) return loading[src];
    loading[src] = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = Site.asset(src);
      s.async = true;
      s.onload = resolve;
      s.onerror = function () { delete loading[src]; reject(new Error("Could not load " + src)); };
      document.head.appendChild(s);
    });
    return loading[src];
  };

  // ---------------------------------------------------------------------------
  // Media-query helpers that degrade quietly where matchMedia is missing.
  // ---------------------------------------------------------------------------
  Site.media = function media(query) {
    return global.matchMedia ? global.matchMedia(query) : { matches: false, addEventListener: function () {} };
  };
  Site.listen = function listen(mq, fn) {
    if (mq.addEventListener) mq.addEventListener("change", fn);
    else if (mq.addListener) mq.addListener(fn);
  };
  Site.reducedMotion = function reducedMotion() {
    return Site.media("(prefers-reduced-motion: reduce)").matches;
  };
})(window);
