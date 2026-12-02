/* form-validation.js — accessible client-side validation for the contact form. */
(function (global) {
  "use strict";

  var Site = (global.Site = global.Site || {});
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Each rule returns an error message, or "" when the value is fine.
  var rules = {
    name: function (v) { return v.trim().length < 2 ? "Please enter your name." : ""; },
    email: function (v) { return !v.trim() ? "Please enter your email address." : EMAIL.test(v.trim()) ? "" : "That email address doesn’t look right."; },
    message: function (v) { return v.trim().length < 10 ? "Please write at least a short sentence (10 characters)." : ""; },
  };

  function showError(field, message) {
    var control = field.querySelector("[name]");
    var error = field.querySelector(".field__error");
    control.setAttribute("aria-invalid", message ? "true" : "false");
    error.textContent = message;
  }

  // Validates every field; focuses the first invalid one. Returns true when all pass.
  function validate(form) {
    var firstInvalid = null;
    Array.prototype.forEach.call(form.querySelectorAll(".field"), function (field) {
      var control = field.querySelector("[name]");
      var rule = rules[control.name];
      var message = rule ? rule(control.value) : "";
      showError(field, message);
      if (message && !firstInvalid) firstInvalid = control;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  // Wires up a form: validate on submit, re-check a field once it has been touched,
  // and hand the clean values to onValid(values).
  function attach(form, onValid) {
    form.setAttribute("novalidate", "");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (validate(form)) {
        onValid({ name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), message: form.elements.message.value.trim() });
      }
    });
    form.addEventListener("blur", function (e) {
      var control = e.target;
      if (!control.name || !rules[control.name] || !control.value) return;
      showError(control.closest(".field"), rules[control.name](control.value));
    }, true);
    form.addEventListener("input", function (e) {
      var control = e.target;
      if (control.getAttribute && control.getAttribute("aria-invalid") === "true") showError(control.closest(".field"), rules[control.name](control.value));
    });
  }

  Site.formValidation = { attach: attach, validate: validate, rules: rules };
})(window);
