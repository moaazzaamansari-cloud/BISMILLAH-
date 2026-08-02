document.documentElement.classList.add('js');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const cursor = document.querySelector('.cursor');
const hero = document.querySelector('.hero');
const interactiveElements = document.querySelectorAll('a, button, select');
const attachGradientFollow = (element) => {
  if (element.dataset.gradientFollowReady) return;
  element.dataset.gradientFollowReady = 'true';
  element.addEventListener('pointermove', (event) => {
    const bounds = element.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    element.style.setProperty('--gradient-x', `${x}%`);
    element.style.setProperty('--gradient-y', `${y}%`);
  });
};

document.querySelectorAll('.gradient-follow').forEach(attachGradientFollow);

const slideElements = document.querySelectorAll('[data-slider]:not([data-slider="hero"]) [data-slide]');

slideElements.forEach((slide) => {
  slide.classList.add('gradient-follow', 'slide-pop');
  attachGradientFollow(slide);
  slide.addEventListener('pointerenter', () => cursor?.classList.add('is-slide'));
  slide.addEventListener('pointerleave', () => cursor?.classList.remove('is-slide'));
});

const revealSections = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  );

  revealSections.forEach((section) => revealObserver.observe(section));
} else {
  revealSections.forEach((section) => section.classList.add('is-visible'));
}

const navigationLinks = document.querySelectorAll('.main-nav__link');
const pageSections = document.querySelectorAll('main[id], section[id]');

if ('IntersectionObserver' in window) {
  const navigationObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeLink = document.querySelector(`.main-nav__link[href="#${entry.target.id}"]`);
        if (!activeLink) return;

        navigationLinks.forEach((link) => link.classList.remove('is-active'));
        activeLink.classList.add('is-active');
      });
    },
    { rootMargin: '-38% 0px -52% 0px', threshold: 0 },
  );

  pageSections.forEach((section) => navigationObserver.observe(section));
}

const formatCounter = (value, format) => {
  if (format === 'compact') {
    return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value).toUpperCase();
  }

  return new Intl.NumberFormat('en').format(value);
};

const animateCounter = (counter) => {
  const target = Number(counter.dataset.counter);
  const suffix = counter.dataset.suffix || '';
  const format = counter.dataset.format;
  const duration = 1300;
  const start = performance.now();

  const updateCounter = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    counter.textContent = `${formatCounter(Math.round(target * eased), format)}${suffix}`;

    if (progress < 1) requestAnimationFrame(updateCounter);
  };

  requestAnimationFrame(updateCounter);
};

const counters = document.querySelectorAll('[data-counter]');

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.65 },
  );

  counters.forEach((counter) => counterObserver.observe(counter));
} else {
  counters.forEach((counter) => {
    counter.textContent = `${formatCounter(Number(counter.dataset.counter), counter.dataset.format)}${counter.dataset.suffix || ''}`;
  });
}

const sliders = document.querySelectorAll('[data-slider]');

sliders.forEach((slider) => {
  const slides = [...slider.querySelectorAll('[data-slide]')];
  const dots = [...slider.querySelectorAll('[data-slide-to]')];
  const currentLabel = slider.querySelector('.testimonial-current');
  let activeIndex = 0;
  let autoplay;

  const setSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => slide.classList.toggle('is-active', slideIndex === activeIndex));
    dots.forEach((dot) => dot.classList.toggle('is-active', Number(dot.dataset.slideTo) === activeIndex));
    if (currentLabel) currentLabel.textContent = String(activeIndex + 1).padStart(2, '0');
  };

  const nextSlide = () => setSlide(activeIndex + 1);
  const restartAutoplay = () => {
    if (prefersReducedMotion) return;
    window.clearInterval(autoplay);
    autoplay = window.setInterval(nextSlide, 6200);
  };

  slider.querySelector('[data-slide-next]')?.addEventListener('click', () => {
    nextSlide();
    restartAutoplay();
  });

  slider.querySelector('[data-slide-prev]')?.addEventListener('click', () => {
    setSlide(activeIndex - 1);
    restartAutoplay();
  });

  dots.forEach((dot) => dot.addEventListener('click', () => {
    setSlide(Number(dot.dataset.slideTo));
    restartAutoplay();
  }));

  slider.addEventListener('pointerenter', () => window.clearInterval(autoplay));
  slider.addEventListener('pointerleave', restartAutoplay);
  restartAutoplay();
});

const enquiryForm = document.querySelector('[data-enquiry-form]');

enquiryForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = new FormData(enquiryForm).get('name')?.trim() || 'there';
  enquiryForm.querySelector('.form-message').textContent = `Thank you, ${name}. We will be in touch shortly.`;
  enquiryForm.reset();
});

const quoteModal = document.querySelector('[data-quote-modal]');
const quoteForm = document.querySelector('[data-quote-form]');
const quotePackageField = document.querySelector('[data-quote-package]');

document.querySelectorAll('[data-open-quote]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    if (!quoteModal?.showModal) return;
    quotePackageField.value = trigger.dataset.package || 'Personalized travel package';
    quoteModal.showModal();
  });
});

document.querySelector('[data-close-quote]')?.addEventListener('click', () => quoteModal?.close());

quoteModal?.addEventListener('click', (event) => {
  if (event.target === quoteModal) quoteModal.close();
});

quoteForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = new FormData(quoteForm).get('name')?.trim() || 'there';
  quoteForm.querySelector('.quote-form-message').textContent = `Thank you, ${name}. We will contact you shortly.`;
  quoteForm.reset();
  quotePackageField.value = '';
});

const callModal = document.querySelector('[data-call-modal]');
const cursorHome = cursor?.parentElement;

const placeCursorAboveCallModal = () => {
  if (!cursor || !window.matchMedia('(pointer: fine)').matches) return;
  callModal?.append(cursor);
};

const returnCursorToPage = () => {
  if (!cursor || !cursorHome || cursor.parentElement !== callModal) return;
  cursorHome.append(cursor);
};

document.querySelectorAll('[data-open-call]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    callModal?.showModal();
    placeCursorAboveCallModal();
  });
});

document.querySelector('[data-close-call]')?.addEventListener('click', () => callModal?.close());

callModal?.addEventListener('click', (event) => {
  if (event.target === callModal) callModal.close();
});

callModal?.addEventListener('close', returnCursorToPage);

if (cursor && window.matchMedia('(pointer: fine)').matches) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;

  const renderCursor = () => {
    cursorX += (mouseX - cursorX) * 0.18;
    cursorY += (mouseY - cursorY) * 0.18;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(renderCursor);
  };

  window.addEventListener('pointermove', ({ clientX, clientY }) => {
    mouseX = clientX;
    mouseY = clientY;
  });

  hero?.addEventListener('pointermove', ({ clientX, clientY }) => {
    const { left, top, width, height } = hero.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    hero.style.setProperty('--tilt-x', `${-y * 1.35}deg`);
    hero.style.setProperty('--tilt-y', `${x * 1.6}deg`);
    hero.style.setProperty('--pan-x', `${-x * 18}px`);
    hero.style.setProperty('--pan-y', `${-y * 14}px`);
  });

  hero?.addEventListener('pointerleave', () => {
    hero.style.setProperty('--tilt-x', '0deg');
    hero.style.setProperty('--tilt-y', '0deg');
    hero.style.setProperty('--pan-x', '0px');
    hero.style.setProperty('--pan-y', '0px');
  });

  interactiveElements.forEach((element) => {
    element.addEventListener('pointerenter', () => cursor.classList.add('is-link'));
    element.addEventListener('pointerleave', () => cursor.classList.remove('is-link'));
  });

  renderCursor();
}
