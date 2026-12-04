/* Hiking Destinations — the image slider.

   How it works: all four slides sit side by side in one long strip
   (.slider-track), and the script slides that whole strip sideways. Showing
   slide 3 means moving the strip left by 300% of the window's width.

   There is no list of destinations in here. The script counts the slides it
   finds in the HTML, so adding a fifth slide to the page is all it takes —
   no JavaScript to change. */

const track = document.getElementById("slider-track");
const slides = document.querySelectorAll(".slide");
const prevButton = document.getElementById("slider-prev");
const nextButton = document.getElementById("slider-next");
const dots = document.querySelectorAll(".slider-dot");
const statusMessage = document.getElementById("slider-status");
const slider = document.getElementById("slider");

/* Which slide is showing. Starts at 0, because the first slide is slides[0].
   This is `let`, not `const`, because it changes on every move. */
let currentSlide = 0;

/* Show the slide at `index`. Going past either end wraps around, so Next on
   the last slide goes back to the first. */
function showSlide(index) {
  if (index < 0) {
    currentSlide = slides.length - 1;
  } else if (index > slides.length - 1) {
    currentSlide = 0;
  } else {
    currentSlide = index;
  }

  // Each slide is 100% wide, so slide 2 sits at -200%. The CSS transition
  // on .slider-track is what makes this move smoothly instead of jumping.
  track.style.transform = "translateX(-" + currentSlide * 100 + "%)";

  hideOffscreenSlides();
  markCurrentDot();
  announceSlide();
}

/* The slides you cannot see are still in the page, so a screen reader would
   read all four destinations one after another. aria-hidden on the hidden
   ones keeps what is read out in step with what is on screen. */
function hideOffscreenSlides() {
  for (let i = 0; i < slides.length; i++) {
    if (i === currentSlide) {
      slides[i].removeAttribute("aria-hidden");
    } else {
      slides[i].setAttribute("aria-hidden", "true");
    }
  }
}

/* Highlight the current dot and turn the others off. The class does the
   styling, aria-current tells a screen reader the same thing, and the two
   always have to be set together. */
function markCurrentDot() {
  for (let i = 0; i < dots.length; i++) {
    if (i === currentSlide) {
      dots[i].classList.add("active");
      dots[i].setAttribute("aria-current", "true");
    } else {
      dots[i].classList.remove("active");
      dots[i].removeAttribute("aria-current");
    }
  }
}

/* Write the hidden status line, e.g. "Slide 2 of 4: Theth, Albania." The
   names are read out of the slide itself rather than kept in a list up here,
   so they can never disagree with what is on screen. */
function announceSlide() {
  const slide = slides[currentSlide];
  const name = slide.querySelector(".slide-name").textContent.trim();
  const place = slide.querySelector(".slide-location").textContent.trim();

  statusMessage.textContent = "Slide " + (currentSlide + 1) + " of " +
    slides.length + ": " + name + ", " + place + ".";
}

/* Each dot jumps straight to one slide. Which one is in its data-slide
   attribute, which arrives as text, so Number() turns "2" into 2.

   `for ... of` hands us the dot itself rather than a counter, so the click
   handler can just use `dot`. */
for (const dot of dots) {
  dot.addEventListener("click", function () {
    showSlide(Number(dot.getAttribute("data-slide")));
  });
}

prevButton.addEventListener("click", function () {
  showSlide(currentSlide - 1);
});

nextButton.addEventListener("click", function () {
  showSlide(currentSlide + 1);
});

/* Left and right arrow keys, for moving through the slider from the
   keyboard. The listener is on the slider rather than the whole document, so
   the arrow keys only take over while the focus is inside it — pressing
   right arrow further down the page still scrolls normally. */
slider.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") {
    event.preventDefault();   // stop the key scrolling the page sideways too
    showSlide(currentSlide - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showSlide(currentSlide + 1);
  }
});

/* Run once when the page loads, so slide 1 starts out correctly set up. */
showSlide(0);
