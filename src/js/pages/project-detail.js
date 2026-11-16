/* project-detail.js — project.html?slug=… */
(function (global) {
  "use strict";
  var Site = global.Site;

  Site.boot(function () {
    var slug = Site.params().get("slug") || "";
    var item = Site.find.project(slug);
    var reading = Object.prototype.hasOwnProperty.call(Site.data.readingDetails, slug) ? Site.data.readingDetails[slug] : null;
    if (!item || !reading) {
      return Site.unavailable("Project unavailable", "This project could not be found in Sanjeeb Tiwary’s portfolio.");
    }
    Site.setMeta({ title: item.title, description: item.summary, image: Site.art.project[slug] });
    var view = Object.assign({}, item, { source: item.link });
    return Site.readingPage("project", view, reading, Site.art.project[slug]);
  });
})(window);
