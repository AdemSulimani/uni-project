/* Hiking Destinations — the image slider.

   How it works, in one sentence: all four slides sit side by side in a strip
   (.slider__track) and the script slides the whole strip sideways, so showing
   slide 3 means moving the strip left by 300% of its own window.

   Nothing about the destinations is repeated in here. The script counts the
   slides it finds in the HTML, so adding a fifth one to the page is enough to
   make it work — no JavaScript to edit. */

var track = document.getElementById("slider-track");
var slides = document.querySelectorAll(".slide");
var prevButton = document.getElementById("slider-prev");
var nextButton = document.getElementById("slider-next");

/* Which slide is showing. Counts from 0, like the array of slides. */
var currentSlide = 0;

/* Move the strip so that `index` is the slide in the window.
   Anything outside the range wraps around, so Next on the last slide goes
   back to the first and Previous on the first jumps to the last. */
function showSlide(index) {
  if (index < 0) {
    index = slides.length - 1;
  } else if (index > slides.length - 1) {
    index = 0;
  }

  currentSlide = index;

  // One slide is 100% of the window, so slide 2 sits at -200%. The CSS
  // transition on .slider__track is what makes the move smooth.
  track.style.transform = "translateX(-" + currentSlide * 100 + "%)";

  hideOffscreenSlides();
}

/* The three slides outside the window are still in the page, so a screen
   reader would otherwise read all four destinations one after another.
   aria-hidden on the ones that are out of sight keeps what is announced in
   step with what is visible. */
function hideOffscreenSlides() {
  for (var i = 0; i < slides.length; i++) {
    if (i === currentSlide) {
      slides[i].removeAttribute("aria-hidden");
    } else {
      slides[i].setAttribute("aria-hidden", "true");
    }
  }
}

prevButton.addEventListener("click", function () {
  showSlide(currentSlide - 1);
});

nextButton.addEventListener("click", function () {
  showSlide(currentSlide + 1);
});

/* Run once on load, so slide 1 starts out as the only one announced. */
showSlide(0);
