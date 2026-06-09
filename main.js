import { createIcons, Menu, X, ArrowRight, MapPin, Mail, Phone, Instagram, Linkedin, Clock, MessageCircle, Users, Activity, Heart, Check, Target, Eye, Stethoscope, Presentation, Headphones, PlayCircle, Play } from 'lucide';

// Initialize Icons - register all icons used across the site
createIcons({
  icons: {
    Menu, X, ArrowRight, MapPin, Mail, Phone,
    Instagram, Linkedin, Clock, MessageCircle,
    Users, Activity, Heart, Check,
    Target, Eye,
    Stethoscope, Presentation,
    Headphones, PlayCircle, Play
  }
});

// Sticky Navbar Logic
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile Menu Toggle Logic
const navToggle = document.querySelector('.nav-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
let menuOpen = false;

if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('active');
    
    // Toggle icon
    if (menuOpen) {
      navToggle.innerHTML = '<i data-lucide="x"></i>';
    } else {
      navToggle.innerHTML = '<i data-lucide="menu"></i>';
    }
    createIcons({ icons: { Menu, X } });
  });

  // Close menu when clicking a link
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('active');
      navToggle.innerHTML = '<i data-lucide="menu"></i>';
      createIcons({ icons: { Menu, X } });
    });
  });
}

// Scroll Animations (Intersection Observer)
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Only animate once
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.fade-in, .blur-in');
  animatedElements.forEach(el => observer.observe(el));
});
