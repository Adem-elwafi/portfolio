// DOM Elements
const body = document.body;
const header = document.querySelector('.header');
const navToggle = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.querySelector('.back-to-top');
const currentYear = document.getElementById('current-year');

// Set current year
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// Mobile menu toggle
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
}

// Close mobile menu when clicking a nav link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Back to top button
window.addEventListener('scroll', () => {
  // Show/hide header shadow on scroll
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  // Show/hide back to top button
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
  
  // Update active nav link
  updateActiveNavLink();
});

// Back to top functionality
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Update active nav link on scroll
function updateActiveNavLink() {
  const scrollPosition = window.scrollY + 200;
  
  document.querySelectorAll('section').forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// Initialize AOS (Animate On Scroll)
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true
  });
}

// Contact form submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const formObject = {};
    formData.forEach((value, key) => {
      formObject[key] = value;
    });
    
    // Here you would typically send the form data to a server
    console.log('Form submitted:', formObject);
    
    // Show success message
    alert('Thank you for your message! I will get back to you soon.');
    
    // Reset form
    this.reset();
  });
}

// Slider functionality
const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const dots = document.querySelectorAll('.slider-dot');
const sliderContainer = document.querySelector('.slider-container');

// State
let currentSlide = 0;
let slideInterval;
const slideIntervalTime = 5000; // 5 seconds

// Preload images for better performance
function preloadImages() {
    const images = [];
    document.querySelectorAll('.slide img').forEach(img => {
        const imgSrc = img.getAttribute('src');
        if (imgSrc) images.push(imgSrc);
    });
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize the slider
function initSlider() {
    preloadImages();
    goToSlide(0);
    startSlideShow();
    setupEventListeners();
    setupTouchEvents();
}

// Go to specific slide with smooth transition
function goToSlide(slideIndex) {
    // Update current slide
    slides[currentSlide].classList.remove('active');
    const currentDot = document.querySelector(`.slider-dot[data-slide="${currentSlide}"]`);
    if (currentDot) currentDot.classList.remove('active');
    
    // Handle wrap around for infinite loop
    currentSlide = (slideIndex + slides.length) % slides.length;
    
    // Update active states
    slides[currentSlide].classList.add('active');
    const newDot = document.querySelector(`.slider-dot[data-slide="${currentSlide}"]`);
    if (newDot) newDot.classList.add('active');
    
    // Update slider position with smooth transition
    slider.style.transition = 'transform 0.5s ease-in-out';
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Reset transition after animation completes
    setTimeout(() => {
        slider.style.transition = '';
    }, 500);
}

// Next slide
function nextSlide() {
    goToSlide(currentSlide + 1);
}

// Previous slide
function prevSlide() {
    goToSlide(currentSlide - 1);
}

// Start automatic slideshow
function startSlideShow() {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        nextSlide();
    }, slideIntervalTime);
}

// Pause slideshow
function pauseSlideShow() {
    clearInterval(slideInterval);
}

// Handle touch events for mobile swipe
function setupTouchEvents() {
    let touchStartX = 0;
    let touchEndX = 0;
    const threshold = 50; // Minimum distance to trigger slide change

    sliderContainer.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    sliderContainer.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const difference = touchStartX - touchEndX;
        if (Math.abs(difference) > threshold) {
            if (difference > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        startSlideShow();
    }
}

// Set up event listeners
function setupEventListeners() {
    // Navigation buttons
    nextBtn.addEventListener('click', () => {
        nextSlide();
        startSlideShow();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        startSlideShow();
    });

    // Dot navigation
    dots.forEach((dot) => {
        dot.addEventListener('click', (e) => {
            const slideIndex = parseInt(e.target.getAttribute('data-slide'));
            goToSlide(slideIndex);
            startSlideShow();
        });
    });

    // Pause on hover
    sliderContainer.addEventListener('mouseenter', pauseSlideShow);
    sliderContainer.addEventListener('mouseleave', startSlideShow);
    sliderContainer.addEventListener('focusin', pauseSlideShow);
    sliderContainer.addEventListener('focusout', startSlideShow);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            nextSlide();
            startSlideShow();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
            startSlideShow();
        } else if (e.key === ' ' || e.key === 'Spacebar') {
            // Spacebar to toggle play/pause
            e.preventDefault(); // Prevent page scroll on spacebar
            if (slideInterval) {
                pauseSlideShow();
            } else {
                startSlideShow();
            }
        }
    });

    // Pause slideshow when window loses focus
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            pauseSlideShow();
        } else {
            startSlideShow();
        }
    });
}

// Initialize the slider
initSlider();

// Initialize the page
function init() {
  // Set active nav link on page load
  updateActiveNavLink();
  
  // Set initial language
  const savedLang = localStorage.getItem('language') || 'en';
  const langBtn = document.querySelector(`.lang-btn[data-lang="${savedLang}"]`);
  if (langBtn) langBtn.click();
  
  // Save language preference
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      localStorage.setItem('language', btn.dataset.lang);
    });
  });
}


// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', init);


