const packagePlans = {
  budget: {
    label: 'Budget',
    title: 'Budget Umrah Package',
    price: '₹68,000',
    flight: 'Vaya Flight',
    flightDetails: 'Vaya Flight · 15 to 20 Days Umrah.',
    bookingNote: 'Call for available dates, hotel rooms and Vaya Flight availability before you confirm.',
    image: 'assets/makkah-kaaba-sunset.png',
    flightImage: 'assets/makkah-kaaba-sunset.png',
    alt: 'The Kaaba in Makkah',
  },
  economy: {
    label: 'Economy',
    title: 'Economy Umrah Package',
    price: '₹75,000',
    flight: 'IndiGo Direct Flight',
    flightDetails: 'IndiGo Direct Flight · 15 to 20 Days Umrah.',
    bookingNote: 'Call for available dates, hotel rooms and IndiGo Direct Flight availability before you confirm.',
    image: 'assets/madinah-green-dome.png',
    flightImage: 'assets/madinah-green-dome.png',
    alt: 'The green dome in Madinah',
  },
  deluxe: {
    label: 'Deluxe',
    title: 'Deluxe Umrah Package',
    price: '₹80,000',
    flight: 'Saudia Direct Flight',
    flightDetails: 'Saudia Direct Flight · 15 to 20 Days Umrah.',
    bookingNote: 'Call for available dates, hotel rooms and Saudia Direct Flight availability before you confirm.',
    image: 'assets/karbala-shrine.png',
    flightImage: 'assets/karbala-shrine.png',
    alt: 'A sacred shrine at sunset',
  },
};

const selectedPlan = new URLSearchParams(window.location.search).get('plan') || 'budget';
const plan = packagePlans[selectedPlan] || packagePlans.budget;

document.title = `${plan.label} Umrah Package | Bismillah Aafiya`;
document.querySelectorAll('[data-package-label]').forEach((element) => { element.textContent = plan.label; });
document.querySelectorAll('[data-package-title]').forEach((element) => { element.textContent = plan.title; });
document.querySelectorAll('[data-package-price]').forEach((element) => { element.textContent = `${plan.price} · ${plan.flight}`; });
document.querySelectorAll('[data-package-flight]').forEach((element) => { element.textContent = plan.flight; });
document.querySelectorAll('[data-package-flight-copy]').forEach((element) => { element.textContent = `${plan.flight} option for the selected package.`; });
document.querySelectorAll('[data-package-flight-details]').forEach((element) => { element.textContent = plan.flightDetails; });
document.querySelectorAll('[data-package-flight-plan]').forEach((element) => { element.textContent = `${plan.title} flight plan`; });
document.querySelectorAll('[data-package-booking-note]').forEach((element) => { element.innerHTML = `<strong>Booking support:</strong> ${plan.bookingNote}`; });

const packageImage = document.querySelector('[data-package-image]');
if (packageImage) {
  packageImage.src = plan.image;
  packageImage.alt = plan.alt;
}

document.querySelectorAll('[data-flight-image]').forEach((image) => {
  image.src = plan.flightImage;
  image.alt = `Journey preview for ${plan.flight}`;
});

document.querySelectorAll('.gradient-follow').forEach((element) => {
  element.addEventListener('pointermove', (event) => {
    const bounds = element.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    element.style.setProperty('--gradient-x', `${x}%`);
    element.style.setProperty('--gradient-y', `${y}%`);
  });
});

const packageCursor = document.querySelector('.cursor');

if (packageCursor && window.matchMedia('(pointer: fine)').matches) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;

  const renderPackageCursor = () => {
    cursorX += (mouseX - cursorX) * 0.18;
    cursorY += (mouseY - cursorY) * 0.18;
    packageCursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(renderPackageCursor);
  };

  window.addEventListener('pointermove', ({ clientX, clientY }) => {
    mouseX = clientX;
    mouseY = clientY;
  });

  document.querySelectorAll('a, button, input, select').forEach((element) => {
    element.addEventListener('pointerenter', () => packageCursor.classList.add('is-link'));
    element.addEventListener('pointerleave', () => packageCursor.classList.remove('is-link'));
  });

  renderPackageCursor();
}
