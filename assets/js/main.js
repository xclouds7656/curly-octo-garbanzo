document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("[data-contact-form]");
  if (!form) {
    return;
  }

  const feedbackEl = form.querySelector("[data-form-feedback]");
  const fields = Array.from(form.querySelectorAll("[data-validate]"));

  const validators = {
    name: (value) => (value.trim() ? "" : "Please enter your full name."),
    email: (value) => {
      if (!value.trim()) {
        return "Please share an email address we can reach you at.";
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      return emailPattern.test(value.trim())
        ? ""
        : "That email address doesn't look quite right.";
    },
    message: (value) =>
      value.trim().length >= 12
        ? ""
        : "Tell us a little more about your project (at least 12 characters).",
  };

  const setFieldError = (input, message) => {
    const errorEl = form.querySelector(`[data-error-for="${input.name}"]`);

    if (!errorEl) {
      return;
    }

    if (message) {
      errorEl.textContent = message;
      input.setAttribute("aria-invalid", "true");
    } else {
      errorEl.textContent = "";
      input.setAttribute("aria-invalid", "false");
    }
  };

  const validateField = (input) => {
    const validator = validators[input.name];
    if (!validator) {
      setFieldError(input, "");
      return true;
    }

    const message = validator(input.value || "");
    setFieldError(input, message);
    return !message;
  };

  form.addEventListener("input", (event) => {
    if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)) {
      return;
    }

    if (!event.target.matches("[data-validate]")) {
      return;
    }

    validateField(event.target);
    if (feedbackEl) {
      feedbackEl.classList.remove("is-visible", "is-error", "is-success");
    }
  });

  form.addEventListener("blur", (event) => {
    if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)) {
      return;
    }

    if (!event.target.matches("[data-validate]")) {
      return;
    }

    validateField(event.target);
  }, true);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isFormValid = true;
    fields.forEach((input) => {
      const fieldValid = validateField(input);
      if (!fieldValid) {
        isFormValid = false;
      }
    });

    if (!feedbackEl) {
      return;
    }

    feedbackEl.classList.add("is-visible");

    if (isFormValid) {
      feedbackEl.textContent = "Thank you! A strategist will reach out within one business day.";
      feedbackEl.classList.remove("is-error");
      feedbackEl.classList.add("is-success");
      form.reset();
      if (fields[0]) {
        fields[0].focus();
      }
    } else {
      feedbackEl.textContent = "Please fix the highlighted fields before submitting.";
      feedbackEl.classList.remove("is-success");
      feedbackEl.classList.add("is-error");

      const firstInvalid = fields.find((input) => input.getAttribute("aria-invalid") === "true");
      if (firstInvalid) {
        firstInvalid.focus();
      }
    }
  });
});
