/* not-found.js — 404.html */
(function (global) {
  "use strict";
  var Site = global.Site;
  Site.boot(function () {
    Site.setMeta({ title: "Page not found", description: "The page you’re looking for doesn’t exist or has been moved.", noindex: true });
    return Site.notFound();
  });
})(window);
