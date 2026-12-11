 // ---- Navbar scroll shadow ----
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    });

    // ---- Mobile hamburger ----
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');
    const body = document.body;

    function toggleNav(open) {
      const isActive = open !== undefined ? open : !navLinks.classList.contains('active');
      hamburger.classList.toggle('active', isActive);
      navLinks.classList.toggle('active', isActive);
      navOverlay.classList.toggle('active', isActive);
      body.classList.toggle('nav-open', isActive);
      hamburger.setAttribute('aria-expanded', isActive);
    }

    hamburger.addEventListener('click', () => toggleNav());
    navOverlay.addEventListener('click', () => toggleNav(false));

    navLinks.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 860) {
          if (link.classList.contains('dropdown-link')) return;
          toggleNav(false);
        }
      });
    });

    // ---- Mobile dropdown accordion ----
    document.querySelectorAll('.dropdown > .dropdown-link').forEach(link => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 860) {
          e.preventDefault();
          const parent = link.closest('.dropdown');
          const wasExpanded = parent.classList.contains('expanded');
          document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('expanded'));
          if (!wasExpanded) parent.classList.add('expanded');
        }
      });
    });

    // ---- Scroll reveal ----
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ---- EmailJS Contact Form ----
    emailjs.init({ publicKey: 'w-EG1BJOtlRFvjTF1' });

    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      formStatus.textContent = '';
      formStatus.style.color = '';

      emailjs.sendForm('service_vy073pt', 'template_eaqfp7c', contactForm)
        .then(function() {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message →';
          formStatus.textContent = 'Message sent successfully! We will get back to you soon.';
          formStatus.style.color = '#0D7376';
          contactForm.reset();
        })
        .catch(function(error) {
          console.error('EmailJS Error:', error);
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message →';
          formStatus.textContent = 'Failed to send message. Please try again or call us directly.';
          formStatus.style.color = '#EF4444';
        });
    });
