/* The Show / Hide button next to the password box on the login and register
   pages. Switching the input's type between "password" and "text" is what
   reveals or hides the characters. */

const toggleButton = document.getElementById("toggle-password");
const passwordInput = document.getElementById("password");

/* Only the login and register pages have these, so check before using them. */
if (toggleButton && passwordInput) {
  toggleButton.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      toggleButton.textContent = "Hide";
    } else {
      passwordInput.type = "password";
      toggleButton.textContent = "Show";
    }
  });
}
