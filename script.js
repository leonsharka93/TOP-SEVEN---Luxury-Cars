/* ================================================================
   TOP SEVEN Luxury Cars — script.js
   All car data, interactivity, animations, and modal logic
   ================================================================ */

'use strict';

/* ── Car Data ────────────────────────────────────────────────── */
const CARS = [
  {
    id: 'audi',
    brand: 'Audi',
    model: 'RS Q8',
    year: '2025',
    images: ['cars/audi-1.jpg', 'cars/audi-2.jpg', 'cars/audi-3.jpg'],
    specs: {
      'Engine':       '4.0L Twin-Turbo V8',
      'Horsepower':   '591 HP',
      'Transmission': '8-Speed Tiptronic',
      'Drivetrain':   'Quattro AWD',
      'Fuel':         'Petrol / Hybrid',
      'Mileage':      '12,000 km',
      'Exterior':     'Mythos Black Metallic',
      'Interior':     'Black Valcona Leather',
    }
  },
  {
    id: 'bentley',
    brand: 'Bentley',
    model: 'Continental GT',
    year: '2025',
    images: ['cars/bentley-1.jpg', 'cars/bentley-2.jpg', 'cars/bentley-3.jpg'],
    specs: {
      'Engine':       '4.0L Twin-Turbo V8',
      'Horsepower':   '542 HP',
      'Transmission': '8-Speed DCT',
      'Drivetrain':   'All-Wheel Drive',
      'Fuel':         'Petrol',
      'Mileage':      '8,500 km',
      'Exterior':     'Magnetic Anthracite',
      'Interior':     'Beluga Leather',
    }
  },
  {
    id: 'bmw',
    brand: 'BMW',
    model: 'X7 M60i',
    year: '2025',
    images: ['cars/bmw-1.jpg', 'cars/bmw-2.jpg', 'cars/bmw-3.jpg'],
    specs: {
      'Engine':       '4.4L Twin-Turbo V8',
      'Horsepower':   '523 HP',
      'Transmission': '8-Speed Steptronic',
      'Drivetrain':   'xDrive AWD',
      'Fuel':         'Petrol',
      'Mileage':      '15,200 km',
      'Exterior':     'Carbon Black Metallic',
      'Interior':     'Ivory / Black Leather',
    }
  },
  {
    id: 'cadillac',
    brand: 'Cadillac',
    model: 'Escalade-V',
    year: '2025',
    images: ['cars/cadi-1.jpg', 'cars/cadi-2.jpg', 'cars/cadi-3.jpg'],
    specs: {
      'Engine':       '6.2L Supercharged V8',
      'Horsepower':   '682 HP',
      'Transmission': '10-Speed Automatic',
      'Drivetrain':   'Four-Wheel Drive',
      'Fuel':         'Petrol',
      'Mileage':      '9,800 km',
      'Exterior':     'Black Raven',
      'Interior':     'Whisper Beige Semi-Aniline',
    }
  },
  {
    id: 'cla',
    brand: 'Mercedes-AMG',
    model: 'CLA 35 AMG',
    year: '2025',
    images: ['cars/cla-1.jpg', 'cars/cla-2.jpg', 'cars/cla-3.jpg'],
    specs: {
      'Engine':       '2.0L Turbo 4-Cylinder',
      'Horsepower':   '302 HP',
      'Transmission': '7-Speed AMG DCT',
      'Drivetrain':   '4MATIC AWD',
      'Fuel':         'Petrol',
      'Mileage':      '18,000 km',
      'Exterior':     'Spectral Blue',
      'Interior':     'Black ARTICO / MICROCUT',
    }
  },
  {
    id: 'g63',
    brand: 'Mercedes-AMG',
    model: 'G 63 AMG',
    year: '2025',
    images: ['cars/g-1.jpg', 'cars/g-2.jpg', 'cars/g-3.jpg'],
    specs: {
      'Engine':       '4.0L Biturbo V8',
      'Horsepower':   '577 HP',
      'Transmission': '9-Speed AMG Speedshift',
      'Drivetrain':   'Full-Time 4x4',
      'Fuel':         'Petrol',
      'Mileage':      '6,400 km',
      'Exterior':     'Obsidian Black Metallic',
      'Interior':     'Exclusive Nappa Leather',
    }
  },
  {
    id: 'gle',
    brand: 'Mercedes-AMG',
    model: 'GLE 63 S Coupe',
    year: '2025',
    images: ['cars/gle-1.jpg', 'cars/gle-2.jpg', 'cars/gle-3.jpg'],
    specs: {
      'Engine':       '4.0L Biturbo V8',
      'Horsepower':   '603 HP',
      'Transmission': '9-Speed AMG Speedshift',
      'Drivetrain':   '4MATIC+ AWD',
      'Fuel':         'Petrol',
      'Mileage':      '11,000 km',
      'Exterior':     'Graphite Grey Metallic',
      'Interior':     'Nappa Leather Charcoal',
    }
  },
  {
    id: 'sclass',
    brand: 'Mercedes-Benz',
    model: 'S 580 4MATIC',
    year: '2025',
    images: ['cars/sclass-1.jpg', 'cars/sclass-2.jpg', 'cars/sclass-3.jpg'],
    specs: {
      'Engine':       '4.0L Biturbo V8',
      'Horsepower':   '496 HP',
      'Transmission': '9-Speed 9G-TRONIC',
      'Drivetrain':   '4MATIC AWD',
      'Fuel':         'Petrol',
      'Mileage':      '5,200 km',
      'Exterior':     'Manufaktur Diamond White',
      'Interior':     'Nappa Leather Macchiato Beige',
    }
  },
];

