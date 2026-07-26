document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Hamburger Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex');

      // Toggle icon
      menuIconOpen.classList.toggle('hidden');
      menuIconClose.classList.toggle('hidden');
    });

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
      });
    });
  }

  // --- Dynamic Glassmorphism Navbar on Scroll ---
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('shadow-md', 'bg-white/90', 'backdrop-blur-md');
        header.classList.remove('bg-white/40');
      } else {
        header.classList.remove('shadow-md', 'bg-white/90', 'backdrop-blur-md');
        header.classList.add('bg-white/40');
      }
    });
  }

  // --- Animated Numbers Counter (Stats) ---
  const statNumbers = document.querySelectorAll('.stat-number');
  const speed = 100; // The lower the slower

  const animateStats = () => {
    statNumbers.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText.replace('+', '').replace('%', '');

      // Calculate increment
      const increment = Math.ceil(target / speed);

      if (count < target) {
        // Add increment
        const nextValue = count + increment;
        if (nextValue >= target) {
          // If hit target, display with correct suffix
          counter.innerText = target + (counter.getAttribute('data-suffix') || '');
        } else {
          counter.innerText = nextValue + (counter.getAttribute('data-suffix') || '');
          setTimeout(animateStats, 15);
        }
      } else {
        counter.innerText = target + (counter.getAttribute('data-suffix') || '');
      }
    });
  };

  // Intersection Observer for running stats when in view
  const statsSection = document.getElementById('stats-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  }

  // --- Testimonial Slider ---
  const testimonials = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  let currentSlide = 0;

  function showSlide(index) {
    if (testimonials.length === 0) return;

    // Boundary checks
    if (index >= testimonials.length) currentSlide = 0;
    else if (index < 0) currentSlide = testimonials.length - 1;
    else currentSlide = index;

    testimonials.forEach((slide, i) => {
      slide.style.opacity = i === currentSlide ? '1' : '0';
      slide.style.transform = i === currentSlide ? 'translateX(0)' : 'translateX(20px)';
      slide.style.position = i === currentSlide ? 'relative' : 'absolute';
      slide.style.pointerEvents = i === currentSlide ? 'auto' : 'none';
      if (i === currentSlide) {
        slide.classList.remove('invisible');
      } else {
        slide.classList.add('invisible');
      }
    });

    dots.forEach((dot, i) => {
      if (i === currentSlide) {
        dot.classList.add('bg-brand-blue', 'scale-125');
        dot.classList.remove('bg-slate-300');
      } else {
        dot.classList.remove('bg-brand-blue', 'scale-125');
        dot.classList.add('bg-slate-300');
      }
    });
  }

  // Bind Dots click event
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
    });
  });

  // Bind Prev/Next Arrow triggers if they exist in the DOM
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showSlide(currentSlide - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showSlide(currentSlide + 1);
    });
  }

  // Auto-slide Testimonials every 6 seconds
  let slideInterval = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 6000);

  // Pause interval on user hover/interaction
  const testimonialContainer = document.getElementById('testimonial-container');
  if (testimonialContainer) {
    testimonialContainer.addEventListener('mouseenter', () => {
      clearInterval(slideInterval);
    });
    testimonialContainer.addEventListener('mouseleave', () => {
      slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
      }, 6000);
    });
  }

  // --- Scroll Reveal IntersectionObserver ---
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // --- Scroll Progress Indicator Bar ---
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (windowHeight > 0) {
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
      }
    });
  }

  // Initial slide presentation
  showSlide(0);
});

