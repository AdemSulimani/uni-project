/* Explore Mountains — filter the cards by difficulty.

   Every card already carries a data-difficulty attribute of "easy", "medium"
   or "hard", and every filter button carries a data-filter attribute with the
   same values plus "all". Filtering is just comparing the two, so no list of
   mountains has to be repeated here in JavaScript. Add a card to the HTML and
   it is filterable straight away. */

var filterButtons = document.querySelectorAll(".filter__button");
var mountainCards = document.querySelectorAll(".mountain-card");
var countMessage = document.getElementById("filter-count");

/* Show the cards matching one difficulty, and hide the rest.
   "all" is the special case that shows everything. */
function showMountains(difficulty) {
  var shownCount = 0;

  for (var i = 0; i < mountainCards.length; i++) {
    var card = mountainCards[i];
    var matches = difficulty === "all" ||
                  card.getAttribute("data-difficulty") === difficulty;

    // The hidden property also removes the card from the grid layout,
    // so the remaining cards close the gap instead of leaving a hole.
    card.hidden = !matches;

    if (matches) {
      shownCount = shownCount + 1;
    }
  }

  updateCount(shownCount, difficulty);
}

/* Keep the message under the filter row honest about what is on screen. */
function updateCount(shownCount, difficulty) {
  if (!countMessage) {
    return;
  }

  var word = shownCount === 1 ? "mountain" : "mountains";

  if (shownCount === 0) {
    countMessage.textContent = "No mountains match that difficulty yet.";
  } else if (difficulty === "all") {
    countMessage.textContent = "Showing all " + shownCount + " " + word + ".";
  } else {
    countMessage.textContent =
      "Showing " + shownCount + " " + difficulty + " " + word + ".";
  }
}

/* Only one filter is on at a time, so turn the others off.
   The class drives the styling and aria-pressed tells a screen reader the
   same thing — the two must always be set together. */
function setActiveButton(activeButton) {
  for (var i = 0; i < filterButtons.length; i++) {
    var isActive = filterButtons[i] === activeButton;

    if (isActive) {
      filterButtons[i].classList.add("is-active");
    } else {
      filterButtons[i].classList.remove("is-active");
    }

    filterButtons[i].setAttribute("aria-pressed", isActive ? "true" : "false");
  }
}

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    // "this" is the button that was clicked.
    setActiveButton(this);
    showMountains(this.getAttribute("data-filter"));
  });
}
