document.documentElement.classList.add('js');

// Pill Navigation and Card Interactions
const pillButtons = document.querySelectorAll('.pill-btn');
const featureCards = document.querySelectorAll('.guide-feature-card');
const contentPanels = document.querySelectorAll('.guide-content-panel');
const cardLinks = document.querySelectorAll('[data-select-tab]');

const activateCategory = (targetCat, shouldScroll = false) => {
  // Update Pills
  pillButtons.forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.target === targetCat);
  });

  // Filter Cards or Show All
  featureCards.forEach(card => {
    if (targetCat === 'all' || card.dataset.category === targetCat) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });

  // Activate Content Panel
  let foundPanel = false;
  contentPanels.forEach(panel => {
    if (panel.id === `panel-${targetCat}`) {
      panel.classList.add('is-active');
      foundPanel = true;
    } else {
      panel.classList.remove('is-active');
    }
  });

  // Fallback to default panel if 'all' is selected
  if (!foundPanel && targetCat === 'all') {
    document.getElementById('panel-umrah-steps')?.classList.add('is-active');
  }

  if (shouldScroll) {
    document.getElementById('detailed-guide')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

pillButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    activateCategory(btn.dataset.target, false);
  });
});

cardLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.dataset.selectTab;
    activateCategory(target, true);
  });
});

// Travel Checklist logic
const checklistItems = [...document.querySelectorAll('[data-guide-check]')];
const checklistProgress = document.querySelector('[data-checklist-progress]');
const checklistKey = 'bismillah-aafiya-guide-checklist';

const readChecklist = () => {
  try { return JSON.parse(window.localStorage.getItem(checklistKey) || '{}'); } catch { return {}; }
};

const saveChecklist = () => {
  const checked = Object.fromEntries(checklistItems.map((item) => [item.dataset.guideCheck, item.checked]));
  try { window.localStorage.setItem(checklistKey, JSON.stringify(checked)); } catch { /* Ignore storage error */ }
};

const updateChecklistProgress = () => {
  const complete = checklistItems.filter((item) => item.checked).length;
  const total = checklistItems.length;
  if (checklistProgress) checklistProgress.textContent = `${complete} / ${total}`;

  const fill = document.getElementById('checklistProgressFill');
  if (fill && total > 0) {
    const percent = Math.round((complete / total) * 100);
    fill.style.width = `${percent}%`;
  }

  // Toggle active class on card tile
  checklistItems.forEach((item) => {
    const tile = item.closest('.checklist-card-tile');
    if (tile) {
      tile.classList.toggle('is-checked', item.checked);
    }
  });
};

const savedChecklist = readChecklist();
checklistItems.forEach((item) => {
  item.checked = Boolean(savedChecklist[item.dataset.guideCheck]);
  item.addEventListener('change', () => { saveChecklist(); updateChecklistProgress(); });
});
updateChecklistProgress();

document.querySelector('[data-reset-checklist]')?.addEventListener('click', () => {
  checklistItems.forEach((item) => { item.checked = false; });
  try { window.localStorage.removeItem(checklistKey); } catch { /* Ignore storage error */ }
  updateChecklistProgress();
});

// Interactive Cursor Hover Gradient Effect for Guide Boxes
const interactiveGuideCards = document.querySelectorAll('.guide-feature-card, .stat-card, .pill-btn, .guide-authenticity-section');
interactiveGuideCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  });
});

// Custom Cursor Tracking Logic for Guide page
const cursorElement = document.querySelector('.cursor');
if (cursorElement) {
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const animateCursor = () => {
    cursorX += (mouseX - cursorX) * 0.25;
    cursorY += (mouseY - cursorY) * 0.25;
    cursorElement.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    requestAnimationFrame(animateCursor);
  };
  animateCursor();
}

