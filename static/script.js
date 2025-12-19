/**
 * First Floor Hairfashion - JavaScript
 * Vanilla JS for mobile menu and scroll effects
 */

(function() {
  'use strict';

  // DOM Elements
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Mobile Menu Toggle
  function toggleMobileMenu() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.classList.toggle('nav-open');
  }

  // Close mobile menu
  function closeMobileMenu() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.classList.remove('nav-open');
  }

  // Handle scroll for navbar styling
  function handleScroll() {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  // Smooth scroll to anchor
  function smoothScrollTo(targetId) {
    const target = document.querySelector(targetId);
    if (target) {
      const navHeight = nav.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  }

  // Event Listeners
  
  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  // Close menu when clicking nav links
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // If it's an anchor link
      if (href.startsWith('#')) {
        e.preventDefault();
        closeMobileMenu();
        smoothScrollTo(href);
      }
    });
  });

  // Handle scroll
  window.addEventListener('scroll', handleScroll);

  // Initial check
  handleScroll();

  // Close menu on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      closeMobileMenu();
    }
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !navToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });

})();
