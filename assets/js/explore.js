/* Explore Mountains — filter the cards by difficulty.

   Every card already carries a data-difficulty attribute of "easy", "medium"
   or "hard", and every filter button carries a data-filter attribute with the
   same values plus "all". Filtering is just comparing the two, so no list of
   mountains has to be repeated here in JavaScript. Add a card to the HTML and
   it is filterable straight away. */

const filterButtons = document.querySelectorAll(".filter__button");
const mountainCards = document.querySelectorAll(".mountain-card");
const countMessage = document.getElementById("filter-count");

/* Show the cards matching one difficulty, and hide the rest.
   "all" is the special case that shows everything. */
function showMountains(difficulty) {
  let shownCount = 0;

  for (const card of mountainCards) {
    const matches = difficulty === "all" ||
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

  const word = shownCount === 1 ? "mountain" : "mountains";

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
  for (const button of filterButtons) {
    const isActive = button === activeButton;

    if (isActive) {
      button.classList.add("is-active");
    } else {
      button.classList.remove("is-active");
    }

    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  }
}

/* `for ... of` gives us the button itself instead of a counter, so the click
   handler can just use `button` — no need for `this`. */
for (const button of filterButtons) {
  button.addEventListener("click", function () {
    setActiveButton(button);
    showMountains(button.getAttribute("data-filter"));
  });
}
