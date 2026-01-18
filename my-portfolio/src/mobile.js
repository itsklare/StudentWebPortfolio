// Mobile Navigation and Responsive Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu elements
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  // Toggle mobile menu
  if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
      
      // Animate hamburger icon
      const svg = this.querySelector('svg');
      if (svg) {
        svg.classList.toggle('rotate-90');
      }
    });
  }

  // Close mobile menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      mobileMenu.classList.add('hidden');
      
      // Reset hamburger icon
      const svg = mobileMenuButton.querySelector('svg');
      if (svg) {
        svg.classList.remove('rotate-90');
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (mobileMenu && !mobileMenu.contains(e.target) && !mobileMenuButton.contains(e.target)) {
      mobileMenu.classList.add('hidden');
      
      // Reset hamburger icon
      const svg = mobileMenuButton.querySelector('svg');
      if (svg) {
        svg.classList.remove('rotate-90');
      }
    }
  });

  // Smooth scrolling for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Project Carousel Functionality
  const carouselContainer = document.querySelector('.carousel-container');
  const cards = document.querySelectorAll('.carousel-card');
  const prevBtn = document.getElementById('prev-project');
  const nextBtn = document.getElementById('next-project');
  const indicators = document.querySelectorAll('.indicator');
  
  if (carouselContainer && cards.length > 0) {
    let currentIndex = 0;
    let autoSlideInterval;

    function goToSlide(index) {
      currentIndex = index;
      carouselContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
      
      // Update indicators
      indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === currentIndex);
        indicator.classList.toggle('bg-[#f18c9b]', i === currentIndex);
        indicator.classList.toggle('bg-gray-300', i !== currentIndex);
      });
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % cards.length;
      goToSlide(currentIndex);
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      goToSlide(currentIndex);
    }

    // Event listeners for buttons
    if (nextBtn) {
      nextBtn.addEventListener('click', nextSlide);
    }
    
    if (prevBtn) {
      prevBtn.addEventListener('click', prevSlide);
    }

    // Event listeners for indicators
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => goToSlide(index));
    });

    // Auto slide functionality
    function startAutoSlide() {
      autoSlideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function stopAutoSlide() {
      clearInterval(autoSlideInterval);
    }

    // Start auto sliding
    startAutoSlide();

    // Pause auto sliding when hovering over the carousel
    const carousel = carouselContainer.closest('.relative');
    if (carousel) {
      carousel.addEventListener('mouseenter', stopAutoSlide);
      carousel.addEventListener('mouseleave', startAutoSlide);
    }
  }

  // Modal functionality for Reflection section
  const openModalBtn = document.querySelector('[onclick="openReflectionModal()"]');
  const closeModalBtn = document.querySelector('[onclick="closeReflectionModal()"]');
  const modal = document.getElementById('reflection-modal');

  // Open modal function
  window.openReflectionModal = function() {
    if (modal) {
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
  };

  // Close modal function
  window.closeReflectionModal = function() {
    if (modal) {
      modal.classList.add('hidden');
      document.body.style.overflow = ''; // Restore scrolling
    }
  };

  // Close modal when clicking outside
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        window.closeReflectionModal();
      }
    });
  }

  // Handle Escape key to close modal
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      window.closeReflectionModal();
    }
  });

  // Responsive adjustments
  function handleResize() {
    // Close mobile menu on resize if screen becomes large
    if (window.innerWidth >= 768 && mobileMenu) {
      mobileMenu.classList.add('hidden');
      
      // Reset hamburger icon
      const svg = mobileMenuButton.querySelector('svg');
      if (svg) {
        svg.classList.remove('rotate-90');
      }
    }
  }

  // Debounced resize handler
  let resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResize, 250);
  });

  // Initial check
  handleResize();

  // Add smooth fade-in animations for sections when they come into view
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fadeIn');
      }
    });
  }, observerOptions);

  // Observe all sections for fade-in effect
  document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
  });

  // Add CSS for fade-in animation if not already present
  if (!document.querySelector('#fade-in-style')) {
    const style = document.createElement('style');
    style.id = 'fade-in-style';
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      .animate-fadeIn {
        animation: fadeIn 0.6s ease-out forwards;
      }
    `;
    document.head.appendChild(style);
  }
});