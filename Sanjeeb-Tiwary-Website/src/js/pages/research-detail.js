/* research-detail.js — research-item.html?slug=… */
(function (global) {
  "use strict";
  var Site = global.Site;

  function sourceLabel(type) {
    if (type === "Dataset") return "IEEE DataPort repository";
    if (type === "Research report") return "Original report PDF";
    return "Publisher record";
  }

  Site.boot(function () {
    var slug = Site.params().get("slug") || "";
    var item = Site.find.publication(slug);
    var reading = Object.prototype.hasOwnProperty.call(Site.data.readingDetails, slug) ? Site.data.readingDetails[slug] : null;
    if (!item || !reading) {
      return Site.unavailable("Research unavailable", "This research entry could not be found in Sanjeeb Tiwary’s portfolio.");
    }
    Site.setMeta({ title: item.title, description: item.topic, image: Site.art.research[slug] });
    var view = Object.assign({}, item, { summary: item.topic, source: { label: sourceLabel(item.type), href: Site.resolve(item.href) } });
    return Site.readingPage("research", view, reading, Site.art.research[slug]);
  });
})(window);
