/* markdown.js — Markdown + KaTeX rendering for the reading pages. */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var document = global.document;


  // ---------------------------------------------------------------------------
  // Markdown + KaTeX for the reading pages.
  // Math is lifted out before markdown runs so "_" and "*" inside formulas are
  // never mangled, then rendered with KaTeX and put back.
  // ---------------------------------------------------------------------------
  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderTex(tex, display) {
    if (global.katex) {
      try {
        return global.katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: "ignore" });
      } catch (e) { /* fall through to plain text */ }
    }
    return "<code>" + escapeHtml(tex) + "</code>";
  }

  Site.renderMarkdown = function renderMarkdown(source) {
    var math = [];
    var text = String(source)
      .replace(/\$\$([\s\S]+?)\$\$/g, function (_, tex) {
        math.push({ tex: tex.trim(), display: true });
        return "@@MATH" + (math.length - 1) + "@@";
      })
      .replace(/(^|[^\w\\$])\$([^\s$](?:[^$\n]*[^\s$])?)\$(?![\w$])/g, function (_, lead, tex) {
        math.push({ tex: tex, display: false });
        return lead + "@@MATH" + (math.length - 1) + "@@";
      });

    var html;
    if (global.marked && typeof global.marked.parse === "function") {
      html = global.marked.parse(text, { gfm: true, breaks: false });
    } else {
      html = text.split(/\n{2,}/).map(function (p) { return "<p>" + escapeHtml(p) + "</p>"; }).join("");
    }

    html = html
      .replace(/<p>\s*@@MATH(\d+)@@\s*<\/p>/g, function (_, i) {
        return '<div class="math-block">' + renderTex(math[i].tex, true) + "</div>";
      })
      .replace(/@@MATH(\d+)@@/g, function (_, i) {
        return renderTex(math[i].tex, math[i].display);
      })
      .replace(/<table>/g, '<div class="table-scroll" role="region" aria-label="Scrollable table" tabindex="0"><table>')
      .replace(/<\/table>/g, "</table></div>")
      .replace(/<a href="(https?:[^"]*)"/g, '<a target="_blank" rel="noopener noreferrer" href="$1"');
    return html;
  };
})(window);