/* ── State ───────────────────────────────────────────────────── */
let currentCar    = null;
let carouselIndex = 0;

/* ── DOM Refs ────────────────────────────────────────────────── */
const fleetGrid      = document.getElementById('fleet-grid');
const modalOverlay   = document.getElementById('modal-overlay');
const modalBackdrop  = document.getElementById('modal-backdrop');
const modalClose     = document.getElementById('modal-close');
const modalBrand     = document.getElementById('modal-brand');
const modalTitle     = document.getElementById('modal-title');
const modalYear      = document.getElementById('modal-year');
const modalSpecs     = document.getElementById('modal-specs');
const modalInquire   = document.getElementById('modal-inquire');
const carouselTrack  = document.getElementById('carousel-track');
const carouselDots   = document.getElementById('carousel-dots');
const carouselPrev   = document.getElementById('carousel-prev');
const carouselNext   = document.getElementById('carousel-next');
const hamburger      = document.getElementById('hamburger');
const mobileMenu     = document.getElementById('mobile-menu');
const navbar         = document.getElementById('navbar');
const contactForm    = document.getElementById('contact-form');
const formMsg        = document.getElementById('form-msg');

/* ─────────────────────────────────────────────────────────────
   FLEET GRID — Render cards
   ───────────────────────────────────────────────────────────── */
function renderFleet() {
  fleetGrid.innerHTML = '';
  CARS.forEach((car, i) => {
    const card = document.createElement('article');
    card.className = 'car-card rounded-sm group';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View details for ${car.year} ${car.brand} ${car.model}`);
    card.style.animationDelay = `${i * 0.07}s`;

    card.innerHTML = `
      <div class="car-card-img-wrapper">
        <img
          src="${car.images[0]}"
          alt="${car.year} ${car.brand} ${car.model}"
          class="car-card-img"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="car-card-body relative">
        <p class="car-card-brand">${car.brand}</p>
        <p class="car-card-model">${car.model}</p>
        <p class="car-card-year">${car.year}</p>
        <div class="car-card-arrow">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openModal(car));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(car);
      }
    });

    fleetGrid.appendChild(card);
  });

  // Stagger cards in via IntersectionObserver
  observeCards();
}

