/* ================================================
   Timeless Elegance — script.js
   Shared JS for all pages
   ================================================ */

// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ── Hamburger toggle ──
function toggleMenu() {
  const menu = document.getElementById('navMenu');
  if (menu) menu.classList.toggle('open');
}

// ── Highlight active nav link ──
(function() {
  const links = document.querySelectorAll('.navbar nav a, .navbar .nav-links a');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.split('/').pop() === path) {
      link.classList.add('active');
    }
  });
})();

// ── Scroll-triggered fade-in animations ──
const fadeEls = document.querySelectorAll('.fade-in');
if (fadeEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  fadeEls.forEach(el => observer.observe(el));
}

// ── Contact form ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const msg = document.getElementById('formMessage');
    if (msg) {
      msg.textContent = '✓ Thank you! Your message has been sent. We will get back to you shortly.';
      msg.style.color = 'var(--gold)';
      msg.style.marginTop = '1rem';
      msg.style.fontSize = '0.8rem';
      msg.style.letterSpacing = '1px';
    }
    this.reset();
  });
}

// ── Feedback form ──
const feedbackForm = document.getElementById('feedbackForm');
if (feedbackForm) {
  feedbackForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const msg = document.getElementById('feedbackMessage');
    if (msg) {
      msg.textContent = '✓ Thank you for your feedback! We truly appreciate it.';
      msg.style.color = 'var(--gold)';
      msg.style.marginTop = '1rem';
      msg.style.fontSize = '0.8rem';
      msg.style.letterSpacing = '1px';
    }
    this.reset();
  });
}

// ── Generic form (Contact page inline) ──
document.querySelectorAll('.contact-form:not(#contactForm), .feedback-form:not(#feedbackForm)').forEach(form => {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = '✓ Sent!';
    btn.style.background = 'var(--gold-dark)';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      this.reset();
    }, 3000);
  });
});

// ── Smooth anchor scrolling ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});