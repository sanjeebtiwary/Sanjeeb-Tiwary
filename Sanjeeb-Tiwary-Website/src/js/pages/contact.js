/* contact.js */
(function (global) {
  "use strict";
  var Site = global.Site, h = Site.h, d = Site.data, ui = Site.ui;
  var tones = ["lilac", "mint", "sky", "blush"];


  // Opens the visitor's email app with the message pre-filled (no server needed).
  function contactForm() {
    var email = d.profile.email;
    var status = h("p", { class: "form__status", role: "status", hidden: true });

    function field(id, label, tag, attrs) {
      var control = h(tag, Object.assign({ class: "field__control" + (tag === "textarea" ? " field__control--area" : ""), id: id, name: id, "aria-describedby": id + "-error", "aria-invalid": "false", required: true }, attrs));
      return h("div", { class: "field" },
        h("label", { class: "field__label", for: id, text: label }),
        control,
        h("p", { class: "field__error", id: id + "-error" }));
    }

    var form = h("form", { class: "form contact-form", "aria-label": "Contact form" },
      field("name", "Your name", "input", { type: "text", autocomplete: "name" }),
      field("email", "Your email", "input", { type: "email", autocomplete: "email", inputmode: "email" }),
      field("message", "Message", "textarea", { rows: "6" }),
      status,
      h("div", { class: "form__actions" },
        h("button", { class: "btn btn--lg", type: "submit" }, Site.icon("mail"), "Send message"),
        h("p", { class: "form__hint", text: "This opens your email app with the message ready to send to " + email + "." })));

    Site.formValidation.attach(form, function (values) {
      var subject = "Portfolio enquiry from " + values.name;
      var body = values.message + "\n\n— " + values.name + " (" + values.email + ")";
      status.hidden = false;
      status.removeAttribute("data-state");
      status.textContent = "Opening your email app… if nothing happens, write to " + email + " directly.";
      global.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
    return form;
  }

  Site.boot(function () {
    var p = d.profile;
    Site.setMeta({
      title: "Contact",
      description: "Contact Sanjeeb Tiwary about machine learning, computer vision or Generative AI engineering roles and research collaborations.",
    });
    return [
      ui.pageHeader({ index: "07", eyebrow: "Contact", title: "Say hello.", intro: "Open to ML engineering roles, applied AI projects and research collaborations." }),
      ui.section("Email", [
        h("a", { class: "email-link", href: "mailto:" + p.email, text: p.email }),
        h("div", { class: "stack--mt" }, ui.btn("mailto:" + p.email + "?subject=Hello%20Sanjeeb", "Write an email", { size: "lg", iconBefore: "mail" })),
      ]),
      ui.section("Send a message", contactForm()),
      ui.section("Elsewhere", h("ul", { class: "elsewhere" }, d.links.map(function (l, i) {
        return h("li", { class: "tone-" + tones[i % 4] }, h("a", { href: l.href, target: "_blank", rel: "noopener noreferrer" }, h("span", { text: l.label }), Site.icon("arrow-up-right")));
      }))),
    ];
  });
})(window);
