// Select the necessary DOM elements
const prevButton = document.querySelector('.swiper-button-prev');
const nextButton = document.querySelector('.swiper-button-next');
const slider = document.querySelector('.swiper-wrapper ul'); // The list of items
const totalSlides = document.querySelectorAll('.swiper-slide').length; // Total slides available

// Set the current index of the slider
let currentIndex = 0;

// Function to update the slider's position
function updateSliderPosition() {
  const slideWidth = 363.333 + 35; // Width of a slide plus padding/margin (adjust as needed)
  const offset = -(currentIndex * slideWidth); // Calculate the offset to move the slider
  slider.style.transform = `translateX(${offset}px)`;
}

// Event listener for the previous button
prevButton.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--; // Move to the previous slide
    updateSliderPosition();
  }
});

// Event listener for the next button
nextButton.addEventListener('click', () => {
  if (currentIndex < totalSlides - 3) { // Assuming 3 slides should be visible at a time
    currentIndex++; // Move to the next slide
    updateSliderPosition();
  }
});

  
  