/* ── Card reveal observer ────────────────────────────────────── */
function observeCards() {
  const cards = fleetGrid.querySelectorAll('.car-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('card-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  cards.forEach(card => observer.observe(card));
}

/* ─────────────────────────────────────────────────────────────
   MODAL — Open / Close
   ───────────────────────────────────────────────────────────── */
function openModal(car) {
  currentCar    = car;
  carouselIndex = 0;

  // Fill modal header
  modalBrand.textContent = car.brand;
  modalTitle.textContent = car.model;
  modalYear.textContent  = car.year;

  // Specs
  modalSpecs.innerHTML = '';
  Object.entries(car.specs).forEach(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'spec-row';
    row.innerHTML = `
      <span class="spec-label">${label}</span>
      <span class="spec-value">${value}</span>
    `;
    modalSpecs.appendChild(row);
  });

  // Inquire link — pre-fill interest selector if on page
  modalInquire.addEventListener('click', () => {
    const select = document.getElementById('interest');
    if (select) select.value = car.id;
  });

  // Carousel
  buildCarousel(car.images);

  // Show
  modalOverlay.classList.add('modal-open');
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      modalOverlay.classList.add('modal-ready');
    });
  });

  // Focus trap — first focusable
  modalClose.focus();
}

function closeModal() {
  modalOverlay.classList.remove('modal-ready');
  setTimeout(() => {
    modalOverlay.classList.remove('modal-open');
    document.body.style.overflow = '';
    currentCar = null;
  }, 400);
}

/* ─────────────────────────────────────────────────────────────
   CAROUSEL
   ───────────────────────────────────────────────────────────── */
function buildCarousel(images) {
  carouselTrack.innerHTML = '';
  carouselDots.innerHTML  = '';

  images.forEach((src, i) => {
    // Slide
    const slide = document.createElement('div');
    slide.className = `carousel-slide${i === 0 ? ' active' : ''}`;
    slide.setAttribute('aria-hidden', i !== 0 ? 'true' : 'false');
    slide.innerHTML = `<img src="${src}" alt="Car photo ${i + 1}" loading="${i === 0 ? 'eager' : 'lazy'}" />`;
    carouselTrack.appendChild(slide);

    // Dot
    const dot = document.createElement('button');
    dot.className = `carousel-dot${i === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Go to image ${i + 1}`);
    dot.dataset.index = i;
    dot.addEventListener('click', () => goToSlide(i));
    carouselDots.appendChild(dot);
  });
}

function goToSlide(index) {
  const slides = carouselTrack.querySelectorAll('.carousel-slide');
  const dots   = carouselDots.querySelectorAll('.carousel-dot');
  const total  = slides.length;

  if (index < 0)     index = total - 1;
  if (index >= total) index = 0;

  slides[carouselIndex].classList.remove('active');
  slides[carouselIndex].setAttribute('aria-hidden', 'true');
  dots[carouselIndex].classList.remove('active');

  carouselIndex = index;

  slides[carouselIndex].classList.add('active');
  slides[carouselIndex].setAttribute('aria-hidden', 'false');
  dots[carouselIndex].classList.add('active');
}

/* ─────────────────────────────────────────────────────────────
   NAVBAR
   ───────────────────────────────────────────────────────────── */
function handleNavScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

/* ─────────────────────────────────────────────────────────────
   MOBILE MENU
   ───────────────────────────────────────────────────────────── */
function toggleMobileMenu() {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}

/* ─────────────────────────────────────────────────────────────
   HERO ANIMATIONS
   ───────────────────────────────────────────────────────────── */
function initHeroAnimations() {
  const elements = [
    document.querySelector('.hero-tag'),
    document.querySelector('.hero-title'),
    document.querySelector('.hero-sub'),
    document.querySelector('.hero-btns'),
  ];
  // Trigger on next paint
  requestAnimationFrame(() => {
    elements.forEach(el => el && el.classList.add('visible'));
  });
}

