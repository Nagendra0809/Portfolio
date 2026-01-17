// ================================
//  SCRIPT.JS FOR NAGENDRA PORTFOLIO
// ================================

// Wait until DOM is loaded
document.addEventListener('DOMContentLoaded', () => {

  // ===== Navbar Active Link on Scroll =====
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 70; // adjust for header height
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // ===== Smooth Scrolling =====
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      target.scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // ===== Mobile Navbar Toggle =====
  const nav = document.getElementById('nav');
  const navToggle = document.createElement('button');
  navToggle.classList.add('nav-toggle');
  navToggle.innerHTML = '<i class="fas fa-bars"></i>';
  nav.parentNode.insertBefore(navToggle, nav.nextSibling);

  navToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
    navToggle.classList.toggle('open');
  });

  // Close mobile menu when link clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('show')) {
        nav.classList.remove('show');
        navToggle.classList.remove('open');
      }
    });
  });

  // ===== Footer Year Auto Update =====
  const yearSpan = document.getElementById('year');
  const currentYear = new Date().getFullYear();
  if (yearSpan) {
    yearSpan.textContent = currentYear;
  }

});



