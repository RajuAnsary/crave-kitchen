/**
 * Responsive Restaurant Frontend
 * Entry point — initializes all modules after DOM is ready.
 */

document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initNavbar();
  initMenuTabs();
  initForm();
});

// ---------------------------------------------------------------------------
// Dark Mode
// ---------------------------------------------------------------------------

/**
 * Initializes dark mode from localStorage and wires the toggle button.
 */
function initDarkMode() {
  const btn = document.querySelector('.dark-mode-toggle');

  // Read persisted theme, apply if dark
  let savedTheme;
  try {
    savedTheme = localStorage.getItem('theme');
  } catch (_) {
    // localStorage unavailable — default to light
  }

  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (btn) btn.textContent = '☀️';
  } else {
    if (btn) btn.textContent = '🌙';
  }

  if (!btn) return;

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      btn.textContent = '🌙';
      try {
        localStorage.setItem('theme', 'light');
      } catch (_) {}
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      btn.textContent = '☀️';
      try {
        localStorage.setItem('theme', 'dark');
      } catch (_) {}
    }
  });
}

// ---------------------------------------------------------------------------
// Navbar
// ---------------------------------------------------------------------------

/**
 * Initializes the mobile hamburger toggle and nav link behavior.
 */
function initNavbar() {
  const toggle = document.querySelector('.navbar__toggle');
  const links = document.querySelector('.navbar__links');

  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('navbar__links--open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      links.classList.remove('navbar__links--open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------------------------------------------------------------------------
// Menu Tabs
// ---------------------------------------------------------------------------

/**
 * Initializes category tab filtering for the menu section.
 */
function initMenuTabs() {
  const tabs = document.querySelectorAll('.tab');
  const cards = document.querySelectorAll('.card');

  function showCategory(category) {
    tabs.forEach((t) => {
      const isActive = t.dataset.category === category;
      t.classList.toggle('tab--active', isActive);
      t.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    cards.forEach((card) => {
      card.hidden = card.dataset.category !== category;
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => showCategory(tab.dataset.category));
  });

  // Default to starters on load
  showCategory('starters');
}

// ---------------------------------------------------------------------------
// Reservation Form
// ---------------------------------------------------------------------------

/**
 * Initializes the reservation form: validation, error display, success state.
 */
function initForm() {
  const form = document.getElementById('reservation-form');
  if (!form) return;

  const fields = ['name', 'email', 'phone', 'date', 'time', 'guests'];

  // Attach input listeners to clear errors on correction
  fields.forEach((field) => {
    const input = document.getElementById(field);
    if (input) {
      input.addEventListener('input', () => clearError(field));
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      date: form.date.value,
      time: form.time.value,
      guests: form.guests.value,
    };
    const { valid, errors } = validateForm(formData);
    if (valid) {
      showSuccess();
    } else {
      showErrors(errors);
    }
  });
}

/**
 * Populates .form-error spans with error messages.
 * @param {Record<string, string>} errors
 */
function showErrors(errors) {
  Object.entries(errors).forEach(([field, message]) => {
    const span = document.getElementById(`${field}-error`);
    if (span) span.textContent = message;
  });
}

/**
 * Clears the error message for a specific field.
 * @param {string} fieldName
 */
function clearError(fieldName) {
  const span = document.getElementById(`${fieldName}-error`);
  if (span) span.textContent = '';
}

/**
 * Shows the success message and hides the form fields.
 */
function showSuccess() {
  const success = document.getElementById('form-success');
  const form = document.getElementById('reservation-form');
  if (success) success.hidden = false;
  // Hide all form-groups and submit button
  if (form) {
    form.querySelectorAll('.form-group, button[type="submit"]').forEach((el) => {
      el.hidden = true;
    });
  }
}

// ---------------------------------------------------------------------------
// Form Validation
// ---------------------------------------------------------------------------

/**
 * Validates reservation form data.
 * @param {Object} formData
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
function validateForm(formData) {
  const errors = {};

  // Name: non-empty after trim
  if (!formData.name || !formData.name.trim()) {
    errors.name = 'Full name is required.';
  }

  // Email: basic pattern
  if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  // Phone: 7–15 digits, allows +, spaces, dashes, parens
  if (!formData.phone || !/^\+?[\d\s\-()]{7,15}$/.test(formData.phone)) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }

  // Date: non-empty and not in the past
  if (!formData.date) {
    errors.date = 'Please select a date.';
  } else {
    const selected = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) {
      errors.date = 'Please select today or a future date.';
    }
  }

  // Time: non-empty
  if (!formData.time) {
    errors.time = 'Please select a time.';
  }

  // Guests: integer 1–20
  const guests = Number(formData.guests);
  if (!formData.guests || !Number.isInteger(guests) || guests < 1 || guests > 20) {
    errors.guests = 'Number of guests must be between 1 and 20.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
