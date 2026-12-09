import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// Login and signup forms
document.querySelectorAll("[data-demo-form]").forEach((form) => {
  const submitButton = form.querySelector("[data-demo-submit]");
  const status = form.querySelector("[data-form-status]");

  if (!submitButton || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    submitButton.disabled = true;
    status.textContent = "Please wait...";

    const email = form.querySelector("#email").value.trim();
    const password = form.querySelector("#password").value;

    try {
      if (form.dataset.formKind === "signup") {
        const name = form.querySelector("#name").value.trim();
        const confirmPassword = form.querySelector("#confirm-password").value;

        if (password !== confirmPassword) {
          status.textContent = "Passwords do not match.";
          return;
        }

        const userCredential =
          await createUserWithEmailAndPassword(auth, email, password);

        await updateProfile(userCredential.user, { displayName: name });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }

      status.textContent = "Success! Redirecting...";
      window.location.replace("shop.html");

    } catch (error) {
      console.error("Authentication error:", error);

      const messages = {
        "auth/email-already-in-use": "This email already has an account.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/weak-password": "Your password is too weak.",
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/network-request-failed": "Network error. Check your internet connection.",
        "auth/too-many-requests": "Too many attempts. Please try again later."
      };

      status.textContent =
        messages[error.code] || "Something went wrong. Please try again.";

    } finally {
      submitButton.disabled = false;
    }
  });
});

// Navigation based on authentication state
const loginLink = document.getElementById("loginLink");
const signupLink = document.getElementById("signupLink");
const shopLink = document.getElementById("shopLink");
const accountLink = document.getElementById("accountLink");
const logoutBtn = document.getElementById("logoutBtn");
const heroSignup = document.getElementById("heroSignup");
const heroLogin = document.getElementById("heroLogin");
const heroShop = document.getElementById("heroShop");

onAuthStateChanged(auth, (user) => {
  if (loginLink) loginLink.hidden = !!user;
  if (signupLink) signupLink.hidden = !!user;
  if (shopLink) shopLink.hidden = !user;
  if (accountLink) accountLink.hidden = !user;
  if (logoutBtn) logoutBtn.hidden = !user;

  if (heroSignup) heroSignup.hidden = !!user;
  if (heroLogin) heroLogin.hidden = !!user;
  if (heroShop) heroShop.hidden = !user;
});

// Logout
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      window.location.replace("index.html");
    } catch (error) {
      console.error("Logout error:", error);
      alert("Unable to log out. Please try again.");
    }
  });
}
