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
var dots = document.querySelectorAll(".slider__dot");
var statusMessage = document.getElementById("slider-status");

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
  markCurrentDot();
  announceSlide();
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

/* Only one dot is current at a time, so turn the others off. The class
   drives the styling and aria-current tells a screen reader the same
   thing — the two must always be set together. */
function markCurrentDot() {
  for (var i = 0; i < dots.length; i++) {
    if (i === currentSlide) {
      dots[i].classList.add("is-active");
      dots[i].setAttribute("aria-current", "true");
    } else {
      dots[i].classList.remove("is-active");
      dots[i].removeAttribute("aria-current");
    }
  }
}

/* Fill in the hidden status line, e.g. "Slide 2 of 4: Theth, Albania."
   The names come out of the slide itself rather than a list up here, so
   they can never drift apart from what is on screen. */
function announceSlide() {
  var slide = slides[currentSlide];
  var name = slide.querySelector(".slide__name").textContent.trim();
  var place = slide.querySelector(".slide__location").textContent.trim();

  statusMessage.textContent = "Slide " + (currentSlide + 1) + " of " +
    slides.length + ": " + name + ", " + place + ".";
}

/* Each dot jumps straight to one slide. data-slide holds which, and it
   arrives as text, so Number() turns "2" into 2 before it is used. */
for (var i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function () {
    // "this" is the dot that was clicked.
    showSlide(Number(this.getAttribute("data-slide")));
  });
}

prevButton.addEventListener("click", function () {
  showSlide(currentSlide - 1);
});

nextButton.addEventListener("click", function () {
  showSlide(currentSlide + 1);
});

/* Left and right arrow keys, for anyone moving through the slider from the
   keyboard. The listener is on the slider rather than the whole document so
   the keys only take over while the focus is actually inside it — pressing
   right arrow further down the page still belongs to the browser.

   preventDefault stops the key from also scrolling the page sideways. */
var slider = document.getElementById("slider");

slider.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showSlide(currentSlide - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showSlide(currentSlide + 1);
  }
});

/* Run once on load, so slide 1 starts out as the only one announced. */
showSlide(0);
