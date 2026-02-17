// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // ==================== SMOOTH SCROLL (with header offset) ====================
  const headerHeight = document.querySelector('nav')?.offsetHeight || 70; // fallback if nav missing
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return; // ignore empty links
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - headerHeight - 10, // extra 10px padding
          behavior: 'smooth'
        });
      }
    });
  });

  // ==================== TESTIMONIAL SLIDER (enhanced) ====================
  const slider = document.querySelector('.slider .slides');
  const slides = document.querySelectorAll('.slider .review');
  if (slider && slides.length > 0) {
    let currentIndex = 0;
    let slideInterval;
    const totalSlides = slides.length;

    // Function to update slide position
    function updateSlide(index) {
      const slideWidth = slides[0].clientWidth;
      slider.style.transform = `translateX(-${index * slideWidth}px)`;
    }

    // Next slide
    function nextSlide() {
      currentIndex = (currentIndex + 1) % totalSlides;
      updateSlide(currentIndex);
    }

    // Start auto‑play
    function startSlider() {
      slideInterval = setInterval(nextSlide, 5000);
    }

    // Stop auto‑play (on hover)
    function stopSlider() {
      clearInterval(slideInterval);
    }

    // Pause on hover
    slider.addEventListener('mouseenter', stopSlider);
    slider.addEventListener('mouseleave', startSlider);

    // Handle window resize – recalc slide position
    window.addEventListener('resize', () => {
      updateSlide(currentIndex);
    });

    // Initial start
    startSlider();

    // Optional: add simple dots (if you have a container with class 'slider-dots')
    const dotsContainer = document.querySelector('.slider-dots');
    if (dotsContainer) {
      // Create dots based on number of slides
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
          currentIndex = i;
          updateSlide(currentIndex);
          // Update active dot
          document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
          dot.classList.add('active');
        });
        dotsContainer.appendChild(dot);
      }
    }
  }

  // ==================== MOBILE NAVIGATION TOGGLE ====================
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('nav ul');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked (improves UX)
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

});