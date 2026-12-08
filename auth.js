document.querySelectorAll("[data-demo-form]").forEach((form) => {
  const submitButton = form.querySelector("[data-demo-submit]");
  const status = form.querySelector("[data-form-status]");

  if (!submitButton || !status) {
    return;
  }

  submitButton.addEventListener("click", () => {
    if (!form.reportValidity()) {
      return;
    }

    if (form.dataset.formKind === "signup") {
      const password = form.querySelector("#password");
      const confirmPassword = form.querySelector("#confirm-password");

      if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Passwords do not match.");
        confirmPassword.reportValidity();
        confirmPassword.setCustomValidity("");
        return;
      }

      status.textContent = "The sign-up form is valid, but account creation is not connected yet. No account was created or details saved.";
      return;
    }

    status.textContent = "Login is not connected to an authentication service yet.";
  });
});
