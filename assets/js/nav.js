/* The hamburger menu button on phones.

   The menu is visible by default. The CSS only hides it on small screens,
   and this script is what shows it again when the button is pressed — so
   with JavaScript switched off the menu is still there. */

const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

/* Pages without the button (About, Log in, Register) do not have these
   elements, so check before using them. */
if (navToggle && navMenu) {
  navToggle.addEventListener("click", function () {
    // toggle() adds the class if it is missing, removes it if it is there,
    // and returns true when the class ended up on.
    const isOpen = navMenu.classList.toggle("open");

    // Tell screen readers whether the menu is now showing.
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Tapping a link should close the menu again on a phone.
  const navLinks = navMenu.querySelectorAll("a");

  for (const link of navLinks) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  }
}
