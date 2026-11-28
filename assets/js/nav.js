/* Mobile navigation toggle.
   The menu is open by default for anyone without JavaScript, because the CSS
   only hides it on small screens and this script is what reveals it again. */

var navToggle = document.getElementById("nav-toggle");
var navMenu = document.getElementById("nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", function () {
    var isOpen = navMenu.classList.toggle("is-open");

    // Tell screen readers whether the menu is showing.
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Tapping a link should close the menu again on a phone.
  var navLinks = navMenu.querySelectorAll("a");

  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  }
}
