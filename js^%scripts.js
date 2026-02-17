// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({behavior: 'smooth'});
  });
});

// Testimonial slider
let slider = document.querySelector('.slider .slides');
let slides = document.querySelectorAll('.slider .review');
let index = 0;

function nextSlide() {
  index++;
  if (index >= slides.length) index = 0;
  slider.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(nextSlide, 5000); // Slide every 5 seconds