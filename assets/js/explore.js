/* Explore Mountains — filter the cards by difficulty.

   Every card has a data-difficulty attribute of "easy", "medium" or "hard",
   and every filter button has a data-filter attribute with the same values
   plus "all". Filtering is just comparing those two, so there is no list of
   mountains in here. Add a card to the HTML and it filters straight away. */

const filterButtons = document.querySelectorAll(".filter-button");
const mountainCards = document.querySelectorAll(".mountain-grid .card");
const countMessage = document.getElementById("filter-count");

/* Show the cards matching one difficulty and hide the rest.
   "all" is the special case that shows everything. */
function showMountains(difficulty) {
  let shownCount = 0;

  for (const card of mountainCards) {
    const matches = difficulty === "all" ||
                    card.getAttribute("data-difficulty") === difficulty;

    // Setting .hidden also takes the card out of the grid layout, so the
    // remaining cards close the gap instead of leaving a hole.
    card.hidden = !matches;

    if (matches) {
      shownCount = shownCount + 1;
    }
  }

  updateCount(shownCount, difficulty);
}

/* Keep the message under the filter row matching what is on screen. */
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

/* Highlight the button that was pressed and turn the others off. The class
   does the styling, aria-pressed tells a screen reader the same thing, and
   the two always have to be set together. */
function setActiveButton(activeButton) {
  for (const button of filterButtons) {
    const isActive = button === activeButton;

    if (isActive) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }

    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  }
}

/* `for ... of` hands us the button itself rather than a counter, so the
   click handler can just use `button`. */
for (const button of filterButtons) {
  button.addEventListener("click", function () {
    setActiveButton(button);
    showMountains(button.getAttribute("data-filter"));
  });
}
