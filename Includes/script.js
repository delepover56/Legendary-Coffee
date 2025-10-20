// Slider for SECTION 4 Starts here
const slider = document.querySelector(".bestseller-slider");
const slides = Array.from(slider.children);
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

let index = 0;
let autoSlide;

// Wait until everything’s loaded before cloning
window.addEventListener("load", () => {
  const clones = slides.map(slide => slide.cloneNode(true));
  clones.forEach(clone => slider.appendChild(clone));
});

// Compute slide width dynamically after load
function getSlideWidth() {
  const slide = slider.querySelector(".slide");
  const style = getComputedStyle(slide);
  const gap = parseFloat(style.marginRight) || 40;
  return slide.offsetWidth + gap;
}

function moveNext() {
  const slideWidth = getSlideWidth();
  index++;
  slider.style.transform = `translateX(-${index * slideWidth}px)`;

  if (index >= slides.length) {
    setTimeout(() => {
      slider.style.transition = "none";
      index = 0;
      slider.style.transform = `translateX(0)`;
      slider.offsetHeight; // reflow
      slider.style.transition = "transform 0.4s ease-in-out";
    }, 400);
  }
}

function movePrev() {
  const slideWidth = getSlideWidth();
  if (index <= 0) {
    slider.style.transition = "none";
    index = slides.length;
    slider.style.transform = `translateX(-${index * slideWidth}px)`;
    slider.offsetHeight;
    slider.style.transition = "transform 0.4s ease-in-out";
  }
  index--;
  slider.style.transform = `translateX(-${index * slideWidth}px)`;
}

nextBtn.addEventListener("click", moveNext);
prevBtn.addEventListener("click", movePrev);

function startAutoSlide() {
  autoSlide = setInterval(moveNext, 3000);
}
function stopAutoSlide() {
  clearInterval(autoSlide);
}

slider.addEventListener("mouseenter", stopAutoSlide);
slider.addEventListener("mouseleave", startAutoSlide);

startAutoSlide();
// Slider for SECTION 4 Ends here


// SECTION 5 Slider (optimized & synced with Section 4 logic)

const fifthSlider = document.querySelector(".fifth-slider");
const fifthSlides = Array.from(fifthSlider.children);
const fifthNext = document.querySelector(".fifth-next");
const fifthPrev = document.querySelector(".fifth-prev");

let fifthIndex = 0;
let fifthAuto;

// Clone original slides *after* page load
window.addEventListener("load", () => {
  const clones = fifthSlides.map(slide => slide.cloneNode(true));
  clones.forEach(clone => fifthSlider.appendChild(clone));
});

// Dynamic slide width calculation
function getFifthSlideWidth() {
  const slide = fifthSlider.querySelector(".slide");
  const style = getComputedStyle(slide);
  const gap = parseFloat(style.marginRight) || 40;
  return slide.offsetWidth + gap;
}

function moveNextFifth() {
  const slideWidth = getFifthSlideWidth();
  fifthIndex++;
  fifthSlider.style.transform = `translateX(-${fifthIndex * slideWidth}px)`;

  if (fifthIndex >= fifthSlides.length) {
    setTimeout(() => {
      fifthSlider.style.transition = "none";
      fifthIndex = 0;
      fifthSlider.style.transform = "translateX(0)";
      fifthSlider.offsetHeight; // force reflow
      fifthSlider.style.transition = "transform 0.4s ease-in-out";
    }, 400);
  }
}

function movePrevFifth() {
  const slideWidth = getFifthSlideWidth();
  if (fifthIndex <= 0) {
    fifthSlider.style.transition = "none";
    fifthIndex = fifthSlides.length;
    fifthSlider.style.transform = `translateX(-${fifthIndex * slideWidth}px)`;
    fifthSlider.offsetHeight;
    fifthSlider.style.transition = "transform 0.4s ease-in-out";
  }
  fifthIndex--;
  fifthSlider.style.transform = `translateX(-${fifthIndex * slideWidth}px)`;
}

fifthNext.addEventListener("click", moveNextFifth);
fifthPrev.addEventListener("click", movePrevFifth);

function startFifthAuto() {
  fifthAuto = setInterval(moveNextFifth, 3500);
}
function stopFifthAuto() {
  clearInterval(fifthAuto);
}

fifthSlider.addEventListener("mouseenter", stopFifthAuto);
fifthSlider.addEventListener("mouseleave", startFifthAuto);

startFifthAuto();




