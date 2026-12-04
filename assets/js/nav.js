/* Mobile navigation toggle.
   The menu is open by default for anyone without JavaScript, because the CSS
   only hides it on small screens and this script is what reveals it again. */

const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("is-open");

    // Tell screen readers whether the menu is showing.
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Tapping a link should close the menu again on a phone.
  const navLinks = navMenu.querySelectorAll("a");

  for (const link of navLinks) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  }
}
