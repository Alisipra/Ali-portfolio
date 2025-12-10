    // Menu Toggle
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');

    menuIcon.addEventListener('click', () => {
      navbar.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && !menuIcon.contains(e.target)) {
        navbar.classList.remove('active');
      }
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar a');

    window.addEventListener('scroll', () => {
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
          link.classList.add('active');
        }
      });

      // Header scroll effect
      const header = document.querySelector('.header');
      if (scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Typing effect
    const texts = ['Full Stack Developer', 'MERN Developer', 'Web Designer', 'Problem Solver'];
    let count = 0;
    let index = 0;
    let currentText = '';
    let letter = '';
    let isDeleting = false;

    function type() {
      if (count === texts.length) {
        count = 0;
      }
      currentText = texts[count];

      if (!isDeleting) {
        letter = currentText.slice(0, ++index);
        document.querySelector('.hero-text h2').innerHTML = letter + '<span class="typing-cursor"></span>';

        if (letter.length === currentText.length) {
          isDeleting = true;
          setTimeout(type, 2000);
          return;
        }
      } else {
        letter = currentText.slice(0, --index);
        document.querySelector('.hero-text h2').innerHTML = letter + '<span class="typing-cursor"></span>';

        if (letter.length === 0) {
          isDeleting = false;
          count++;
          setTimeout(type, 500);
          return;
        }
      }

      setTimeout(type, isDeleting ? 50 : 150);
    }

    // Start typing effect
    setTimeout(type, 1000);

    // Smooth scroll for links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          navbar.classList.remove('active');
        }
      });
    });

    // Form submission
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your message! I will get back to you soon.');
      form.reset();
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all cards and timeline items
    document.querySelectorAll('.skill-card, .project-card, .timeline-item, .service-card').forEach(el => {
      observer.observe(el);
      el.style.opacity = '0';
    });
  