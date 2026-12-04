/* Show / hide the password on the login and register forms. */

const toggleButton = document.getElementById("toggle-password");
const passwordInput = document.getElementById("password");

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
