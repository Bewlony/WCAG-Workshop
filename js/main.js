/**
 * Main JavaScript Helpers for ไทยนิวส์ 24 (Thai News 24)
 * WCAG 2.2 Level AA Accessibility Features
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initFontSize();
  initTicker();
  initThaiDate();
  initActiveNavLink();
  initDisclosureWidgets();
});

/**
 * High Contrast / Dark Theme Toggle
 * WCAG 1.4.3 Contrast, 1.4.11 Non-text contrast
 */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  let currentTheme = 'light';
  try {
    currentTheme = localStorage.getItem('theme') || 'light';
  } catch (e) {
    console.warn('Storage access not allowed:', e);
  }
  setTheme(currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(activeTheme);
  });
}

function setTheme(theme) {
  const themeToggleBtn = document.getElementById('theme-toggle');
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('theme', theme);
  } catch (e) {
    console.warn('Storage access not allowed:', e);
  }

  if (themeToggleBtn) {
    if (theme === 'dark') {
      themeToggleBtn.innerHTML = '☀️ โหมดปกติ (แสงสว่าง)';
      themeToggleBtn.setAttribute('aria-label', 'สลับเป็นโหมดสีสว่างปกติ');
      themeToggleBtn.setAttribute('aria-pressed', 'true');
    } else {
      themeToggleBtn.innerHTML = '🌙 โหมดคอนทราสต์สูง (มืด)';
      themeToggleBtn.setAttribute('aria-label', 'สลับเป็นโหมดคอนทราสต์สูง/สีมืด');
      themeToggleBtn.setAttribute('aria-pressed', 'false');
    }
  }
}

/**
 * Font Resizer widget
 * WCAG 1.4.4 Resize Text (Supporting zoom & readability)
 */
function initFontSize() {
  const sizeNormalBtn = document.getElementById('font-size-normal');
  const sizeMediumBtn = document.getElementById('font-size-medium');
  const sizeLargeBtn = document.getElementById('font-size-large');
  const body = document.body;

  if (!sizeNormalBtn || !sizeMediumBtn || !sizeLargeBtn) return;

  let savedScale = 'normal';
  try {
    savedScale = localStorage.getItem('fontScale') || 'normal';
  } catch (e) {
    console.warn('Storage access not allowed:', e);
  }
  setFontScale(savedScale);

  sizeNormalBtn.addEventListener('click', () => setFontScale('normal'));
  sizeMediumBtn.addEventListener('click', () => setFontScale('medium'));
  sizeLargeBtn.addEventListener('click', () => setFontScale('large'));

  function setFontScale(scale) {
    body.classList.remove('font-scale-md', 'font-scale-lg');
    sizeNormalBtn.classList.remove('active');
    sizeMediumBtn.classList.remove('active');
    sizeLargeBtn.classList.remove('active');

    sizeNormalBtn.setAttribute('aria-pressed', 'false');
    sizeMediumBtn.setAttribute('aria-pressed', 'false');
    sizeLargeBtn.setAttribute('aria-pressed', 'false');

    if (scale === 'medium') {
      body.classList.add('font-scale-md');
      sizeMediumBtn.classList.add('active');
      sizeMediumBtn.setAttribute('aria-pressed', 'true');
    } else if (scale === 'large') {
      body.classList.add('font-scale-lg');
      sizeLargeBtn.classList.add('active');
      sizeLargeBtn.setAttribute('aria-pressed', 'true');
    } else {
      sizeNormalBtn.classList.add('active');
      sizeNormalBtn.setAttribute('aria-pressed', 'true');
    }
    try {
      localStorage.setItem('fontScale', scale);
    } catch (e) {
      console.warn('Storage access not allowed:', e);
    }
  }
}

/**
 * Breaking News Ticker Pause Control
 * WCAG 2.2.2 Pause, Stop, Hide (A)
 * Any moving, scrolling, or floating text must be pauseable by the user.
 */
function initTicker() {
  const pauseBtn = document.getElementById('ticker-pause-btn');
  const tickerContent = document.getElementById('ticker-content');

  if (!pauseBtn || !tickerContent) return;

  let isPaused = false;

  pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    if (isPaused) {
      tickerContent.classList.add('paused');
      pauseBtn.innerHTML = '▶️ เล่นตัววิ่ง';
      pauseBtn.setAttribute('aria-label', 'เล่นตัววิ่งข่าวข่าวด่วน');
      pauseBtn.setAttribute('aria-pressed', 'true');
    } else {
      tickerContent.classList.remove('paused');
      pauseBtn.innerHTML = '⏸️ หยุดตัววิ่ง';
      pauseBtn.setAttribute('aria-label', 'หยุดการวิ่งของแถบข่าวด่วน');
      pauseBtn.setAttribute('aria-pressed', 'false');
    }
  });
}

/**
 * Set Thai Current Date in Header
 */
function initThaiDate() {
  const dateDisplay = document.getElementById('current-date-display');
  if (!dateDisplay) return;

  const thaiDays = ['วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์'];
  const thaiMonths = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const now = new Date();
  const dayName = thaiDays[now.getDay()];
  const date = now.getDate();
  const monthName = thaiMonths[now.getMonth()];
  const year = now.getFullYear() + 543; // Buddhist Era

  dateDisplay.innerHTML = `${dayName}ที่ ${date} ${monthName} พ.ศ. ${year}`;
  // Also add semantic datetime attribute if needed
  dateDisplay.setAttribute('title', now.toISOString().split('T')[0]);
}

/**
 * Highlight active menu navigation item
 * WCAG 3.2.3 Consistent Navigation & 2.4.4 Link Purpose
 */
function initActiveNavLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (currentPath.endsWith(linkPath) || (currentPath === '/' && linkPath === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

/**
 * Disclosure widgets toggle (e.g. Infographic alternative - WCAG 1.1.1)
 */
function initDisclosureWidgets() {
  const toggleButtons = document.querySelectorAll('[data-toggle="disclosure"]');

  toggleButtons.forEach(btn => {
    const targetId = btn.getAttribute('aria-controls');
    const targetEl = document.getElementById(targetId);

    if (!targetEl) return;

    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !isExpanded);
      
      if (isExpanded) {
        targetEl.classList.add('sr-only'); // screen readers only, visually hidden
      } else {
        targetEl.classList.remove('sr-only');
        targetEl.focus(); // focus helper
      }
    });
  });
}