/* ─────────────────────────────────────────────────────────────
   SCROLL REVEAL — generic sections
   ───────────────────────────────────────────────────────────── */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const observer  = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('revealed'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────────────────────────────
   CONTACT FORM
   ───────────────────────────────────────────────────────────── */
function initContactForm() {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !email) {
      showFormMsg('Please fill in your name and email.', false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormMsg('Please enter a valid email address.', false);
      return;
    }

    // Simulate submission
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      contactForm.reset();
      btn.textContent = 'Send Inquiry';
      btn.disabled = false;
      showFormMsg('Your inquiry has been sent. We will be in touch shortly.', true);
    }, 1400);
  });
}

function showFormMsg(msg, success) {
  formMsg.textContent = msg;
  formMsg.className = `text-center text-sm font-body mt-1 ${success ? 'text-gold-400' : 'text-red-400'}`;
  formMsg.classList.remove('hidden');
  setTimeout(() => formMsg.classList.add('hidden'), 6000);
}

/* ─────────────────────────────────────────────────────────────
   KEYBOARD TRAP — Modal
   ───────────────────────────────────────────────────────────── */
function handleModalKeyboard(e) {
  if (!modalOverlay.classList.contains('modal-open')) return;

  if (e.key === 'Escape') {
    closeModal();
    return;
  }
  if (e.key === 'ArrowLeft')  { goToSlide(carouselIndex - 1); return; }
  if (e.key === 'ArrowRight') { goToSlide(carouselIndex + 1); return; }

  // Basic focus trap
  const focusable = modalOverlay.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];

  if (e.key === 'Tab') {
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }
}

/* ─────────────────────────────────────────────────────────────
   SMOOTH SCROLL — nav links
   ───────────────────────────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      closeMobileMenu();
      const offset = navbar.offsetHeight;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   ACTIVE NAV LINK — highlight based on scroll position
   ───────────────────────────────────────────────────────────── */
function updateActiveNavLink() {
  const sections  = ['hero', 'fleet', 'about', 'contact'];
  const navLinks  = document.querySelectorAll('.nav-link');
  const scrollTop = window.scrollY + navbar.offsetHeight + 80;

  let active = 'hero';
  sections.forEach(id => {
    const section = document.getElementById(id);
    if (section && section.offsetTop <= scrollTop) active = id;
  });

  navLinks.forEach(link => {
    const href = link.getAttribute('href').replace('#', '');
    link.style.color = href === active ? '#d4af37' : '';
  });
}

/* ─────────────────────────────────────────────────────────────
   INIT
   ───────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderFleet();
  initHeroAnimations();
  initScrollReveal();
  initContactForm();
  initSmoothScroll();

  /* ── Event Listeners ──────────────────────────────────────── */

  // Navbar scroll
  window.addEventListener('scroll', () => {
    handleNavScroll();
    updateActiveNavLink();
  }, { passive: true });
  handleNavScroll();

  // Hamburger
  hamburger.addEventListener('click', toggleMobileMenu);

  // Mobile menu links — close on click
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Modal close button
  modalClose.addEventListener('click', closeModal);

  // Modal backdrop click
  modalBackdrop.addEventListener('click', closeModal);

  // Carousel arrows
  carouselPrev.addEventListener('click', () => goToSlide(carouselIndex - 1));
  carouselNext.addEventListener('click', () => goToSlide(carouselIndex + 1));

  // Keyboard handling
  document.addEventListener('keydown', handleModalKeyboard);

  // Touch / swipe support for carousel
  let touchStartX = 0;
  carouselTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  carouselTrack.addEventListener('touchend', (e) => {
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) {
      goToSlide(delta > 0 ? carouselIndex + 1 : carouselIndex - 1);
    }
  }, { passive: true });
});
